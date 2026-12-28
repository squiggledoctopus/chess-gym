import { density } from "./shared.js";
export default {
  id: "danger",
  name: "Spot the danger",
  input: "square",
  prompt:
    "Your opponent moves next. Tap one of your pieces they can take for free.",
  tip: "Follow the paths of enemy pieces. Which of yours is unguarded and in reach?",
  tier: density,
  hintQuestion: "What can it take?",
  wrong(puzzle, { board }, sq) {
    return {
      kind: "wrong",
      text:
        board[sq].toLowerCase() === "k"
          ? "The king is safe here. Look for another piece they can take."
          : "That piece isn’t hanging. " + this.tip,
    };
  },
};
