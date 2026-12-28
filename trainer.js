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
export function round(bank, mode, side = "both") {
  const pool = bank.filter(
    (p) =>
      (mode === "mixed" || p.mode === mode) &&
      (side === "both" || p.side === side),
  );
  const result = [];
  for (const tier of ["warmup", "choice", "busy", "opening"]) {
    const group = pool.filter((p) => trainingTier(p, mode) === tier);
    while (group.length)
      result.push(...group.splice(Math.floor(Math.random() * group.length), 1));
  }
  return result;
}
function trainingTier(p, mode) {
  if (p.mode === "capture") return p.tier;
  const count = p.fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
  // Keep Mixed interleaved rather than ending with only this exercise.
  if (mode === "consequence" && count === 32) return "opening";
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
