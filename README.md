# Chess Gym

A free Squiggledoctopus practice board for beginners. Start with Chess Foundations or pick Spot the capture, Spot the danger, Checkmate in one, Blunder check, Find the fork or Mixed workout. Choose a piece and destination, or just the endangered piece when the opponent moves next. Use taps, clicks or arrow keys with Enter/Space. Retry restores the board. Hint gives a clue and Show answer plays one solution.

See [Architecture](ARCHITECTURE.md) for the module map, a worked example and guidance on where to make changes.

## Workouts

The interface follows your device’s light or dark setting. Board colours stay consistent so you can recognise light squares, dark squares and both sides’ pieces.

Choose **White**, **Black** or **Both** on the menu, then tap a workout to start. White is the default. **Workouts** takes you back to the menu and discards the unfinished workout. Your colour choice lasts for this visit. Browser Back returns one screen at a time, so a Foundations lesson leads back to the lesson list and then the main menu. Forward opens a fresh workout. The in-app **Workouts** button goes straight to the main menu.

Workouts have ten exercises except for the four-step setup lesson. **Solving an exercise or choosing Show answer earns one rep.** Mistakes, hints and retries are welcome. They never reduce credit, and revisiting an exercise never adds a second rep. You can skip any exercise with Next exercise. A hint or an unanswered skip on its own earns no rep.

Take as long as you like on the last exercise. Choose **Finish workout** to see how many reps you practised. **Another workout** starts a fresh round with the same settings. **Choose a different workout** returns to the menu with your colour preference intact. Progress lives only in memory.

On phones, the action buttons sit below a scrollable board and instructions. On short screens or with enlarged text, scroll that area to review the full position and feedback. On wider screens the instructions sit beside the board. Blunder check is the display name for the existing `consequence` exercise.

[Menu](docs/journey/390menu.png) · [Blunder check](docs/journey/390before.png) · [Try again](docs/journey/390wrong.png) · [Solution](docs/journey/390right.png) · [Summary](docs/journey/390done.png) · [Desktop](docs/journey/1280reply.png)

## Run locally

From the repository root run `python3 -m http.server 3000 --bind 127.0.0.1` and visit the root on port 3000. No build is required. GitHub Pages can serve this directory at `/chess-gym/`. The page uses relative paths, original inline SVG chess pieces and a local copy of the Squiggledoctopus avatar. The optional Cloudflare Web Analytics beacon uses the public configuration from the Squiggledoctopus homepage. Training uses only local files and works if the beacon is blocked. Reloading still needs the static site.

After changing browser JavaScript or CSS, run `npm run assets` and commit the updated `index.html`. This gives changed files new URLs so browsers can reuse unchanged assets. GitHub Pages or a browser can still serve cached HTML for a while after deployment. A reload can help if an update is missing.

## Verify

Use Node.js 24, npm and Python 3. Keep the checkout directory named `chess-gym` so the Playwright server exercises the Pages path.

```sh
npm ci
npm run validate
npx playwright install --with-deps chromium
npm test
```

With Chromium already installed, skip the browser installation and run `CHROMIUM_PATH=/usr/bin/chromium npm test` with its actual path. The full suite validates the bank, runs Node tests and checks touch, mouse and keyboard interaction in Chromium at 320, 390 and 1280 CSS pixels. CI repeats this on pushes and pull requests.

### Visual checks for issue #3

In Chromium at 320px and 1280px, I compared both colours of all six piece types on light and dark squares. White pieces have a white interior and outlined base. Black pieces have a solid base with a contrasting band. I also checked the Black-to-move capture with the white king on e5 at 320px. No physical Android device was available. Playwright blocks analytics and compares rendered boards and demonstrated moves with chess.js across full Mixed rounds.

### King artwork for issue #5

In Chromium at 320px, 390px and 1280px, I compared White and Black kings side by side with queens on both square colours. Both kings share a wide cross above the crown, with a white inset on Black. The queens have pointed crowns. No physical phone was available.

## Chess Foundations

Open **Chess Foundations** to choose either lesson. You can go straight to any tactical workout instead. Both lessons use the selected colour. **Both** alternates the view each step, starting on a random side.

- **Know your board** asks you to find five squares, then name five highlighted squares using File, Rank and Check. Every round includes a corner and a central square. Guides disappear for the last three prompts. Hint restores them. Accessible square labels remain available throughout.
- **Set up the board** takes four steps. Tap the light near-right corner, place queens and kings, complete the back ranks, then fill four pawn gaps. Tap a square for the piece shown. Identical pieces can go in either matching space. Each completed step earns one rep, regardless of how many pieces it contains. The last solution is a full starting board you can copy before finishing.

Setup uses a fixed sequence of independent templates so you can skip a step without carrying errors forward. These lessons teach coordinates and placement. They have no legal moves or game histories. See [generation and validation](ARCHITECTURE.md#foundations).

## Training session API

`session.js` owns the current round, board, selection, comparison, feedback and progression. It calls `trainer.js` for sampling and matching answers against the verified data in `puzzles.js`. Offline generation and independent chess.js verification stay outside the runtime. Exercise definitions supply coaching and input behaviour. Tactical sessions expect a verified bank with enough puzzles for the requested settings.

`app.js` connects controls to session actions and renders snapshots. It owns keyboard focus, accessible labels, titles and status styling. HTML, CSS and `pieces.js` supply the layout and artwork. A new UI can use the same actions and render its own view without keeping a second queue or deciding which moves are correct.

Run a complete round in Node from the repository root with no browser or DOM shim.

```sh
node --input-type=module <<'JS'
import bank from "./puzzles.js";
import { createSession } from "./session.js";

const session = createSession(bank, { mode: "mixed", colour: "both", random: () => 0 });
for (let i = 0; i < session.snapshot().progress.total; i++) {
  session.showAnswer();
  const { progress, exercise, feedback } = session.snapshot();
  console.log(progress.current, exercise, feedback.move, feedback.explanation);
  session.next();
}
JS
```

`createSession(bank, options)` copies the bank and starts puzzle one. Options default to `mode: "capture"`, `colour: "w"` and `random: Math.random`. The optional `registry` defaults to the [workout catalog](workouts.js). The session’s `mode` selects a workout, while a puzzle’s `mode` identifies an exercise. See [adding an exercise](ARCHITECTURE.md#adding-an-exercise) for membership and menu configuration. Supply a function returning numbers in [0, 1) for deterministic practice or tests. The example always picks the first available index. Run `node --test session.test.js` to play seeded rounds and check the boards against chess.js.

| Action | Behaviour |
| --- | --- |
| `configure({ mode, colour })` | Start a new round. Omitted settings keep their values. Modes are `coordinates`, `setup`, `capture`, `danger`, `mate`, `consequence`, `fork` and `mixed`. Colours are `w`, `b` and `both`. |
| `select("e4")` | Locate a square, place a setup piece, choose a piece or destination, or identify an endangered piece. Only a matching answer can solve the puzzle. |
| `nameSquare("e4")` | Submit a file and rank together during a naming prompt. |
| `preview("before")` / `preview("after")` | Compare a proposed move. Choose the endangered square in After. Ignored for other exercises. |
| `hint()` | Give a clue. Foundations keeps partial placements and restores guides. Tactical hints reopen the starting position or After. |
| `showAnswer()` | Reveal the target, complete the current setup step or demonstrate the first verified move. |
| `example()` | After a fork, step through a possible reply, the capture and back to the fork. The snapshot’s `example` supplies the step index, highlighted targets and button text. No extra reps. |
| `retry()` | Restart the current puzzle without advancing. |
| `next()` | Advance even if unanswered. On the last exercise, enter the summary phase. |
| `anotherWorkout()` | Reset reps and sample a new workout with the current settings. |

Call `snapshot()` initially and after an action. It returns a detached copy. `settings` and `progress.current` (one-based) / `progress.total` describe the round. `exercise`, learner `side` and starting `fen` identify the puzzle even in Mixed. `board` maps squares to FEN symbols or `.` for empty. `order` runs from the top left to the bottom right in the learner’s orientation. `turn` is the side to move, or `null` after a demonstration. `highlight.from` and `highlight.to` can indicate a proposal, hint or demonstration even when no piece is `selected`.

Foundations snapshots use `interaction` (`locate`, `name`, `orient` or `place`), `guides` and, for placement, `piece` and `placed`. Their `turn` is null and `fen` is undefined.

During an exercise, `phase` is `play`, `before`, `after`, `solved` or `revealed`. Ordinary selections stop at either completed phase. As in the original UI, Hint and the comparison controls can reopen a completed exercise. The `prompt` and `feedback.text` contain the existing learner copy. `feedback.kind` distinguishes instruction, selection, wrong answer (`wrong`), recapture, hint, solved and revealed. Recaptures include the attempted `move` and a legal `reply`. Completed tactical attempts include the demonstrated `move` and its verified `explanation`.

The snapshot’s `reps` counts distinct exercises solved or revealed in this workout. At `phase: "complete"`, read `reps`, `settings` and `progress` for the summary. Board, prompt and feedback are absent. Only `anotherWorkout()` and `configure()` can leave the summary.

## Puzzle bank

The bank contains **440 verified puzzles** from simulated games and hand-crafted lines. Mixed still draws from the original four modes, each with 50 positions for White and 50 for Black. All 400 puzzles and histories are preserved. Find the fork has 20 positions per colour and its own card.

Every tactical round has **10 distinct puzzles**. White is the default. Choose Black to keep Black at the bottom, or Both to alternate colours five times each, starting with a random colour. In danger exercises the opponent moves next. Starting any workout samples a fresh round. Reloading a workout starts it over. Puzzles can recur between rounds. There is no saved progress or adaptive selection.

- **Mixed** starts with one warmup per mode, adds an intermediate exercise from two randomly chosen modes and ends with a busier example per mode. Each mode appears two or three times. The final proposed move can come from an opening.
- **Spot the danger**, **Find the fork** and **Checkmate in one** draw two boards with up to five pieces, four with six or seven and four with eight or more.
- **Blunder check** draws one sparse, two intermediate and two busier examples, then five full opening boards. Every standalone round covers all three causes. The sampler prefers different proposed moves when possible.
- **Spot the capture** follows the three stages below. Mixed keeps their order with fewer examples.

1. Two warmups offer one legal capture each.
2. Four choices on boards with fewer than eight pieces ask you to compare targets.
3. Four busier choices use at least eight pieces.

Every choice offers at least one free capture and at least one legal capture the opponent can take back. Try a defended target to see which piece could take yours back. A trade can be a good chess move even though it fails this exercise. All qualifying free captures count.

### Find the fork

A fork attacks two or more pieces with one piece. Choose a knight and a square where it checks the king and attacks a queen or rook. The opponent must answer the check, which makes it hard to save both pieces. In these exercises the knight can legally take the target after every reply.

Solving or revealing highlights both threats. **Show one possible reply** moves the king. **Show the knight capture** completes the example. **See the fork again** returns to the checking move. You can advance at any time.

The [fork report](tools/fork-report.md) covers 40 simulated positions. The [screening rules](tools/README.md#reproduce-find-the-fork) exclude immediate tactical distractions. Other moves may be strategically sound. The exercise makes no claim about best play or the eventual game result.

### Producing and validating puzzles

Follow the [offline pipeline guide](tools/README.md) to install the pinned Python dependency, take a bank snapshot, generate into a new directory, review the reports and stage a verified batch. It includes the exact commands to reproduce the expansion. See the [quality report](tools/report.md) or [JSON](tools/report.json) for coverage, density and rejection counts. CI runs both the complete bank validator and a bounded deterministic pipeline test. The browser only needs the static exercise data. Generation and legal history replay run offline.

The following fields appear in `puzzles.js`.

- `mode` — `capture`, `danger`, `mate`, `fork` or `consequence`.
- `side` — learner colour (`w` or `b`), always at the bottom.
- `fen` — full position, including the opponent's turn for danger.
- `answers` — every accepted move in coordinate notation (e.g. `h5g6`) mapped to its explanation. Danger matches the destination. Mate accepts every mating move.

Capture records also include a validated `tier` (`warmup`, `choice` or `busy`) and `recaptures`. This map pairs each non-free capture with every legal immediate recapture on its destination, sorted by coordinate notation. The board uses the first verified reply and the original position to name the defender and both squares. The validator rejects distractors with only a pinned or otherwise illegal reply.

Add the corresponding space-separated move history from the standard starting position to `games.json`, keyed by FEN. Run validation before publishing. The browser uses the verified answers and replies without loading the game histories.

The validator uses [chess.js](https://github.com/jhlywa/chess.js) 1.4.0 from npm (BSD-2-Clause, development only). It replays each game, checks the exact FEN, turn, distinct board, mode and nonterminal state, then independently computes legal solutions and verifies the explanation text against each move. The bank excludes starting checks and positions offering immediate promotions, castling or en passant.

A free capture takes an undefended piece with no legal immediate recapture on that square. Even pinned defenders count as guards here. Danger positions still require exactly one legal capture. Neither capture nor danger allows a mate in one for the mover. Each free capture must leave play ongoing, without giving check or allowing any immediate capture, promotion or check (including mate). This short screen cannot guarantee best play or rule out deeper tactics. Mate puzzles require actual checkmate and exclude stalemate.

## Blunder check

Predict what might go wrong with the highlighted move. Tap **After** to see it played, then choose the friendly piece the opponent can take for free. **Before** and **After** compare the positions without advancing the round. Hint opens the preview with a clue. Show answer demonstrates a reply, and Retry restores the original position.

Each colour has 25 lighter positions and 25 openings with all 32 pieces on the board. The opening examples use familiar ideas such as chasing a knight with a pawn or clearing a square to develop a bishop. These practice lines include simulated play and can look artificial, especially on sparse boards. No player ratings or claims about how frequently beginners play these moves are implied.

Before showing the move, the trainer describes its purpose using the record’s `plan`. The validator checks that an `attack` newly targets the named enemy pieces (two for a fork), a `bishop` plan clears a square for the bishop on its starting square, a `centre` plan puts pawns on both central files at the fourth rank from the learner’s side, and a `passed` pawn has no opposing pawns ahead on its own or adjacent files. It also checks that a knight develops from its own home square (`develop`), a knight controls more squares by moving to the centre (`centralise`), or an attacked bishop or knight moves out of attack (`escape`). A real incentive can coexist with a tactical mistake.

The records use `mode: "consequence"`, with the usual learner `side`, starting `fen` and replay in `games.json`. The quiet coordinate move is `proposal`, and `after` is the exact resulting FEN with the opponent to move. The keys of `answers` are all qualifying opponent replies. Tapping the destination selects the first matching demonstration. Multiple attackers can sometimes take the same target.

The validator derives the `cause` for each legal reply and compares the stored teaching text against the verified moves.

- `unsafe` — the moved piece lands on an unguarded square under attack.
- `guard` — the attacker already targeted another piece. Its sole guard moved away. The validator rejects a pinned guard.
- `line` — a previously unattacked piece becomes exposed to a rook, bishop or queen. Removing only the blocker from a copy of the starting board must reveal the same attacker.

These comparisons use starting-board geometry without switching turns. The validator replays the proposal before enumerating actual opponent moves. It rejects pre-existing unguarded attacks, competing initial captures, missed immediate mates, checks, terminal positions and forcing replies. All available captures after the proposal must meet the free-capture rule and share one clear target. Each demonstration passes the same immediate counter-tactic screen as Spot the capture. This drill teaches a one-reply safety check. It cannot evaluate longer combinations, compensation for sacrifices or the best alternative move.

## Local performance check for issue #11

Compared with the 80-puzzle version at `688dc76`, the gzipped puzzle module grew from 4,042 to 16,671 bytes. The browser made the same requests, with no histories, chess library or generator loaded. In a 390 × 850 Chromium viewport on loopback with analytics blocked, median DOMContentLoaded was 185.5 ms before and 135 ms after across 11 navigations each. The median time per synchronous Mixed reset, measured in groups of 20 per navigation, went from 1.88 ms to 2.50 ms. Load timings vary and exclude real network and physical phone conditions.
