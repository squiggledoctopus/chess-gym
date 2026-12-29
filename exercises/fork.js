import { density } from "./shared.js";
import { names, squares } from "../board.js";

export default {
  id: "fork",
  name: "Find the fork",
  input: "move",
  tier: density,
  prompt:
    "Check with a knight and attack a queen or rook you can take after any reply.",
  tip: "A fork attacks two or more pieces at once. It’s hard to save both.",
  hintQuestion: "Which knight jump attacks both the king and a queen or rook?",
  wrong: () => ({
    kind: "wrong",
    text: "That doesn’t make the fork we’re looking for. Look for a knight check that also threatens a queen or rook.",
  }),
  example(puzzle, move) {
    const { king, reply, take } = puzzle.examples[move];
    const target = take.slice(2);
    const piece = names[squares(puzzle.fen)[target].toLowerCase()];
    return [
      { targets: [king, target], button: "Show one possible reply" },
      {
        move: reply,
        text: `One possible reply. The king moves from ${king} to ${reply.slice(2)}. The knight still attacks the ${piece} on ${target}.`,
        targets: [target],
        button: "Show the knight capture",
      },
      {
        move: take,
        text: `In this example the knight moves from ${take.slice(0, 2)} to ${target} and takes the ${piece}.`,
        targets: [],
        button: "See the fork again",
      },
    ];
  },
};
