import { preview, verifyConsequence } from "./move-rules.js";
import { Chess } from "chess.js";
import assert from "node:assert/strict";
import { names } from "./trainer.js";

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

export function verify(p, history) {
  const game = new Chess();
  for (const u of history.split(" ")) {
    assert(!game.isGameOver(), "game already ended");
    game.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  }
  assert.equal(game.fen(), p.fen);
  assert(!game.isGameOver() && !game.isCheck());
  assert(["capture", "danger", "mate", "consequence"].includes(p.mode));
  assert(["w", "b"].includes(p.side));
  const danger = p.mode === "danger";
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
  if (p.mode === "consequence")
    assert(!moves.some((m) => m.isCapture()), "competing initial capture");
  const context = p.mode === "consequence" ? preview(game, p) : null;
  const solutions = p.mode === "mate" ? wins : free(game);
  assert(solutions.length, "no solution");
  if (p.mode !== "mate") {
    assert.equal(wins.length, 0);
    const captures = moves.filter((m) => m.isCapture());
    if (context) verifyConsequence(context, p, solutions);
    else if (danger) assert.equal(captures.length, 1);
    else verifyChoices(game, p, captures, solutions);
  }
  assert.deepEqual(
    Object.keys(p.answers).sort(),
    solutions.map((m) => m.lan).sort(),
  );
  for (const m of solutions) {
    const piece = names[m.piece];
    game.move(m);
    if (p.mode === "mate") {
      assert(game.isCheckmate());
      assert.equal(
        p.answers[m.lan],
        `The ${piece} moves from ${m.from} to ${m.to}. The king is in check with no legal escape.`,
      );
    } else {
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
          `${danger ? "Their" : "Your"} ${piece} on ${m.from} takes the unguarded ${names[m.captured]} on ${m.to}. ${danger ? "You" : "They"} cannot take it back.`,
        );
    }
    game.undo();
  }
}
