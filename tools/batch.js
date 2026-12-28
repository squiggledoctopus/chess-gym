// The Python generator cannot approve its own output. Stage only independently
// verified additions, and never write into the checkout's existing bank.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";
import { verify } from "../rules.js";
import bank from "../puzzles.js";
import games from "../games.json" with { type: "json" };
import { variants, tooSimilar } from "./diversity.js";

const [command, dir, out] = process.argv.slice(2);
if (command === "snapshot") {
  const count = out === undefined ? bank.length : Number(out);
  assert(Number.isInteger(count) && count > 0 && count <= bank.length);
  writeFileSync(dir, JSON.stringify(bank.slice(0, count)), { flag: "wx" });
} else if (command === "stage") {
  const read = (name) =>
    JSON.parse(readFileSync(join(dir, name + ".json"), "utf8"));
  const additions = read("puzzles"),
    histories = read("games");
  assert(additions.length > 0);
  assert.deepEqual(
    Object.keys(histories).sort(),
    additions.map((p) => p.fen).sort(),
  );
  const previous = bank.map((p) => variants(p.fen)[0]);
  for (const p of additions) {
    const views = variants(p.fen);
    assert(
      !previous.some((other) => views.some((v) => tooSimilar(v, other))),
      "duplicate or near duplicate: " + p.fen,
    );
    previous.push(views[0]);
    try {
      verify(p, histories[p.fen]);
    } catch (e) {
      console.error(p.fen);
      throw e;
    }
  }
  mkdirSync(out);
  writeFileSync(
    join(out, "puzzles.js"),
    "export default " +
      JSON.stringify([...bank, ...additions], null, 2) +
      ";\n",
  );
  writeFileSync(
    join(out, "games.json"),
    JSON.stringify({ ...games, ...histories }, null, 2) + "\n",
  );
  console.log(
    "Independently verified and staged",
    additions.length,
    "additions",
  );
} else throw Error("Use snapshot FILE [COUNT] or stage BATCH_DIR NEW_DIR");
