# Chess Gym

A free Squiggledoctopus practice board for beginners. Pick Spot the capture, Spot the danger, Checkmate in one or Mixed. Choose a piece and destination, or just the endangered piece when the opponent moves next. Use taps, clicks or arrow keys with Enter/Space. Retry restores the board. Hint highlights the moving piece and Show answer plays one solution.

## Run locally

From the repository root run `python3 -m http.server 3000 --bind 127.0.0.1` and visit the root on port 3000. No build is required. GitHub Pages can serve this directory at `/chess-gym/`. The page uses relative paths, original inline SVG chess pieces and an original octopus mark. The optional asynchronous Cloudflare Web Analytics beacon uses the public configuration from the Squiggledoctopus homepage. Training uses only local files and works if the beacon is blocked. Reloading still needs the static site.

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

## Puzzle bank

The 60 original positions were selected from offline simulated games using the Python chess package (legal moves with a preference for captures). Each mode has 10 positions per learner colour. Practice starts with White. Choose Play Black to keep Black at the bottom, or Both to allow the board to rotate between puzzles. Mixed combines exercise types while respecting this preference. Changing either selector starts a fresh round. One colour gives 10 puzzles per exercise or 30 in Mixed. Both doubles those counts. In danger exercises the opponent moves next. Positions shuffle without replacement within tiers of up to five, six to seven, then eight or more pieces. Piece count approximates visual complexity. Progress resets on reload.

Each record in `puzzles.js` contains:

- `mode` — `capture`, `danger` or `mate`.
- `side` — learner colour (`w` or `b`), always at the bottom.
- `fen` — full position, including the opponent's turn for danger.
- `answers` — every accepted move in coordinate notation (e.g. `h5g6`) mapped to its explanation. Danger matches the destination. Mate accepts every mating move.

Add the corresponding space-separated move history from the standard starting position to `games.json`, keyed by FEN. Run validation before publishing. The browser only needs the verified answers.

The validator uses [chess.js](https://github.com/jhlywa/chess.js) 1.4.0 from npm (BSD-2-Clause, development only). It replays each game, checks the exact FEN, turn, distinct board, mode and nonterminal state, then independently computes legal solutions and verifies the explanation text against each move. The bank excludes starting checks and positions offering immediate promotions, castling or en passant.

A free capture takes an undefended piece with no legal immediate recapture on that square. Even pinned defenders count as guards here. To keep examples clear, capture and danger positions have just one legal capture and no mate in one for the mover. The capture must leave play ongoing, without giving check or allowing any immediate capture, promotion or check (including mate). This short screen cannot guarantee best play or rule out deeper tactics. Mate puzzles require actual checkmate and exclude stalemate.
