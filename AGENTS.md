# AGENTS.md

## Rule #1 — Chess correctness is non-negotiable
- Correctness takes priority over features, visual polish, delivery speed and puzzle quantity. A misleading puzzle or wrong answer is a release-blocking defect.
- Use an established chess rules library to verify legal positions, moves, captures, checkmate and stalemate. Never trust AI-generated answers or FEN parsing alone.
- Every puzzle must have documented legal provenance and pass automated validation that independently enumerates all qualifying answers, including valid alternatives, and rejects invalid, ambiguous or misleading examples under the stated exercise rules.
- Validate explanations against the actual position and the demonstrated move. Do not present a simplified tactical screen or an engine preference as proof of the objectively best move.
- Add positive and negative regression tests for new puzzle types and rule changes, including illegal moves, pins, checks, recaptures, multiple solutions and stalemate where relevant. Check the UI's piece identity, colour, board orientation, turn, feedback and demonstrated move against the verified puzzle data.
- Run the full puzzle validator, unit tests and browser tests before opening a PR; require passing CI before recommending a merge. Report what was actually tested, including any visual/device testing limitations. If correctness is uncertain, investigate or omit the puzzle rather than guess.

## Product principles
- Train the player, not test the player.
- Keep it beginner-friendly and encouraging.
- Design for mobile first.
- Keep the experience free and simple.
- Avoid unnecessary features and complexity.

## Technical principles
- Support static hosting on GitHub Pages.
- Avoid backends and external services unless necessary.
- Use established libraries for chess rules.
- Never rely on AI-generated chess answers without programmatic validation.

## Development workflow
- Treat GitHub issues as the specification.
- Keep changes within the agreed scope.
- Add automated tests for new functionality.
- Run all tests before opening a PR.
- Document assumptions and limitations.
- Do not merge PRs without approval.
