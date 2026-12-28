# Chess Gym architecture

Chess Gym is a static site served from GitHub Pages. **Offline tools verify the chess. The session runs the lesson. The browser presents it.** This lets us change the interface without rewriting how answers are judged, and test a full round in Node without a browser.

```mermaid
flowchart TD
    G["Generate candidates and legal histories"] --> V["Independent chess.js checks and human review"]
    V -->|Approved exercises| P["puzzles.js"]
    V -->|Replay evidence| H["games.json · offline only"]
    P -->|Bank supplied at startup| S["session.js · one practice session"]
    S -->|Sample rounds and match answers| T["trainer.js · pure helpers"]
    U["app.js · browser UI"] -->|Actions| S
    S -->|Snapshot| U
```

## During practice

[app.js](app.js) opens on the workout menu. The colour selector holds the preference for this visit. Choosing a card creates a session with the verified bank, mode and colour. The UI displays the session’s current exercise, including the underlying exercise in Mixed. Blunder check maps to `consequence`.

The browser owns screen visibility, scroll and keyboard focus. On phones the board and coaching text scroll above a separate row of actions. Leaving via Workouts discards the session without calling `next()`. At completion, Another workout calls `anotherWorkout()` on the same session. Choose a different workout returns to the menu and releases the session.

The session keeps progress in memory. Reloading starts fresh. Training needs no backend, build step or runtime chess library. The optional analytics beacon can fail without interrupting play.

| Responsibility | Where it lives |
| --- | --- |
| Translate clicks, taps and keyboard input into actions. Render snapshots and manage focus, labels and announcements. | [app.js](app.js), [index.html](index.html), [style.css](style.css), [pieces.js](pieces.js) |
| Own settings, the round queue, progress, board, selection, previews and feedback. Keep answer handling private. | [session.js](session.js) |
| Sample a progressive round, match an input to a stored answer, read the starting position and describe the intention behind a proposal. | [trainer.js](trainer.js) |
| Supply starting positions, all accepted moves and their explanations, plus exercise-specific facts such as recaptures and proposed moves. | [puzzles.js](puzzles.js) |

The UI sends an action, then reads a detached `snapshot()`. A snapshot can be rendered repeatedly without advancing the lesson. The learner’s `side` determines board orientation. The separate `turn` tells us who moves next. In Spot the danger, those colours are opposite.

### Follow one move

In a [tested capture exercise](session.test.js), White’s queen on g5 can take either of two pawns.

1. The learner taps g5, then g6. The browser calls `select("g5")` and `select("g6")`.
2. The session checks the verified answers and finds a recorded recapture for this attempt. Black’s king on f7 could take the queen on g6. The session returns `recapture` feedback in the snapshot and leaves the board and selection intact.
3. The learner taps g3. The move `g5g3` matches a verified answer. The session updates the board, enters `solved` and supplies the explanation. The UI renders the result.

**Show answer** uses the first verified move and enters `revealed`. Both completed phases ignore ordinary square selections. Hint, Retry and the proposal comparison controls can reopen a puzzle. The [session API](README.md#training-session-api) documents each action and includes a runnable headless round.

## Workout lifecycle

One sampled round is one workout. The session tracks completed exercise indices in a private set. Solving and Show answer both reach the same verified demonstration and add the current index. Retries, hints and preview changes rebuild exercise state while preserving that set. Reading a snapshot or skipping ahead adds nothing.

The position in the workout (`progress.current`) and completed practice (`reps`) are independent. Advancing from exercise ten enters `complete` and leaves the count available for the summary. The browser renders that count and manages focus. Starting another workout or changing settings samples a fresh round and clears the set. There is no persistent history or accuracy score.

## Before a puzzle reaches the browser

1. [The offline pipeline](tools/README.md) searches simulated games with a seed, quotas and a search budget. It exports candidates, move histories and a quality report. Review the teaching idea as well as the numbers. A legal move can still make a poor lesson.
2. [Staging](tools/batch.js) screens additions against the bank and each other for duplicates and close variants. [rules.js](rules.js) and [move-rules.js](move-rules.js) use chess.js to replay histories, enumerate legal answers and check explanation facts independently of the Python generator. For instance, a knight described as developing from home must start on its own colour’s original knight square.
3. After review, incorporate the staged exercises and their [histories](games.json) together. [validate.js](validate.js) rechecks the combined bank and enforces coverage by mode, colour, tier and cause. CI repeats validation. During practice, the browser loads `puzzles.js` and leaves `games.json` offline.

The validator establishes correctness under the [exercise rules](README.md#puzzle-bank). Its short tactical checks cannot establish best play several moves later.

## Where to make the next change

| Change | Starting point | Check |
| --- | --- | --- |
| Layout, pieces, input or accessibility | Browser UI and artwork | [Browser tests](trainer.spec.js) |
| Hints, retries or workout participation | Session transitions and the shared demonstration path. | [Headless tests](session.test.js) |
| Round balance or future adaptive practice | The sampler in `trainer.js`. A future session could pass in selection criteria based on earlier attempts. | [Seeded round tests](rules.test.js) and headless tests |
| New exercise rule or teaching claim | Define the independent checks and negative fixtures before generating content. | [Rule tests](rules.test.js), [pipeline smoke test](tools/smoke.test.js) and full validation |

For setup and test commands see [Verify](README.md#verify). For repository working rules see [AGENTS.md](AGENTS.md).
