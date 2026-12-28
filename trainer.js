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
  for (const tier of ["warmup", "choice", "busy"]) {
    const group = pool.filter((p) => trainingTier(p) === tier);
    while (group.length)
      result.push(...group.splice(Math.floor(Math.random() * group.length), 1));
  }
  return result;
}
function trainingTier(p) {
  if (p.mode === "capture") return p.tier;
  const count = p.fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
  return count <= 5 ? "warmup" : count <= 7 ? "choice" : "busy";
}
export function answer(p, input) {
  return Object.keys(p.answers).find((move) =>
    p.mode === "danger" || p.mode === "consequence"
      ? move.slice(2) === input
      : move === input,
  );
}
