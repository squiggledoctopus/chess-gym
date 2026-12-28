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
