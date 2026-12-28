import { pieceSVG } from "./pieces.js";
import bank from "./puzzles.js";
import { createSession } from "./session.js";
import { names } from "./trainer.js";

const el = (id) => document.getElementById(id);
const board = el("board"),
  colour = el("colour");
let session;
const workoutName = (mode) =>
  document.querySelector(`[data-mode="${mode}"] strong`).textContent;
function choose() {
  session = null;
  el("train").hidden = el("summary").hidden = true;
  el("brand").hidden = el("menu").hidden = false;
  el("welcome").focus();
  window.scrollTo(0, 0);
}
el("back").onclick = el("different").onclick = choose;
for (const button of document.querySelectorAll("[data-mode]")) {
  button.onclick = () => {
    session = createSession(bank, {
      mode: button.dataset.mode,
      colour: colour.value,
    });
    el("menu").hidden = true;
    render(true);
  };
}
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
  const complete = phase === "complete";
  el("brand").hidden = el("summary").hidden = !complete;
  el("train").hidden = complete;
  if (complete) {
    el("side").textContent = "";
    el("practice").textContent = state.reps
      ? `${state.reps} ${state.reps === 1 ? "rep" : "reps"} practised. Every rep helps you learn!`
      : "Ready when you are. Try a hint or explore an answer next time.";
    el("done").focus();
    window.scrollTo(0, 0);
    return;
  }
  if (newPuzzle)
    el("step").textContent = `${progress.current} of ${progress.total}`;
  el("next").textContent =
    progress.current === progress.total ? "Finish workout" : "Next exercise →";
  el("side").textContent = "You: " + colourName(state.side);
  el("workout").textContent = workoutName(settings.mode);
  el("title").hidden = settings.mode !== "mixed" && exercise !== "consequence";
  el("title").textContent =
    settings.mode === "consequence"
      ? lessonTitles[phase]
      : workoutName(exercise);
  el("prompt").hidden = !state.turn;
  el("prompt").textContent = state.prompt;
  el("turn").textContent = state.turn
    ? colourName(state.turn) + " to move"
    : exercise === "mate"
      ? "Checkmate"
      : "";
  el("preview").hidden = exercise !== "consequence";
  el("before").setAttribute("aria-pressed", String(phase === "before"));
  el("after").setAttribute("aria-pressed", String(phase === "after"));

  if (newPuzzle) buildBoard(state.order);
  draw(state);
  if (newPuzzle) {
    board.firstElementChild.focus({ preventScroll: true });
    el("scroll").scrollTop = 0;
    window.scrollTo(0, 0);
  }
  const status = el("feedback");
  status.classList.toggle("good", phase === "solved");
  if (state.turn || status.textContent !== feedback.text)
    status.textContent = feedback.text;
  // Reveal coaching below the board without moving the action row.
  if (
    !newPuzzle &&
    ["solved", "revealed", "wrong", "recapture", "hint"].includes(feedback.kind)
  )
    status.scrollIntoView({ block: "nearest" });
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
el("hint").onclick = handle(() => session.hint());
el("show").onclick = handle(() => session.showAnswer());
el("retry").onclick = handle(() => session.retry());
el("again").onclick = handle(() => session.anotherWorkout(), true);
el("next").onclick = handle(() => session.next(), true);
