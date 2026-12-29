// Offline only. Compare teaching templates and their responses with chess.js.
import { Chess, SQUARES } from "chess.js";
import assert from "node:assert/strict";
import { catalog } from "./workouts.js";
import { coordinateTask } from "./exercises/foundations.js";
const chess = new Chess();
const symbols = {
  p: "pawn",
  r: "rook",
  n: "knight",
  b: "bishop",
  q: "queen",
  k: "king",
};
const start = Object.fromEntries(
  SQUARES.map((s) => {
    const p = chess.get(s);
    return [s, !p ? "." : p.color === "w" ? p.type.toUpperCase() : p.type];
  }),
);
const lessons = [
  [
    "Tap the light corner nearest your right hand.",
    "White on right. Turn your board until the near-right corner is light.",
    "",
  ],
  [
    "Place the queens and kings.",
    "Queen on her own colour. The king stands beside her on the other centre file.",
    "QqKk",
  ],
  [
    "Complete both back ranks.",
    "From each corner towards the centre: rook, knight, bishop.",
    "RRrrNNnnBBbb",
  ],
  [
    "Fill the gaps in the pawn rows.",
    "Pawns stand one rank in front of their pieces. White on 2, Black on 7.",
    "PPpp",
  ],
];
function expected(side) {
  assert(["w", "b"].includes(side));
  return side === "w" ? SQUARES.slice() : SQUARES.slice().reverse();
}
function verifyResponses(task, state, acceptable, action, answer, pieceName) {
  const exercise = catalog.exercise(task.mode);
  const hint = structuredClone(state);
  exercise.respond(task, hint, "hint");
  assert.equal(hint.feedback.text, answer);
  assert.equal(hint.guides, true);
  assert.deepEqual(hint.board, state.board);
  for (const sq of SQUARES) {
    const attempt = structuredClone(state);
    exercise.respond(task, attempt, action, sq);
    if (!acceptable.includes(sq)) {
      assert.equal(attempt.feedback.kind, "wrong");
      assert.equal(attempt.phase, "play");
      assert.deepEqual(attempt.board, state.board);
      const wrong = state.piece
        ? "Try another square for the " + pieceName + ". " + task.tip
        : action === "name"
          ? "Have another look. Read the file first, then the rank."
          : "That’s " +
            sq +
            ". " +
            (task.tip ?? "Try again or use Hint for the guides.");
      assert.equal(attempt.feedback.text, wrong);
    } else if (state.piece) {
      assert.deepEqual(attempt.board, { ...state.board, [sq]: state.piece });
      assert.equal(attempt.placed, state.placed + 1);
    } else {
      assert.equal(attempt.phase, "solved");
      assert.equal(attempt.highlight.to, sq);
      assert.equal(
        attempt.feedback.text,
        "Well done! " +
          sq +
          (task.target
            ? " is file " + sq[0] + ", rank " + sq[1] + "."
            : " is light. White on right!"),
      );
    }
  }
}
export function verifySetup(task, i) {
  const [prompt, tip, pieces] = lessons[i];
  const board = {};
  for (const s of SQUARES) {
    const present =
      (i === 2 && /[qk]/i.test(start[s])) || (i === 3 && !/^[bg][27]$/.test(s));
    board[s] = present ? start[s] : ".";
  }
  assert.deepEqual(task, {
    mode: "setup",
    kind: "setup-template",
    interaction: i ? "place" : "orient",
    side: task.side,
    prompt,
    tip,
    pieces,
    board,
  });
  const exercise = catalog.exercise("setup");
  const state = exercise.begin(task);
  assert.deepEqual(state.order, expected(task.side));
  assert.equal(state.feedback.text, tip);
  const reveal = structuredClone(state);
  exercise.respond(task, reveal, "show");
  assert.equal(reveal.phase, "revealed");
  if (!i) {
    const corner = task.side === "w" ? "h1" : "a8";
    assert.equal(chess.squareColor(corner), "light");
    assert.equal(reveal.highlight.to, corner);
    assert.equal(
      reveal.feedback.text,
      "Here it is. " + corner + " is light. White on right!",
    );
    verifyResponses(
      task,
      state,
      [corner],
      "select",
      "Look at the bottom right corner, " + corner + ".",
    );
    return;
  }
  for (const p of pieces) {
    const label =
      (p === p.toUpperCase() ? "White " : "Black ") + symbols[p.toLowerCase()];
    assert.equal(state.prompt, prompt + " Tap a square for the " + label + ".");
    assert.equal(state.piece, p);
    const valid = SQUARES.filter((s) => board[s] === "." && start[s] === p);
    assert(valid.length);
    verifyResponses(
      task,
      state,
      valid,
      "select",
      "Try " + valid.join(" or ") + " for the " + label + ".",
      label,
    );
    const sq = valid.at(-1);
    exercise.respond(task, state, "select", sq);
    board[sq] = p;
  }
  assert.equal(state.phase, "solved");
  assert.deepEqual(state.board, board);
  assert.deepEqual(reveal.board, board);
  assert.equal(
    reveal.feedback.text,
    "Here it is. " + (i === 3 ? "Complete starting position. " : "") + tip,
  );
  if (i === 3) assert.deepEqual(board, start);
}
export function validateFoundations() {
  const exercise = catalog.exercise("coordinates");
  for (const side of ["w", "b"]) {
    assert.equal(
      chess.squareColor(side === "w" ? "d1" : "d8"),
      side === "w" ? "light" : "dark",
    );
    catalog.exercise("setup").generate(side, Math.random).forEach(verifySetup);
    for (const target of SQUARES) {
      for (const i of [0, 5, 7]) {
        const task = coordinateTask(side, target, i);
        const state = exercise.begin(task);
        assert.deepEqual(state.order, expected(side));
        assert.deepEqual(
          state.board,
          Object.fromEntries(SQUARES.map((s) => [s, "."])),
        );
        assert.equal(task.kind, "coordinate");
        assert.equal(
          state.feedback.text,
          i
            ? "Read the file letter first, then the rank number."
            : "Files run vertically (a–h), ranks horizontally (1–8). A square keeps its name when the board turns.",
        );
        assert.equal(
          state.prompt,
          i ? "Name the highlighted square." : "Find " + target + ".",
        );
        assert.equal(state.highlight.from, i ? target : null);
        assert.equal(state.guides, i < 7);
        verifyResponses(
          task,
          state,
          [target],
          i ? "name" : "select",
          i
            ? "Trace down to the file letter, then left from the square to the rank number."
            : "Follow file " + target[0] + " to rank " + target[1] + ".",
        );
        exercise.respond(task, state, "show");
        assert.equal(state.highlight.to, target);
        assert.equal(
          state.feedback.text,
          "Here it is. " +
            target +
            " is file " +
            target[0] +
            ", rank " +
            target[1] +
            ".",
        );
      }
    }
  }
}
