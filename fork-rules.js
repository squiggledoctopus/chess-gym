import assert from "node:assert/strict";
import { names } from "./board.js";

const moves = (game) => game.moves({ verbose: true });
function after(game, move, check) {
  game.move(move);
  try {
    return check();
  } finally {
    game.undo();
  }
}

// Reject the whole position if a second apparent fork would teach a different rule.
export function forks(game, wins) {
  assert(!game.isCheck() && !game.isGameOver());
  assert(!wins.length, "competing mate");
  const legal = moves(game);
  assert(!legal.some((m) => m.captured), "competing capture");
  const solutions = [];
  for (const knight of legal.filter((m) => m.piece === "n")) {
    after(game, knight, () => {
      const enemy = game.turn();
      const attacked = game
        .board()
        .flat()
        .filter(
          (p) =>
            p?.color === enemy &&
            game.attackers(p.square, knight.color).includes(knight.to),
        );
      const king = attacked.find((p) => p.type === "k");
      const targets = attacked.filter((p) => ["q", "r"].includes(p.type));
      if (!king || !targets.length) return;
      assert.equal(targets.length, 1, "multiple heavy targets");
      const [target] = targets;
      const replies = moves(game);
      assert(replies.length && !game.isGameOver(), "no live reply");
      const lines = [];
      for (const reply of replies) {
        assert(!reply.captured, "capture during evasion");
        after(game, reply, () => {
          assert(!game.isCheck() && !game.isGameOver(), "countercheck or draw");
          const take = moves(game).find(
            (m) =>
              m.from === knight.to &&
              m.to === target.square &&
              m.captured === target.type,
          );
          assert(take, "no legal knight follow-up");
          after(game, take, () => {
            assert(!game.isGameOver(), "terminal continuation");
            assert(
              !moves(game).some(
                (r) => r.captured || r.promotion || /[+#]/.test(r.san),
              ),
              "immediate counterplay",
            );
          });
          lines.push({ king: king.square, reply: reply.lan, take: take.lan });
        });
      }
      solutions.push({ ...knight, lines, target });
    });
  }
  return solutions;
}

export const forkChecks = {
  solutions: forks,
  check(game, p, moves, solutions) {
    assert.deepEqual(
      Object.keys(p.examples).sort(),
      solutions.map((m) => m.lan).sort(),
    );
  },
  verifyMove(game, p, m) {
    const example = p.examples[m.lan];
    assert(game.isCheck());
    assert.deepEqual(
      example,
      m.lines.find((line) => line.reply === example.reply),
      "unverified example",
    );
    const piece = names[m.target.type];
    assert.equal(
      p.answers[m.lan],
      `The knight on ${m.to} checks the king on ${example.king} and attacks the ${piece} on ${m.target.square}. After any legal reply it can take the ${piece}.`,
    );
  },
};
