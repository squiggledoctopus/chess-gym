# Offline production

Run from the repository root with Node 24, npm ci and Python 3.12. The search uses python-chess (package chess, GPL-3.0-or-later) only as a developer tool. Install in a disposable virtual environment. All moves come from the standard starting position. No external game database, browser engine or API is required.

```sh
npm ci
work=$(mktemp -d)
python3 -m venv "$work/venv"
. "$work/venv/bin/activate"
python3 -m pip install -r tools/requirements.txt
node --test tools/smoke.test.js
node tools/batch.js snapshot "$work/base.json"
python3 -B tools/generate.py --base "$work/base.json" --targets tools/smoke.json \
  --seed 11 --max-games 300 --out "$work/batch"
cat "$work/batch/report.md"
node tools/batch.js stage "$work/batch" "$work/staged"
```

Change the seed and copy/edit the target JSON for a fresh batch. Counts are **additions** per mode and learner colour. Arrays specify warmup, choice and busy quotas, plus opening for consequence. Capture tiers depend on legal choices. Other tiers use up to 5, 6–7 and 8+ pieces, separating 32-piece proposals. Omit unneeded modes or colours. A shortfall exits 2 with partial output. Increase the budget or change the seed in a fresh directory. Never relax the checks. The snapshot and output paths must be new.

## Review and incorporate

Inspect report.json or report.md for rejections, coverage and shortfalls. Review puzzles.json against games.json (space-separated UCI moves keyed by FEN). Compare the before and after boards, the appeal of proposed moves, distractors, density and the explanations. Exclude weak examples from both files in a **copy** of the batch and stage that copy in a new directory. Record any exclusions with the run parameters. Staging ignores the generator's report, screens against the current bank and other additions, then runs the existing chess.js verifier on every addition. If verification fails investigate the reported position first. A successful stage does not edit the checkout.

With a clean checkout, after review and staging, incorporate the combined files and inspect the diff. The originals come first, unchanged. Do not copy a stale stage after another bank change.

```sh
node_modules/.bin/prettier --write "$work/staged/puzzles.js"
cp "$work/staged/puzzles.js" "$work/staged/games.json" .
git diff --stat
npm test
```

## Search and evidence

The seed, Python version, pinned package, input snapshot, search code, quotas and game cap determine output. Opening play favours central pawns and minor-piece development (14 plies). Other games favour exchanges then quiet play and checks (115 plies). Search stops on quota completion or budget exhaustion. Count one attempt per eligible board inspected, including full quotas. At most one proposal is exported per game. Capture comparisons need actual recaptures. Mates favour clear queen/rook finishes. Proposed moves require an incentive, such as a passed pawn, attack, development or escaping an attack. Opening slots reserve space for abandoned guards and opened lines.

The generator screens exact board placements, file reflections, colour-swapped rank reflections and variants differing by one relocated piece or fewer (at most two changed piece-square pairs). It also caps identical answer sets with the same mode and proposed move at two. These are diversity heuristics, not chess proofs. Some patterns intentionally recur. Simulated play can produce artificial positions. The reports measure coverage, not human difficulty or engine evaluation. Only the separate JavaScript replay establishes the exercise contract.

Phase 1 pilot on the original 80 with the commands above used 32 games and examined 902 eligible boards. All eight additions (one per mode and colour) passed independent replay. The pilot exercises both an unsafe central pawn push and opening a diagonal while making room for a bishop. CI repeats this small search against the current bank, so counts can change as the exclusion list grows.

## Reproduce the 320 additions for issue #11

Use the Python environment above and this revision of the tools. The first 80 records are the unmodified exclusion list. The report covers the additions, while `npm run validate` checks the combined bank. Reproducing an existing batch does not require staging it again. Staging would reject it as already present.

```sh
node tools/batch.js snapshot "$work/base80.json" 80
python3 -B tools/generate.py --base "$work/base80.json" --targets tools/expansion.json \
  --seed 811 --max-games 15000 --out "$work/reproduction"
cmp tools/report.json "$work/reproduction/report.json"
cmp tools/report.md "$work/reproduction/report.md"
node --input-type=module - "$work/reproduction" <<'JS'
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import bank from "./puzzles.js";
import games from "./games.json" with { type: "json" };
const read = file => JSON.parse(readFileSync(process.argv[2] + "/" + file));
const additions = bank.slice(80, 400);
assert.deepEqual(read("puzzles.json"), additions);
assert.deepEqual(read("games.json"), Object.fromEntries(additions.map(p => [p.fen, games[p.fen]])));
JS
npm run validate
```

The [report](report.md) and [JSON](report.json) record 6,174 simulated games and no shortfalls. All 320 additions passed chess.js staging. An earlier run failed independent validation on two knights described as developing from the wrong home rank. We fixed the generator and regenerated. Search now also avoids proposing a piece directly to an enemy king, limits identical proposal/cause pairs to three, reserves guard and line examples on busy boards as well as openings, and saves half the busy capture slots for smaller boards. Two pairs in the original 80 are close under the one-piece reflection heuristic. Both pairs were retained. No addition matches another board under that screen.

### Sample review

One-based positions in the combined bank show the trade-offs behind the quotas.

- 81 and 86 offer two possible captures. In 86 White can take the bishop on c5 for free. Taking the knight on f6 allows either the queen or g-pawn to recapture.
- 137 and 230 ask the learner to spot a pawn attacking a knight and a rook attacking a pawn respectively. The board density changes while the question stays the same.
- 146 and 220 use a rook entering the back rank from different directions. In 220 the bishop on g4 covers h3 and the other rook covers the second rank.
- 84 clears g7 for a bishop but exposes the h8 rook along the b2 diagonal. In 88 the tempting central pawn push abandons d4 to either a bishop or a knight. In 194 a knight attacks a rook on a2 but can be taken by the c3 pawn. These represent all three causes.

This is a sample review. The one-reply screen cannot establish how often humans reach these boards. Sparse examples especially can look artificial. The mate search favours rook and queen finishes and the opening search favours central pawn play. A motif labels the first answer's piece and choice type, or a proposed move's cause and plan. Other correct alternatives are still independently checked and playable.

## Reproduce Find the fork

Use the pinned environment above. The first 400 records form the exclusion list. The smoke configuration now includes one fork per colour alongside the eight earlier targets.

```sh
node tools/batch.js snapshot "$work/base400.json" 400
python3 -B tools/generate.py --base "$work/base400.json" --targets tools/forks.json \
  --seed 21 --max-games 6000 --out "$work/forks"
cmp tools/fork-report.json "$work/forks/report.json"
node --input-type=module - "$work/forks" <<'JS'
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import bank from "./puzzles.js";
import games from "./games.json" with { type: "json" };
const read = file => JSON.parse(readFileSync(process.argv[2] + "/" + file));
const additions = bank.slice(400, 440);
assert.deepEqual(read("puzzles.json"), additions);
assert.deepEqual(read("games.json"), Object.fromEntries(additions.map(p => [p.fen, games[p.fen]])));
JS
npm run validate
```

When only fork quotas remain, simulated games run up to 180 plies. Exchanges favour keeping one side’s last knight and an opposing heavy piece. In 65% of games the search tries to retain the queen specifically. Quiet play becomes more frequent on sparse boards. Either side can supply a candidate. The existing duplicate and reflection filters still apply.

The generator uses python-chess. Independent staging uses chess.js to replay from the initial position, reject starting checks and special moves and enumerate all legal moves. Starting captures and mate in one disqualify a board. The moved knight itself must attack the king and one opposing queen or rook. To keep the lesson clear, discard a board if any such apparent legal fork attacks multiple heavy targets or fails the following tests.

- At least one evasion must exist. No evasion may capture, countercheck or end the game.
- After every evasion the same knight must have a legal capture of the original target on its original square. A geometric attack alone is insufficient.
- After that capture the game must remain live with no immediate opposing capture, promotion, check or mate. This includes recaptures. Longer tactics and eventual results are outside this screen.
- The complete solution set, target identity, explanation and example reply/capture must agree with the enumerated lines. Python stores the first reply in coordinate order. The lesson labels it as one possibility.

The [report](fork-report.md) and [JSON](fork-report.json) record 743 simulated games and 45,366 inspected boards. All 40 additions passed staging with no manual exclusions. Each colour has four warmups, eight intermediate and eight busy boards. All tiers include both targets. There are 15 queen and 25 rook forks, with 5–15 pieces on the board. The 40 solutions admit 204 evasions (3–7 each). Each published position has one solution. Tests also use a constructed two-knight alternative fixture outside the bank.

For example, in record 401 White plays Nd6–e8+, checking the king on f6 and threatening the rook on c7. In 402 Black plays Nd5–c3+, checking the king on d1 and threatening the queen on e4. Simulated exchanges can produce unusual material distributions. These counts measure coverage, not human difficulty.
