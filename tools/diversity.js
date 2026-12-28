import { squares } from "../trainer.js";

export function variants(fen) {
  const board = Object.values(squares(fen));
  return [0, 7, 56, 63].map((mask) =>
    board
      .map((_, i) => {
        const piece = board[i ^ mask];
        return mask < 56
          ? piece
          : piece === piece.toUpperCase()
            ? piece.toLowerCase()
            : piece.toUpperCase();
      })
      .join(""),
  );
}
export function tooSimilar(a, b) {
  let changes = 0;
  for (let i = 0; i < 64; i++) {
    if (a[i] !== b[i]) changes += a[i] === "." || b[i] === "." ? 1 : 2;
    if (changes > 2) return false;
  }
  return true;
}
