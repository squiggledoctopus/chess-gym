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
  return {
    before,
    after: new Chess(game.fen()),
    move,
    captures: replies.filter((r) => r.isCapture()),
  };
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
  verifyPlan(p.plan, before, context.after, move);
  for (const reply of solutions) {
    const cause = causeOf(before, move, reply);
    assert.equal(p.cause, cause);
    assert.equal(p.answers[reply.lan], explanation(cause, move, reply));
  }
}

// Verify the attraction on the preview board independently of the refutation.
function verifyPlan(plan, before, after, move) {
  const { from, to, color, piece } = move;
  const white = color === "w";
  const enemy = after.turn();
  switch (plan.kind) {
    case "escape":
      assert("nb".includes(piece));
      assert(before.isAttacked(from, enemy) && !after.isAttacked(to, enemy));
      break;
    case "centralise":
      assert.equal(piece, "n");
      assert(["d4", "d5", "e4", "e5"].includes(to));
      assert(!"cdef".includes(from[0]) || !"3456".includes(from[1]));
      break;
    case "develop":
      assert.equal(piece, "n");
      assert(
        (white ? ["b1", "g1"] : ["b8", "g8"]).includes(from),
        "expected knight home square",
      );
      assert((white ? ["c3", "f3"] : ["c6", "f6"]).includes(to));
      break;
    case "attack": {
      const targets = new Set(plan.targets);
      assert(
        targets.size === plan.targets.length && [1, 2].includes(targets.size),
      );
      for (const sq of targets) {
        assert.equal(after.get(sq)?.color, enemy);
        assert("nbrq".includes(after.get(sq).type));
        assert(!before.attackers(sq, color).includes(from));
        assert(after.attackers(sq, color).includes(to));
      }
      break;
    }
    case "passed": {
      assert.equal(piece, "p");
      assert((white ? "67" : "23").includes(to[1]));
      for (const pawn of after.findPiece({ type: "p", color: enemy })) {
        const nearby = Math.abs(pawn.charCodeAt(0) - to.charCodeAt(0)) <= 1;
        const ahead = white ? pawn[1] > to[1] : pawn[1] < to[1];
        assert(!(nearby && ahead), "opposing pawn ahead");
      }
      break;
    }
    case "bishop": {
      assert.equal(piece, "p");
      assert.equal(from[1], white ? "2" : "7");
      const home = { b: "c", g: "f" }[from[0]] + (white ? "1" : "8");
      assert.deepEqual(after.get(home), { type: "b", color });
      assert(after.attackers(from, color).includes(home));
      break;
    }
    case "centre": {
      assert.equal(piece, "p");
      const rank = white ? "4" : "5";
      assert(["d" + rank, "e" + rank].includes(to));
      for (const file of ["d", "e"])
        assert.deepEqual(after.get(file + rank), { type: "p", color });
      break;
    }
    default:
      assert.fail("unknown plan");
  }
}
