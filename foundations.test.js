import test from "node:test";
import assert from "node:assert/strict";
import { Chess, SQUARES } from "chess.js";
import { catalog } from "./workouts.js";
import { verifySetup } from "./foundation-rules.js";
import { createSession } from "./session.js";
import { round } from "./trainer.js";
import { squares } from "./board.js";
const zero = () => 0;
test("one entry, two independent lessons outside Mixed", () => {
  assert.deepEqual(
    catalog.cards.filter((c) => c.children).map((c) => c.children),
    [["coordinates", "setup"]],
  );
  assert.deepEqual(catalog.workout("mixed").members, [
    "capture",
    "danger",
    "mate",
    "consequence",
  ]);
});
test("reject misplaced pieces, false explanations, extra history and swapped labels", () => {
  const tasks = round([], "setup", "w", zero);
  for (const edit of [
    (t) => (t.board.d1 = "K"),
    (t) => (t.board.e8 = "Q"),
    (t) => (t.kind = "game"),
    (t) => (t.tip = "King on own colour"),
    (t) => (t.fen = new Chess().fen()),
    (t) => (t.pieces = "QQ"),
  ]) {
    const task = structuredClone(tasks[2]);
    edit(task);
    assert.throws(() => verifySetup(task, 2));
  }
});
test("coordinate pool spans every square, with a centre and corner each round", () => {
  let seed = 1;
  const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const seen = new Set();
  for (let i = 0; i < 200; i++) {
    const targets = round([], "coordinates", "both", rng).map((t) => t.target);
    assert.equal(new Set(targets).size, 10);
    assert(targets.some((t) => /^[ah][18]$/.test(t)));
    assert(targets.some((t) => /^[de][45]$/.test(t)));
    targets.forEach((t) => seen.add(t));
  }
  assert.deepEqual(seen, new Set(SQUARES));
});
for (const colour of ["w", "b", "both"]) {
  test("coordinate play, recall and credit " + colour, () => {
    const s = createSession([], { mode: "coordinates", colour, random: zero });
    const tasks = round([], "coordinates", colour, zero);
    tasks.forEach(({ target }, i) => {
      const initial = s.snapshot();
      assert.equal(
        initial.side,
        colour === "both" ? (i % 2 ? "w" : "b") : colour,
      );
      assert.equal(initial.interaction, i < 5 ? "locate" : "name");
      assert.equal(initial.guides, i < 7);
      const act = i < 5 ? s.select : s.nameSquare;
      act(target === "a1" ? "b2" : "a1");
      assert.equal(s.snapshot().feedback.kind, "wrong");
      s.hint();
      assert(s.snapshot().guides);
      assert.equal(s.snapshot().reps, i);
      s.retry();
      assert.deepEqual(s.snapshot(), initial);
      act(target);
      assert.equal(s.snapshot().phase, "solved");
      s.retry();
      s.showAnswer();
      assert.equal(s.snapshot().phase, "revealed");
      assert.equal(s.snapshot().reps, i + 1);
      s.next();
    });
    assert.equal(s.snapshot().phase, "complete");
    s.configure({ mode: "setup" });
    assert.equal(s.snapshot().progress.total, 4);
    assert.equal(s.snapshot().reps, 0);
  });
  test("setup from both sides with interchangeable pieces " + colour, () => {
    const s = createSession([], { mode: "setup", colour, random: zero });
    const goal = squares(new Chess().fen());
    for (let i = 0; i < 4; i++) {
      const state = s.snapshot();
      assert.deepEqual(state.progress, { current: i + 1, total: 4 });
      assert.equal(
        state.side,
        colour === "both" ? (i % 2 ? "w" : "b") : colour,
      );
      s.select("e4");
      assert.equal(s.snapshot().feedback.kind, "wrong");
      s.hint();
      assert.equal(s.snapshot().reps, i);
      s.retry();
      assert.deepEqual(s.snapshot(), state);
      if (!i) s.select(state.side === "w" ? "h1" : "a8");
      while (s.snapshot().piece) {
        const { piece, board } = s.snapshot();
        const matches = SQUARES.filter(
          (sq) => board[sq] === "." && goal[sq] === piece,
        );
        assert.equal(s.snapshot().reps, i);
        s.select(matches.at(i % 2 ? 0 : -1));
      }
      assert.equal(s.snapshot().phase, "solved");
      const solved = s.snapshot().board;
      if (i === 3) assert.deepEqual(solved, goal);
      s.retry();
      s.showAnswer();
      assert.deepEqual(s.snapshot().board, solved);
      assert.equal(s.snapshot().reps, i + 1);
      s.next();
    }
    assert.equal(s.snapshot().phase, "complete");
    s.anotherWorkout();
    s.next();
    s.select("d1");
    s.hint();
    assert.equal(s.snapshot().board.d1, "Q");
    s.showAnswer();
    s.next();
    s.next();
    s.next();
    assert.equal(s.snapshot().reps, 1);
  });
}
