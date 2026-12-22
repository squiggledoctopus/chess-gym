import { pieceSVG } from "./pieces.js";
import bank from "./puzzles.js";
import { round, answer, names, squares } from "./trainer.js";
const el = (id) => document.getElementById(id);
const board = el("board"),
  mode = el("mode");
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
const colour = (side) => (side === "w" ? "White" : "Black");
const owner = (p) => (p === p.toUpperCase() ? "w" : "b");
let queue, puzzle, position, selected, finished, index, order;
function say(text, good = false) {
  el("feedback").classList.toggle("good", good);
  el("feedback").textContent = text;
}
function draw(from, to) {
  for (const cell of board.children) {
    const sq = cell.dataset.square,
      p = position[sq],
      type = p.toLowerCase();
    cell.classList.toggle("selected", sq === from);
    cell.classList.toggle("target", sq === to);

    cell.setAttribute("aria-pressed", String(sq === from));
    cell.setAttribute(
      "aria-label",
      sq + " " + (p === "." ? "empty" : colour(owner(p)) + " " + names[type]),
    );
    cell.querySelector(".piece").innerHTML = pieceSVG(p);
  }
}
function reset() {
  position = squares(puzzle.fen);
  finished = false;
  el("turn").textContent = colour(puzzle.fen.split(" ")[1]) + " to move";
  selected = null;
  draw();
  say(tips[puzzle.mode]);
}
function next() {
  if (!queue?.length) {
    queue = round(bank, mode.value, el("colour").value);
    index = 0;
  }
  puzzle = queue.shift();
  el("progress").textContent = ++index + " / " + (index + queue.length);
  el("title").textContent = mode.querySelector(
    '[value="' + puzzle.mode + '"]',
  ).text;
  el("prompt").textContent = prompts[puzzle.mode];
  el("side").textContent =
    el("colour").value === "both" ? "You: " + colour(puzzle.side) : "";

  order = Object.keys(squares(puzzle.fen));
  if (puzzle.side === "b") order.reverse();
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
    cell.onclick = () => choose(sq);
    board.append(cell);
  });
  reset();
}
board.onfocusin = (e) => {
  for (const cell of board.children) cell.tabIndex = cell === e.target ? 0 : -1;
};
board.onkeydown = (e) => {
  const i = order.indexOf(e.target.dataset.square);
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
function reveal(move, solved) {
  const from = move.slice(0, 2),
    to = move.slice(2);
  finished = true;
  el("turn").textContent =
    puzzle.mode === "mate" ? "Checkmate" : "Capture shown";
  position[to] = position[from];
  position[from] = ".";
  draw(from, to);
  say(
    (solved ? "Well spotted! " : "Here’s one way. ") + puzzle.answers[move],
    solved,
  );
}
function choose(sq) {
  if (finished) return;
  const friendly = position[sq] !== "." && owner(position[sq]) === puzzle.side;
  const danger = puzzle.mode === "danger";
  if (!danger && friendly) {
    selected = selected === sq ? null : sq;
    draw(selected);
    say(
      selected
        ? names[position[sq].toLowerCase()] +
            " on " +
            sq +
            " selected. Choose a destination."
        : tips[puzzle.mode],
    );
    return;
  }
  if (danger && friendly && position[sq].toLowerCase() === "k")
    return say("The king is safe here. Look for another piece they can take.");
  if (danger ? !friendly : !selected)
    return say("Choose one of your " + colour(puzzle.side) + " pieces first.");
  const move = answer(puzzle, danger ? sq : selected + sq);
  if (move) return reveal(move, true);
  const reply = puzzle.recaptures?.[selected + sq]?.[0];
  if (reply) {
    const from = reply.slice(0, 2);
    const defender = names[position[from].toLowerCase()];
    const piece = names[position[selected].toLowerCase()];
    return say(
      `That capture is legal, but their ${defender} on ${from} can take your ${piece} back on ${sq}. Try another capture.`,
    );
  }
  say(
    danger
      ? "That piece isn’t hanging. " + tips.danger
      : puzzle.mode === "mate"
        ? "That doesn’t deliver legal checkmate. " + tips.mate
        : position[sq] === "."
          ? "That square is empty. Look for an enemy piece."
          : "That isn’t a legal free capture. Try tracing a different path.",
  );
}
el("hint").onclick = () => {
  reset();
  const from = Object.keys(puzzle.answers)[0].slice(0, 2);
  if (puzzle.mode !== "danger") selected = from;
  draw(from);
  say(
    "Look at the " +
      names[position[from].toLowerCase()] +
      " on " +
      from +
      ". " +
      (puzzle.mode === "danger" ? "What can it take?" : tips[puzzle.mode]),
  );
};
el("show").onclick = () => {
  reset();
  reveal(Object.keys(puzzle.answers)[0], false);
};
el("retry").onclick = reset;
el("next").onclick = next;
mode.onchange = el("colour").onchange = () => {
  queue = [];
  next();
};
next();
