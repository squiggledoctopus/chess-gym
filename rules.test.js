import { test } from "node:test";
import assert from "node:assert/strict";
import { Chess } from "chess.js";
import { free, mates, verify, recaptures } from "./rules.js";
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
  const p = bank.find(
    (p) => p.mode === "mate" && Object.keys(p.answers).length > 1,
  );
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

test("pinned defender attacks d6 but cannot recapture there", () => {
  const game = new Chess("4k3/8/3pr3/2B5/8/8/8/K3R3 w - - 0 1");
  assert(game.isAttacked("d6", "b"));
  const move = game.moves({ verbose: true }).find((m) => m.lan === "c5d6");
  assert.deepEqual(recaptures(game, move), []);
  assert(!free(game).some((m) => m.lan === move.lan));
});
test("capture tiers require real choices and verified replies", () => {
  const warm = bank.find((p) => p.tier === "warmup");
  assert.throws(() => verify({ ...warm, tier: "choice" }, histories[warm.fen]));
  const p = bank.find(
    (p) => p.tier === "choice" && Object.keys(p.answers).length > 1,
  );
  const [first, other] = Object.keys(p.answers);
  const bad = Object.keys(p.recaptures)[0];
  assert.equal(answer(p, other), other);
  assert.equal(answer(p, bad), undefined);
  for (const change of [
    { tier: "busy" },
    { answers: { [first]: p.answers[first] } },
    { answers: { ...p.answers, [bad]: "free" } },
    { recaptures: { [bad]: ["a1" + bad.slice(2)] } },
    { recaptures: {} },
  ])
    assert.throws(() => verify({ ...p, ...change }, histories[p.fen]));
});
for (const side of ["w", "b", "both"])
  test("ordered capture choices for " + side, () => {
    for (const mode of ["mixed", "capture"]) {
      const pool = round(bank, mode, side).filter((p) => p.mode === "capture");
      const factor = side === "both" ? 2 : 1;
      assert.deepEqual(
        pool.map((p) => p.tier),
        [
          ...Array(2 * factor).fill("warmup"),
          ...Array(4 * factor).fill("choice"),
          ...Array(4 * factor).fill("busy"),
        ],
      );
      assert.equal(new Set(pool.map((p) => p.fen)).size, pool.length);
    }
  });
