import { catalog } from "./workouts.js";
import { shuffled } from "./exercises/shared.js";
export { names, squares } from "./board.js";
export { intention } from "./exercises/consequence.js";

const size = 10;
const standard = [
  "warmup",
  "warmup",
  "choice",
  "choice",
  "choice",
  "choice",
  "busy",
  "busy",
  "busy",
  "busy",
];

function schedule(members, random, registry) {
  if (members.length === 1) {
    const [mode] = members;
    const slots =
      registry.exercise(mode).progression?.(random) ??
      standard.map((tier) => ({ tier }));
    if (slots.length !== size) throw Error("Expected ten exercises");
    return slots.map((slot) => ({ ...slot, mode }));
  }
  // Reserve one early and one late slot per member while they fit.
  // Larger groups use a shuffled cycle so nobody repeats before all have a turn.
  const slots = [];
  const add = (mode, tier) => {
    const exercise = registry.exercise(mode);
    if (tier === "busy" && exercise.busyTier) tier = exercise.busyTier(random);
    slots.push({ mode, tier });
  };
  if (members.length > size / 2) {
    const cycle = shuffled(members, random);
    standard.forEach((tier, i) => add(cycle[i % cycle.length], tier));
  } else {
    for (const m of shuffled(members, random)) add(m, "warmup");
    const middle = size - 2 * members.length;
    for (let i = 0; i < middle; i += members.length) {
      for (const m of shuffled(members, random).slice(0, middle - i))
        add(m, "choice");
    }
    for (const m of shuffled(members, random)) add(m, "busy");
  }
  return slots;
}
export function round(
  bank,
  mode,
  side = "both",
  random = Math.random,
  registry = catalog,
) {
  const { members } = registry.workout(mode);
  const first = registry.exercise(members[0]);
  if (first.input === "template") return first.generate(side, random);
  const colours = side === "both" ? shuffled(["w", "b"], random) : [side];
  const result = [];
  for (const slot of schedule(members, random, registry)) {
    const colour = colours[result.length % colours.length];
    const { tier, variety } = registry.exercise(slot.mode);
    const pool = bank.filter(
      (p) =>
        p.mode === slot.mode &&
        p.side === colour &&
        tier(p) === slot.tier &&
        (!slot.cause || slot.cause === p.cause) &&
        !result.some((other) => other.fen === p.fen),
    );
    if (!pool.length)
      throw Error(
        `Insufficient puzzles for ${slot.mode} ${colour} ${slot.tier}`,
      );
    const fresh = variety
      ? pool.filter(
          (p) =>
            !result.some(
              (other) => other.mode === p.mode && variety(other) === variety(p),
            ),
        )
      : pool;
    const choices = fresh.length ? fresh : pool;
    result.push(choices[Math.floor(random() * choices.length)]);
  }
  return result;
}
export function answer(p, input, registry = catalog) {
  const { input: kind } = registry.exercise(p.mode);
  return Object.keys(p.answers).find(
    (move) => (kind === "square" ? move.slice(2) : move) === input,
  );
}
