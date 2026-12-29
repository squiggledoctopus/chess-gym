"""Bounded deterministic search. Only writes to a new directory."""

import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import random

import chess
from mine import capture, consequence, forks, mate, mating_moves, positions

MODES = ("capture", "danger", "mate", "consequence", "fork")
TIERS = ("warmup", "choice", "busy", "opening")


def target_table(config):
    table = Counter()
    for mode, colours in config.items():
        for side, counts in colours.items():
            if (
                mode not in MODES
                or side not in ("w", "b")
                or len(counts) != (4 if mode == "consequence" else 3)
            ):
                raise ValueError(f"Bad target for {mode}/{side}")
            for tier, count in zip(TIERS, counts):
                if type(count) is not int or count < 0:
                    raise ValueError("Counts must be nonnegative integers")
                table[mode, side, tier] = count
    return table


def board_key(b):
    return frozenset((s, p.symbol()) for s, p in b.piece_map().items())


class Diversity:
    def __init__(self):
        self.boards = set()
        self.patterns = Counter()
        self.proposals = Counter()

    def screen(self, p, existing=False):
        b = chess.Board(p["fen"])
        key = board_key(b)
        if not existing:
            if key in self.boards:
                return "duplicate"
            for view in (b, b.mirror()):
                for v in (view, view.transform(chess.flip_horizontal)):
                    variant = board_key(v)
                    if any(len(variant ^ other) <= 2 for other in self.boards):
                        return "mirror or near duplicate"
        pattern = (p["mode"], p.get("proposal"), tuple(sorted(p["answers"])))
        if not existing and self.patterns[pattern] >= 2:
            return "repeated move pattern"
        if p.get("proposal"):
            proposal = (p["proposal"], p["cause"])
            if not existing and self.proposals[proposal] >= 3:
                return "repeated proposal"
            self.proposals[proposal] += 1
        self.patterns[pattern] += 1
        self.boards.add(key)
        return None


def motif(p):
    if p["mode"] == "consequence":
        return p["cause"] + "/" + p["plan"]["kind"]
    move = next(iter(p["answers"]))
    piece = chess.Board(p["fen"]).piece_at(chess.parse_square(move[:2])).piece_type
    detail = "alternatives" if len(p["answers"]) > 1 else "single"
    if p["mode"] == "fork":
        target = chess.parse_square(p["examples"][move]["take"][2:])
        return chess.piece_name(chess.Board(p["fen"]).piece_type_at(target)) + "/" + detail
    if p.get("recaptures"):
        detail = "compare targets"
    return chess.piece_name(piece) + "/" + detail


class Search:
    def __init__(self, targets, base):
        self.remaining = targets.copy()
        self.midgame = {s: targets["capture", s, "busy"] // 2 for s in ("w", "b")}
        self.causes = Counter()
        self.reserve = {
            key: n // (7 if key[2] == "opening" else 10)
            for key, n in targets.items()
            if key[0] == "consequence" and key[2] in ("busy", "opening")
        }
        self.pool = []
        self.games = {}
        self.rejects = Counter({"duplicate": 0, "mirror or near duplicate": 0})
        self.diversity = Diversity()
        self.coverage = defaultdict(Counter)
        self.density = defaultdict(Counter)
        for p in base:
            self.diversity.screen(p, existing=True)

    def offer(self, b, slot, data):
        mode, side, tier = slot
        p = dict(mode=mode, side=side, fen=b.fen(), **data)
        if slot in self.reserve:
            # Reserve space for less frequent causes instead of accepting only hanging pieces.
            needed = [
                c
                for c in ("guard", "line")
                if self.causes[slot, c] < self.reserve[slot]
            ]
            left = sum(self.reserve[slot] - self.causes[slot, c] for c in needed)
            if self.remaining[slot] <= left and p["cause"] not in needed:
                return "cause balance"
        reason = self.diversity.screen(p)
        if reason:
            self.rejects[reason] += 1
            return False
        if slot in self.reserve:
            self.causes[slot, p["cause"]] += 1
        self.remaining[slot] -= 1
        self.pool.append(p)
        self.games[p["fen"]] = " ".join(m.uci() for m in b.move_stack)
        self.coverage["/".join(slot)][motif(p)] += 1
        self.density[mode][b.occupied.bit_count()] += 1
        return True

    def inspect(self, b, moves, caps, n):
        side = "w" if b.turn else "b"
        opposite = "b" if b.turn else "w"
        tier = (
            "warmup"
            if n <= 5
            else "choice"
            if n <= 7
            else "opening"
            if n == 32
            else "busy"
        )
        fork = ("fork", side, tier)
        if self.remaining[fork] and not caps:
            data = forks(b, moves)
            if data and not any(mating_moves(b, moves)):
                return self.offer(b, fork, data)
        mating = ("mate", side, tier)
        lesson = ("consequence", side, tier)
        take = (
            "capture",
            side,
            "warmup" if len(caps) == 1 else "choice" if n < 8 else "busy",
        )
        danger = ("danger", opposite, tier)
        slots = []
        if len(caps) == 1 and self.remaining[danger]:
            slots.append(danger)
        # Save at least half the busy captures for middlegames.
        if self.remaining[take] > (
            self.midgame[side] if n == 32 and len(caps) > 1 else 0
        ) and (2 <= len(caps) <= 4 or (len(caps) == 1 and n <= 6)):
            slots.append(take)
        propose = not caps and self.remaining[lesson]
        if not (slots or propose or self.remaining[mating]):
            return "no clear fork" if self.remaining[fork] else "outside open quotas"
        wins = list(mating_moves(b, moves))
        if wins:
            if self.remaining[mating] and all(
                b.piece_type_at(m.from_square) in (4, 5) for m in wins
            ):
                return self.offer(b, mating, mate(b, wins))
            return "competing mate or complex pattern"
        if slots:
            slot = max(slots, key=self.remaining.get)
            data = capture(b, caps, slot[0], slot[2])
            return self.offer(b, slot, data) if data else "capture screen or ambiguous"
        if not propose:
            return "no mate"
        if any(
            b.is_attacked_by(not b.turn, x) and not b.is_attacked_by(b.turn, x)
            for x in chess.scan_forward(b.occupied_co[b.turn])
        ):
            return "already hanging"
        for m in moves:
            data = consequence(b, m)
            if data:
                return self.offer(b, lesson, data)
        return "no clear proposal"

    def run(self, rng, limit):
        for i in range(limit):
            if not self.remaining.total():
                return i
            opening = any(v and k[2] == "opening" for k, v in self.remaining.items())
            only_forks = all(k[0] == "fork" for k, v in self.remaining.items() if v)
            for args in positions(rng, opening, only_forks):
                result = self.inspect(*args)
                if result is True:
                    break  # at most one exercise per game
                if result:
                    self.rejects[result] += 1
        return limit


def report(search, targets, seed, limit, games):
    def keyed(counts):
        return {"/".join(k): v for k, v in counts.items() if v}

    accepted = len(search.pool)
    data = dict(
        seed=seed,
        max_games=limit,
        games=games,
        attempted=accepted + search.rejects.total(),
        accepted=accepted,
        rejected=search.rejects,
        targets=keyed(targets),
        shortfall=keyed(search.remaining),
        coverage=search.coverage,
        pieces=search.density,
    )
    lines = [
        "# Offline candidate report",
        "",
        f"Seed {seed}. Searched {games} of {limit} games. Examined {data['attempted']} boards.",
        f"Generator accepted {accepted} for independent review. Rejected {search.rejects.total()}.",
        "Each attempt is an eligible board, including those outside remaining quotas.",
        "Counts below describe heuristics. Run the separate chess.js verifier before incorporation.",
    ]
    for key in ("targets", "shortfall", "rejected", "coverage", "pieces"):
        lines.extend(["", "## " + key.title(), ""])
        for label, value in sorted(data[key].items()):
            if isinstance(value, dict):
                value = ", ".join(f"{k} ({v})" for k, v in sorted(value.items()))
            lines.append(f"- {label} — {value}")
        if not data[key]:
            lines.append("None")
    return data, "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--base", type=Path, required=True)
    parser.add_argument("--targets", type=Path, required=True)
    parser.add_argument("--seed", type=int, required=True)
    parser.add_argument("--max-games", type=int, required=True)
    args = parser.parse_args()
    if args.max_games < 0:
        parser.error("negative game budget")
    args.out.mkdir()
    targets = target_table(json.loads(args.targets.read_text()))
    search = Search(targets, json.loads(args.base.read_text()))
    used = search.run(random.Random(args.seed), args.max_games)
    data, summary = report(search, targets, args.seed, args.max_games, used)
    for filename, rows in [
        ("puzzles", search.pool),
        ("games", search.games),
        ("report", data),
    ]:
        (args.out / (filename + ".json")).write_text(
            json.dumps(rows, indent=2, ensure_ascii=False) + "\n"
        )
    (args.out / "report.md").write_text(summary)
    print(summary)
    return 2 if data["shortfall"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
