# Chess Gym

A free Squiggledoctopus practice board for beginners. Pick Spot the capture, Spot the danger, Checkmate in one, What’s wrong with this move? or Mixed. Choose a piece and destination, or just the endangered piece when the opponent moves next. Use taps, clicks or arrow keys with Enter/Space. Retry restores the board. Hint gives a clue and Show answer plays one solution.

## Run locally

From the repository root run `python3 -m http.server 3000 --bind 127.0.0.1` and visit the root on port 3000. No build is required. GitHub Pages can serve this directory at `/chess-gym/`. The page uses relative paths, original inline SVG chess pieces and an original octopus mark. The optional Cloudflare Web Analytics beacon uses the public configuration from the Squiggledoctopus homepage. Training uses only local files and works if the beacon is blocked. Reloading still needs the static site.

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

## Puzzle bank

The 80 original positions come from simulated legal games and hand-crafted opening lines, verified offline. Each mode has 10 positions per learner colour. Practice starts with White. Choose Play Black to keep Black at the bottom, or Both to allow the board to rotate between puzzles. Mixed combines exercise types while respecting this preference. Changing either selector starts a fresh round. One colour gives 10 puzzles per exercise or 40 in Mixed. Both doubles those counts. In danger exercises the opponent moves next. Positions shuffle without replacement within each tier. Danger, mate and Mixed group these exercises by piece count (up to five, six to seven, then eight or more). The standalone proposed-move exercise saves full opening boards for the final tier. Progress resets on reload.

Spot the capture progresses in three stages per colour, including when interleaved with other exercises in Mixed.

1. Two warmups offer one legal capture each.
2. Four choices on boards with fewer than eight pieces ask you to compare targets.
3. Four busier choices use at least eight pieces.

Every choice offers at least one free capture and at least one legal capture the opponent can take back. Try a defended target to see which piece could take yours back. A trade can be a good chess move even though it fails this exercise. All qualifying free captures count.

Each record in `puzzles.js` contains:

- `mode` — `capture`, `danger` `mate` or `consequence`.
- `side` — learner colour (`w` or `b`), always at the bottom.
- `fen` — full position, including the opponent's turn for danger.
- `answers` — every accepted move in coordinate notation (e.g. `h5g6`) mapped to its explanation. Danger matches the destination. Mate accepts every mating move.

Capture records also include a validated `tier` (`warmup`, `choice` or `busy`) and `recaptures`. This map pairs each non-free capture with every legal immediate recapture on its destination, sorted by coordinate notation. The board uses the first verified reply and the original position to name the defender and both squares. The validator rejects distractors with only a pinned or otherwise illegal reply.

Add the corresponding space-separated move history from the standard starting position to `games.json`, keyed by FEN. Run validation before publishing. The browser uses the verified answers and replies without loading the game histories.

The validator uses [chess.js](https://github.com/jhlywa/chess.js) 1.4.0 from npm (BSD-2-Clause, development only). It replays each game, checks the exact FEN, turn, distinct board, mode and nonterminal state, then independently computes legal solutions and verifies the explanation text against each move. The bank excludes starting checks and positions offering immediate promotions, castling or en passant.

A free capture takes an undefended piece with no legal immediate recapture on that square. Even pinned defenders count as guards here. Danger positions still require exactly one legal capture. Neither capture nor danger allows a mate in one for the mover. Each free capture must leave play ongoing, without giving check or allowing any immediate capture, promotion or check (including mate). This short screen cannot guarantee best play or rule out deeper tactics. Mate puzzles require actual checkmate and exclude stalemate.

## What’s wrong with this move?

Predict what might go wrong with the highlighted move. Tap **After** to see it played, then choose the friendly piece the opponent can take for free. **Before** and **After** compare the positions without advancing the round. Hint opens the preview with a clue. Show answer demonstrates a reply, and Retry restores the original position.

Each colour has five lighter positions followed by five opening positions with all 32 pieces on the board. The opening examples use familiar ideas such as chasing a knight with a pawn or clearing a square to develop a bishop. These are curated practice lines. No player ratings or claims about how frequently beginners play these moves are implied.

Before showing the move, the trainer describes its purpose using the record’s `plan`. The validator checks that an `attack` newly targets the named enemy pieces (two for a fork), a `bishop` plan clears a square for the bishop on its starting square, a `centre` plan puts pawns on both central files at the fourth rank from the learner’s side, and a `passed` pawn has no opposing pawns ahead on its own or adjacent files. A real incentive can coexist with a tactical mistake.

The records use `mode: "consequence"`, with the usual learner `side`, starting `fen` and replay in `games.json`. The quiet coordinate move is `proposal`, and `after` is the exact resulting FEN with the opponent to move. The keys of `answers` are all qualifying opponent replies. Tapping the destination selects the first matching demonstration. Three examples have two attackers that can take the same target.

The validator derives the `cause` for each legal reply and compares the stored teaching text against the verified moves.

- `unsafe` — the moved piece lands on an unguarded square under attack.
- `guard` — the attacker already targeted another piece. Its sole guard moved away. The validator rejects a pinned guard.
- `line` — a previously unattacked piece becomes exposed to a rook, bishop or queen. Removing only the blocker from a copy of the starting board must reveal the same attacker.

These comparisons use starting-board geometry without switching turns. The validator replays the proposal before enumerating actual opponent moves. It rejects pre-existing unguarded attacks, competing initial captures, missed immediate mates, checks, terminal positions and forcing replies. All available captures after the proposal must meet the free-capture rule and share one clear target. Each demonstration passes the same immediate counter-tactic screen as Spot the capture. This drill teaches a one-reply safety check. It cannot evaluate longer combinations, compensation for sacrifices or the best alternative move.
