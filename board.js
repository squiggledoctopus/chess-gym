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
