import { test } from "node:test";
import assert from "node:assert/strict";
import { Chess } from "chess.js";
import { free, mates, verify } from "./rules.js";
import { round, answer } from "./trainer.js";
import bank from "./puzzles.js";
import histories from "./games.json" with { type: "json" };

test("pinned rook cannot leave e-file to take knight", () => {
  const g = new Chess("4r2k/8/8/8/8/8/1n2R3/4K3 w - - 0 1");
  assert(g.isAttacked("b2", "w"));
  assert(!free(g).some((m) => m.lan === "e2b2"));
});
test("no exercises starting in check", () => {
  const g = new Chess("4r2k/8/8/8/8/8/3b4/4K3 w - - 0 1");
  assert(g.isCheck());
  assert.deepEqual(free(g), []);
});
test("defender can take back", () => {
  const g = new Chess("r6k/8/n7/8/8/8/8/R6K w - - 0 1");
  assert.deepEqual(free(g), []);
  g.move("Rxa6");
  assert(g.move("Rxa6").isCapture());
});
test("free captures enumerate alternatives", () => {
  const g = new Chess("7k/8/n7/8/8/8/8/R2b3K w - - 0 1");
  assert.deepEqual(
    free(g)
      .map((m) => m.lan)
      .sort(),
    ["a1a6", "a1d1"],
  );
});
test("stalemate is not mate", () => {
  const g = new Chess("7k/5K2/8/6Q1/8/8/8/8 w - - 0 1");
  assert(!mates(g).some((m) => m.lan === "g5g6"));
  g.move("Qg6");
  assert(g.isStalemate());
});
test("all mates accepted, incomplete answer set rejected", () => {
  const p = bank.find((p) => Object.keys(p.answers).length > 1);
  const moves = Object.keys(p.answers);
  for (const move of moves) assert.equal(answer(p, move), move);
  assert(!answer(p, "a1a1"));
  assert.throws(() =>
    verify(
      { ...p, answers: { [moves[0]]: p.answers[moves[0]] } },
      histories[p.fen],
    ),
  );
});
for (const mode of ["capture", "danger", "mate", "mixed"])
  test(mode + " round without repeats", () => {
    const pool = round(bank, mode);
    assert.deepEqual(
      new Set(pool),
      new Set(bank.filter((p) => mode === "mixed" || p.mode === mode)),
    );
    assert.equal(pool.length, new Set(pool).size);
  });
test("a wrong piece or move cannot solve a puzzle", () => {
  for (const p of bank) {
    const wrong =
      p.mode === "danger"
        ? new Chess(p.fen).findPiece({ type: "k", color: p.side })[0]
        : "a1a1";
    assert.equal(answer(p, wrong), undefined);
  }
});
for (const side of ["w", "b"])
  for (const mode of ["capture", "danger", "mate", "mixed"]) {
    test(mode + " filters " + side, () => {
      const pool = round(bank, mode, side);
      assert.equal(pool.length, mode === "mixed" ? 30 : 10);
      assert.deepEqual(
        new Set(pool),
        new Set(
          bank.filter(
            (p) => p.side === side && (mode === "mixed" || p.mode === mode),
          ),
        ),
      );
    });
  }
