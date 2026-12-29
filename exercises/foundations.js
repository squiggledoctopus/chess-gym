import { names, squares } from "../board.js";
import { shuffled } from "./shared.js";

const empty = squares("8/8/8/8/8/8/8/8");
const initial = squares("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR");
const keys = Object.keys(empty);
const guide =
  "Files run vertically (a–h), ranks horizontally (1–8). A square keeps its name when the board turns.";
const steps = [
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

function viewpoints(colour, random) {
  const sides = colour === "both" ? shuffled(["w", "b"], random) : [colour];
  return (i) => sides[i % sides.length];
}
export function coordinateTask(side, target, i) {
  return {
    kind: "coordinate",
    mode: "coordinates",
    side,
    target,
    interaction: i < 5 ? "locate" : "name",
    guides: i < 7,
    board: { ...empty },
  };
}
function coordinates(colour, random) {
  const side = viewpoints(colour, random);
  const pool = shuffled(keys, random);
  const corner = pool.find((s) => /^[ah][18]$/.test(s));
  const centre = pool.find((s) => /^[de][45]$/.test(s));
  const rest = pool.filter((s) => s !== corner && s !== centre);
  return [
    ...shuffled([corner, ...rest.slice(0, 4)], random),
    ...shuffled([centre, ...rest.slice(4, 8)], random),
  ].map((s, i) => coordinateTask(side(i), s, i));
}
function setup(colour, random) {
  const side = viewpoints(colour, random);
  return steps.map(([prompt, tip, pieces], i) => {
    const board = { ...empty };
    for (const s of keys) {
      if (i === 2 && /[kq]/i.test(initial[s])) board[s] = initial[s];
      if (i === 3 && !["b2", "g2", "b7", "g7"].includes(s))
        board[s] = initial[s];
    }
    return {
      kind: "setup-template",
      mode: "setup",
      side: side(i),
      interaction: i ? "place" : "orient",
      prompt,
      tip,
      pieces,
      board,
    };
  });
}

function label(piece) {
  return (
    (piece === piece.toUpperCase() ? "White " : "Black ") +
    names[piece.toLowerCase()]
  );
}
function updatePiece(task, state) {
  state.piece = task.pieces[state.placed] ?? null;
  state.prompt = state.piece
    ? task.prompt + " Tap a square for the " + label(state.piece) + "."
    : task.prompt;
}
export function begin(task) {
  const order = task.side === "w" ? keys.slice() : keys.slice().reverse();
  const naming = task.interaction === "name";
  const state = {
    phase: "play",
    interaction: task.interaction,
    order,
    turn: null,
    board: { ...task.board },
    guides: task.guides ?? true,
    highlight: { from: naming ? task.target : null, to: null },
    prompt:
      task.prompt ??
      (naming ? "Name the highlighted square." : "Find " + task.target + "."),
    feedback: {
      kind: "instruction",
      text:
        task.tip ??
        (naming ? "Read the file letter first, then the rank number." : guide),
    },
  };
  if (task.interaction === "place") {
    state.placed = 0;
    updatePiece(task, state);
  }
  return state;
}
function destinations(piece, board) {
  return keys.filter((s) => initial[s] === piece && board[s] === ".");
}
export function respond(task, state, action, value) {
  const say = (kind, text) => {
    state.feedback = { kind, text };
  };
  const placing = task.interaction === "place";
  const naming = task.interaction === "name";
  const target = task.target ?? state.order[63];
  if (action === "hint") {
    state.guides = true;
    if (placing) {
      const options = destinations(state.piece, state.board);
      state.highlight = { from: options[0], to: null };
      return say(
        "hint",
        "Try " + options.join(" or ") + " for the " + label(state.piece) + ".",
      );
    }
    if (naming)
      return say(
        "hint",
        "Trace down to the file letter, then left from the square to the rank number.",
      );
    if (task.target)
      return say(
        "hint",
        "Follow file " + target[0] + " to rank " + target[1] + ".",
      );
    return say("hint", "Look at the bottom right corner, " + target + ".");
  }
  const reveal = action === "show";
  if (!reveal) {
    if (naming && action === "select")
      return say(
        "instruction",
        "Choose the file and rank below, then check your answer.",
      );
    if (naming !== (action === "name")) return;
    if (placing) {
      if (!destinations(state.piece, state.board).includes(value))
        return say(
          "wrong",
          "Try another square for the " + label(state.piece) + ". " + task.tip,
        );
      state.board[value] = state.piece;
      state.highlight = { from: null, to: value };
      state.placed++;
      updatePiece(task, state);
      if (state.piece) return say("instruction", "Good placement! " + task.tip);
    } else if (value !== target) {
      return say(
        "wrong",
        naming
          ? "Have another look. Read the file first, then the rank."
          : "That’s " +
              value +
              ". " +
              (task.tip ?? "Try again or use Hint for the guides."),
      );
    }
  }
  state.phase = reveal ? "revealed" : "solved";
  state.guides = true;
  let text;
  if (placing) {
    while (state.piece) {
      state.board[destinations(state.piece, state.board)[0]] = state.piece;
      state.placed++;
      updatePiece(task, state);
    }
    state.highlight = { from: null, to: null };
    text = keys.every((s) => state.board[s] === initial[s])
      ? "Complete starting position. " + task.tip
      : task.tip;
  } else {
    state.highlight = { from: null, to: target };
    text = task.target
      ? target + " is file " + target[0] + ", rank " + target[1] + "."
      : target + " is light. White on right!";
  }
  say(state.phase, (reveal ? "Here it is. " : "Well done! ") + text);
}
export const foundations = [
  {
    id: "coordinates",
    name: "Know your board",
    input: "template",
    generate: coordinates,
    begin,
    respond,
  },
  {
    id: "setup",
    name: "Set up the board",
    input: "template",
    generate: setup,
    begin,
    respond,
  },
];
