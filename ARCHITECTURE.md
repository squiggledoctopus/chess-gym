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
    U -->|Cards and names| C["workouts.js · catalog"]
    S --> C
    T --> C
    T -->|Generate teaching templates| F["exercises/foundations.js"]
    C --> E["exercises/ · teaching rules"]
```

## Adding an exercise

[workouts.js](workouts.js) separates three decisions. Register a definition in `exercises` to make its ID available. Add that ID to the `members` of any workouts that should draw it, including Mixed. List **workout IDs** in `menu` in display order. Registration alone changes neither sampling nor the menu. A hidden workout can still be started by ID.

For example, this plan in `workouts` reuses two existing exercises. Add `"safety"` to `menu` to show one combined card. Removing either individual card leaves this plan intact.

```js
{
  id: "safety",
  name: "Keep your pieces safe",
  members: ["danger", "consequence"],
  icon: "danger",
  benefit: "Spot threats before and after a move.",
}
```

For a tactical exercise, follow these steps. For a teaching template see [Foundations](#foundations).

1. Define the chess rule and negative fixtures in [rules.test.js](rules.test.js). Implement independent solution enumeration and move checks in [rules.js](rules.js). Keep legal analysis offline. [board.js](board.js) supplies neutral square and piece names.
2. Follow [mate.js](exercises/mate.js) for move input or [danger.js](exercises/danger.js) for square input. Supply a stable ID matching the bank’s `mode`, name, prompt, tip, tier function and wrong-answer feedback. [consequence.js](exercises/consequence.js) shows proposal previews and custom hints. Both inputs accept a single answer. An optional `example` capability can demonstrate further verified moves.
3. Register the definition, choose memberships and optionally add a standalone plan. Visible plans need a benefit and an icon supported by [app.js](app.js). Exercise titles come from definitions even when no corresponding card exists.
4. Extend the [offline generator](tools/README.md), search targets and [smoke configuration](tools/smoke.json) for both colours. Add coverage floors in [validate.js](validate.js) and verify tier agreement against independent checks. Review generated content and histories together.
5. Exercise the new rule in headless sessions and browser tests. [catalog.test.js](catalog.test.js) shows how to inject a test catalog and check membership independently of visibility. Run the [full checks](README.md#verify).

A single-member tactical plan uses two warmups, four choices and four busy positions unless its definition supplies a ten-slot progression. With two to five members, each gets a warmup and a final challenge. Shuffled passes fill intervening choice slots. Larger groups cycle through a shuffled list using the standard tier counts. Above ten members only ten appear per round. Each slot needs a fresh matching position for its assigned colour.

## Example continuations

[Find the fork](exercises/fork.js) uses ordinary move input, the standard density tiers and a standalone workout. The original Mixed membership stays explicit. [fork-rules.js](fork-rules.js) independently enumerates legal knight forks, every check evasion and the subsequent capture using chess.js. Each accepted answer has a matching `examples` record with the attacked king square, a legal reply and the knight capture. The [offline guide](tools/README.md#reproduce-find-the-fork) describes the conservative position filters.

After an answer, the exercise definition supplies highlight squares, labels and demonstration moves. The session’s `example()` action advances the board and feedback while keeping the original answer and completed phase. The browser only renders the current step. Replay, retry and reveal use the existing rep set. A lesson with branching learner replies would need additional transitions.

## Foundations

The `foundations` menu group lists two child workout IDs. Only the children start sessions. Each has one exercise with `input: "template"`. The catalog prevents mixing templates into tactical rounds. [trainer.js](trainer.js) delegates to the definition’s `generate(colour, random)` before scheduling tactical slots. Queue length drives progress, Finish and completion.

[The lesson module](exercises/foundations.js) implements `begin` and `respond`. The session owns the mutable step, including partially placed pieces. It routes square selections, name submissions, hints and reveals to the lesson and credits solved or revealed indices through the existing rep set. The browser renders prompts and submits the two form values together. The board keeps algebraic labels for assistive technology even during visual recall.

- **Coordinates** shuffles all 64 square names, reserves a random corner and centre square and takes eight other distinct names. The first five require a tap and the next five require a name. The last three hide edge labels. White sees a8 at the top left. Black sees h1 there. Reversing display order preserves every square key.
- **Setup** uses four independent `setup-template` records. The first checks the near-right corner. The others start empty, with kings and queens, or with four missing pawns. A placement must match the requested piece symbol and an empty starting square. Reveal fills the remaining slots. No template enters the legal puzzle bank.

### Validation

`npm run validate` runs [foundation-rules.js](foundation-rules.js) alongside tactical validation. It uses chess.js square order, colours and the standard opening array as independent references. It checks each coordinate from each view, guided and recall prompts, all 64 candidate responses, placement alternatives, approved coaching text, hints and revealed boards. [Headless tests](foundations.test.js) include malformed templates, repeated attempts and both placement orders. [Browser tests](foundations.spec.js) compare every rendered square and colour against chess.js. The Python smoke test covers the separately registered tactical exercises.

## During practice

[app.js](app.js) opens on the workout menu. The colour selector holds the preference for this visit. Choosing a card creates a session with the verified bank, mode and colour. The UI displays the session’s current exercise, including the underlying exercise in Mixed. Blunder check maps to `consequence`.

The browser owns screen visibility, scroll and keyboard focus. On phones the board and coaching text scroll above a separate row of actions. Leaving via Workouts discards the session without calling `next()`. At completion, Another workout calls `anotherWorkout()` on the same session. Choose a different workout returns to the menu and releases the session.

The History API stores only the path of menu and workout IDs. Opening a card pushes one entry. Back and Forward render the destination without adding entries. Exercise actions and the summary share the workout entry. The main menu leaves initial focus to the browser. Navigating back to a menu focuses its heading.

[The asset script](tools/assets.js) follows relative static imports and re-exports from `app.js`. It writes content hashes into stylesheet and entry script URLs and an inline import map for dependencies. The committed page works directly on Pages. CI checks the generated references and browser requests. Cache refresh depends on receiving updated HTML and import map support.

The session keeps progress in memory. Reloading starts fresh. Training needs no backend, build step or runtime chess library. The optional analytics beacon can fail without interrupting play.

| Responsibility | Where it lives |
| --- | --- |
| Translate clicks, taps and keyboard input into actions. Render snapshots and manage focus, labels and announcements. | [app.js](app.js), [index.html](index.html), [style.css](style.css), [pieces.js](pieces.js) |
| Own settings, the round queue, progress, board, selection, previews and feedback. Keep answer handling private. | [session.js](session.js) |
| Sample a progressive round and match input to verified answers. | [trainer.js](trainer.js) |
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

The position in the workout (`progress.current`) and completed practice (`reps`) are independent. Advancing from the last exercise enters `complete` and leaves the count available for the summary. The browser renders that count and manages focus. Starting another workout or changing settings samples a fresh round and clears the set. There is no persistent history or accuracy score.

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
