import { test } from "node:test";
import assert from "node:assert/strict";
import {
  catalog,
  createCatalog,
  exercises,
  workouts,
  menu,
} from "./workouts.js";
import bank from "./puzzles.js";
import { round } from "./trainer.js";
import { createSession } from "./session.js";

// The fifth skill uses the expansion batch of verified mates.
// Keep the original FEN and answer key and never duplicate a board.
const fifth = {
  ...catalog.exercise("mate"),
  id: "extra",
  name: "Extra practice",
  prompt: "Finish the game.",
  tip: "Look for mate.",
  wrong: () => ({ kind: "wrong", text: "Look again." }),
};
const definitions = [...exercises, fifth];
const fixtures = bank.map((p, i) =>
  p.mode === "mate" && i >= 80 ? { ...p, mode: fifth.id } : p,
);
const solo = {
  id: "solo",
  members: ["extra"],
  name: "Solo",
  icon: "mate",
  benefit: "More mates",
};
const theme = { id: "theme", members: ["capture", "extra"], name: "Theme" };
const expanded = workouts.map((w) =>
  w.id === "mixed" ? { ...w, members: [...w.members, "extra"] } : w,
);
const zero = () => 0;

test("registration, membership and menu order are independent", () => {
  const unused = createCatalog(definitions, workouts, menu);
  const themed = createCatalog(definitions, [...workouts, theme], menu);
  const hidden = createCatalog(definitions, [...expanded, solo], menu);
  const visible = createCatalog(
    definitions,
    [...expanded, solo],
    ["solo", "mixed"],
  );
  const sample = (registry, id = "mixed") =>
    round(fixtures, id, "both", zero, registry);
  assert(!sample(unused).some((p) => p.mode === "extra"));
  assert.deepEqual(sample(themed), sample(unused));
  assert.equal(
    sample(themed, "theme").filter((p) => p.mode === "extra").length,
    5,
  );
  assert.deepEqual(
    hidden.cards.map((c) => c.id),
    menu,
  );
  assert.deepEqual(
    visible.cards.map((c) => c.id),
    ["solo", "mixed"],
  );
  assert.deepEqual(sample(hidden), sample(visible));
  assert.deepEqual(sample(hidden, "solo"), sample(visible, "solo"));
  const mixed = sample(hidden);
  assert.equal(mixed.length, 10);
  assert.equal(new Set(mixed.map((p) => p.fen)).size, 10);
  for (const e of definitions.filter((e) => e.input !== "template"))
    assert.equal(mixed.filter((p) => p.mode === e.id).length, 2);
});

test("a fifth exercise can teach and complete a workout without a menu card", () => {
  const registry = createCatalog(definitions, [...expanded, solo], menu);
  const s = createSession(fixtures, { mode: "solo", registry, random: zero });
  for (let i = 0; i < 10; i++) {
    const initial = s.snapshot();
    assert.equal(initial.exercise, "extra");
    assert.equal(initial.prompt, fifth.prompt);
    const p = bank.find((p) => p.fen === initial.fen);
    const move = Object.keys(p.answers)[0];
    s.hint();
    assert.match(s.snapshot().feedback.text, /Look for mate/);
    const miss = initial.order.find(
      (sq) => initial.board[sq] === "." && !p.answers[move.slice(0, 2) + sq],
    );
    s.select(miss);
    assert.equal(s.snapshot().feedback.text, "Look again.");
    s.select(move.slice(2));
    assert.equal(s.snapshot().phase, "solved");
    assert.equal(s.snapshot().feedback.explanation, p.answers[move]);
    s.next();
  }
  assert.equal(s.snapshot().phase, "complete");
  assert.equal(s.snapshot().reps, 10);
});

test("ten balanced slots even when there are more skills than slots", () => {
  for (const n of [2, 3, 4, 5, 6, 9, 10, 12]) {
    const skills = Array.from({ length: n }, (_, i) => ({
      ...fifth,
      id: "skill" + i,
    }));
    const plan = {
      id: "blend",
      name: "Blend",
      members: skills.map((e) => e.id),
    };
    const registry = createCatalog(skills, [plan], []);
    const pool = skills.flatMap((e) =>
      bank.filter((p) => p.mode === "mate").map((p) => ({ ...p, mode: e.id })),
    );
    const picked = round(pool, "blend", "both", zero, registry);
    assert.equal(new Set(picked.map((p) => p.fen)).size, 10);
    assert.equal(picked.filter((p) => p.side === "w").length, 5);
    const counts = skills.map(
      (e) => picked.filter((p) => p.mode === e.id).length,
    );
    assert(Math.max(...counts) - Math.min(...counts) <= 1);
  }
});

test("invalid definitions, references and shortfalls fail explicitly", () => {
  assert.throws(
    () => createCatalog([...definitions, fifth], [], []),
    /duplicate exercise/,
  );
  assert.throws(
    () => createCatalog([{ ...fifth, tier: null }], [], []),
    /Incomplete/,
  );
  assert.throws(
    () => createCatalog(definitions, [solo, solo], []),
    /duplicate workout/,
  );
  assert.throws(
    () => createCatalog(definitions, [{ ...solo, members: [] }], []),
    /members/,
  );
  assert.throws(() => createCatalog(exercises, [solo], []), /Unknown exercise/);
  assert.throws(
    () => createCatalog(definitions, [], ["solo"]),
    /Unknown workout/,
  );
  assert.throws(
    () => createCatalog(definitions, [solo], ["solo", "solo"]),
    /Duplicate menu/,
  );
  assert.throws(() => round([], "mixed"), /Insufficient/);
});
