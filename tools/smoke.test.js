import { tacticalExercises } from "../workouts.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("bounded reproducible search and independent acceptance", (t) => {
  const root = mkdtempSync(join(tmpdir(), "chess-smoke-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const path = (name) => join(root, name);
  const read = (name) => JSON.parse(readFileSync(path(name), "utf8"));
  const run = (...args) =>
    execFileSync(process.execPath, ["tools/batch.js", ...args], {
      stdio: "pipe",
    });
  run("snapshot", path("base"));
  const generate = (dir, limit) =>
    execFileSync(
      "python3",
      [
        "-B",
        "tools/generate.py",
        "--out",
        path(dir),
        "--base",
        path("base"),
        "--targets",
        "tools/smoke.json",
        "--seed",
        "11",
        "--max-games",
        String(limit),
      ],
      { stdio: "pipe" },
    );
  assert.throws(() => generate("short", 1), { status: 2 });
  assert.equal(read("short/report.json").games, 1);
  assert(Object.keys(read("short/report.json").shortfall).length);
  generate("a", 300);
  generate("b", 300);
  for (const file of ["report.json", "report.md", "games.json", "puzzles.json"])
    assert.deepEqual(
      readFileSync(path("a/" + file)),
      readFileSync(path("b/" + file)),
    );
  const puzzles = read("a/puzzles.json");
  assert.deepEqual(
    new Set(puzzles.map((p) => p.mode + p.side)),
    new Set(tacticalExercises.flatMap(({ id }) => [id + "w", id + "b"])),
    "generator coverage",
  );
  const stage = () => run("stage", path("a"), path("verified"));
  stage();
  const games = read("a/games.json");
  const save = (file, data) =>
    writeFileSync(path("a/" + file + ".json"), JSON.stringify(data));
  const fen = puzzles[0].fen;
  save("games", { ...games, [fen]: "a1a8" });
  assert.throws(() => run("stage", path("a"), path("illegal")), /Invalid move/);
  save("games", games);
  const original = puzzles[0].answers;
  puzzles[0].answers = {};
  save("puzzles", puzzles);
  assert.throws(() => run("stage", path("a"), path("wrong")), /AssertionError/);
  puzzles[0].answers = original;
  const duplicate = { ...puzzles[0], fen: fen.replace(/\d+$/, "999") };
  save("puzzles", [...puzzles, duplicate]);
  save("games", { ...games, [duplicate.fen]: games[fen] });
  assert.throws(
    () => run("stage", path("a"), path("duplicate")),
    /duplicate or near duplicate/,
  );
});
