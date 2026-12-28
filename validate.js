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
for (const mode of ["capture", "danger", "mate", "consequence"]) {
  const pool = bank.filter((p) => p.mode === mode);
  assert(pool.length >= 20 && new Set(pool.map((p) => p.side)).size === 2);
  console.log(mode, pool.length, "verified");
}
for (const side of ["w", "b"]) {
  const lessons = bank.filter(
    (p) => p.mode === "consequence" && p.side === side,
  );
  assert(
    lessons.length >= 10 && new Set(lessons.map((p) => p.cause)).size === 3,
  );
  const pool = bank.filter((p) => p.mode === "capture" && p.side === side);
  const count = (tier) => pool.filter((p) => p.tier === tier).length;
  assert(
    pool.length >= 10 &&
      [2, 3].includes(count("warmup")) &&
      count("choice") >= 4 &&
      count("busy") >= 3,
    "incomplete capture progression for " + side,
  );
}
