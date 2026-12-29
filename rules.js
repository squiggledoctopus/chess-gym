import { forkChecks } from "./fork-rules.js";
import { preview, verifyConsequence } from "./move-rules.js";
import { Chess } from "chess.js";
import assert from "node:assert/strict";
import { names } from "./board.js";

export const mates = (game) =>
  game.moves({ verbose: true }).filter((m) => m.san.endsWith("#"));
export function free(game) {
  if (game.isCheck()) return [];
  return game.moves({ verbose: true }).filter((m) => {
    if (
      !m.isCapture() ||
      m.promotion ||
      game.isAttacked(m.to, m.color === "w" ? "b" : "w")
    )
      return false;
    game.move(m);
    const safe = !game
      .moves({ verbose: true })
      .some((r) => r.to === m.to || r.san.endsWith("#"));
    game.undo();
    return safe;
  });
}
// A geometric guard may be pinned. Only legal replies count as examples.
export function recaptures(game, move) {
  game.move(move);
  const replies = game
    .moves({ verbose: true })
    .filter((r) => r.isCapture() && r.to === move.to);
  game.undo();
  return replies.map((r) => r.lan).sort();
}

function verifyChoices(game, p, captures, solutions) {
  const replies = {};
  for (const move of captures) {
    if (solutions.some((s) => s.lan === move.lan)) continue;
    const legal = recaptures(game, move);
    assert(
      legal.length && legal.every((r) => r.length === 4),
      "expected an ordinary legal recapture",
    );
    replies[move.lan] = legal;
  }
  assert.deepEqual(p.recaptures, replies);
  if (captures.length === 1) assert.equal(p.tier, "warmup");
  else {
    assert(Object.keys(replies).length, "missing defended choice");
    assert.equal(
      p.tier,
      game.board().flat().filter(Boolean).length < 8 ? "choice" : "busy",
    );
  }
}

function verifyMate(game, p, m) {
  const piece = names[m.piece];

  assert(game.isCheckmate());
  assert.equal(
    p.answers[m.lan],
    `The ${piece} moves from ${m.from} to ${m.to}. The king is in check with no legal escape.`,
  );
}
function verifyCapture(game, p, m, context) {
  const piece = names[m.piece];

  assert(!game.isGameOver() && !game.isCheck());
  assert(
    !game
      .moves({ verbose: true })
      .some(
        (r) =>
          r.promotion ||
          r.captured ||
          r.san.includes("+") ||
          r.san.includes("#"),
      ),
  );
  if (!context)
    assert.equal(
      p.answers[m.lan],
      `${p.side !== m.color ? "Their" : "Your"} ${piece} on ${m.from} takes the unguarded ${names[m.captured]} on ${m.to}. ${p.side !== m.color ? "You" : "They"} cannot take it back.`,
    );
}
function captureSolutions(game, wins) {
  assert.equal(wins.length, 0);
  return free(game);
}
const captureChecks = {
  solutions: captureSolutions,
  verifyMove: verifyCapture,
};

// Offline dispatch is deliberately independent of the runtime exercise definitions.
const validators = {
  fork: forkChecks,
  capture: {
    ...captureChecks,
    check(game, p, moves, solutions) {
      verifyChoices(
        game,
        p,
        moves.filter((m) => m.isCapture()),
        solutions,
      );
    },
  },
  danger: {
    ...captureChecks,
    opponent: true,
    check(game, p, moves) {
      assert.equal(moves.filter((m) => m.isCapture()).length, 1);
    },
  },
  mate: { solutions: (game, wins) => wins, verifyMove: verifyMate },
  consequence: {
    ...captureChecks,
    prepare(game, p, moves) {
      assert(!moves.some((m) => m.isCapture()), "competing initial capture");
      return preview(game, p);
    },
    check(game, p, moves, solutions, context) {
      verifyConsequence(context, p, solutions);
    },
  },
};
export const verifiedModes = Object.keys(validators);

export function verify(p, history) {
  const game = new Chess();
  for (const u of history.split(" ")) {
    assert(!game.isGameOver(), "game already ended");
    game.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  }
  assert.equal(game.fen(), p.fen);
  assert(!game.isGameOver() && !game.isCheck());
  assert(Object.hasOwn(validators, p.mode), "unknown exercise");
  const rules = validators[p.mode];
  assert(["w", "b"].includes(p.side));
  const danger = !!rules.opponent;
  assert.equal(game.turn() !== p.side, danger);
  const moves = game.moves({ verbose: true });
  assert(
    !moves.some(
      (m) =>
        m.promotion ||
        m.isEnPassant() ||
        m.isKingsideCastle() ||
        m.isQueensideCastle(),
    ),
  );
  const wins = mates(game);
  const context = rules.prepare?.(game, p, moves);
  const solutions = rules.solutions(game, wins);
  assert(solutions.length, "no solution");
  rules.check?.(game, p, moves, solutions, context);
  assert.deepEqual(
    Object.keys(p.answers).sort(),
    solutions.map((m) => m.lan).sort(),
  );
  for (const m of solutions) {
    game.move(m);
    rules.verifyMove(game, p, m, context);
    game.undo();
  }
}
