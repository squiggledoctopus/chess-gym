import { answer, names, round, squares } from "./trainer.js";

import { catalog } from "./workouts.js";
// Only verified data enters the session. The answer key stays private.
export function createSession(
  bank,
  {
    mode = "capture",
    colour = "w",
    random = Math.random,
    registry = catalog,
  } = {},
) {
  const reps = new Set();
  const puzzles = structuredClone(bank);
  let settings = { mode, colour };
  let queue, index, puzzle, exercise, state;

  function snapshot() {
    return structuredClone({
      settings,
      reps: reps.size,
      progress: { current: index + 1, total: queue.length },
      exercise: puzzle.mode,
      side: puzzle.side,
      fen: puzzle.fen,
      ...state,
    });
  }

  function configure({ mode = settings.mode, colour = settings.colour }) {
    queue = round(puzzles, mode, colour, random, registry);
    settings = { mode, colour };
    reps.clear();
    index = 0;
    retry();
  }

  function next() {
    if (index + 1 === queue.length) {
      state = { phase: "complete" };
      return;
    }
    index++;
    retry();
  }

  function retry() {
    puzzle = queue[index];
    exercise = registry.exercise(puzzle.mode);
    if (exercise.input === "template") {
      state = exercise.begin(puzzle);
      return;
    }
    if (exercise.preview) return preview("before");
    start(puzzle.fen, "play");
    state.prompt = exercise.prompt;
    say("instruction", exercise.tip);
  }

  function start(fen, phase) {
    const board = squares(fen);
    const order = Object.keys(board);
    if (puzzle.side === "b") order.reverse();
    state = {
      phase,
      board,
      order,
      turn: fen.split(" ")[1],
      selected: null,
      highlight: { from: null, to: null },
    };
  }

  function preview(phase) {
    if (!exercise.preview || !["before", "after"].includes(phase)) return;
    start(phase === "after" ? puzzle.after : puzzle.fen, phase);
    Object.assign(state, exercise.preview(puzzle, phase, state.board));
  }

  function say(kind, text) {
    state.feedback = { kind, text };
  }

  function applyMove(move) {
    const from = move.slice(0, 2),
      to = move.slice(2);
    state.board[to] = state.board[from];
    state.board[from] = ".";
    state.highlight = { from, to };
  }

  function example() {
    if (!state.example) return;
    const { move } = state.feedback;
    const steps = exercise.example(puzzle, move);
    const index = state.example.index + 1;
    if (index === steps.length) {
      const solved = state.phase === "solved";
      retry();
      return demonstrate(move, solved);
    }
    const step = steps[index];
    applyMove(step.move);
    state.example = { index, targets: step.targets, button: step.button };
    state.feedback.text = step.text;
  }

  // The only callers supply an answer matched by trainer.js or the first stored answer.
  function demonstrate(move, solved) {
    reps.add(index);
    applyMove(move);
    state.selected = null;

    state.phase = solved ? "solved" : "revealed";
    state.turn = null;
    if (exercise.example)
      state.example = {
        index: 0,
        ...exercise.example(puzzle, move)[0],
      };
    if (exercise.replyPrompt) state.prompt = exercise.replyPrompt;
    const explanation = puzzle.answers[move];
    state.feedback = {
      kind: state.phase,
      move,
      explanation,
      text: (solved ? "Well spotted! " : "Here’s one way. ") + explanation,
    };
  }

  function respond(action, value) {
    if (exercise.input !== "template") return;
    if (state.phase !== "play") {
      if (action !== "hint" && action !== "show") return;
      retry();
    }
    exercise.respond(puzzle, state, action, value);
    if (["solved", "revealed"].includes(state.phase)) reps.add(index);
  }
  function select(sq) {
    if (
      state.phase === "solved" ||
      state.phase === "revealed" ||
      !state.order.includes(sq)
    )
      return;
    if (exercise.input === "template") return respond("select", sq);
    if (state.phase === "before") return say("instruction", exercise.beforeTip);
    if (state.phase === "after") {
      const reply = answer(puzzle, sq, registry);
      if (reply) return demonstrate(reply, true);
      state.feedback = exercise.wrong(puzzle, state, sq);
      return;
    }

    const { board, selected } = state;
    const piece = board[sq];
    const friendly =
      piece !== "." &&
      (piece === piece.toUpperCase() ? "w" : "b") === puzzle.side;
    const targetOnly = exercise.input === "square";
    if (!targetOnly && friendly) {
      state.selected = selected === sq ? null : sq;
      state.highlight = { from: state.selected, to: null };
      if (!state.selected) return say("instruction", exercise.tip);
      return say(
        "selection",
        `${names[piece.toLowerCase()]} on ${sq} selected. Choose a destination.`,
      );
    }
    if (targetOnly ? !friendly : !selected)
      return say(
        "instruction",
        `Choose one of your ${puzzle.side === "w" ? "White" : "Black"} pieces first.`,
      );

    const input = targetOnly ? sq : selected + sq;
    const move = answer(puzzle, input, registry);
    if (move) return demonstrate(move, true);
    state.feedback = exercise.wrong(puzzle, state, sq);
  }

  function hint() {
    if (exercise.input === "template") return respond("hint");
    if (exercise.preview) {
      preview("after");
      return say("hint", exercise.hint(puzzle));
    }
    retry();
    const from = Object.keys(puzzle.answers)[0].slice(0, 2);
    const targetOnly = exercise.input === "square";
    if (!targetOnly) state.selected = from;
    state.highlight = { from, to: null };
    const piece = names[state.board[from].toLowerCase()];
    say(
      "hint",
      `Look at the ${piece} on ${from}. ${exercise.hintQuestion ?? exercise.tip}`,
    );
  }

  function showAnswer() {
    if (exercise.input === "template") return respond("show");
    if (exercise.preview) preview("after");
    else retry();
    demonstrate(Object.keys(puzzle.answers)[0], false);
  }

  // Only starting a fresh workout can leave the summary.
  const duringWorkout =
    (action) =>
    (...args) => {
      if (state.phase !== "complete") action(...args);
    };
  configure(settings);
  return {
    snapshot,
    configure,
    anotherWorkout: () => configure(settings),
    select: duringWorkout(select),
    nameSquare: duringWorkout((value) => respond("name", value)),
    preview: duringWorkout(preview),
    hint: duringWorkout(hint),
    example: duringWorkout(example),
    showAnswer: duringWorkout(showAnswer),
    retry: duringWorkout(retry),
    next: duringWorkout(next),
  };
}
