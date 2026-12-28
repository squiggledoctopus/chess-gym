import { answer, intention, names, round, squares } from "./trainer.js";

const prompts = {
  capture:
    "Choose your piece, then take an enemy piece they can’t win straight back.",
  danger:
    "Your opponent moves next. Tap one of your pieces they can take for free.",
  mate: "Choose your piece, then its destination to give checkmate in one move.",
};
const tips = {
  capture: "Look for an enemy piece with no one guarding it.",
  danger:
    "Follow the paths of enemy pieces. Which of yours is unguarded and in reach?",
  mate: "Look for a check that covers the king’s last escape squares.",
};
const hints = {
  unsafe: "Look at the landing square. Which enemy pieces attack it?",
  guard: "Look at what the moving piece used to guard. Who attacks it now?",
  line: "Look along the lines through the empty starting square. What’s behind it?",
};

// Only verified data enters the session. The answer key stays private.
export function createSession(
  bank,
  { mode = "capture", colour = "w", random = Math.random } = {},
) {
  const reps = new Set();
  const puzzles = structuredClone(bank);
  let settings = { mode, colour };
  let queue, index, puzzle, state;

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
    queue = round(puzzles, mode, colour, random);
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
    if (puzzle.mode === "consequence") return preview("before");
    start(puzzle.fen, "play");
    state.prompt = prompts[puzzle.mode];
    say("instruction", tips[puzzle.mode]);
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
    if (puzzle.mode !== "consequence" || !["before", "after"].includes(phase))
      return;
    const from = puzzle.proposal.slice(0, 2),
      to = puzzle.proposal.slice(2);
    start(phase === "after" ? puzzle.after : puzzle.fen, phase);
    if (phase === "after") {
      const piece = names[state.board[to].toLowerCase()];
      state.prompt = `Your ${piece} moves from ${from} to ${to}. Which of your pieces can they now take for free?`;
      say("instruction", "Your opponent moves next. Tap the piece in danger.");
    } else {
      state.prompt = intention(puzzle);
      say("instruction", "What could they take? Tap After to try the move.");
    }
    state.highlight = { from, to };
  }

  function say(kind, text) {
    state.feedback = { kind, text };
  }

  // The only callers supply an answer matched by trainer.js or the first stored answer.
  function demonstrate(move, solved) {
    const from = move.slice(0, 2),
      to = move.slice(2);
    reps.add(index);
    state.board[to] = state.board[from];
    state.board[from] = ".";
    state.selected = null;
    state.highlight = { from, to };
    state.phase = solved ? "solved" : "revealed";
    state.turn = null;
    if (puzzle.mode === "consequence")
      state.prompt = "Here’s how your opponent can reply.";
    const explanation = puzzle.answers[move];
    state.feedback = {
      kind: state.phase,
      move,
      explanation,
      text: (solved ? "Well spotted! " : "Here’s one way. ") + explanation,
    };
  }

  function select(sq) {
    if (
      state.phase === "solved" ||
      state.phase === "revealed" ||
      !state.order.includes(sq)
    )
      return;
    if (state.phase === "before")
      return say("instruction", "Tap After to see the move first.");
    if (state.phase === "after") {
      const reply = answer(puzzle, sq);
      if (reply) return demonstrate(reply, true);
      return say("wrong", "Try again. " + hints[puzzle.cause]);
    }

    const { board, selected } = state;
    const piece = board[sq];
    const friendly =
      piece !== "." &&
      (piece === piece.toUpperCase() ? "w" : "b") === puzzle.side;
    const danger = puzzle.mode === "danger";
    if (!danger && friendly) {
      state.selected = selected === sq ? null : sq;
      state.highlight = { from: state.selected, to: null };
      if (!state.selected) return say("instruction", tips[puzzle.mode]);
      return say(
        "selection",
        `${names[piece.toLowerCase()]} on ${sq} selected. Choose a destination.`,
      );
    }
    if (danger && friendly && piece.toLowerCase() === "k")
      return say(
        "wrong",
        "The king is safe here. Look for another piece they can take.",
      );
    if (danger ? !friendly : !selected)
      return say(
        "instruction",
        `Choose one of your ${puzzle.side === "w" ? "White" : "Black"} pieces first.`,
      );

    const input = danger ? sq : selected + sq;
    const move = answer(puzzle, input);
    if (move) return demonstrate(move, true);
    const reply = puzzle.recaptures?.[input]?.[0];
    if (reply) {
      const from = reply.slice(0, 2);
      const defender = names[board[from].toLowerCase()];
      const attacker = names[board[selected].toLowerCase()];
      state.feedback = {
        kind: "recapture",
        move: input,
        reply,
        text: `That capture is legal, but their ${defender} on ${from} can take your ${attacker} back on ${sq}. Try another capture.`,
      };
      return;
    }
    say(
      "wrong",
      danger
        ? "That piece isn’t hanging. " + tips.danger
        : puzzle.mode === "mate"
          ? "That doesn’t deliver legal checkmate. " + tips.mate
          : piece === "."
            ? "That square is empty. Look for an enemy piece."
            : "That isn’t a legal free capture. Try tracing a different path.",
    );
  }

  function hint() {
    if (puzzle.mode === "consequence") {
      preview("after");
      return say("hint", hints[puzzle.cause]);
    }
    retry();
    const from = Object.keys(puzzle.answers)[0].slice(0, 2);
    const danger = puzzle.mode === "danger";
    if (!danger) state.selected = from;
    state.highlight = { from, to: null };
    const piece = names[state.board[from].toLowerCase()];
    say(
      "hint",
      `Look at the ${piece} on ${from}. ${danger ? "What can it take?" : tips[puzzle.mode]}`,
    );
  }

  function showAnswer() {
    if (puzzle.mode === "consequence") preview("after");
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
    preview: duringWorkout(preview),
    hint: duringWorkout(hint),
    showAnswer: duringWorkout(showAnswer),
    retry: duringWorkout(retry),
    next: duringWorkout(next),
  };
}
