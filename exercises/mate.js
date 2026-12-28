import { density } from "./shared.js";
export default {
  id: "mate",
  name: "Checkmate in one",
  input: "move",
  prompt:
    "Choose your piece, then its destination to give checkmate in one move.",
  tip: "Look for a check that covers the king’s last escape squares.",
  tier: density,
  completion: "Checkmate",
  wrong: () => ({
    kind: "wrong",
    text: "That doesn’t deliver legal checkmate.",
  }),
};
