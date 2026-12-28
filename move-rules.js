import assert from "node:assert/strict";
import { Chess } from "chess.js";
import { names } from "./trainer.js";

export function explanation(cause, move, reply) {
  const piece = names[move.piece],
    target = names[reply.captured],
    attacker = names[reply.piece];
  const reasons = {
    unsafe: `Your ${piece} lands on ${move.to}, where it’s unguarded.`,
    guard: `Moving your ${piece} from ${move.from} stops it guarding your ${target} on ${reply.to}.`,
    line: `Your ${piece} leaves ${move.from}, opening a path for their ${attacker} to your ${target}.`,
  };
  const habit =
    cause === "unsafe"
      ? "Before you move, check who attacks the landing square."
      : "Before you move, check what the piece leaves behind.";
  return `${reasons[cause]} Their ${attacker} from ${reply.from} takes your ${target} on ${reply.to}. You can’t take it back. ${habit}`;
}

// Compare geometry on the actual starting board. Never change its side to move.
function causeOf(before, move, reply) {
  if (reply.to === move.to) return "unsafe";
  const defenders = before.attackers(reply.to, move.color);
  const attackers = before.attackers(reply.to, reply.color);
  const vacated = new Chess(before.fen());
  vacated.remove(move.from);
  if (attackers.length) {
    assert(attackers.includes(reply.from), "unrelated attacker");
    assert.deepEqual(
      defenders,
      [move.from],
      "expected the moving piece to be the sole guard",
    );
    assert(!vacated.isCheck(), "pinned guard");
    return "guard";
  }
  assert(!defenders.length && "rbq".includes(reply.piece), "ambiguous line");
  assert(
    vacated.attackers(reply.to, reply.color).includes(reply.from),
    "origin must block the line",
  );
  return "line";
}

export function preview(game, p) {
  const before = new Chess(game.fen());
  const enemy = p.side === "w" ? "b" : "w";
  for (const piece of before.board().flat()) {
    if (piece?.color === p.side && before.isAttacked(piece.square, enemy)) {
      assert(before.isAttacked(piece.square, p.side), "pre-existing danger");
    }
  }
  const move = game.move(p.proposal);
  assert.equal(move.lan, p.proposal);
  assert(
    !move.captured &&
      !move.promotion &&
      !move.isKingsideCastle() &&
      !move.isQueensideCastle(),
    "quiet move required",
  );
  assert.equal(game.turn(), enemy);
  assert.equal(game.fen(), p.after);
  assert(!game.isCheck() && !game.isGameOver(), "check or terminal preview");
  const replies = game.moves({ verbose: true });
  assert(
    !replies.some((r) => r.promotion || r.isEnPassant() || /[+#]/.test(r.san)),
    "forcing reply",
  );
  return { before, move, captures: replies.filter((r) => r.isCapture()) };
}

export function verifyConsequence(context, p, solutions) {
  const { before, move, captures } = context;
  assert.equal(
    captures.length,
    solutions.length,
    "unrelated or defended capture",
  );
  assert.equal(
    new Set(solutions.map((m) => m.to)).size,
    1,
    "expected one clear target",
  );
  for (const reply of solutions) {
    const cause = causeOf(before, move, reply);
    assert.equal(p.cause, cause);
    assert.equal(p.answers[reply.lan], explanation(cause, move, reply));
  }
}
