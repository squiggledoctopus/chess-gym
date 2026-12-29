# AGENTS.md

## Rule #1 — Chess correctness is non-negotiable
- Correctness takes priority over features, visual polish, delivery speed and puzzle quantity. A misleading puzzle or wrong answer is a release-blocking defect.
- Use an established chess rules library to verify legal positions, moves, captures, checkmate and stalemate. Never trust AI-generated answers or FEN parsing alone.
- Every puzzle must have documented legal provenance and pass automated validation that independently enumerates all qualifying answers, including valid alternatives, and rejects invalid, ambiguous or misleading examples under the stated exercise rules.
- Validate explanations against the actual position and the demonstrated move. Do not present a simplified tactical screen or an engine preference as proof of the objectively best move.
- Add positive and negative regression tests for new puzzle types and rule changes, including illegal moves, pins, checks, recaptures, multiple solutions and stalemate where relevant. Check the UI's piece identity, colour, board orientation, turn, feedback and demonstrated move against the verified puzzle data.
- Run the full puzzle validator, unit tests and browser tests before opening a PR. Require passing CI before recommending a merge. Report what was actually tested, including any visual/device testing limitations. If correctness is uncertain, investigate or omit the puzzle rather than guess.

## Product principles
- Celebrate practice and learning; hints and mistakes are part of training, not penalties.
- Train the player, not test the player.
- Keep it beginner-friendly and encouraging.
- Design for mobile first.
- Keep the experience free and simple.
- Avoid unnecessary features and complexity.

## Architecture boundaries
- Read [ARCHITECTURE.md](ARCHITECTURE.md) for the module map and worked example. Use relative paths for static hosting on GitHub Pages. Avoid unnecessary backends or external services. Training must work when analytics is blocked.
- Keep one source of training state in `session.js`. It must run in Node without the DOM, storage or network. Use the existing [session actions and snapshots](README.md#training-session-api).
- Keep `app.js` responsible for input, rendering and accessibility. Never infer a solution from the displayed board, CSS or feedback text. Keep sampling and answer matching in the pure helpers in `trainer.js`.
- Keep teaching behaviour in `exercises/`. In `workouts.js`, register exercises, choose workout members and order visible cards independently. Test exercises without standalone cards. Keep offline checks independent of teaching logic.
- Keep Foundations teaching templates separate from legal tactical positions. Validate templates, answers and feedback against independent references in `foundation-rules.js`. Derive progress from queue length.
- Follow the [offline pipeline](tools/README.md) for puzzle changes. Keep `puzzles.js` and `games.json` in sync. Keep histories, generators and chess.js out of the browser. Preserve independent validation and negative fixtures even when quotas are hard to reach.

## Development workflow
- Treat the GitHub issue as the specification when one is provided. Keep changes within scope and document assumptions and limitations.
- Add automated tests for new behaviour at the layer that owns it. Use deterministic random injection for session and sampling tests. Cover UI behaviour with Playwright, including keyboard, mobile and blocked analytics.
- After editing browser modules or CSS, run `npm run assets` and include the updated `index.html`. CI checks the generated versions.
- Before opening a PR, run `npm test` for full validation, Node tests and Playwright. Also run `node --test tools/smoke.test.js` with the pinned Python dependency. See [setup](README.md#verify) and [offline dependencies](tools/README.md#offline-production).
- Update [ARCHITECTURE.md](ARCHITECTURE.md) when responsibilities or data flow change, the README for public API or usage changes, and this file for durable working rules.
- Before committing or pushing, verify the Git author and committer use the `squiggledoctopus` identity and its GitHub noreply address. Check the commits being pushed too.
- Do not merge PRs without approval.
