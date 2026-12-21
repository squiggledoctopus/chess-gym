import assert from "node:assert/strict";
import bank from "./puzzles.js";
import histories from "./games.json" with { type: "json" };
import { verify } from "./rules.js";
const seen = new Set();
for (const p of bank) {
  const board = p.fen.split(" ")[0];
  assert(!seen.has(board), "duplicate board");
  seen.add(board);
  try {
    verify(p, histories[p.fen]);
  } catch (e) {
    console.error(p.fen);
    throw e;
  }
}
for (const mode of ["capture", "danger", "mate"]) {
  const pool = bank.filter((p) => p.mode === mode);
  assert(pool.length >= 20 && new Set(pool.map((p) => p.side)).size === 2);
  console.log(mode, pool.length, "verified");
}
