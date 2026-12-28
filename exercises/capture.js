import { names } from "../board.js";
export default {
  id: "capture",
  name: "Spot the capture",
  input: "move",
  prompt:
    "Choose your piece, then take an enemy piece they can’t win straight back.",
  tip: "Look for an enemy piece with no one guarding it.",
  tier: (p) => p.tier,
  wrong(puzzle, { board, selected }, sq) {
    const input = selected + sq;
    const reply = puzzle.recaptures?.[input]?.[0];
    if (reply) {
      const from = reply.slice(0, 2);
      const defender = names[board[from].toLowerCase()];
      const attacker = names[board[selected].toLowerCase()];
      return {
        kind: "recapture",
        move: input,
        reply,
        text: `That capture is legal, but their ${defender} on ${from} can take your ${attacker} back on ${sq}. Try another capture.`,
      };
    }
    return {
      kind: "wrong",
      text:
        board[sq] === "."
          ? "That square is empty. Look for an enemy piece."
          : "That isn’t a legal free capture. Try tracing a different path.",
    };
  },
};
