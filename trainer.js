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
  // Shuffle within tiers so the sparsest boards always come first.
  const count = (p) => p.fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
  const result = [];
  for (const limit of [5, 7, 64]) {
    const tier = pool.filter((p) => count(p) <= limit && !result.includes(p));
    while (tier.length)
      result.push(...tier.splice(Math.floor(Math.random() * tier.length), 1));
  }
  return result;
}
export function answer(p, input) {
  return Object.keys(p.answers).find((move) =>
    p.mode === "danger" ? move.slice(2) === input : move === input,
  );
}
