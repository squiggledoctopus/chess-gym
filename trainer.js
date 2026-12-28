export const names = {
  p: "pawn",
  b: "bishop",
  r: "rook",
  q: "queen",
  k: "king",
  n: "knight",
};
export function squares(fen) {
  const rows = fen
    .split(" ")[0]
    .replaceAll("/", "")
    .replace(/\d/g, (d) => ".".repeat(Number(d)));
  return Object.fromEntries(
    [...rows].map((p, i) => ["abcdefgh"[i % 8] + (8 - Math.floor(i / 8)), p]),
  );
}
function shuffled(items, random) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function schedule(mode, random) {
  const slots = [];
  function add(mode, tier, count = 1, cause) {
    for (let i = 0; i < count; i++) slots.push({ mode, tier, cause });
  }
  if (mode === "mixed") {
    const modes = ["capture", "danger", "mate", "consequence"];
    for (const m of shuffled(modes, random)) add(m, "warmup");
    for (const m of shuffled(modes, random).slice(0, 2)) add(m, "choice");
    for (const m of shuffled(modes, random)) {
      add(m, m === "consequence" && random() < 0.5 ? "opening" : "busy");
    }
  } else if (mode === "consequence") {
    add(mode, "warmup");
    add(mode, "choice", 2);
    add(mode, "busy", 2);
    // Reserve each cause before drawing freely from the remaining openings.
    for (const cause of shuffled(["unsafe", "line", "guard"], random))
      add(mode, "opening", 1, cause);
    add(mode, "opening", 2);
  } else {
    add(mode, "warmup", 2);
    add(mode, "choice", 4);
    add(mode, "busy", 4);
  }
  return slots;
}

export function round(bank, mode, side = "both", random = Math.random) {
  const colours = side === "both" ? shuffled(["w", "b"], random) : [side];
  const result = [];
  for (const slot of schedule(mode, random)) {
    const colour = colours[result.length % colours.length];
    const pool = bank.filter(
      (p) =>
        p.mode === slot.mode &&
        p.side === colour &&
        trainingTier(p) === slot.tier &&
        (!slot.cause || slot.cause === p.cause) &&
        !result.includes(p),
    );
    if (!pool.length)
      throw Error("Insufficient puzzles for " + slot.mode + " " + slot.tier);
    const fresh =
      slot.mode === "consequence"
        ? pool.filter(
            (p) => !result.some((other) => other.proposal === p.proposal),
          )
        : pool;
    const choices = fresh.length ? fresh : pool;
    result.push(choices[Math.floor(random() * choices.length)]);
  }
  return result;
}
function trainingTier(p) {
  if (p.mode === "capture") return p.tier;
  const count = p.fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
  if (p.mode === "consequence" && count === 32) return "opening";
  return count <= 5 ? "warmup" : count <= 7 ? "choice" : "busy";
}
export function answer(p, input) {
  return Object.keys(p.answers).find((move) =>
    p.mode === "danger" || p.mode === "consequence"
      ? move.slice(2) === input
      : move === input,
  );
}

// Describe the intended benefit without revealing the opponent's reply.
export function intention(p) {
  const from = p.proposal.slice(0, 2),
    to = p.proposal.slice(2);
  const board = squares(p.fen);
  const piece = (sq) => names[board[sq].toLowerCase()];
  const start = `You could move your ${piece(from)} from ${from} to ${to}`;
  switch (p.plan.kind) {
    case "escape":
      return `${start} to get it out of attack.`;
    case "centralise":
      return `${start} to control more squares from the centre.`;
    case "develop":
      return `${start} to bring it into play near the centre.`;
    case "passed":
      return `${start}, one step closer to promotion.`;
    case "centre":
      return `${start} to put two pawns in the centre.`;
    case "bishop":
      return `${start} to make room for your bishop on ${from}.`;
    case "attack": {
      const targets = p.plan.targets.map((sq) => `their ${piece(sq)} on ${sq}`);
      return `${start} to ${targets.length === 2 ? "fork" : "attack"} ${targets.join(" and ")}.`;
    }
  }
}
