import { validateFoundations } from "./foundation-rules.js";
import assert from "node:assert/strict";
import bank from "./puzzles.js";
import histories from "./games.json" with { type: "json" };
import { tacticalExercises, catalog } from "./workouts.js";
import { verify, verifiedModes } from "./rules.js";
import { variants } from "./tools/diversity.js";

const seen = new Set();
assert.deepEqual(
  Object.keys(histories).sort(),
  bank.map((p) => p.fen).sort(),
  "history index",
);
for (const p of bank) {
  const placements = variants(p.fen);
  assert(
    !placements.some((key) => seen.has(key)),
    "duplicate or reflected board: " + p.fen,
  );
  seen.add(placements[0]);
  try {
    verify(p, histories[p.fen]);
  } catch (e) {
    console.error(p.fen);
    throw e;
  }
}

// Minimum pools per learner colour. Derive density from the verified FEN;
// the capture tier was independently checked against all legal captures.
const minimums = {
  capture: [10, 20, 20],
  danger: [10, 14, 16],
  mate: [10, 14, 16],
  fork: [4, 8, 8],
  consequence: [5, 7, 10, 25],
};
const ids = tacticalExercises.map((e) => e.id).sort();
assert.deepEqual(
  verifiedModes.slice().sort(),
  ids,
  "independent validator coverage",
);
assert.deepEqual(Object.keys(minimums).sort(), ids, "quota coverage");
for (const [mode, minimum] of Object.entries(minimums)) {
  for (const side of ["w", "b"]) {
    const pool = bank.filter((p) => p.mode === mode && p.side === side);
    const label = mode + " " + side;
    const required = mode === "fork" ? 20 : 50;
    assert(
      pool.length >= required,
      label + " needs at least " + required + " puzzles",
    );
    const counts = minimum.map(() => 0);
    for (const p of pool) {
      const n = p.fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
      const tier =
        mode === "capture"
          ? ["warmup", "choice", "busy"].indexOf(p.tier)
          : n <= 5
            ? 0
            : n <= 7
              ? 1
              : mode === "consequence" && n === 32
                ? 3
                : 2;
      assert.equal(
        catalog.exercise(mode).tier(p),
        ["warmup", "choice", "busy", "opening"][tier],
        "sampler tier differs from verified position",
      );
      counts[tier]++;
    }
    assert(
      minimum.every((n, i) => counts[i] >= n),
      label + " insufficient tier coverage " + counts,
    );
    if (mode === "consequence") {
      for (const cause of ["guard", "line", "unsafe"]) {
        assert(
          pool.filter((p) => p.cause === cause).length >= 3,
          label + " missing " + cause,
        );
        assert(
          pool.some(
            (p) =>
              p.cause === cause &&
              p.fen.split(" ")[0].replace(/[^a-z]/gi, "").length === 32,
          ),
          label + " missing opening " + cause,
        );
      }
      for (const kind of ["attack", "bishop", "passed", "centre"])
        assert(
          pool.some((p) => p.plan.kind === kind),
          label + " missing " + kind,
        );
    }
    console.log(label, pool.length, "verified, tiers", counts.join("/"));
  }
}
validateFoundations();
console.log("Verified Foundations templates and responses.");
