export default [
  {
    mode: "capture",
    side: "w",
    fen: "8/8/6n1/7P/8/4k3/6K1/8 w - - 3 39",
    answers: {
      h5g6: "Your pawn on h5 takes the unguarded knight on g6. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/8/8/4p3/5N2/8/8/2K4k b - - 0 42",
    answers: {
      e5f4: "Your pawn on e5 takes the unguarded knight on f4. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "capture",
    side: "w",
    fen: "3k4/8/6r1/K6P/8/8/8/8 w - - 1 41",
    answers: {
      h5g6: "Your pawn on h5 takes the unguarded rook on g6. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/8/2k5/4K3/8/p7/1N6/8 b - - 1 35",
    answers: {
      a3b2: "Your pawn on a3 takes the unguarded knight on b2. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/5k2/6p1/6Q1/8/6p1/K7/8 w - - 0 45",
    answers: {
      g5g3: "Your queen on g5 takes the unguarded pawn on g3. They cannot take it back.",
    },
    tier: "choice",
    recaptures: { g5g6: ["f7g6"] },
  },
  {
    mode: "capture",
    side: "b",
    fen: "6k1/4q3/8/4P1P1/3P4/8/7N/5K2 b - - 5 52",
    answers: {
      e7g5: "Your queen on e7 takes the unguarded pawn on g5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: { e7e5: ["d4e5"] },
  },
  {
    mode: "capture",
    side: "w",
    fen: "6k1/8/1p2p3/1Rp5/8/4K3/P7/8 w - - 0 39",
    answers: {
      b5b6: "Your rook on b5 takes the unguarded pawn on b6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: { b5c5: ["b6c5"] },
  },
  {
    mode: "capture",
    side: "b",
    fen: "6k1/1b6/2R5/8/8/3K4/2P2r2/8 b - - 4 33",
    answers: {
      b7c6: "Your bishop on b7 takes the unguarded rook on c6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: { f2c2: ["c6c2", "d3c2"] },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/4p3/1p1p4/5k2/2N5/8/3K4/8 w - - 1 26",
    answers: {
      c4b6: "Your knight on c4 takes the unguarded pawn on b6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: { c4d6: ["e7d6"] },
  },
  {
    mode: "capture",
    side: "b",
    fen: "2k5/8/8/5n2/3P4/3K2P1/8/8 b - - 5 33",
    answers: {
      f5g3: "Your knight on f5 takes the unguarded pawn on g3. They cannot take it back.",
    },
    tier: "choice",
    recaptures: { f5d4: ["d3d4"] },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/4k3/2p5/p1R2p2/1n6/8/8/3K4 w - - 1 37",
    answers: {
      c5f5: "Your rook on c5 takes the unguarded pawn on f5. They cannot take it back.",
      c5a5: "Your rook on c5 takes the unguarded pawn on a5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: { c5c6: ["b4c6"] },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/3n1k2/8/2B5/8/1P5n/5P2/7K b - - 0 26",
    answers: {
      d7c5: "Your knight on d7 takes the unguarded bishop on c5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: { h3f2: ["c5f2"] },
  },
  {
    mode: "capture",
    side: "w",
    fen: "4k3/2p5/2n5/8/1n6/7r/4N1B1/3K3R w - - 0 26",
    answers: {
      g2h3: "Your bishop on g2 takes the unguarded rook on h3. They cannot take it back.",
      h1h3: "Your rook on h1 takes the unguarded rook on h3. They cannot take it back.",
    },
    tier: "busy",
    recaptures: { g2c6: ["b4c6"] },
  },
  {
    mode: "capture",
    side: "b",
    fen: "5b2/6p1/4k2n/2P5/1PP5/1b6/3K1P2/8 b - - 0 29",
    answers: {
      b3c4: "Your bishop on b3 takes the unguarded pawn on c4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: { f8c5: ["b4c5"] },
  },
  {
    mode: "capture",
    side: "w",
    fen: "2b2bn1/1p3kp1/4p3/8/2p5/1RPP4/1P3P2/4KB2 w - - 0 21",
    answers: {
      d3c4: "Your pawn on d3 takes the unguarded pawn on c4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: { b3b7: ["c8b7"] },
  },
  {
    mode: "capture",
    side: "b",
    fen: "2k5/8/7p/4p3/2p1P3/2Pr3P/1B3K1P/1N6 b - - 1 28",
    answers: {
      d3h3: "Your rook on d3 takes the unguarded pawn on h3. They cannot take it back.",
    },
    tier: "busy",
    recaptures: { d3c3: ["b1c3", "b2c3"] },
  },
  {
    mode: "capture",
    side: "w",
    fen: "1r3k2/p2Q1p2/1p2p3/8/8/P3P3/3P1K2/RN6 w - - 0 18",
    answers: {
      d7a7: "Your queen on d7 takes the unguarded pawn on a7. They cannot take it back.",
    },
    tier: "busy",
    recaptures: { d7f7: ["f8f7"], d7e6: ["f7e6"] },
  },
  {
    mode: "capture",
    side: "b",
    fen: "3b4/5k2/8/r3Bppr/P7/4PPP1/3KN3/R7 b - - 0 32",
    answers: {
      a5e5: "Your rook on a5 takes the unguarded bishop on e5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: { a5a4: ["a1a4"] },
  },
  {
    mode: "capture",
    side: "w",
    fen: "r7/p1p1k3/5p2/1N6/8/P3K3/P1P4R/R7 w - - 1 24",
    answers: {
      b5c7: "Your knight on b5 takes the unguarded pawn on c7. They cannot take it back.",
    },
    tier: "busy",
    recaptures: { b5a7: ["a8a7"] },
  },
  {
    mode: "capture",
    side: "b",
    fen: "1nb5/3R4/p7/8/3p1k2/P7/1P3K2/RNr5 b - - 0 27",
    answers: {
      c8d7: "Your bishop on c8 takes the unguarded rook on d7. They cannot take it back.",
      b8d7: "Your knight on b8 takes the unguarded rook on d7. They cannot take it back.",
    },
    tier: "busy",
    recaptures: { c1b1: ["a1b1"] },
  },
  {
    mode: "danger",
    side: "w",
    fen: "B2r4/5K2/7k/8/8/8/8/8 b - - 0 57",
    answers: {
      d8a8: "Their rook on d8 takes the unguarded bishop on a8. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/7n/8/8/1K2Q3/6k1/8/8 w - - 11 72",
    answers: {
      e4h7: "Their queen on e4 takes the unguarded knight on h7. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/N7/3p4/5k2/8/8/5b2/7K b - - 0 37",
    answers: {
      f2a7: "Their bishop on f2 takes the unguarded knight on a7. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/n7/1P6/3k4/1K6/8/8 w - - 7 53",
    answers: {
      b5a6: "Their pawn on b5 takes the unguarded knight on a6. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/8/2k1n3/6Bp/8/8/8/K7 b - - 0 53",
    answers: {
      e6g5: "Their knight on e6 takes the unguarded bishop on g5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/5k2/8/8/5n2/4P2P/8/1K6 w - - 20 46",
    answers: {
      e3f4: "Their pawn on e3 takes the unguarded knight on f4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/4b3/1p6/1k4N1/8/8/5K2/8 b - - 0 34",
    answers: {
      e7g5: "Their bishop on e7 takes the unguarded knight on g5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "5k2/8/8/1P6/R1n5/8/K7/8 w - - 0 40",
    answers: {
      a4c4: "Their rook on a4 takes the unguarded knight on c4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "4k3/8/4pn2/2p5/1N6/8/6K1/8 b - - 0 35",
    answers: {
      c5b4: "Their pawn on c5 takes the unguarded knight on b4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "4k3/8/R7/8/8/2r5/1P3KP1/8 w - - 0 28",
    answers: {
      b2c3: "Their pawn on b2 takes the unguarded rook on c3. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/7p/2p4k/8/4rN2/K7/8/8 b - - 1 30",
    answers: {
      e4f4: "Their rook on e4 takes the unguarded knight on f4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "3k4/8/8/5P2/1Bn5/1P6/8/5K2 w - - 0 31",
    answers: {
      b3c4: "Their pawn on b3 takes the unguarded knight on c4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "5R2/8/pk3p2/8/8/b3K3/2P5/8 b - - 1 32",
    answers: {
      a3f8: "Their bishop on a3 takes the unguarded rook on f8. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "4k3/5p2/8/n2p4/1P6/5K2/7P/8 w - - 1 28",
    answers: {
      b4a5: "Their pawn on b4 takes the unguarded knight on a5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/5k2/2n5/R4p2/8/1P3P2/8/6K1 b - - 0 29",
    answers: {
      c6a5: "Their knight on c6 takes the unguarded rook on a5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/4k3/8/4pp2/n7/7N/5b1K/8 w - - 12 37",
    answers: {
      h3f2: "Their knight on h3 takes the unguarded bishop on f2. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "3k1b2/5p2/6p1/4p3/8/R7/3K4/6n1 b - - 1 27",
    answers: {
      f8a3: "Their bishop on f8 takes the unguarded rook on a3. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1n2R3/7k/8/P4P1p/7P/8/5K2/8 w - - 11 51",
    answers: {
      e8b8: "Their rook on e8 takes the unguarded knight on b8. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/2p3k1/8/3p4/3PpP2/5N2/8/3K4 b - - 3 32",
    answers: {
      e4f3: "Their pawn on e4 takes the unguarded knight on f3. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/2k5/5P2/5n2/1P6/3Q1P2/4P3/6K1 w - - 7 30",
    answers: {
      d3f5: "Their queen on d3 takes the unguarded knight on f5. You cannot take it back.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "3Q4/8/k1K2P2/8/8/8/8/8 w - - 1 62",
    answers: {
      d8a8: "The queen moves from d8 to a8. The king is in check with no legal escape.",
      d8b6: "The queen moves from d8 to b6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/K1k5/8/5p2/8/8/1r6 b - - 32 46",
    answers: {
      b1a1: "The rook moves from b1 to a1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "7R/8/4P3/8/8/8/8/k1K5 w - - 1 39",
    answers: {
      h8a8: "The rook moves from h8 to a8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "1q6/8/5k1K/8/8/1p6/8/8 b - - 5 64",
    answers: {
      b8h8: "The queen moves from b8 to h8. The king is in check with no legal escape.",
      b8h2: "The queen moves from b8 to h2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "Q7/8/8/8/7p/1P6/7k/5K2 w - - 5 44",
    answers: {
      a8g2: "The queen moves from a8 to g2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/8/p1p5/8/k7/5r2/K7 b - - 3 69",
    answers: {
      f2f1: "The rook moves from f2 to f1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "7k/8/8/8/1R6/4K3/3P4/6Q1 w - - 5 31",
    answers: {
      b4h4: "The rook moves from b4 to h4. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "4K3/3p4/4k3/4p3/8/8/8/q7 b - - 14 40",
    answers: {
      a1a8: "The queen moves from a1 to a8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/8/3N4/k2P4/6P1/8/1Q6/4K3 w - - 3 41",
    answers: {
      b2b5: "The queen moves from b2 to b5. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "4K3/6r1/8/p6p/k7/8/8/2r5 b - - 30 65",
    answers: {
      c1c8: "The rook moves from c1 to c8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "6R1/8/4R3/8/P2P3k/8/8/2K5 w - - 15 40",
    answers: {
      e6h6: "The rook moves from e6 to h6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/1n6/1k6/7p/1n5K/8/8/6q1 b - - 1 47",
    answers: {
      g1g4: "The queen moves from g1 to g4. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/2B3Q1/8/8/7k/3P1P2/2P4r/4K3 w - - 1 25",
    answers: {
      g7h6: "The queen moves from g7 to h6. The king is in check with no legal escape.",
      g7g4: "The queen moves from g7 to g4. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "6n1/4p3/7b/2p1k3/8/5K2/1r6/6q1 b - - 5 30",
    answers: {
      b2f2: "The rook moves from b2 to f2. The king is in check with no legal escape.",
      g1g2: "The queen moves from g1 to g2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/8/8/5RB1/4k3/2P3Q1/7N/1N4K1 w - - 8 43",
    answers: {
      f5e5: "The rook moves from f5 to e5. The king is in check with no legal escape.",
      g3f3: "The queen moves from g3 to f3. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "4k3/8/6p1/1q1ppb2/8/8/8/K2n4 b - - 6 48",
    answers: {
      b5a6: "The queen moves from b5 to a6. The king is in check with no legal escape.",
      b5a5: "The queen moves from b5 to a5. The king is in check with no legal escape.",
      b5a4: "The queen moves from b5 to a4. The king is in check with no legal escape.",
      b5b2: "The queen moves from b5 to b2. The king is in check with no legal escape.",
      b5b1: "The queen moves from b5 to b1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "4Q3/8/7k/7P/7P/3P1P2/4K3/7R w - - 1 29",
    answers: {
      e8h8: "The queen moves from e8 to h8. The king is in check with no legal escape.",
      e8g6: "The queen moves from e8 to g6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/p7/5r2/5n1p/8/3r1k1P/8/5K2 b - - 5 48",
    answers: {
      d3d1: "The rook moves from d3 to d1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/8/5R2/4k3/P6K/1Q2B2B/7P/8 w - - 14 51",
    answers: {
      f6e6: "The rook moves from f6 to e6. The king is in check with no legal escape.",
      b3e6: "The queen moves from b3 to e6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "1R3r2/8/3k4/2p5/8/5q2/3P4/1N2K3 b - - 1 27",
    answers: {
      f3f1: "The queen moves from f3 to f1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/2k5/5bP1/8/8/6P1/6K1/8 w - - 5 33",
    proposal: "g6g7",
    after: "8/2k3P1/5b2/8/8/6P1/6K1/8 b - - 0 33",
    cause: "unsafe",
    answers: {
      f6g7: "Your pawn lands on g7, where it’s unguarded. Their bishop from f6 takes your pawn on g7. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "passed" },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/2k5/1R6/P7/4P1P1/8/5K2/8 w - - 1 34",
    proposal: "a5a6",
    after: "8/2k5/PR6/8/4P1P1/8/5K2/8 b - - 0 34",
    cause: "guard",
    answers: {
      c7b6: "Moving your pawn from a5 stops it guarding your rook on b6. Their king from c7 takes your rook on b6. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "passed" },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "4k3/n7/8/8/4P1pr/1K6/8/6N1 w - - 3 29",
    proposal: "g1f3",
    after: "4k3/n7/8/8/4P1pr/1K3N2/8/8 b - - 4 29",
    cause: "unsafe",
    answers: {
      g4f3: "Your knight lands on f3, where it’s unguarded. Their pawn from g4 takes your knight on f3. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["h4"] },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/3n4/r1p1p1kn/8/1P6/4P3/2PK4/1NB3N1 w - - 2 20",
    proposal: "b4b5",
    after: "8/3n4/r1p1p1kn/1P6/8/4P3/2PK4/1NB3N1 b - - 0 20",
    cause: "unsafe",
    answers: {
      c6b5: "Your pawn lands on b5, where it’s unguarded. Their pawn from c6 takes your pawn on b5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["a6"] },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/1bp2kp1/6n1/8/8/2P1K3/3P4/r1BQ2N1 w - - 0 21",
    proposal: "c1b2",
    after: "8/1bp2kp1/6n1/8/8/2P1K3/1B1P4/r2Q2N1 b - - 1 21",
    cause: "line",
    answers: {
      a1d1: "Your bishop leaves c1, opening a path for their rook to your queen. Their rook from a1 takes your queen on d1. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "attack", targets: ["a1"] },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqk1nr/ppp1ppbp/3p2p1/8/2P1P3/8/PP1PBPPP/RNBQK1NR w KQkq - 2 4",
    proposal: "b2b3",
    after: "rnbqk1nr/ppp1ppbp/3p2p1/8/2P1P3/1P6/P2PBPPP/RNBQK1NR b KQkq - 0 4",
    cause: "line",
    answers: {
      g7a1: "Your pawn leaves b2, opening a path for their bishop to your rook. Their bishop from g7 takes your rook on a1. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "bishop" },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r1bqkb1r/ppp1pppp/2np1n2/8/4P3/2NP4/PPP2PPP/R1BQKBNR w KQkq - 2 4",
    proposal: "e4e5",
    after: "r1bqkb1r/ppp1pppp/2np1n2/4P3/8/2NP4/PPP2PPP/R1BQKBNR b KQkq - 0 4",
    cause: "unsafe",
    answers: {
      c6e5: "Your pawn lands on e5, where it’s unguarded. Their knight from c6 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
      d6e5: "Your pawn lands on e5, where it’s unguarded. Their pawn from d6 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["f6"] },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkb1r/pppppp1p/5np1/8/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq - 0 3",
    proposal: "d3d4",
    after: "rnbqkb1r/pppppp1p/5np1/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
    cause: "guard",
    answers: {
      f6e4: "Moving your pawn from d3 stops it guarding your pawn on e4. Their knight from f6 takes your pawn on e4. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "centre" },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rn1qkbnr/pbpppppp/1p6/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 1 3",
    proposal: "g2g3",
    after: "rn1qkbnr/pbpppppp/1p6/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq - 0 3",
    cause: "line",
    answers: {
      b7h1: "Your pawn leaves g2, opening a path for their bishop to your rook. Their bishop from b7 takes your rook on h1. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "bishop" },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkbnr/ppp1pp1p/3p2p1/8/3N4/8/PPPPPPPP/RNBQKB1R w KQkq - 0 3",
    proposal: "d4e6",
    after: "rnbqkbnr/ppp1pp1p/3pN1p1/8/8/8/PPPPPPPP/RNBQKB1R b KQkq - 1 3",
    cause: "unsafe",
    answers: {
      c8e6: "Your knight lands on e6, where it’s unguarded. Their bishop from c8 takes your knight on e6. You can’t take it back. Before you move, check who attacks the landing square.",
      f7e6: "Your knight lands on e6, where it’s unguarded. Their pawn from f7 takes your knight on e6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["d8", "f8"] },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "6K1/8/1k6/8/8/3P1N1p/8/8 b - - 5 43",
    proposal: "h3h2",
    after: "6K1/8/1k6/8/8/3P1N2/7p/8 w - - 0 44",
    cause: "unsafe",
    answers: {
      f3h2: "Your pawn lands on h2, where it’s unguarded. Their knight from f3 takes your pawn on h2. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "passed" },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/3n2k1/8/8/1B1p4/3B1P2/8/4K3 b - - 0 32",
    proposal: "d7c5",
    after: "8/6k1/8/2n5/1B1p4/3B1P2/8/4K3 w - - 1 33",
    cause: "unsafe",
    answers: {
      b4c5: "Your knight lands on c5, where it’s unguarded. Their bishop from b4 takes your knight on c5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["d3"] },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/3nk3/8/P6p/5P1P/5R2/8/6K1 b - - 0 44",
    proposal: "d7e5",
    after: "8/4k3/8/P3n2p/5P1P/5R2/8/6K1 w - - 1 45",
    cause: "unsafe",
    answers: {
      f4e5: "Your knight lands on e5, where it’s unguarded. Their pawn from f4 takes your knight on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["f3"] },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "1n2kbn1/8/4p1p1/R7/4P1PR/8/5P2/1N1K2N1 b - - 3 18",
    proposal: "g6g5",
    after: "1n2kbn1/8/4p3/R5p1/4P1PR/8/5P2/1N1K2N1 w - - 0 19",
    cause: "unsafe",
    answers: {
      a5g5: "Your pawn lands on g5, where it’s unguarded. Their rook from a5 takes your pawn on g5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["h4"] },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "7r/2N1pkp1/7n/8/1P5R/8/2P5/4K1N1 b - - 0 22",
    proposal: "h6f5",
    after: "7r/2N1pkp1/8/5n2/1P5R/8/2P5/4K1N1 w - - 1 23",
    cause: "line",
    answers: {
      h4h8: "Your knight leaves h6, opening a path for their rook to your rook. Their rook from h4 takes your rook on h8. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "attack", targets: ["h4"] },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqkbnr/pp1ppppp/2n5/2p5/2P5/1P6/PB1PPPPP/RN1QKBNR b KQkq - 2 3",
    proposal: "g7g6",
    after: "r1bqkbnr/pp1ppp1p/2n3p1/2p5/2P5/1P6/PB1PPPPP/RN1QKBNR w KQkq - 0 4",
    cause: "line",
    answers: {
      b2h8: "Your pawn leaves g7, opening a path for their bishop to your rook. Their bishop from b2 takes your rook on h8. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "bishop" },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqkbnr/pppp1ppp/2n5/4p3/8/2N1PN2/PPPP1PPP/R1BQKB1R b KQkq - 0 3",
    proposal: "e5e4",
    after: "r1bqkbnr/pppp1ppp/2n5/8/4p3/2N1PN2/PPPP1PPP/R1BQKB1R w KQkq - 0 4",
    cause: "unsafe",
    answers: {
      c3e4: "Your pawn lands on e4, where it’s unguarded. Their knight from c3 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["f3"] },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkbnr/ppp2ppp/3p4/4p3/8/5NP1/PPPPPPBP/RNBQK2R b KQkq - 1 3",
    proposal: "d6d5",
    after: "rnbqkbnr/ppp2ppp/8/3pp3/8/5NP1/PPPPPPBP/RNBQK2R w KQkq - 0 4",
    cause: "guard",
    answers: {
      f3e5: "Moving your pawn from d6 stops it guarding your pawn on e5. Their knight from f3 takes your pawn on e5. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "centre" },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkb1r/pppppppp/8/3n4/8/3P1NP1/PPP1PP1P/RNBQKB1R b KQkq - 0 3",
    proposal: "d5e3",
    after: "rnbqkb1r/pppppppp/8/8/8/3PnNP1/PPP1PP1P/RNBQKB1R w KQkq - 1 4",
    cause: "unsafe",
    answers: {
      f2e3: "Your knight lands on e3, where it’s unguarded. Their pawn from f2 takes your knight on e3. You can’t take it back. Before you move, check who attacks the landing square.",
      c1e3: "Your knight lands on e3, where it’s unguarded. Their bishop from c1 takes your knight on e3. You can’t take it back. Before you move, check who attacks the landing square.",
    },
    plan: { kind: "attack", targets: ["d1", "f1"] },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqk1nr/ppppbppp/4p3/8/2P5/6P1/PP1PPPBP/RNBQK1NR b KQkq - 2 3",
    proposal: "b7b6",
    after: "rnbqk1nr/p1ppbppp/1p2p3/8/2P5/6P1/PP1PPPBP/RNBQK1NR w KQkq - 0 4",
    cause: "line",
    answers: {
      g2a8: "Your pawn leaves b7, opening a path for their bishop to your rook. Their bishop from g2 takes your rook on a8. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
    plan: { kind: "bishop" },
  },
];
