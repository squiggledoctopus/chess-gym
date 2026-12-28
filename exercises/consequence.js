import { names, squares } from "../board.js";
import { density, shuffled } from "./shared.js";
const hints = {
  unsafe: "Look at the landing square. Which enemy pieces attack it?",
  guard: "Look at what the moving piece used to guard. Who attacks it now?",
  line: "Look along the lines through the empty starting square. What’s behind it?",
};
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

export default {
  id: "consequence",
  name: "Blunder check",
  input: "square",
  tier: (p) => density(p, true),
  busyTier: (random) => (random() < 0.5 ? "opening" : "busy"),
  variety: (p) => p.proposal,
  progression(random) {
    return [
      { tier: "warmup" },
      { tier: "choice" },
      { tier: "choice" },
      { tier: "busy" },
      { tier: "busy" },
      ...shuffled(["unsafe", "line", "guard"], random).map((cause) => ({
        tier: "opening",
        cause,
      })),
      { tier: "opening" },
      { tier: "opening" },
    ];
  },
  titles: {
    before: "Predict the reply",
    after: "Find the danger",
    solved: "The reply",
    revealed: "The reply",
  },
  replyPrompt: "Here’s how your opponent can reply.",
  beforeTip: "Tap After to see the move first.",
  preview(puzzle, phase, board) {
    const from = puzzle.proposal.slice(0, 2),
      to = puzzle.proposal.slice(2);
    const after = phase === "after";
    const piece = names[board[after ? to : from].toLowerCase()];
    return {
      highlight: { from, to },
      prompt: after
        ? `Your ${piece} moves from ${from} to ${to}. Which of your pieces can they now take for free?`
        : intention(puzzle),
      feedback: {
        kind: "instruction",
        text: after
          ? "Your opponent moves next. Tap the piece in danger."
          : "What could they take? Tap After to try the move.",
      },
    };
  },
  hint: (p) => hints[p.cause],
  wrong: (p) => ({ kind: "wrong", text: "Try again. " + hints[p.cause] }),
};
