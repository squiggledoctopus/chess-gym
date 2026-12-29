import { catalog } from "./workouts.js";
import { pieceSVG } from "./pieces.js";
import bank from "./puzzles.js";
import { createSession } from "./session.js";
import { names } from "./trainer.js";

const el = (id) => document.getElementById(id);
const board = el("board"),
  colour = el("colour");
let session;
const icons = {
  fork: "M16 26V15L5 4M16 15L27 4M5 13V4h9M18 4h9v9",
  foundations: "M4 2h24v24H4Z M12 2v24M20 2v24M4 10h24M4 18h24",
  capture:
    "M4 13h5m14 0h5M16 1v5m0 14v5 M16 4a9 9 0 1 0 .01 0 M16 10a3 3 0 1 0 .01 0",
  danger: "M16 2 5 6v7q0 9 11 14 11-5 11-14V6Z M11 14l4 4 7-8",
  mate: "M16 1v8m-4-5h8M9 20 5 12q-1-8 11-2 12-6 11 2l-4 8ZM9 20l-2 5h18l-2-5",
  consequence: "M13 3a9 9 0 1 0 .01 0M20 19l7 7M13 8v5m0 3v.2",
  mixed:
    "M3 7h4c8 0 9 14 16 14h5m-4-4 4 4-4 4M3 21h4q3 0 6-4m6-7q2-3 5-3h4m-4-4 4 4-4 4",
};
// Keep one browser entry per screen, never one per puzzle or tap.
function visit(path, initial = false) {
  const card = path.length ? catalog.workout(path.at(-1)) : null;
  if (card && !card.children) {
    session = createSession(bank, { mode: card.id, colour: colour.value });
    el("menu").hidden = true;
    render(true);
    return;
  }
  session = null;
  el("train").hidden = el("summary").hidden = true;
  el("brand").hidden = el("menu").hidden = false;
  showMenu(card, path);
  if (!initial) el("welcome").focus();
  window.scrollTo(0, 0);
}
function showMenu(group, path) {
  el("welcome").textContent = group?.name ?? "What shall we train today?";
  el("all").hidden = !group;
  el("choices").replaceChildren();
  for (const card of group
    ? group.children.map(catalog.workout)
    : catalog.cards) {
    const button = document.createElement("button");
    button.dataset.mode = card.id;
    button.dataset.icon = card.icon;
    if (!Object.hasOwn(icons, card.icon))
      throw Error("Unknown icon " + card.icon);
    button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 32 28"><path d="${icons[card.icon]}"/></svg><span><strong></strong></span><span aria-hidden="true">›</span>`;
    const title = button.querySelector("strong");
    title.textContent = card.name;
    title.after(card.benefit);
    el("choices").append(button);
    button.onclick = () => {
      const next = [...path, card.id];
      history.pushState({ gym: next }, "");
      visit(next);
    };
  }
}
window.addEventListener("popstate", (event) => visit(event.state?.gym ?? []));
el("all").onclick =
  el("back").onclick =
  el("different").onclick =
    () => history.go(-history.state.gym.length);
for (const file of "abcdefgh") el("file").add(new Option(file, file));
for (const rank of "12345678") el("rank").add(new Option(rank, rank));
el("naming").onsubmit = (e) => {
  e.preventDefault();
  session.nameSquare(el("file").value + el("rank").value);
  render(false);
  if (el("naming").hidden) el("next").focus();
};
const colourName = (side) => (side === "w" ? "White" : "Black");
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

function draw({ board: position, highlight, guides, interaction, example }) {
  board.classList.toggle(
    "coordinates",
    ["locate", "name"].includes(interaction),
  );
  board.classList.toggle("recall", guides === false);
  for (const cell of board.children) {
    const sq = cell.dataset.square,
      p = position[sq];
    const owner = p === p.toUpperCase() ? "White" : "Black";
    cell.classList.toggle("selected", sq === highlight.from);
    cell.classList.toggle("threat", !!example?.targets.includes(sq));
    cell.classList.toggle("target", sq === highlight.to);
    cell.setAttribute("aria-pressed", String(sq === highlight.from));
    cell.setAttribute(
      "aria-label",
      (interaction === "name" && sq === highlight.from ? "Highlighted " : "") +
        sq +
        " " +
        (interaction
          ? cell.classList.contains("dark")
            ? "dark "
            : "light "
          : "") +
        (p === "." ? "empty" : owner + " " + names[p.toLowerCase()]),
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
  const workout = catalog.workout(settings.mode);
  const lesson = catalog.exercise(exercise);
  el("workout").textContent = workout.name;
  const title =
    workout.members.length > 1 ? lesson.name : lesson.titles?.[phase];
  el("title").hidden = !title;
  el("title").textContent = title ?? "";
  const teaching = lesson.input === "template";
  el("train").classList.toggle("teaching", teaching || Boolean(lesson.example));
  el("task").hidden = teaching ? phase !== "play" : !state.turn;
  el("piece").innerHTML = state.piece ? pieceSVG(state.piece) : "";
  el("naming").hidden = state.interaction !== "name" || phase !== "play";
  if (newPuzzle) el("naming").reset();
  el("prompt").textContent = state.prompt;
  el("turn").textContent = teaching
    ? state.guides
      ? ""
      : "Recall"
    : state.turn
      ? colourName(state.turn) + " to move"
      : (lesson.completion ?? "");
  el("example").hidden = !state.example;
  el("example").textContent = state.example?.button ?? "";
  el("preview").hidden = !lesson.preview;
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
    (state.example ? el("example") : status).scrollIntoView({
      block: "nearest",
    });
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
el("example").onclick = handle(() => session.example());
el("hint").onclick = handle(() => session.hint());
el("show").onclick = handle(() => session.showAnswer());
el("retry").onclick = handle(() => {
  el("naming").reset();
  session.retry();
});
el("again").onclick = handle(() => session.anotherWorkout(), true);
el("next").onclick = handle(() => session.next(), true);
visit(history.state?.gym ?? [], true);
