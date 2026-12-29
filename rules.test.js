import { forks } from "./fork-rules.js";
import { preview, verifyConsequence } from "./move-rules.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Chess } from "chess.js";
import { free, mates, verify, recaptures } from "./rules.js";
import { round, answer, intention } from "./trainer.js";
import bank from "./puzzles.js";
import histories from "./games.json" with { type: "json" };

test("pinned rook cannot leave e-file to take knight", () => {
  const g = new Chess("4r2k/8/8/8/8/8/1n2R3/4K3 w - - 0 1");
  assert(g.isAttacked("b2", "w"));
  assert(!free(g).some((m) => m.lan === "e2b2"));
});
test("no exercises starting in check", () => {
  const g = new Chess("4r2k/8/8/8/8/8/3b4/4K3 w - - 0 1");
  assert(g.isCheck());
  assert.deepEqual(free(g), []);
});
test("defender can take back", () => {
  const g = new Chess("r6k/8/n7/8/8/8/8/R6K w - - 0 1");
  assert.deepEqual(free(g), []);
  g.move("Rxa6");
  assert(g.move("Rxa6").isCapture());
});
test("free captures enumerate alternatives", () => {
  const g = new Chess("7k/8/n7/8/8/8/8/R2b3K w - - 0 1");
  assert.deepEqual(
    free(g)
      .map((m) => m.lan)
      .sort(),
    ["a1a6", "a1d1"],
  );
});
test("stalemate is not mate", () => {
  const g = new Chess("7k/5K2/8/6Q1/8/8/8/8 w - - 0 1");
  assert(!mates(g).some((m) => m.lan === "g5g6"));
  g.move("Qg6");
  assert(g.isStalemate());
});
test("all mates accepted, incomplete answer set rejected", () => {
  const p = bank.find(
    (p) => p.mode === "mate" && Object.keys(p.answers).length > 1,
  );
  const moves = Object.keys(p.answers);
  for (const move of moves) assert.equal(answer(p, move), move);
  assert(!answer(p, "a1a1"));
  assert.throws(() =>
    verify(
      { ...p, answers: { [moves[0]]: p.answers[moves[0]] } },
      histories[p.fen],
    ),
  );
});
function seeded(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function level(p) {
  if (p.mode === "capture") return ["warmup", "choice", "busy"].indexOf(p.tier);
  const pieces = p.fen.split(" ")[0].match(/[a-z]/gi).length;
  return pieces <= 5
    ? 0
    : pieces <= 7
      ? 1
      : pieces === 32 && p.mode === "consequence"
        ? 3
        : 2;
}

const modes = ["capture", "danger", "mate", "consequence"];
for (const mode of [...modes, "fork", "mixed"]) {
  for (const side of ["w", "b", "both"]) {
    test(mode + " seeded rounds for " + side, () => {
      const sample = (seed) => round(bank, mode, side, seeded(seed));
      const selection = (seed) => new Set(sample(seed).map((p) => p.fen));
      assert.deepEqual(sample(11), sample(11));
      assert.notDeepEqual(selection(11), selection(99));
      for (const seed of [1, 11, 45, 99, 12458, 90671]) {
        const pool = sample(seed);
        assert.equal(pool.length, 10);
        assert.equal(new Set(pool.map((p) => p.fen)).size, 10);
        assert(
          pool.every(
            (p) => bank.includes(p) && (mode === "mixed" || p.mode === mode),
          ),
        );
        assert.equal(
          pool.filter((p) => p.side === "w").length,
          side === "both" ? 5 : side === "w" ? 10 : 0,
        );
        const levels = pool.map(level);
        if (mode === "mixed") {
          for (const m of modes) {
            const group = pool.filter((p) => p.mode === m);
            assert([2, 3].includes(group.length));
            assert.equal(level(group[0]), 0);
            assert(level(group.at(-1)) >= 2);
          }
          assert.deepEqual(
            levels.map((n) => Math.min(n, 2)),
            [0, 0, 0, 0, 1, 1, 2, 2, 2, 2],
          );
        } else if (mode === "consequence") {
          assert.deepEqual(levels, [0, 1, 1, 2, 2, 3, 3, 3, 3, 3]);
          assert.deepEqual(
            new Set(pool.map((p) => p.cause)),
            new Set(["unsafe", "guard", "line"]),
          );
        } else {
          assert.deepEqual(levels, [0, 0, 1, 1, 1, 1, 2, 2, 2, 2]);
        }
      }
    });
  }
}
test("a wrong piece or move cannot solve a puzzle", () => {
  for (const p of bank) {
    const wrong =
      p.mode === "danger"
        ? new Chess(p.fen).findPiece({ type: "k", color: p.side })[0]
        : "a1a1";
    assert.equal(answer(p, wrong), undefined);
  }
});
test("pinned defender attacks d6 but cannot recapture there", () => {
  const game = new Chess("4k3/8/3pr3/2B5/8/8/8/K3R3 w - - 0 1");
  assert(game.isAttacked("d6", "b"));
  const move = game.moves({ verbose: true }).find((m) => m.lan === "c5d6");
  assert.deepEqual(recaptures(game, move), []);
  assert(!free(game).some((m) => m.lan === move.lan));
});
test("capture tiers require real choices and verified replies", () => {
  const warm = bank.find((p) => p.tier === "warmup");
  assert.throws(() => verify({ ...warm, tier: "choice" }, histories[warm.fen]));
  const p = bank.find(
    (p) => p.tier === "choice" && Object.keys(p.answers).length > 1,
  );
  const [first, other] = Object.keys(p.answers);
  const bad = Object.keys(p.recaptures)[0];
  assert.equal(answer(p, other), other);
  assert.equal(answer(p, bad), undefined);
  for (const change of [
    { tier: "busy" },
    { answers: { [first]: p.answers[first] } },
    { answers: { ...p.answers, [bad]: "free" } },
    { recaptures: { [bad]: ["a1" + bad.slice(2)] } },
    { recaptures: {} },
  ])
    assert.throws(() => verify({ ...p, ...change }, histories[p.fen]));
});
const lessons = bank.filter((p) => p.mode === "consequence");
test("both colours progress through sparse, intermediate and busy lessons", () => {
  for (const side of ["w", "b", "both"]) {
    const pool = round(bank, "consequence", side);
    const tiers = pool.map((p) => {
      const n = new Chess(p.fen).board().flat().filter(Boolean).length;
      return n <= 5 ? 1 : n <= 7 ? 2 : n === 32 ? 4 : 3;
    });
    assert.deepEqual(tiers, [...tiers].sort());
    assert.equal(new Set(tiers).size, 4);
    assert.deepEqual(
      new Set(pool.map((p) => p.cause)),
      new Set(["unsafe", "guard", "line"]),
    );
  }
});
test("verify both boards, all legal replies, causes and teaching text", () => {
  for (const cause of ["unsafe", "guard", "line"]) {
    const p = lessons.find((x) => x.cause === cause);
    const first = Object.keys(p.answers)[0];
    for (const invalid of [
      { side: "b" },
      { proposal: "a1a1" },
      { fen: p.after },
      { after: p.fen },
      { cause: cause === "guard" ? "line" : "guard" },
      { answers: {} },
      { answers: { ...p.answers, a1a2: "illegal reply" } },
      { answers: { ...p.answers, [first]: "The king is trapped." } },
    ])
      assert.throws(() => verify({ ...p, ...invalid }, histories[p.fen]));
  }
});
test("two attackers on the same target must both be stored", () => {
  const p = lessons.find((x) => Object.keys(x.answers).length > 1);
  const [a, b] = Object.keys(p.answers);
  assert.equal(a.slice(2), b.slice(2));
  assert.equal(answer(p, b.slice(2)), a);
  assert.equal(answer(p, b.slice(0, 2)), undefined);
  verify(p, histories[p.fen]);
  assert.throws(() =>
    verify({ ...p, answers: { [a]: p.answers[a] } }, histories[p.fen]),
  );
});

function fixture(fen, proposal) {
  const game = new Chess(fen);
  const { after } = game.move(proposal);
  game.undo();
  return { game, p: { fen, proposal, after, side: game.turn() } };
}
test("a defended destination with a legal recapture cannot qualify", () => {
  const { game, p } = fixture("k7/8/8/8/4p3/8/3N2P1/7K w - - 0 1", "d2f3");
  const context = preview(game, p);
  assert.deepEqual(
    context.captures.map((m) => m.lan),
    ["e4f3"],
  );
  assert.deepEqual(recaptures(game, context.captures[0]), ["g2f3"]);
  assert.throws(() => verifyConsequence(context, p, free(game)), /defended/);
});
test("reject an unrelated pawn already hanging before a proposal", () => {
  const { game, p } = fixture("k7/8/8/8/4p3/5P2/8/N6K w - - 0 1", "a1b3");
  assert.throws(() => preview(game, p), /pre-existing/);
});
test("pinned piece cannot move off its king’s file", () => {
  const game = new Chess("4r2k/8/8/8/8/8/4R3/4K3 w - - 0 1");
  assert.throws(
    () => preview(game, { side: "w", proposal: "e2d2" }),
    /Invalid move/,
  );
});
test("exclude checking, mating and stalemating proposals", () => {
  for (const move of ["g5h5", "g5g7", "g5g6"]) {
    const { game, p } = fixture("7k/5K2/8/6Q1/8/8/8/8 w - - 0 1", move);
    assert.throws(() => preview(game, p), /check or terminal/);
  }
});

test("a tempting idea must be true before it can be shown", () => {
  const fork = lessons.find((p) => p.plan.targets?.length === 2);
  assert.match(
    intention(fork),
    /fork their queen on d8 and their bishop on f8/,
  );
  for (const plan of [
    { kind: "attack", targets: ["d8", "d8"] },
    { kind: "attack", targets: ["d8", "a8"] },
    { kind: "attack", targets: [] },
    { kind: "passed" },
    { kind: "centre" },
    { kind: "bishop" },
    { kind: "escape" },
    { kind: "develop" },
    { kind: "centralise" },
    { kind: "unknown" },
  ])
    assert.throws(() => verify({ ...fork, plan }, histories[fork.fen]));
});
test("both colours include realistic opening choices and several different plans", () => {
  for (const side of ["w", "b"]) {
    const pool = lessons.filter((p) => p.side === side);
    const openings = pool.filter(
      (p) => new Chess(p.fen).board().flat().filter(Boolean).length === 32,
    );
    assert(openings.length >= 25);
    for (const kind of [
      "attack",
      "centre",
      "bishop",
      "passed",
      "develop",
      "escape",
      "centralise",
    ]) {
      assert(pool.some((p) => p.plan.kind === kind));
    }
    for (const p of pool) {
      assert.match(intention(p), /from [a-h][1-8] to [a-h][1-8]/);
      assert(!intention(p).includes("undefined"));
    }
  }
});

test("a black knight on b1 cannot develop from its home square", () => {
  const { game, p } = fixture("8/5k1p/8/8/4P3/3K4/8/1n6 b - - 1 36", "b1c3");
  const context = preview(game, p);
  const replies = free(game);
  assert.deepEqual(
    replies.map((m) => m.lan),
    ["d3c3"],
  );
  assert.throws(
    () =>
      verifyConsequence(
        context,
        { ...p, plan: { kind: "develop" }, cause: "unsafe" },
        replies,
      ),
    /home square/,
  );
});

test("apparent knight forks must survive every legal defence", () => {
  const check = (fen) => {
    const game = new Chess(fen);
    return forks(game, mates(game)).map((m) => m.lan);
  };
  // The rook pins d5 to the black king. With a pawn on b2 instead, bxc3 ends the check.
  assert.deepEqual(check("8/3k4/8/3n3P/4Q3/8/3R4/3K4 b - - 0 64"), []);
  assert.throws(
    () => check("8/3k4/8/3n3P/4Q3/8/1P6/3K4 b - - 0 64"),
    /capture during evasion/,
  );
  assert.throws(
    () => check("1n6/2r5/3N1k2/6b1/8/8/2r5/5K2 w - - 5 60"),
    /immediate counterplay/,
  );
  assert.throws(
    () => check("3r2nk/8/6K1/4N3/8/8/8/8 w - - 0 1"),
    /competing mate/,
  );
  assert.deepEqual(check("8/3k4/8/3n3P/4Q3/8/8/3K3n b - - 0 64").sort(), [
    "d5c3",
    "h1f2",
  ]);
});
test("reject fabricated fork facts, examples and material claims", () => {
  const p = bank.find((p) => p.mode === "fork");
  const key = Object.keys(p.answers)[0];
  for (const patch of [{ king: "a1" }, { reply: "a1a2" }, { take: "e8a1" }]) {
    const bad = structuredClone(p);
    Object.assign(bad.examples[key], patch);
    assert.throws(() => verify(bad, histories[p.fen]), /unverified example/);
  }
  assert.throws(() =>
    verify(
      { ...p, answers: { [key]: "This wins the queen for free." } },
      histories[p.fen],
    ),
  );
});
