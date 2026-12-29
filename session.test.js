import { test } from "node:test";
import assert from "node:assert/strict";
import { Chess } from "chess.js";
import bank from "./puzzles.js";
import { round, intention } from "./trainer.js";
import { createSession } from "./session.js";

function seeded(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

// Independently read every piece from chess.js in White's board order.
function position(game) {
  return Object.fromEntries(
    game
      .board()
      .flat()
      .map((p, i) => {
        const square = "abcdefgh"[i % 8] + (8 - Math.floor(i / 8));
        return [
          square,
          !p ? "." : p.color === "w" ? p.type.toUpperCase() : p.type,
        ];
      }),
  );
}

function checkFinish(session, puzzle, move, phase) {
  const game = new Chess(puzzle.fen);
  if (puzzle.proposal) game.move(puzzle.proposal);
  game.move(move);
  const state = session.snapshot();
  assert.equal(state.phase, phase);
  assert.equal(state.turn, null);
  assert.equal(state.selected, null);
  assert.deepEqual(state.highlight, {
    from: move.slice(0, 2),
    to: move.slice(2),
  });
  assert.deepEqual(state.board, position(game));
  const explanation = puzzle.answers[move];
  assert.deepEqual(state.feedback, {
    kind: phase,
    move,
    explanation,
    text:
      (phase === "solved" ? "Well spotted! " : "Here’s one way. ") +
      explanation,
  });
  session.select(move.slice(2));
  session.select(move.slice(0, 2));
  assert.deepEqual(session.snapshot(), state);
}

for (const mode of [
  "capture",
  "danger",
  "mate",
  "consequence",
  "fork",
  "mixed",
]) {
  for (const colour of ["w", "b", "both"]) {
    test(`play and restart a complete ${mode} round as ${colour}`, () => {
      const session = createSession(bank, { mode, colour, random: seeded(13) });
      const random = seeded(13);
      const expected = round(bank, mode, colour, random);
      assert.equal(expected.length, 10);
      for (const [i, p] of expected.entries()) {
        const initial = session.snapshot();
        const game = new Chess(p.fen);
        assert.deepEqual(initial.settings, { mode, colour });
        assert.deepEqual(initial.progress, { current: i + 1, total: 10 });
        assert.equal(initial.fen, p.fen);
        assert.equal(initial.side, p.side);
        assert.equal(initial.exercise, p.mode);
        assert.equal(initial.turn, game.turn());
        assert.equal(initial.phase, p.proposal ? "before" : "play");
        assert.deepEqual(initial.board, position(game));
        const order = Object.keys(position(game));
        assert.deepEqual(
          initial.order,
          p.side === "w" ? order : order.reverse(),
        );

        const moves = Object.keys(p.answers);
        session.showAnswer();
        checkFinish(session, p, moves[0], "revealed");
        for (const move of moves) {
          session.retry();
          assert.deepEqual(session.snapshot(), { ...initial, reps: i + 1 });
          if (p.proposal) session.preview("after");
          else if (p.mode !== "danger") session.select(move.slice(0, 2));
          session.select(move.slice(2));
          // Choosing the endangered square demonstrates the first matching attacker.
          checkFinish(session, p, p.proposal ? moves[0] : move, "solved");
        }
        session.next();
      }
      assert.equal(session.snapshot().phase, "complete");
      assert.equal(session.snapshot().reps, 10);
      session.anotherWorkout();
      assert.equal(session.snapshot().reps, 0);
      const restart = session.snapshot();
      assert.deepEqual(restart.progress, { current: 1, total: 10 });
      assert.equal(restart.fen, round(bank, mode, colour, random)[0].fen);
      assert.equal(restart.feedback.kind, "instruction");
    });
  }
}

function practice(mode) {
  return createSession(bank, { mode, random: () => 0 });
}

test("capture selection, deselection, missed target and a defended choice", () => {
  const session = practice("capture");
  const initial = session.snapshot();
  session.select("g6");
  assert.equal(
    session.snapshot().feedback.text,
    "Choose one of your White pieces first.",
  );
  session.select("h5");
  assert.equal(session.snapshot().selected, "h5");
  assert.deepEqual(session.snapshot().feedback, {
    kind: "selection",
    text: "pawn on h5 selected. Choose a destination.",
  });
  session.select("h5");
  assert.deepEqual(session.snapshot(), initial);
  session.hint();
  assert.equal(session.snapshot().selected, "h5");
  session.select("h6");
  assert.deepEqual(session.snapshot().feedback, {
    kind: "wrong",
    text: "That square is empty. Look for an enemy piece.",
  });
  assert.deepEqual(session.snapshot().board, initial.board);
  session.select("g6");
  assert.equal(session.snapshot().phase, "solved");

  session.next();
  session.next();
  const choice = session.snapshot();
  session.select("g5");
  session.select("g6");
  assert.deepEqual(session.snapshot().board, choice.board);
  assert.deepEqual(session.snapshot().feedback, {
    kind: "recapture",
    move: "g5g6",
    reply: "f7g6",
    text: "That capture is legal, but their king on f7 can take your queen back on g6. Try another capture.",
  });
  session.select("g3");
  assert.equal(session.snapshot().phase, "solved");
});

test("danger hints highlight the opponent without selecting their piece", () => {
  const session = practice("danger");
  session.select("f7");
  assert.equal(
    session.snapshot().feedback.text,
    "The king is safe here. Look for another piece they can take.",
  );
  session.hint();
  const hint = session.snapshot();
  assert.equal(hint.selected, null);
  assert.deepEqual(hint.highlight, { from: "d8", to: null });
  assert.deepEqual(hint.feedback, {
    kind: "hint",
    text: "Look at the rook on d8. What can it take?",
  });
  session.select("a8");
  assert.equal(session.snapshot().feedback.move, "d8a8");
});

test("mate accepts an alternative and hint reopens the initial position", () => {
  const session = practice("mate");
  const initial = session.snapshot();
  session.select("d8");
  session.select("c8");
  assert.equal(session.snapshot().feedback.kind, "wrong");
  session.select("b6");
  const p = bank.find((p) => p.fen === initial.fen);
  assert.equal(Object.keys(p.answers)[0], "d8a8");
  checkFinish(session, p, "d8b6", "solved");
  session.hint();
  assert.equal(session.snapshot().phase, "play");
  assert.equal(session.snapshot().selected, "d8");
  assert.deepEqual(session.snapshot().board, initial.board);
  session.showAnswer();
  checkFinish(session, p, "d8a8", "revealed");
});

test("preview, wrong guess, hint, reply and comparison after completion", () => {
  const session = practice("consequence");
  const initial = session.snapshot();
  const p = bank.find((p) => p.fen === initial.fen);
  assert.equal(initial.prompt, intention(p));
  assert.deepEqual(initial.highlight, { from: "g6", to: "g7" });
  session.select("g7");
  assert.equal(
    session.snapshot().feedback.text,
    "Tap After to see the move first.",
  );
  session.preview("after");
  const after = session.snapshot();
  assert.equal(after.turn, "b");
  assert.deepEqual(after.board, position(new Chess(p.after)));
  assert.equal(
    after.prompt,
    "Your pawn moves from g6 to g7. Which of your pieces can they now take for free?",
  );
  session.select("g2");
  const hint = "Look at the landing square. Which enemy pieces attack it?";
  assert.deepEqual(session.snapshot().feedback, {
    kind: "wrong",
    text: "Try again. " + hint,
  });
  session.preview("before");
  assert.deepEqual(session.snapshot(), initial);
  session.hint();
  assert.deepEqual(session.snapshot(), {
    ...after,
    feedback: { kind: "hint", text: hint },
  });
  session.select("g7");
  checkFinish(session, p, "f6g7", "solved");
  session.preview("after");
  assert.deepEqual(session.snapshot(), { ...after, reps: 1 });
  session.retry();
  session.showAnswer();
  checkFinish(session, p, "f6g7", "revealed");
  session.preview("before");
  assert.deepEqual(session.snapshot(), { ...initial, reps: 1 });
});

test("changing either setting replaces the queue and clears previous progress", () => {
  const session = practice("consequence");
  session.next();
  session.preview("after");
  session.configure({ colour: "b" });
  const black = session.snapshot();
  assert.deepEqual(black.settings, { mode: "consequence", colour: "b" });
  assert.equal(black.progress.current, 1);
  assert.equal(black.phase, "before");
  session.next();
  session.showAnswer();
  session.configure({ mode: "capture" });
  const expected = round(bank, "capture", "b", () => 0);
  for (const p of expected) {
    const current = session.snapshot();
    assert.equal(current.fen, p.fen);
    assert.equal(current.phase, "play");
    assert.equal(current.selected, null);
    assert.deepEqual(current.settings, { mode: "capture", colour: "b" });
    session.next();
  }
});

test("editing a snapshot or the source bank cannot submit or replace an answer", () => {
  const input = structuredClone(bank);
  const session = createSession(input, { random: () => 0 });
  const initial = session.snapshot();
  const edited = session.snapshot();
  edited.settings.mode = "danger";
  edited.progress.current = 10;
  edited.board.h5 = ".";
  edited.order.reverse();
  edited.highlight.from = "a1";
  edited.phase = "solved";
  edited.feedback.kind = "solved";
  input.find((p) => p.fen === initial.fen).answers = { h5h6: "invented" };
  assert.deepEqual(session.snapshot(), initial);
  session.select("h5");
  session.select("h6");
  assert.equal(session.snapshot().feedback.kind, "wrong");
  session.select("g6");
  assert.equal(session.snapshot().phase, "solved");
  session.retry();
  assert.deepEqual(session.snapshot(), { ...initial, reps: 1 });
});

test("practice counts once per exercise, including after help", () => {
  const s = practice("capture");
  const check = (n) => assert.equal(s.snapshot().reps, n);
  check(0);
  s.select("h5");
  s.select("h6");
  check(0);
  s.hint();
  check(0);
  s.select("g6");
  check(1);
  s.retry();
  s.select("h5");
  s.select("g6");
  s.showAnswer();
  check(1);
  s.next();
  s.select("h5");
  s.select("g6");
  check(2);
  s.next();
  s.showAnswer();
  s.showAnswer();
  check(3);
  s.snapshot().reps = 55;
  check(3);
  s.configure({ mode: "consequence" });
  check(0);
  s.preview("after");
  s.hint();
  check(0);
  s.showAnswer();
  s.preview("before");
  s.preview("after");
  s.select("g7");
  check(1);
  s.configure({ colour: "b" });
  check(0);
  assert.equal(s.snapshot().phase, "before");
});
for (const completed of [0, 1, 7]) {
  test(`finish with ${completed} reps only on explicit advance`, () => {
    const s = practice("danger");
    for (let i = 0; i < 10; i++) {
      s.hint();
      if (i < completed) s.showAnswer();
      assert.notEqual(s.snapshot().phase, "complete");
      s.next();
    }
    const end = s.snapshot();
    assert.equal(end.phase, "complete");
    assert.equal(end.reps, completed);
    s.next();
    s.showAnswer();
    s.retry();
    s.hint();
    s.select("a1");
    s.preview("before");
    assert.deepEqual(s.snapshot(), end);
    s.configure({ mode: "mate" });
    assert.equal(s.snapshot().reps, 0);
    assert.equal(s.snapshot().phase, "play");
  });
}

test("every fork demonstration follows a legal example and stays one rep", () => {
  for (const p of bank.filter((p) => p.mode === "fork")) {
    const pool = [p, ...bank.filter((q) => q !== p)];
    const s = createSession(pool, {
      mode: "fork",
      colour: p.side,
      random: () => 0,
    });
    while (s.snapshot().fen !== p.fen) {
      assert.notEqual(s.snapshot().phase, "complete");
      s.next();
    }
    s.example();
    assert.equal(s.snapshot().example, undefined);
    s.hint();
    assert.equal(s.snapshot().reps, 0);
    s.showAnswer();
    const first = s.snapshot();
    const move = first.feedback.move;
    const { king, reply, take } = p.examples[move];
    assert.deepEqual(first.example.targets, [king, take.slice(2)]);
    const g = new Chess(p.fen);
    g.move(move);
    assert(g.isCheck());
    s.example();
    assert.match(s.snapshot().feedback.text, /One possible reply/);
    g.move(reply);
    assert.deepEqual(s.snapshot().board, position(g));
    s.example();
    const capture = g.move(take);
    assert.equal(capture.piece, "n");
    assert(["r", "q"].includes(capture.captured));
    assert.deepEqual(s.snapshot().board, position(g));
    assert.equal(s.snapshot().reps, 1);
    s.example();
    assert.deepEqual(s.snapshot(), first);
    s.retry();
    assert.equal(s.snapshot().example, undefined);
  }
});

test("either knight can solve a two-answer fork fixture", () => {
  const base = bank.find((p) => p.fen.startsWith("8/3k4/8/3n3P/4Q3/8/8/3K4 b"));
  const fixture = {
    ...base,
    fen: base.fen.replace("3K4 b", "3K3n b"),
    answers: { ...base.answers, h1f2: base.answers.d5c3.replace("c3", "f2") },
    examples: {
      ...base.examples,
      h1f2: { ...base.examples.d5c3, take: "f2e4" },
    },
  };
  const s = createSession([fixture, ...bank], {
    mode: "fork",
    colour: "b",
    random: () => 0,
  });
  s.next();
  s.next();
  for (const move of Object.keys(fixture.answers)) {
    s.retry();
    s.select(move.slice(0, 2));
    s.select(move.slice(2));
    checkFinish(s, fixture, move, "solved");
    s.example();
    s.example();
    assert.equal(s.snapshot().board.e4, "n");
    assert.equal(s.snapshot().reps, 1);
  }
});
