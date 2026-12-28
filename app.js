import { pieceSVG } from "./pieces.js";
import bank from "./puzzles.js";
import { createSession } from "./session.js";
import { names } from "./trainer.js";

const el = (id) => document.getElementById(id);
const board = el("board"),
  mode = el("mode"),
  colour = el("colour");
const session = createSession(bank, { mode: mode.value, colour: colour.value });
const colourName = (side) => (side === "w" ? "White" : "Black");
const lessonTitles = {
  before: "Predict the reply",
  after: "Find the danger",
  solved: "The reply",
  revealed: "The reply",
};

function handle(action, newPuzzle = false) {
  return () => {
    action();
    render(newPuzzle);
  };
}

// Rebuild only between puzzles so selection and feedback preserve keyboard focus.
function buildBoard(order) {
  board.replaceChildren();
  order.forEach((sq, i) => {
    const cell = document.createElement("button");
    cell.dataset.square = sq;
    cell.tabIndex = i === 0 ? 0 : -1;
    if ((i + Math.floor(i / 8)) % 2) cell.className = "dark";
    cell.innerHTML =
      "<span class='piece'></span>" +
      (i % 8 === 0 ? "<b>" + sq[1] + "</b>" : "") +
      (i >= 56 ? '<b class="file">' + sq[0] + "</b>" : "");
    cell.onclick = handle(() => session.select(sq));
    board.append(cell);
  });
}

function draw({ board: position, highlight }) {
  for (const cell of board.children) {
    const sq = cell.dataset.square,
      p = position[sq];
    const owner = p === p.toUpperCase() ? "White" : "Black";
    cell.classList.toggle("selected", sq === highlight.from);
    cell.classList.toggle("target", sq === highlight.to);
    cell.setAttribute("aria-pressed", String(sq === highlight.from));
    cell.setAttribute(
      "aria-label",
      sq + " " + (p === "." ? "empty" : owner + " " + names[p.toLowerCase()]),
    );
    const slot = cell.querySelector(".piece");
    if ((slot.firstElementChild?.dataset.piece ?? ".") !== p)
      slot.innerHTML = pieceSVG(p);
  }
}

function render(newPuzzle) {
  const state = session.snapshot();
  const { settings, progress, exercise, phase, feedback } = state;
  mode.value = settings.mode;
  colour.value = settings.colour;
  const complete = phase === "complete";
  el("summary").hidden = !complete;
  board.hidden = complete;
  el("turn").hidden = complete;
  document.querySelector("article").hidden = complete;
  if (complete) {
    el("side").textContent = "";
    el("practice").textContent = state.reps
      ? `${state.reps} ${state.reps === 1 ? "rep" : "reps"} practised. Every rep helps you learn!`
      : "Ready when you are. Try a hint or explore an answer next time.";
    el("done").focus();
    return;
  }
  el("progress").textContent =
    `Exercise ${progress.current} of ${progress.total}`;
  el("next").textContent =
    progress.current === progress.total ? "Finish workout" : "Next puzzle  →";
  el("side").textContent =
    settings.colour === "both" ? "You: " + colourName(state.side) : "";
  el("title").textContent =
    settings.mode === "consequence"
      ? lessonTitles[phase]
      : mode.querySelector(`[value="${exercise}"]`).text;
  el("prompt").textContent = state.prompt;
  el("turn").textContent = state.turn
    ? colourName(state.turn) + " to move"
    : exercise === "mate"
      ? "Checkmate"
      : "Capture shown";
  el("preview").hidden = exercise !== "consequence";
  el("before").setAttribute("aria-pressed", String(phase === "before"));
  el("after").setAttribute("aria-pressed", String(phase === "after"));

  if (newPuzzle) buildBoard(state.order);
  draw(state);
  const status = el("feedback");
  status.classList.toggle("good", phase === "solved");
  if (state.turn || status.textContent !== feedback.text)
    status.textContent = feedback.text;
}

board.onfocusin = (e) => {
  for (const cell of board.children) cell.tabIndex = cell === e.target ? 0 : -1;
};
board.onkeydown = (e) => {
  const i = [...board.children].indexOf(e.target);
  const delta = {
    ArrowUp: -8,
    ArrowDown: 8,
    ArrowLeft: i % 8 ? -1 : 0,
    ArrowRight: i % 8 === 7 ? 0 : 1,
  }[e.key];
  if (delta !== undefined) {
    e.preventDefault();
    board.children[i + delta]?.focus();
  }
};

el("before").onclick = handle(() => session.preview("before"));
el("after").onclick = handle(() => session.preview("after"));
el("hint").onclick = handle(session.hint);
el("show").onclick = handle(session.showAnswer);
el("retry").onclick = handle(session.retry);
el("again").onclick = () => {
  session.anotherWorkout();
  render(true);
  board.firstElementChild.focus();
};
el("next").onclick = handle(session.next, true);
mode.onchange = colour.onchange = handle(
  () => session.configure({ mode: mode.value, colour: colour.value }),
  true,
);
render(true);
