"""Generate proposals using python-chess. All output still needs chess.js review."""

from contextlib import contextmanager

import chess

sq = chess.square_name
name = chess.piece_name


@contextmanager
def played(board, move):
    board.push(move)
    try:
        yield
    finally:
        board.pop()


def quiet_finish(b, move):
    with played(b, move):
        return not (
            b.is_check()
            or b.is_game_over()
            or any(
                b.is_capture(r) or r.promotion or b.gives_check(r)
                for r in b.legal_moves
            )
        )


def mating_moves(b, moves):
    for m in moves:
        if b.gives_check(m):
            with played(b, m):
                mate = b.is_checkmate()
            if mate:
                yield m


def mate(b, wins):
    answers = {}
    for m in wins:
        piece = name(b.piece_type_at(m.from_square))
        answers[m.uci()] = (
            f"The {piece} moves from {sq(m.from_square)} to {sq(m.to_square)}. "
            "The king is in check with no legal escape."
        )
    return dict(answers=answers)


def capture(b, caps, mode, tier):
    danger = mode == "danger"
    answers, replies = {}, {}
    for m in caps:
        a, t = m.from_square, m.to_square
        piece, target = name(b.piece_type_at(a)), name(b.piece_type_at(t))
        if piece == "king":
            return None
        if b.is_attacked_by(not b.turn, t):
            with played(b, m):
                back = sorted(
                    r.uci() for r in b.generate_legal_captures() if r.to_square == t
                )
            if not back or any(len(r) != 4 for r in back):
                return None
            replies[m.uci()] = back
        elif quiet_finish(b, m):
            answers[m.uci()] = (
                f"{'Their' if danger else 'Your'} {piece} on {sq(a)} takes "
                f"the unguarded {target} on {sq(t)}. "
                f"{'You' if danger else 'They'} cannot take it back."
            )
        else:
            return None
    if not answers or (len(caps) > 1 and not replies):
        return None
    if danger:
        return dict(answers=answers)
    return dict(answers=answers, tier=tier, recaptures=replies)


def motive(b, m, replies):
    """Look for a real inducement, independent of the piece lost."""
    a, t = m.from_square, m.to_square
    white = not b.turn
    piece = b.piece_type_at(t)
    if piece == chess.PAWN:
        home = 1 if white else 6
        if a // 8 == home and a % 8 in (1, 6) and abs(t - a) == 8:
            bishop = a + (1 if a % 8 == 1 else -1) + (-8 if white else 8)
            if b.piece_at(bishop) == chess.Piece(chess.BISHOP, white):
                return dict(kind="bishop")
        if t in ([chess.D4, chess.E4] if white else [chess.D5, chess.E5]):
            if b.piece_at(t + (1 if t % 8 == 3 else -1)) == chess.Piece(
                chess.PAWN, white
            ):
                return dict(kind="centre")
        if t // 8 >= 5 if white else t // 8 <= 2:
            forward = 1 if white else -1
            if not b.piece_at(t + 8 * forward) and not any(
                abs(x % 8 - t % 8) <= 1 and (x // 8 - t // 8) * forward > 0
                for x in b.pieces(chess.PAWN, b.turn)
            ):
                return dict(kind="passed")

    if (
        piece == chess.KNIGHT
        and sq(a) in (("b1", "g1") if white else ("b8", "g8"))
        and sq(t) in ("c3", "f3", "c6", "f6")
    ):
        return dict(kind="develop")

    if (
        piece == chess.KNIGHT
        and sq(t) in ("d4", "d5", "e4", "e5")
        and chess.BB_KNIGHT_ATTACKS[a].bit_count() < 8
    ):
        return dict(kind="centralise")

    targets = b.attacks(t) & b.occupied_co[b.turn] & ~b.pawns
    # Don't call attacking the immediate capturer a tempting move.
    targets = [x for x in targets if x not in {r.from_square for r in replies}]
    if not targets or len(targets) > 2:
        return None
    if (
        piece != chess.PAWN
        and len(targets) == 1
        and b.piece_type_at(targets[0]) < chess.ROOK
    ):
        return None
    return dict(kind="attack", targets=list(map(sq, targets)))


def consequence(b, m):
    a, t = m.from_square, m.to_square
    us = b.turn
    if b.piece_type_at(a) not in (chess.PAWN, chess.KNIGHT, chess.BISHOP):
        return None
    if b.gives_check(m) or b.is_pinned(us, a):
        return None
    attacked = b.is_attacked_by(not us, a)
    with played(b, m):
        replies = list(b.generate_legal_captures())
        if not replies or len({r.to_square for r in replies}) != 1:
            return None
        victim = replies[0].to_square
        if victim == t and any(
            b.piece_type_at(r.from_square) == chess.KING for r in replies
        ):
            return None
        if b.is_attacked_by(us, victim) or any(
            r.promotion or b.is_en_passant(r) for r in replies
        ):
            return None
        plan = motive(b, m, replies)
        if (
            not plan
            and attacked
            and not b.is_attacked_by(b.turn, t)
            and b.piece_type_at(t) in (chess.KNIGHT, chess.BISHOP)
        ):
            plan = dict(kind="escape")
        if not plan or any(r.promotion or b.gives_check(r) for r in b.legal_moves):
            return None
        if any(not quiet_finish(b, r) for r in replies):
            return None
        target = name(b.piece_type_at(victim))
        after = b.fen()

    piece = name(b.piece_type_at(a))
    if plan["kind"] == "attack" and any(
        b.is_attacked_by(us, chess.parse_square(x))
        and a in b.attackers(us, chess.parse_square(x))
        for x in plan["targets"]
    ):
        return None
    if victim == t:
        cause = "unsafe"
    elif b.is_attacked_by(not us, victim) and list(b.attackers(us, victim)) == [a]:
        cause = "guard"
    elif (
        not b.is_attacked_by(not us, victim)
        and not b.is_attacked_by(us, victim)
        and all(
            chess.between(r.from_square, victim) & chess.BB_SQUARES[a] for r in replies
        )
    ):
        cause = "line"
    else:
        return None

    answers = {}
    for r in replies:
        attacker = name(b.piece_type_at(r.from_square))
        why = {
            "unsafe": f"Your {piece} lands on {sq(t)}, where it’s unguarded.",
            "guard": f"Moving your {piece} from {sq(a)} stops it guarding your {target} on {sq(victim)}.",
            "line": f"Your {piece} leaves {sq(a)}, opening a path for their {attacker} to your {target}.",
        }
        habit = (
            "check who attacks the landing square."
            if cause == "unsafe"
            else "check what the piece leaves behind."
        )
        answers[r.uci()] = (
            f"{why[cause]} Their {attacker} from {sq(r.from_square)} takes your "
            f"{target} on {sq(victim)}. You can’t take it back. Before you move, {habit}"
        )
    return dict(proposal=m.uci(), after=after, cause=cause, plan=plan, answers=answers)


def development(b, m):
    """Weights for opening play. No capture races or early queen raids."""
    if b.is_capture(m) or b.is_castling(m):
        return 0
    a, t = m.from_square, m.to_square
    if b.is_attacked_by(not b.turn, t) and not b.is_attacked_by(b.turn, t):
        return 0
    piece = b.piece_type_at(a)
    if piece in (chess.BISHOP, chess.KNIGHT) and a // 8 in (0, 7):
        return 10 if t % 8 not in (0, 7) else 1
    if piece == chess.PAWN and a // 8 in (1, 6):
        return [1, 4, 6, 12, 12, 1, 5, 1][a % 8]
    return 0


def positions(rng, opening, preserve=False):
    b = chess.Board()
    learner = rng.choice([True, False]) if preserve else None
    keep_queen = preserve and rng.random() < 0.65
    for ply in range(14 if opening else 180 if preserve else 115):
        moves = list(b.legal_moves)
        if (
            not moves
            or b.is_insufficient_material()
            or b.halfmove_clock >= 65
            or b.is_repetition(3)
        ):
            break
        n = b.occupied.bit_count()
        caps = [m for m in moves if b.is_capture(m)]
        if (
            ply >= 5
            and (opening or n <= 16)
            and not b.is_check()
            and not any(
                m.promotion or b.is_castling(m) or b.is_en_passant(m) for m in moves
            )
        ):
            yield b, moves, caps, n
        if opening:
            weights = [development(b, m) for m in moves]
            if not sum(weights):
                break
            move = rng.choices(moves, weights)[0]
        elif preserve:
            # Bias simulated exchanges toward retaining the last knight and target.
            knights = b.knights & b.occupied_co[learner]
            targets = (b.queens if keep_queen else b.queens | b.rooks) & b.occupied_co[not learner]
            protected = {chess.lsb(bb) for bb in (knights, targets) if bb.bit_count() == 1}
            allowed = [m for m in moves if m.to_square not in protected and not m.promotion]
            if not allowed:
                break
            captures = [m for m in allowed if b.is_capture(m)]
            quiet = [m for m in allowed if not b.is_capture(m)]
            move = rng.choice((captures if n > 7 or (n > 5 and rng.random() < 0.18) else quiet) or allowed)
        elif caps and (n > 9 or rng.random() < 0.58):
            move = rng.choice(caps)
        else:
            checks = (
                [m for m in moves if b.gives_check(m)]
                if n <= 10 and rng.random() < 0.32
                else []
            )
            move = rng.choice(checks or moves)
        b.push(move)


def forks(b, moves):
    """Keep only clear single-target forks with a safe continuation."""
    answers, examples = {}, {}
    king = b.king(not b.turn)
    heavy = (b.queens | b.rooks) & b.occupied_co[not b.turn]
    if not heavy or not b.knights & b.occupied_co[b.turn]:
        return None
    for m in moves:
        if b.piece_type_at(m.from_square) != chess.KNIGHT:
            continue
        attacks = chess.BB_KNIGHT_ATTACKS[m.to_square]
        targets = attacks & heavy
        if not (attacks & chess.BB_SQUARES[king] and targets):
            continue
        if targets.bit_count() != 1:
            return None
        target = chess.lsb(targets)
        piece = name(b.piece_type_at(target))
        take = chess.Move(m.to_square, target)
        with played(b, m):
            replies = sorted(b.legal_moves, key=lambda r: r.uci())
            if not replies or b.is_game_over():
                return None
            for reply in replies:
                if b.is_capture(reply) or b.gives_check(reply):
                    return None
                with played(b, reply):
                    if b.is_game_over() or not b.is_legal(take):
                        return None
                    with played(b, take):
                        if b.is_game_over() or any(
                            r.promotion or b.is_capture(r) or b.gives_check(r)
                            for r in b.legal_moves
                        ):
                            return None
        answers[m.uci()] = (
            f"The knight on {sq(m.to_square)} checks the king on {sq(king)} "
            f"and attacks the {piece} on {sq(target)}. "
            f"After any legal reply it can take the {piece}."
        )
        examples[m.uci()] = dict(king=sq(king), reply=replies[0].uci(), take=take.uci())
    return dict(answers=answers, examples=examples) if answers else None
