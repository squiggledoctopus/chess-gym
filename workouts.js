import fork from "./exercises/fork.js";
import { foundations } from "./exercises/foundations.js";
import capture from "./exercises/capture.js";
import danger from "./exercises/danger.js";
import mate from "./exercises/mate.js";
import consequence from "./exercises/consequence.js";

export const tacticalExercises = [capture, danger, mate, consequence, fork];
export const exercises = [...tacticalExercises, ...foundations];
export const workouts = [
  {
    id: "foundations",
    name: "Chess Foundations",
    children: ["coordinates", "setup"],
    icon: "foundations",
    benefit: "Get to know the board and set it up.",
  },
  {
    id: "coordinates",
    name: "Know your board",
    members: ["coordinates"],
    icon: "capture",
    benefit: "Find and name squares · 10 exercises",
  },
  {
    id: "setup",
    name: "Set up the board",
    members: ["setup"],
    icon: "mate",
    benefit: "Build the starting position · 4 steps",
  },
  {
    id: "capture",
    name: capture.name,
    members: ["capture"],
    benefit: "Find pieces you can safely take.",
    icon: "capture",
  },
  {
    id: "danger",
    name: danger.name,
    members: ["danger"],
    benefit: "Keep your pieces safe.",
    icon: "danger",
  },
  {
    id: "mate",
    name: mate.name,
    members: ["mate"],
    benefit: "Learn to finish the game.",
    icon: "mate",
  },
  {
    id: "consequence",
    name: consequence.name,
    members: ["consequence"],
    benefit: "Predict what could go wrong.",
    icon: "consequence",
  },
  {
    id: "fork",
    name: fork.name,
    members: ["fork"],
    icon: "fork",
    benefit: "Attack two pieces with one knight.",
  },
  {
    id: "mixed",
    name: "Mixed workout",
    members: ["capture", "danger", "mate", "consequence"],
    benefit: "A little bit of everything.",
    icon: "mixed",
  },
];
export const menu = [
  "foundations",
  "capture",
  "danger",
  "mate",
  "consequence",
  "fork",
  "mixed",
];

function index(items, label) {
  const map = new Map();
  for (const item of items) {
    if (!item.id || !item.name || map.has(item.id))
      throw Error("Invalid or duplicate " + label + " " + item.id);
    map.set(item.id, Object.freeze({ ...item }));
  }
  return (id) => {
    if (!map.has(id)) throw Error("Unknown " + label + " " + id);
    return map.get(id);
  };
}

export function createCatalog(definitions, plans, visible) {
  const exercise = index(definitions, "exercise");
  for (const e of definitions) {
    if (e.input === "template") {
      if (
        ![e.generate, e.begin, e.respond].every(
          (fn) => typeof fn === "function",
        )
      )
        throw Error("Incomplete exercise " + e.id);
      continue;
    }
    if (
      !["square", "move"].includes(e.input) ||
      typeof e.tier !== "function" ||
      typeof e.wrong !== "function" ||
      (e.preview
        ? typeof e.preview !== "function" ||
          typeof e.hint !== "function" ||
          !e.beforeTip ||
          e.input !== "square"
        : !e.tip || !e.prompt)
    )
      throw Error("Incomplete exercise " + e.id);
  }
  const workout = index(
    plans.map((w) => {
      if (w.children) {
        if (
          w.members ||
          !w.children.length ||
          new Set(w.children).size !== w.children.length
        )
          throw Error("Invalid group " + w.id);
        return { ...w, children: Object.freeze([...w.children]) };
      }
      if (
        !Array.isArray(w.members) ||
        !w.members.length ||
        new Set(w.members).size !== w.members.length
      )
        throw Error("Invalid members for " + w.id);
      if (
        w.members.map(exercise).some((e) => e.input === "template") &&
        w.members.length !== 1
      )
        throw Error("Template lessons require their own workout");
      return { ...w, members: Object.freeze([...w.members]) };
    }),
    "workout",
  );
  if (new Set(visible).size !== visible.length)
    throw Error("Duplicate menu entry");
  const cards = visible.map(workout);
  for (const w of cards.flatMap((c) => [c, ...(c.children ?? []).map(workout)]))
    if (!w.icon || !w.benefit) throw Error("Incomplete menu card " + w.id);
  return Object.freeze({ exercise, workout, cards: Object.freeze(cards) });
}
export const catalog = createCatalog(exercises, workouts, menu);
