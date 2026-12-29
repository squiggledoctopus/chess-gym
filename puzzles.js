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
  {
    mode: "capture",
    side: "b",
    fen: "rn1qkbnr/p5pp/2p1pp2/1p1p1b2/1P6/2PBPNP1/PB1P1P1P/RN1QK2R b KQkq - 1 7",
    answers: {
      f5d3: "Your bishop on f5 takes the unguarded bishop on d3. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f8b4: ["c3b4"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r2qkb1r/pppnpp1p/4bnp1/3p4/8/1P1PPNP1/P1PN1P1P/R1BQKB1R b KQkq - 0 6",
    proposal: "d7e5",
    after:
      "r2qkb1r/ppp1pp1p/4bnp1/3pn3/8/1P1PPNP1/P1PN1P1P/R1BQKB1R w KQkq - 1 7",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      f3e5: "Your knight lands on e5, where it’s unguarded. Their knight from f3 takes your knight on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "rnbqkbnr/ppp2ppp/3p4/4p3/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq - 1 3",
    answers: {
      e5f4: "Your pawn on e5 takes the unguarded bishop on f4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      e5d4: ["d1d4"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkbnr/p2ppppp/1pp5/8/4P3/1P6/PBPP1PPP/RN1QKBNR b KQkq - 1 3",
    proposal: "g7g6",
    after: "rnbqkbnr/p2ppp1p/1pp3p1/8/4P3/1P6/PBPP1PPP/RN1QKBNR w KQkq - 0 4",
    cause: "line",
    plan: {
      kind: "bishop",
    },
    answers: {
      b2h8: "Your pawn leaves g7, opening a path for their bishop to your rook. Their bishop from b2 takes your rook on h8. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "rnbqk1nr/ppp1ppbp/6p1/3p4/2BP1P2/4P3/PPP3PP/RNBQK1NR b KQkq - 1 4",
    answers: {
      d5c4: "Your pawn on d5 takes the unguarded bishop on c4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      g7d4: ["d1d4", "e3d4"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "rnbqk2r/pp3ppp/2p1pn2/2bp4/1P6/4P1P1/PBPPNP1P/RN1QKB1R w KQkq - 2 6",
    answers: {
      b4c5: "Your pawn on b4 takes the unguarded bishop on c5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      b2f6: ["d8f6", "g7f6"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "rnbqk1nr/ppp1bppp/8/3pp3/3P4/2N1P3/PPP2PPP/R1BQKBNR w KQkq - 1 4",
    answers: {
      d4e5: "Your pawn on d4 takes the unguarded pawn on e5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      c3d5: ["d8d5"],
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r2qk1nr/pbpp1pbp/1pn1p1p1/8/P2P4/1P2P3/2PBBPPP/RN1QK1NR w KQkq - 2 7",
    proposal: "e3e4",
    after:
      "r2qk1nr/pbpp1pbp/1pn1p1p1/8/P2PP3/1P6/2PBBPPP/RN1QK1NR b KQkq - 0 7",
    cause: "guard",
    plan: {
      kind: "centre",
    },
    answers: {
      g7d4: "Moving your pawn from e3 stops it guarding your pawn on d4. Their bishop from g7 takes your pawn on d4. You can’t take it back. Before you move, check what the piece leaves behind.",
      c6d4: "Moving your pawn from e3 stops it guarding your pawn on d4. Their knight from c6 takes your pawn on d4. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkbnr/ppp2ppp/3p4/4p3/8/3PPN2/PPP2PPP/RNBQKB1R b KQkq - 1 3",
    proposal: "e5e4",
    after: "rnbqkbnr/ppp2ppp/3p4/8/4p3/3PPN2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "attack",
      targets: ["f3"],
    },
    answers: {
      d3e4: "Your pawn lands on e4, where it’s unguarded. Their pawn from d3 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rn1qkbnr/p1p1pppp/b7/1p1p4/3P4/1PP1B3/P3PPPP/RN1QKBNR b KQkq - 0 4",
    proposal: "e7e5",
    after: "rn1qkbnr/p1p2ppp/b7/1p1pp3/3P4/1PP1B3/P3PPPP/RN1QKBNR w KQkq - 0 5",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      d4e5: "Your pawn lands on e5, where it’s unguarded. Their pawn from d4 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "rnbqkb1r/pp3ppp/3p1n1B/2p1p3/4P3/1PNP4/P1P2PPP/R2QKBNR b KQkq - 1 5",
    answers: {
      g7h6: "Your pawn on g7 takes the unguarded bishop on h6. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f6e4: ["c3e4", "d3e4"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqk1nr/p1pnbppp/1p1p4/4p3/6P1/2NPPN2/PPP2PBP/R1BQK2R b KQkq - 3 6",
    proposal: "e5e4",
    after:
      "r1bqk1nr/p1pnbppp/1p1p4/8/4p1P1/2NPPN2/PPP2PBP/R1BQK2R w KQkq - 0 7",
    cause: "unsafe",
    plan: {
      kind: "attack",
      targets: ["f3"],
    },
    answers: {
      c3e4: "Your pawn lands on e4, where it’s unguarded. Their knight from c3 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
      d3e4: "Your pawn lands on e4, where it’s unguarded. Their pawn from d3 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/3P4/PPPB1PPP/RN1QKBNR w KQkq - 0 4",
    proposal: "d3d4",
    after: "r1bqkbnr/pp1p1ppp/2n5/2p1p3/3PP3/8/PPPB1PPP/RN1QKBNR b KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      c6d4: "Your pawn lands on d4, where it’s unguarded. Their knight from c6 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
      e5d4: "Your pawn lands on d4, where it’s unguarded. Their pawn from e5 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
      c5d4: "Your pawn lands on d4, where it’s unguarded. Their pawn from c5 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r1bqk1nr/p1pp3p/1pnb1pp1/4p3/4P3/1PNP4/P1PBBPPP/R2QK1NR w KQkq - 2 7",
    proposal: "d3d4",
    after:
      "r1bqk1nr/p1pp3p/1pnb1pp1/4p3/3PP3/1PN5/P1PBBPPP/R2QK1NR b KQkq - 0 7",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      c6d4: "Your pawn lands on d4, where it’s unguarded. Their knight from c6 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
      e5d4: "Your pawn lands on d4, where it’s unguarded. Their pawn from e5 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqk1nr/pppp1pbp/4p3/6p1/8/1PN3P1/P1PPPP1P/R1BQKBNR w KQkq - 0 4",
    proposal: "c3a4",
    after: "rnbqk1nr/pppp1pbp/4p3/6p1/N7/1P4P1/P1PPPP1P/R1BQKBNR b KQkq - 1 4",
    cause: "line",
    plan: {
      kind: "escape",
    },
    answers: {
      g7a1: "Your knight leaves c3, opening a path for their bishop to your rook. Their bishop from g7 takes your rook on a1. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "rnbqkb1r/pp1ppppp/2p2n2/1B6/4P3/3P4/PPP2PPP/RNBQK1NR b KQkq - 0 3",
    answers: {
      c6b5: "Your pawn on c6 takes the unguarded bishop on b5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f6e4: ["d3e4"],
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rn1qkb1r/pb1ppppp/1p3n2/2p5/8/2NPP3/PPP1NPPP/R1BQKB1R w KQkq - 2 5",
    proposal: "g2g3",
    after:
      "rn1qkb1r/pb1ppppp/1p3n2/2p5/8/2NPP1P1/PPP1NP1P/R1BQKB1R b KQkq - 0 5",
    cause: "line",
    plan: {
      kind: "bishop",
    },
    answers: {
      b7h1: "Your pawn leaves g2, opening a path for their bishop to your rook. Their bishop from b7 takes your rook on h1. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqk1nr/ppppbppp/n7/4p3/2P5/4P1P1/PP1P1PBP/RNBQK1NR b KQkq - 2 4",
    proposal: "b7b6",
    after: "r1bqk1nr/p1ppbppp/np6/4p3/2P5/4P1P1/PP1P1PBP/RNBQK1NR w KQkq - 0 5",
    cause: "line",
    plan: {
      kind: "bishop",
    },
    answers: {
      g2a8: "Your pawn leaves b7, opening a path for their bishop to your rook. Their bishop from g2 takes your rook on a8. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r2qkb1r/pppnpppp/4bn2/3p4/1P1P4/2P1P3/P4PPP/RNBQKBNR w KQkq - 1 5",
    proposal: "e3e4",
    after: "r2qkb1r/pppnpppp/4bn2/3p4/1P1PP3/2P5/P4PPP/RNBQKBNR b KQkq - 0 5",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f6e4: "Your pawn lands on e4, where it’s unguarded. Their knight from f6 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
      d5e4: "Your pawn lands on e4, where it’s unguarded. Their pawn from d5 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2NP4/PPP2PPP/R1BQKBNR w KQkq - 0 4",
    proposal: "e4e5",
    after: "rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2NP4/PPP2PPP/R1BQKBNR b KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "attack",
      targets: ["f6"],
    },
    answers: {
      d6e5: "Your pawn lands on e5, where it’s unguarded. Their pawn from d6 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r1bqkb1r/ppp1pppp/2np1n2/8/4P3/1P1P4/P1P2PPP/RNBQKBNR w KQkq - 1 4",
    proposal: "e4e5",
    after: "r1bqkb1r/ppp1pppp/2np1n2/4P3/8/1P1P4/P1P2PPP/RNBQKBNR b KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "attack",
      targets: ["f6"],
    },
    answers: {
      c6e5: "Your pawn lands on e5, where it’s unguarded. Their knight from c6 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
      d6e5: "Your pawn lands on e5, where it’s unguarded. Their pawn from d6 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "r2qkb1r/pppb1pp1/2nppn2/7p/3P1PP1/3BPN2/PPPN3P/R1BQK2R b KQkq - 2 7",
    answers: {
      f6g4: "Your knight on f6 takes the unguarded pawn on g4. They cannot take it back.",
      h5g4: "Your pawn on h5 takes the unguarded pawn on g4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      c6d4: ["e3d4", "f3d4"],
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkb1r/p1p1pppp/1p1p1n2/8/3P4/4P3/PPP1NPPP/RNBQKB1R w KQkq - 0 4",
    proposal: "e3e4",
    after: "rnbqkb1r/p1p1pppp/1p1p1n2/8/3PP3/8/PPP1NPPP/RNBQKB1R b KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f6e4: "Your pawn lands on e4, where it’s unguarded. Their knight from f6 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "rnbqkbnr/pp2pp1p/2p5/3p2p1/2P1P3/1P6/P2PBPPP/RNBQK1NR b KQkq - 0 4",
    answers: {
      d5e4: "Your pawn on d5 takes the unguarded pawn on e4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      d5c4: ["b3c4", "e2c4"],
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r1bqkbnr/p1pp1ppp/1pn5/4p3/4P3/3P4/PPPN1PPP/R1BQKBNR w KQkq - 0 4",
    proposal: "d3d4",
    after: "r1bqkbnr/p1pp1ppp/1pn5/4p3/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      c6d4: "Your pawn lands on d4, where it’s unguarded. Their knight from c6 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
      e5d4: "Your pawn lands on d4, where it’s unguarded. Their pawn from e5 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkb1r/pppp1p1p/4pnp1/8/3P4/5N2/PPPBPPPP/RN1QKB1R w KQkq - 0 4",
    proposal: "e2e4",
    after: "rnbqkb1r/pppp1p1p/4pnp1/8/3PP3/5N2/PPPB1PPP/RN1QKB1R b KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f6e4: "Your pawn lands on e4, where it’s unguarded. Their knight from f6 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "rnbqkbnr/p2p1ppp/2p5/1p2p3/4P1P1/5N2/PPPP1P1P/RNBQKB1R w KQkq - 0 4",
    answers: {
      f3e5: "Your knight on f3 takes the unguarded pawn on e5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f1b5: ["c6b5"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "rnbqk1nr/p1p1bp1p/3pp1p1/1p6/P2P1B2/2P2N2/1P2PPPP/RN1QKB1R w KQkq - 1 6",
    answers: {
      a4b5: "Your pawn on a4 takes the unguarded pawn on b5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f4d6: ["c7d6", "d8d6", "e7d6"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "r1bqk1nr/p1p1bp1p/1pnpp3/6p1/2PP1BP1/5N2/PP1NPPBP/R2QK2R b KQkq - 1 7",
    answers: {
      g5f4: "Your pawn on g5 takes the unguarded bishop on f4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      c6d4: ["f3d4"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "rnbqk1nr/pp1p3p/2p1pp2/2b3p1/1P2P3/2PP1N2/P4PPP/RNBQKB1R w KQkq - 0 6",
    answers: {
      b4c5: "Your pawn on b4 takes the unguarded bishop on c5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f3g5: ["f6g5"],
      c1g5: ["f6g5"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "rn1qk2r/pp1b1ppp/2pppn2/8/2PP4/b3P1P1/PP1N1PBP/R1BQK1NR w KQkq - 0 7",
    answers: {
      b2a3: "Your pawn on b2 takes the unguarded bishop on a3. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      g2c6: ["b7c6", "b8c6", "d7c6"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqkbnr/pppn1ppp/4p3/3p4/8/2NPPN2/PPP2PPP/R1BQKB1R b KQkq - 0 4",
    proposal: "d5d4",
    after: "r1bqkbnr/pppn1ppp/4p3/8/3p4/2NPPN2/PPP2PPP/R1BQKB1R w KQkq - 0 5",
    cause: "unsafe",
    plan: {
      kind: "attack",
      targets: ["c3"],
    },
    answers: {
      f3d4: "Your pawn lands on d4, where it’s unguarded. Their knight from f3 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
      e3d4: "Your pawn lands on d4, where it’s unguarded. Their pawn from e3 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqkbnr/pppnpppp/8/3p4/8/1P1P4/PBP1PPPP/RN1QKBNR b KQkq - 0 3",
    proposal: "d7e5",
    after: "r1bqkbnr/ppp1pppp/8/3pn3/8/1P1P4/PBP1PPPP/RN1QKBNR w KQkq - 1 4",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      b2e5: "Your knight lands on e5, where it’s unguarded. Their bishop from b2 takes your knight on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r1bqkb1r/pppnpppp/3p1n2/8/4P3/2PP4/PP3PPP/RNBQKBNR w KQkq - 1 4",
    proposal: "d3d4",
    after: "r1bqkb1r/pppnpppp/3p1n2/8/3PP3/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4",
    cause: "guard",
    plan: {
      kind: "centre",
    },
    answers: {
      f6e4: "Moving your pawn from d3 stops it guarding your pawn on e4. Their knight from f6 takes your pawn on e4. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkbnr/pp4pp/2p1pp2/3p4/3P2P1/2P5/PP1NPP1P/R1BQKBNR w KQkq - 0 5",
    proposal: "d2e4",
    after: "rnbqkbnr/pp4pp/2p1pp2/3p4/3PN1P1/2P5/PP2PP1P/R1BQKBNR b KQkq - 1 5",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      d5e4: "Your knight lands on e4, where it’s unguarded. Their pawn from d5 takes your knight on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r2qk1nr/pppbppbp/n2p2p1/8/4P3/2NP2P1/PPPB1P1P/R2QKBNR w KQkq - 1 6",
    proposal: "c3e2",
    after: "r2qk1nr/pppbppbp/n2p2p1/8/4P3/3P2P1/PPPBNP1P/R2QKBNR b KQkq - 2 6",
    cause: "line",
    plan: {
      kind: "escape",
    },
    answers: {
      g7b2: "Your knight leaves c3, opening a path for their bishop to your pawn. Their bishop from g7 takes your pawn on b2. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkbnr/p1p1pppp/1p6/3p4/3P4/5N2/PPPBPPPP/RN1QKB1R b KQkq - 1 3",
    proposal: "e7e5",
    after: "rnbqkbnr/p1p2ppp/1p6/3pp3/3P4/5N2/PPPBPPPP/RN1QKB1R w KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f3e5: "Your pawn lands on e5, where it’s unguarded. Their knight from f3 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
      d4e5: "Your pawn lands on e5, where it’s unguarded. Their pawn from d4 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "r1bqk1nr/pppp1ppp/2n5/4p3/4P3/b1N2N2/PPPP1PPP/R1BQKB1R w KQkq - 2 4",
    answers: {
      b2a3: "Your pawn on b2 takes the unguarded bishop on a3. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f3e5: ["c6e5"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "r2qkbnr/ppp1pppp/2np4/8/2B3b1/2P1P3/PP1P1PPP/RNBQK1NR w KQkq - 3 4",
    answers: {
      d1g4: "Your queen on d1 takes the unguarded bishop on g4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      c4f7: ["e8f7"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkbnr/p1p1pppp/1p6/3p4/8/1PP2N2/P2PPPPP/RNBQKB1R b KQkq - 0 3",
    proposal: "e7e5",
    after: "rnbqkbnr/p1p2ppp/1p6/3pp3/8/1PP2N2/P2PPPPP/RNBQKB1R w KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f3e5: "Your pawn lands on e5, where it’s unguarded. Their knight from f3 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r1bqkbnr/p1ppppp1/1pn4p/8/4P3/2N5/PPPPNPPP/R1BQKB1R w KQkq - 0 4",
    proposal: "e2d4",
    after: "r1bqkbnr/p1ppppp1/1pn4p/8/3NP3/2N5/PPPP1PPP/R1BQKB1R b KQkq - 1 4",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      c6d4: "Your knight lands on d4, where it’s unguarded. Their knight from c6 takes your knight on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkb1r/ppppnp1p/6p1/4p3/4P1P1/3P4/PPPN1P1P/R1BQKBNR b KQkq - 1 4",
    proposal: "e7d5",
    after:
      "rnbqkb1r/pppp1p1p/6p1/3np3/4P1P1/3P4/PPPN1P1P/R1BQKBNR w KQkq - 2 5",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      e4d5: "Your knight lands on d5, where it’s unguarded. Their pawn from e4 takes your knight on d5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkb1r/pp2nppp/2pp4/4p3/4P3/2N2P2/PPPPN1PP/R1BQKB1R w KQkq - 0 5",
    proposal: "e2d4",
    after: "rnbqkb1r/pp2nppp/2pp4/4p3/3NP3/2N2P2/PPPP2PP/R1BQKB1R b KQkq - 1 5",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      e5d4: "Your knight lands on d4, where it’s unguarded. Their pawn from e5 takes your knight on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkbnr/p2p1ppp/1p6/2p1p3/2P1P3/8/PP1PNPPP/RNBQKB1R w KQkq - 0 4",
    proposal: "e2d4",
    after: "rnbqkbnr/p2p1ppp/1p6/2p1p3/2PNP3/8/PP1P1PPP/RNBQKB1R b KQkq - 1 4",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      e5d4: "Your knight lands on d4, where it’s unguarded. Their pawn from e5 takes your knight on d4. You can’t take it back. Before you move, check who attacks the landing square.",
      c5d4: "Your knight lands on d4, where it’s unguarded. Their pawn from c5 takes your knight on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqkb1r/pppnpppp/5n2/3p4/8/2N1PN2/PPPPBPPP/R1BQK2R b KQkq - 4 4",
    proposal: "d5d4",
    after: "r1bqkb1r/pppnpppp/5n2/8/3p4/2N1PN2/PPPPBPPP/R1BQK2R w KQkq - 0 5",
    cause: "unsafe",
    plan: {
      kind: "attack",
      targets: ["c3"],
    },
    answers: {
      f3d4: "Your pawn lands on d4, where it’s unguarded. Their knight from f3 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
      e3d4: "Your pawn lands on d4, where it’s unguarded. Their pawn from e3 takes your pawn on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqk1nr/pppp1pbp/4p3/6p1/6P1/4P3/PPPPBP1P/RNBQK1NR w KQkq - 1 4",
    proposal: "b2b3",
    after: "rnbqk1nr/pppp1pbp/4p3/6p1/6P1/1P2P3/P1PPBP1P/RNBQK1NR b KQkq - 0 4",
    cause: "line",
    plan: {
      kind: "bishop",
    },
    answers: {
      g7a1: "Your pawn leaves b2, opening a path for their bishop to your rook. Their bishop from g7 takes your rook on a1. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkb1r/p1p1nppp/1p1p4/4p3/PPP1P3/2N5/3P1PPP/R1BQKBNR b KQkq - 0 5",
    proposal: "e7d5",
    after:
      "rnbqkb1r/p1p2ppp/1p1p4/3np3/PPP1P3/2N5/3P1PPP/R1BQKBNR w KQkq - 1 6",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      c3d5: "Your knight lands on d5, where it’s unguarded. Their knight from c3 takes your knight on d5. You can’t take it back. Before you move, check who attacks the landing square.",
      e4d5: "Your knight lands on d5, where it’s unguarded. Their pawn from e4 takes your knight on d5. You can’t take it back. Before you move, check who attacks the landing square.",
      c4d5: "Your knight lands on d5, where it’s unguarded. Their pawn from c4 takes your knight on d5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkbnr/pp3ppp/2p1p3/3p4/8/2PP1N2/PP1BPPPP/RN1QKB1R b KQkq - 1 4",
    proposal: "e6e5",
    after: "rnbqkbnr/pp3ppp/2p5/3pp3/8/2PP1N2/PP1BPPPP/RN1QKB1R w KQkq - 0 5",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f3e5: "Your pawn lands on e5, where it’s unguarded. Their knight from f3 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkbnr/ppp2ppp/3p4/4p3/8/1PP2N2/P2PPPPP/RNBQKB1R b KQkq - 1 3",
    proposal: "d6d5",
    after: "rnbqkbnr/ppp2ppp/8/3pp3/8/1PP2N2/P2PPPPP/RNBQKB1R w KQkq - 0 4",
    cause: "guard",
    plan: {
      kind: "centre",
    },
    answers: {
      f3e5: "Moving your pawn from d6 stops it guarding your pawn on e5. Their knight from f3 takes your pawn on e5. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rnbqkb1r/pp2pppp/2p2n2/3p4/1P1P4/2P5/P3PPPP/RNBQKBNR w KQkq - 0 4",
    proposal: "e2e4",
    after: "rnbqkb1r/pp2pppp/2p2n2/3p4/1P1PP3/2P5/P4PPP/RNBQKBNR b KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f6e4: "Your pawn lands on e4, where it’s unguarded. Their knight from f6 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
      d5e4: "Your pawn lands on e4, where it’s unguarded. Their pawn from d5 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqk1nr/pppnbppp/3p4/4p3/2P1P1P1/3P4/PP1B1P1P/RN1QKBNR b KQkq - 2 5",
    proposal: "d6d5",
    after:
      "r1bqk1nr/pppnbppp/8/3pp3/2P1P1P1/3P4/PP1B1P1P/RN1QKBNR w KQkq - 0 6",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      e4d5: "Your pawn lands on d5, where it’s unguarded. Their pawn from e4 takes your pawn on d5. You can’t take it back. Before you move, check who attacks the landing square.",
      c4d5: "Your pawn lands on d5, where it’s unguarded. Their pawn from c4 takes your pawn on d5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rn1qkb1r/pb2pp1p/1ppp1np1/8/3P4/1P2P2P/P1PBBPP1/RN1QK1NR w KQkq - 2 7",
    proposal: "e3e4",
    after:
      "rn1qkb1r/pb2pp1p/1ppp1np1/8/3PP3/1P5P/P1PBBPP1/RN1QK1NR b KQkq - 0 7",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f6e4: "Your pawn lands on e4, where it’s unguarded. Their knight from f6 takes your pawn on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rn1qkb1r/1bp1nppp/1p2p3/p2p4/5B2/1PPP1NPP/P3PP2/RN1QKB1R b KQkq - 0 7",
    proposal: "e6e5",
    after:
      "rn1qkb1r/1bp1nppp/1p6/p2pp3/5B2/1PPP1NPP/P3PP2/RN1QKB1R w KQkq - 0 8",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f4e5: "Your pawn lands on e5, where it’s unguarded. Their bishop from f4 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
      f3e5: "Your pawn lands on e5, where it’s unguarded. Their knight from f3 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "rnbqkbnr/ppp2ppp/4p3/3p4/8/5NP1/PPPPPPBP/RNBQK2R b KQkq - 1 3",
    proposal: "e6e5",
    after: "rnbqkbnr/ppp2ppp/8/3pp3/8/5NP1/PPPPPPBP/RNBQK2R w KQkq - 0 4",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      f3e5: "Your pawn lands on e5, where it’s unguarded. Their knight from f3 takes your pawn on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqkbnr/pppn1ppp/3p4/4p3/2P1P3/6PP/PP1P1P2/RNBQKBNR b KQkq - 0 4",
    proposal: "d6d5",
    after: "r1bqkbnr/pppn1ppp/8/3pp3/2P1P3/6PP/PP1P1P2/RNBQKBNR w KQkq - 0 5",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      e4d5: "Your pawn lands on d5, where it’s unguarded. Their pawn from e4 takes your pawn on d5. You can’t take it back. Before you move, check who attacks the landing square.",
      c4d5: "Your pawn lands on d5, where it’s unguarded. Their pawn from c4 takes your pawn on d5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1bqkbnr/pp1n1pp1/2ppp2p/8/2PP2P1/4P3/PP1N1PBP/R1BQK1NR b KQkq - 1 6",
    proposal: "b7b6",
    after:
      "r1bqkbnr/p2n1pp1/1pppp2p/8/2PP2P1/4P3/PP1N1PBP/R1BQK1NR w KQkq - 0 7",
    cause: "guard",
    plan: {
      kind: "bishop",
    },
    answers: {
      g2c6: "Moving your pawn from b7 stops it guarding your pawn on c6. Their bishop from g2 takes your pawn on c6. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "5b2/3k2p1/8/2pp4/4N3/2P5/1P4K1/8 b - - 0 29",
    answers: {
      d5e4: "Their pawn on d5 takes the unguarded knight on e4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "5br1/3kn1p1/p7/4pp2/8/5K2/1B1PNP1P/7R w - - 2 24",
    answers: {
      b2e5: "Their bishop on b2 takes the unguarded pawn on e5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/8/b7/4k3/2P5/7N/1PP5/3K4 b - - 2 26",
    answers: {
      a6c4: "Their bishop on a6 takes the unguarded pawn on c4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1n4n1/1ppk3p/4p3/5p2/5P2/4P1P1/2P1K2P/6rR w - - 0 17",
    answers: {
      h1g1: "Their rook on h1 takes the unguarded rook on g1. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "rR6/pp2p3/4k3/2p4p/8/8/P2K1P1P/RN6 b - - 0 16",
    answers: {
      a8b8: "Their rook on a8 takes the unguarded rook on b8. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "4k1nr/2p3pp/2p5/8/6P1/5P1P/4P3/3b2KR b k - 0 20",
    answers: {
      d1e2: "Their bishop on d1 takes the unguarded pawn on e2. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "1n6/3p1p2/2pk4/8/prPP4/6P1/P4K2/8 b - - 0 28",
    answers: {
      b4c4: "Their rook on b4 takes the unguarded pawn on c4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "r3k3/5p2/Bp1p4/p2p2p1/8/P3P3/5P2/RN2K1N1 b q - 0 19",
    answers: {
      a8a6: "Their rook on a8 takes the unguarded bishop on a6. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1nb2b2/r3np2/8/1N2k3/2p5/6P1/1P2P3/1N2KB2 w - - 0 18",
    answers: {
      b5a7: "Their knight on b5 takes the unguarded rook on a7. You cannot take it back.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "4k1nr/1pQ4p/6p1/1P2p3/8/8/R3nP1P/4KR2 w k - 0 21",
    answers: {
      a2a8: "The rook moves from a2 to a8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "7r/7p/2k2p1b/5r1P/8/1P6/6K1/8 b - - 1 28",
    answers: {
      f5h5: "Their rook on f5 takes the unguarded pawn on h5. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "2bk4/p4p2/3p2p1/3n4/6R1/4P3/P1P1NK2/8 b - - 0 20",
    answers: {
      c8g4: "Your bishop on c8 takes the unguarded rook on g4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      d5e3: ["f2e3"],
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "3k1b2/4p1pn/n7/3p1p2/2P2P2/1P2P3/6P1/3K1BN1 w - - 0 19",
    answers: {
      c4d5: "Their pawn on c4 takes the unguarded pawn on d5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "1n6/4nk2/4p3/8/7N/2p1P1P1/2Pr4/4K3 b - - 5 23",
    answers: {
      d2c2: "Their rook on d2 takes the unguarded pawn on c2. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1n6/1p2pk2/2p5/r2p4/3P2n1/5P2/1PPNB3/3QK3 w - - 0 17",
    answers: {
      f3g4: "Their pawn on f3 takes the unguarded knight on g4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "4k3/8/3pp3/4B1p1/4P1P1/8/3K4/8 b - - 3 32",
    answers: {
      d6e5: "Their pawn on d6 takes the unguarded bishop on e5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "r7/1p1n2k1/4p3/pp1Q4/3P2P1/2P2P2/P2K4/R1B5 b - - 0 20",
    answers: {
      e6d5: "Their pawn on e6 takes the unguarded queen on d5. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "2b3q1/1R1pbk2/2p5/8/4P3/2PP4/1P3K2/1N3BN1 b - - 0 16",
    answers: {
      c8b7: "Your bishop on c8 takes the unguarded rook on b7. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      g8g1: ["f2g1"],
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "b3rk2/p7/2n5/1p2p3/P7/3PP3/1P6/1RB3K1 w - - 0 29",
    answers: {
      a4b5: "Their pawn on a4 takes the unguarded pawn on b5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "4k1n1/8/p3p2r/1R2P2p/3B1P2/6P1/P2N3P/3K3R b - - 0 21",
    answers: {
      a6b5: "Their pawn on a6 takes the unguarded rook on b5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "4k1n1/7r/p6p/1PP4P/5K2/P7/8/8 b - - 0 42",
    answers: {
      a6b5: "Their pawn on a6 takes the unguarded pawn on b5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "3q1b1k/3p4/3N2pn/p7/8/5P2/PPP4P/R3KR2 b Q - 0 20",
    answers: {
      f8d6: "Their bishop on f8 takes the unguarded knight on d6. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/4n1pp/p7/1n5P/4k1b1/8/3K4/8 b - - 1 36",
    answers: {
      g4h5: "Their bishop on g4 takes the unguarded pawn on h5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "1n3b2/rp3kp1/3p3R/p7/5P2/8/PPKP4/R1B5 b - - 0 18",
    answers: {
      g7h6: "Their pawn on g7 takes the unguarded rook on h6. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/4k3/2K3p1/Q7/p3P2p/P6P/7P/R7 w - - 1 27",
    answers: {
      a5a4: "Their queen on a5 takes the unguarded pawn on a4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "5bnr/1p3kpp/8/8/8/B1P4P/3K1P1P/6NR b - - 0 17",
    answers: {
      f8a3: "Their bishop on f8 takes the unguarded bishop on a3. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1n6/2p1k3/1p6/8/1p1p4/4P2K/R1P1B3/8 w - - 0 25",
    answers: {
      e3d4: "Their pawn on e3 takes the unguarded pawn on d4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "5b2/2n5/3p1k1n/8/8/3P4/4K3/4R2b w - - 1 26",
    answers: {
      e1h1: "Their rook on e1 takes the unguarded bishop on h1. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "6nr/5k1p/6p1/2p5/1B3P2/6P1/4P2P/4K2R b K - 0 18",
    answers: {
      c5b4: "Their pawn on c5 takes the unguarded bishop on b4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/k4p2/p7/b2p4/8/P2P1P2/Rr2B3/1N1K4 w - - 0 29",
    answers: {
      a2b2: "Their rook on a2 takes the unguarded rook on b2. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1k3b2/5N2/P7/2p1p2p/P1P4P/3KN1P1/4P3/1BB5 w - - 3 30",
    answers: {
      f7e5: "Their knight on f7 takes the unguarded pawn on e5. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "1r6/4pkbp/5n2/8/1P2P2p/2N2P1P/2K5/7R b - - 1 25",
    answers: {
      b8b4: "Your rook on b8 takes the unguarded pawn on b4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f6e4: ["c3e4", "f3e4"],
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "1r2k1n1/1p2pp2/2p5/p6P/2P2P2/5R2/4P3/1K3BN1 w - - 0 19",
    proposal: "h5h6",
    after: "1r2k1n1/1p2pp2/2p4P/p7/2P2P2/5R2/4P3/1K3BN1 b - - 0 19",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      g8h6: "Your pawn lands on h6, where it’s unguarded. Their knight from g8 takes your pawn on h6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "3K4/8/8/2p5/p2P2P1/1k6/8/8 b - - 0 54",
    answers: {
      c5d4: "Their pawn on c5 takes the unguarded pawn on d4. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1b1k1n1/ppp5/4p3/8/P1P5/B3P3/8/2K2R2 b - - 0 21",
    proposal: "g8f6",
    after: "r1b1k3/ppp5/4pn2/8/P1P5/B3P3/8/2K2R2 w - - 1 22",
    cause: "unsafe",
    plan: {
      kind: "develop",
    },
    answers: {
      f1f6: "Your knight lands on f6, where it’s unguarded. Their rook from f1 takes your knight on f6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1n6/3kp2p/7n/8/7P/3P4/2K5/5r1R w - - 4 27",
    answers: {
      h1f1: "Their rook on h1 takes the unguarded rook on f1. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1n6/1p6/8/2pk4/8/3PK1b1/1PP1N1P1/2B5 w - - 7 33",
    answers: {
      e2g3: "Their knight on e2 takes the unguarded bishop on g3. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "r7/4k2p/p4p2/8/P1P1pN1P/4P2b/8/2B1K3 w - - 3 25",
    answers: {
      f4h3: "Their knight on f4 takes the unguarded bishop on h3. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "5b2/pp3k2/n6p/2p1p3/5P2/2NPK3/PP6/R4B2 w - - 0 20",
    answers: {
      f4e5: "Their pawn on f4 takes the unguarded pawn on e5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/1n5p/2P4P/6K1/2k5/4B3/4b3 w - - 1 41",
    answers: {
      c5b6: "Their pawn on c5 takes the unguarded knight on b6. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "4k1n1/8/8/p5P1/3PP3/P1P5/P7/R5K1 b - - 0 22",
    proposal: "g8f6",
    after: "4k3/8/5n2/p5P1/3PP3/P1P5/P7/R5K1 w - - 1 23",
    cause: "unsafe",
    plan: {
      kind: "develop",
    },
    answers: {
      g5f6: "Your knight lands on f6, where it’s unguarded. Their pawn from g5 takes your knight on f6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "4k3/1p6/n7/p1p5/4p3/8/PPN5/RN1K4 w - - 0 24",
    proposal: "c2d4",
    after: "4k3/1p6/n7/p1p5/3Np3/8/PP6/RN1K4 b - - 1 24",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      c5d4: "Your knight lands on d4, where it’s unguarded. Their pawn from c5 takes your knight on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "4k1n1/4pp2/5n2/8/8/8/8/2Q2K2 w - - 1 22",
    answers: {
      c1c8: "The queen moves from c1 to c8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/R3n3/6p1/8/8/3P2k1/8/5K2 w - - 1 37",
    answers: {
      a7e7: "Their rook on a7 takes the unguarded knight on e7. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "2b1k3/1p1p4/4p3/2P2p2/8/3P4/3RPK2/1N1Q4 b - - 0 20",
    proposal: "b7b6",
    after: "2b1k3/3p4/1p2p3/2P2p2/8/3P4/3RPK2/1N1Q4 w - - 0 21",
    cause: "unsafe",
    plan: {
      kind: "bishop",
    },
    answers: {
      c5b6: "Your pawn lands on b6, where it’s unguarded. Their pawn from c5 takes your pawn on b6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "1n6/5p2/2k5/P1p3P1/7p/7P/2P1K3/2B3N1 w - - 0 25",
    proposal: "a5a6",
    after: "1n6/5p2/P1k5/2p3P1/7p/7P/2P1K3/2B3N1 b - - 0 25",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      b8a6: "Your pawn lands on a6, where it’s unguarded. Their knight from b8 takes your pawn on a6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "r1bq1k2/p3pp2/R2p4/8/8/1P2P2N/2P3P1/1N2K3 b - - 0 16",
    answers: {
      c8a6: "Your bishop on c8 takes the unguarded rook on a6. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      c8h3: ["g2h3"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "1n4k1/2p5/1p1p4/4p3/4P3/P7/4K3/8 b - - 0 26",
    proposal: "d6d5",
    after: "1n4k1/2p5/1p6/3pp3/4P3/P7/4K3/8 w - - 0 27",
    cause: "unsafe",
    plan: {
      kind: "centre",
    },
    answers: {
      e4d5: "Your pawn lands on d5, where it’s unguarded. Their pawn from e4 takes your pawn on d5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "1n2k3/1R3p2/3p4/8/5b2/5K1Q/2r5/8 w - - 0 26",
    answers: {
      h3h8: "The queen moves from h3 to h8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "rn2k3/p3p3/7B/2P1pp2/P7/2N5/2P1P2K/8 w q - 0 20",
    proposal: "c5c6",
    after: "rn2k3/p3p3/2P4B/4pp2/P7/2N5/2P1P2K/8 b q - 0 20",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      b8c6: "Your pawn lands on c6, where it’s unguarded. Their knight from b8 takes your pawn on c6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/5k2/8/p1p4R/P7/8/8/3K4 w - - 7 45",
    answers: {
      h5c5: "Their rook on h5 takes the unguarded pawn on c5. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "Bn6/p3k3/p7/4p3/8/8/6KP/8 b - - 2 30",
    proposal: "b8c6",
    after: "B7/p3k3/p1n5/4p3/8/8/6KP/8 w - - 3 31",
    cause: "unsafe",
    plan: {
      kind: "develop",
    },
    answers: {
      a8c6: "Your knight lands on c6, where it’s unguarded. Their bishop from a8 takes your knight on c6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "1Rb5/3p2k1/4p3/2N3p1/2P5/8/5KP1/5BN1 w - - 1 20",
    answers: {
      b8c8: "Your rook on b8 takes the unguarded bishop on c8. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      c5d7: ["c8d7"],
      c5e6: ["d7e6"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "7r/3k2b1/5npp/4B3/1P5P/N3P3/3P2PR/5K2 b - - 0 26",
    proposal: "f6g8",
    after: "6nr/3k2b1/6pp/4B3/1P5P/N3P3/3P2PR/5K2 w - - 1 27",
    cause: "line",
    plan: {
      kind: "escape",
    },
    answers: {
      e5g7: "Your knight leaves f6, opening a path for their bishop to your bishop. Their bishop from e5 takes your bishop on g7. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/8/3p4/2PP4/6k1/8/8/3K4 b - - 0 52",
    answers: {
      d6c5: "Their pawn on d6 takes the unguarded pawn on c5. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "4k3/8/8/1p5p/8/3P1P2/1PP5/1r4BK b - - 1 27",
    answers: {
      b1b2: "Your rook on b1 takes the unguarded pawn on b2. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      b1g1: ["h1g1"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "5b2/r2pk1p1/8/8/3Pp3/5N2/PP6/RN2K3 b Q - 1 20",
    answers: {
      e4f3: "Your pawn on e4 takes the unguarded knight on f3. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      a7a2: ["a1a2"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "5k2/8/n7/8/4P3/N1PP4/R3N1P1/4KB2 b - - 1 23",
    proposal: "a6b4",
    after: "5k2/8/8/8/1n2P3/N1PP4/R3N1P1/4KB2 w - - 2 24",
    cause: "unsafe",
    plan: {
      kind: "attack",
      targets: ["a2"],
    },
    answers: {
      c3b4: "Your knight lands on b4, where it’s unguarded. Their pawn from c3 takes your knight on b4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "4k3/8/4p3/5P2/1P6/2K5/8/2B5 w - - 1 30",
    answers: {
      f5e6: "Their pawn on f5 takes the unguarded pawn on e6. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/8/3k4/p1n5/P7/8/P3KP2/8 b - - 3 39",
    answers: {
      c5a4: "Their knight on c5 takes the unguarded pawn on a4. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/1k6/2R5/3P4/8/8/P2B2K1/8 w - - 14 47",
    proposal: "d5d6",
    after: "8/1k6/2RP4/8/8/8/P2B2K1/8 b - - 0 47",
    cause: "guard",
    plan: {
      kind: "passed",
    },
    answers: {
      b7c6: "Moving your pawn from d5 stops it guarding your rook on c6. Their king from b7 takes your rook on c6. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "r1b5/3pk3/2n5/p1p5/4P1n1/N2P4/3K1P1P/6NR b - - 1 20",
    answers: {
      g4f2: "Your knight on g4 takes the unguarded pawn on f2. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      g4h2: ["h1h2"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "2b3n1/2ppk3/2p5/7p/2P1PP2/8/8/1N1QK3 w - - 0 19",
    answers: {
      d1h5: "Your queen on d1 takes the unguarded pawn on h5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      d1d7: ["c8d7", "e7d7"],
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "6N1/8/k3n3/2P5/8/5P2/2P5/5K2 b - - 6 37",
    answers: {
      e6c5: "Their knight on e6 takes the unguarded pawn on c5. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "3k3r/7p/1p4p1/3np3/1P5P/2P5/8/5KNR b - - 0 23",
    answers: {
      d5c3: "Your knight on d5 takes the unguarded pawn on c3. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      d5b4: ["c3b4"],
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "1k6/7p/4P3/1K6/4r1p1/8/8/8 b - - 6 39",
    answers: {
      e4e6: "Their rook on e4 takes the unguarded pawn on e6. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/p2k4/4p3/p4Q2/P7/8/8/K7 w - - 0 36",
    answers: {
      f5a5: "Your queen on f5 takes the unguarded pawn on a5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      f5e6: ["d7e6"],
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "5k2/4p3/8/7K/1N1P4/8/8/1r6 b - - 2 38",
    answers: {
      b1b4: "Their rook on b1 takes the unguarded knight on b4. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "5k2/r1pp4/2R4p/p7/2b1P2P/P4P2/2P2K2/7R w - - 0 23",
    answers: {
      c6h6: "Your rook on c6 takes the unguarded pawn on h6. They cannot take it back.",
      c6c4: "Your rook on c6 takes the unguarded bishop on c4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      c6c7: ["a7c7"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/1kp3n1/8/4K2p/p5p1/4P3/5B2/8 b - - 5 35",
    proposal: "g4g3",
    after: "8/1kp3n1/8/4K2p/p7/4P1p1/5B2/8 w - - 0 36",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      f2g3: "Your pawn lands on g3, where it’s unguarded. Their bishop from f2 takes your pawn on g3. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/4k3/B7/4P2p/8/2bP4/4K3/8 b - - 4 41",
    answers: {
      c3e5: "Their bishop on c3 takes the unguarded pawn on e5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/6p1/8/k3n3/2P2P2/K7/6N1 w - - 0 40",
    answers: {
      f3e4: "Their pawn on f3 takes the unguarded knight on e4. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "5b2/4k3/8/1p4pr/8/N3KRP1/8/8 w - - 4 31",
    answers: {
      a3b5: "Your knight on a3 takes the unguarded pawn on b5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      f3f8: ["e7f8"],
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "6k1/5n1r/3p1p1p/2p5/8/7N/3N1P2/4K3 w - - 0 22",
    proposal: "h3g5",
    after: "6k1/5n1r/3p1p1p/2p3N1/8/8/3N1P2/4K3 b - - 1 22",
    cause: "unsafe",
    plan: {
      kind: "attack",
      targets: ["h7"],
    },
    answers: {
      f7g5: "Your knight lands on g5, where it’s unguarded. Their knight from f7 takes your knight on g5. You can’t take it back. Before you move, check who attacks the landing square.",
      h6g5: "Your knight lands on g5, where it’s unguarded. Their pawn from h6 takes your knight on g5. You can’t take it back. Before you move, check who attacks the landing square.",
      f6g5: "Your knight lands on g5, where it’s unguarded. Their pawn from f6 takes your knight on g5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "2b3n1/2pp2k1/8/1B1p4/5P1p/2N2P2/1P4P1/2B3K1 w - - 0 23",
    answers: {
      c3d5: "Your knight on c3 takes the unguarded pawn on d5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      b5d7: ["c8d7"],
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "2k5/8/8/p6p/PP5P/8/8/6K1 b - - 0 42",
    answers: {
      a5b4: "Their pawn on a5 takes the unguarded pawn on b4. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "r7/pb1k2b1/np6/2p5/5P2/8/P1P1P3/1N1K4 w - - 0 20",
    proposal: "b1c3",
    after: "r7/pb1k2b1/np6/2p5/5P2/2N5/P1P1P3/3K4 b - - 1 20",
    cause: "unsafe",
    plan: {
      kind: "develop",
    },
    answers: {
      g7c3: "Your knight lands on c3, where it’s unguarded. Their bishop from g7 takes your knight on c3. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/8/1R6/4N3/1P6/P6k/2P2K2/8 w - - 3 32",
    answers: {
      b6h6: "The rook moves from b6 to h6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r4k2/8/b5p1/8/8/1p3P2/3P1KP1/2B5 b - - 1 25",
    proposal: "b3b2",
    after: "r4k2/8/b5p1/8/8/5P2/1p1P1KP1/2B5 w - - 0 26",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      c1b2: "Your pawn lands on b2, where it’s unguarded. Their bishop from c1 takes your pawn on b2. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "2k5/8/p1p1p3/5p2/5P2/8/P1PNK1PP/R6R w - - 0 20",
    proposal: "d2e4",
    after: "2k5/8/p1p1p3/5p2/4NP2/8/P1P1K1PP/R6R b - - 1 20",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      f5e4: "Your knight lands on e4, where it’s unguarded. Their pawn from f5 takes your knight on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/2k5/8/1K6/3p1P2/1N1P4/8/8 w - - 12 48",
    answers: {
      b3d4: "Their knight on b3 takes the unguarded pawn on d4. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "1nb1k3/8/5ppB/2Pp4/1P6/2P5/4B1P1/1NK1N3 w - - 1 21",
    proposal: "c5c6",
    after: "1nb1k3/8/2P2ppB/3p4/1P6/2P5/4B1P1/1NK1N3 b - - 0 21",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      b8c6: "Your pawn lands on c6, where it’s unguarded. Their knight from b8 takes your pawn on c6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/7k/8/3p4/3p4/2P4p/3K4/8 w - - 0 34",
    answers: {
      c3d4: "Their pawn on c3 takes the unguarded pawn on d4. You cannot take it back.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "2k5/7p/8/8/6b1/1Pr5/r7/7K b - - 1 27",
    answers: {
      c3c1: "The rook moves from c3 to c1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/8/6P1/8/3b4/5k2/2P5/5K2 w - - 1 39",
    proposal: "g6g7",
    after: "8/6P1/8/8/3b4/5k2/2P5/5K2 b - - 0 39",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      d4g7: "Your pawn lands on g7, where it’s unguarded. Their bishop from d4 takes your pawn on g7. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "r2nk1q1/p7/p7/2p5/K7/8/8/8 b - - 3 32",
    answers: {
      g8a2: "The queen moves from g8 to a2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "5b2/5k2/3B4/5p2/3P4/8/3N4/4K3 b - - 0 34",
    answers: {
      f8d6: "Their bishop on f8 takes the unguarded bishop on d6. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/N7/7p/4R3/4r3/1k6/6K1/8 b - - 0 37",
    answers: {
      e4e5: "Your rook on e4 takes the unguarded rook on e5. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "consequence",
    side: "b",
    fen: "1n5k/8/8/8/4B3/8/3P1P2/4K1N1 b - - 0 23",
    proposal: "b8c6",
    after: "7k/8/2n5/8/4B3/8/3P1P2/4K1N1 w - - 1 24",
    cause: "unsafe",
    plan: {
      kind: "develop",
    },
    answers: {
      e4c6: "Your knight lands on c6, where it’s unguarded. Their bishop from e4 takes your knight on c6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/6k1/1p6/8/N1K3p1/P7/8/R7 w - - 0 32",
    answers: {
      a4b6: "Their knight on a4 takes the unguarded pawn on b6. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "2k5/8/2p5/2P5/6n1/5N2/2P5/2K5 b - - 0 28",
    proposal: "g4e5",
    after: "2k5/8/2p5/2P1n3/8/5N2/2P5/2K5 w - - 1 29",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      f3e5: "Your knight lands on e5, where it’s unguarded. Their knight from f3 takes your knight on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/2k1p2p/p5P1/6P1/8/5K2/8 w - - 0 40",
    answers: {
      g5h6: "Their pawn on g5 takes the unguarded pawn on h6. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "6r1/kp5R/3p4/p3pp2/P1P1P3/1P6/3N4/RK3B2 w - - 0 26",
    answers: {
      e4f5: "Your pawn on e4 takes the unguarded pawn on f5. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      h7b7: ["a7b7"],
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/8/5k2/8/1p1R4/8/6K1 w - - 6 46",
    answers: {
      d3b3: "Their rook on d3 takes the unguarded pawn on b3. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "4kb2/1ppnn3/3Bpp2/8/7p/1PP5/3PBP2/4K3 w - - 0 18",
    answers: {
      d6c7: "Your bishop on d6 takes the unguarded pawn on c7. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      d6e7: ["e8e7", "f8e7"],
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/3p4/4k2p/8/3P3r/p5K1/8/8 b - - 3 33",
    answers: {
      h4d4: "Their rook on h4 takes the unguarded pawn on d4. You cannot take it back.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "B1kb4/5R2/3p4/8/p7/P7/1P1P1K2/RNB4Q w - - 0 20",
    answers: {
      h1b7: "The queen moves from h1 to b7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "b7/8/p3k3/4p3/5p2/1K6/8/7R b - - 4 38",
    answers: {
      a8h1: "Their bishop on a8 takes the unguarded rook on h1. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "5b2/k4Np1/8/8/8/2K5/4P2r/8 b - - 4 28",
    answers: {
      h2e2: "Their rook on h2 takes the unguarded pawn on e2. You cannot take it back.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/2p1k3/3p4/8/8/7P/3PPP1P/1rB1K2B b - - 1 18",
    answers: {
      b1c1: "The rook moves from b1 to c1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/3k4/8/4P3/3P4/5p2/4N1P1/6K1 w - - 0 38",
    answers: {
      g2f3: "Their pawn on g2 takes the unguarded pawn on f3. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/4p3/8/2P5/3p1k2/8/5K2/1N6 w - - 0 30",
    proposal: "b1c3",
    after: "8/4p3/8/2P5/3p1k2/2N5/5K2/8 b - - 1 30",
    cause: "unsafe",
    plan: {
      kind: "develop",
    },
    answers: {
      d4c3: "Your knight lands on c3, where it’s unguarded. Their pawn from d4 takes your knight on c3. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "3rk3/2Rp4/1p6/p4P2/6p1/1P5B/P2P1K2/8 w - - 0 25",
    answers: {
      h3g4: "Your bishop on h3 takes the unguarded pawn on g4. They cannot take it back.",
    },
    tier: "busy",
    recaptures: {
      c7d7: ["d8d7", "e8d7"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "1R6/8/4k3/8/P7/3p4/5NK1/8 w - - 2 37",
    answers: {
      f2d3: "Your knight on f2 takes the unguarded pawn on d3. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "danger",
    side: "b",
    fen: "2k3nr/7p/8/6p1/7P/8/8/4K3 w - - 0 33",
    answers: {
      h4g5: "Their pawn on h4 takes the unguarded pawn on g5. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/6k1/8/P7/2p5/N1P5/7K/8 w - - 6 53",
    answers: {
      a3c4: "Your knight on a3 takes the unguarded pawn on c4. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/1K2k3/1P6/8/1P4pp/7P/8/8 w - - 0 45",
    answers: {
      h3g4: "Their pawn on h3 takes the unguarded pawn on g4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/2k5/8/1P1p3Q/8/8/1K6 w - - 4 36",
    answers: {
      h4d4: "Their queen on h4 takes the unguarded pawn on d4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "1nk5/3p4/8/p4N2/3p4/8/5K2/8 w - - 0 33",
    answers: {
      f5d4: "Their knight on f5 takes the unguarded pawn on d4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/2n3k1/P2p4/3b4/p7/8/5K2/8 b - - 14 52",
    answers: {
      c7a6: "Their knight on c7 takes the unguarded pawn on a6. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/8/7p/K2k4/6N1/5P2/6N1 w - - 4 31",
    answers: {
      g3h5: "Your knight on g3 takes the unguarded pawn on h5. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/4k1p1/8/8/1p6/P7/K7/8 w - - 0 35",
    answers: {
      a3b4: "Their pawn on a3 takes the unguarded pawn on b4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/k7/2P5/P7/7p/3P2N1/8/6K1 b - - 2 45",
    answers: {
      h4g3: "Their pawn on h4 takes the unguarded knight on g3. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/7k/4pp2/p4P2/1p3K2/8/8 w - - 0 43",
    answers: {
      f4e5: "Their pawn on f4 takes the unguarded pawn on e5. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "3k4/8/1p6/6p1/8/3K2PN/8/8 w - - 0 34",
    answers: {
      h3g5: "Your knight on h3 takes the unguarded pawn on g5. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "mate",
    side: "w",
    fen: "1n3kr1/2Q2ppp/8/1B6/3PP3/6r1/7N/4K3 w - - 0 19",
    answers: {
      c7d8: "The queen moves from c7 to d8. The king is in check with no legal escape.",
      c7d6: "The queen moves from c7 to d6. The king is in check with no legal escape.",
      c7c5: "The queen moves from c7 to c5. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "6k1/8/2N2R2/7P/4P3/5p2/8/5K2 w - - 1 33",
    answers: {
      f6f3: "Their rook on f6 takes the unguarded pawn on f3. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/8/4p1k1/P2N4/7K/7P/8/8 b - - 0 50",
    answers: {
      e6d5: "Your pawn on e6 takes the unguarded knight on d5. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r4k2/8/8/p3p3/1n2P3/8/6K1/8 b - - 0 32",
    proposal: "b4d5",
    after: "r4k2/8/8/p2np3/4P3/8/6K1/8 w - - 1 33",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      e4d5: "Your knight lands on d5, where it’s unguarded. Their pawn from e4 takes your knight on d5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/6k1/2K1p3/6p1/5PP1/8/8 w - - 0 34",
    answers: {
      f3g4: "Your pawn on f3 takes the unguarded pawn on g4. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "mate",
    side: "w",
    fen: "6k1/1p1Q4/r4p1B/8/8/8/4P3/4K3 w - - 1 24",
    answers: {
      d7g7: "The queen moves from d7 to g7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "3N4/8/2nk4/5p2/5P2/6K1/8/8 b - - 9 42",
    answers: {
      c6d8: "Your knight on c6 takes the unguarded knight on d8. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/8/8/2p4p/7P/1k6/6K1/7r b - - 5 54",
    answers: {
      h1h4: "Your rook on h1 takes the unguarded pawn on h4. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "danger",
    side: "w",
    fen: "6k1/8/8/7K/1P2q3/8/3r4/8 b - - 3 41",
    answers: {
      e4b4: "Their queen on e4 takes the unguarded pawn on b4. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/7k/p7/P2p4/2P5/8/6K1/8 b - - 0 26",
    answers: {
      d5c4: "Your pawn on d5 takes the unguarded pawn on c4. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "mate",
    side: "b",
    fen: "4kb2/2p1p3/6r1/8/5p2/8/KP5P/3q4 b - - 1 23",
    answers: {
      g6a6: "The rook moves from g6 to a6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/1k6/8/8/8/2p5/3P4/6K1 w - - 0 40",
    answers: {
      d2c3: "Their pawn on d2 takes the unguarded pawn on c3. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/8/5P1k/4p3/4P3/K5Q1/8 w - - 15 48",
    answers: {
      g2e4: "Your queen on g2 takes the unguarded pawn on e4. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "capture",
    side: "b",
    fen: "3k4/8/p7/8/P1p4K/8/2b5/8 b - - 6 47",
    answers: {
      c2a4: "Your bishop on c2 takes the unguarded pawn on a4. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "danger",
    side: "b",
    fen: "4k3/8/8/3Q1p2/8/4P3/3K4/8 w - - 31 55",
    answers: {
      d5f5: "Their queen on d5 takes the unguarded pawn on f5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/4k3/8/1K6/8/7B/4N3/5n2 w - - 5 37",
    answers: {
      h3f1: "Their bishop on h3 takes the unguarded knight on f1. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/2k4K/8/2p1Pr2/8/7P/8/8 b - - 4 36",
    answers: {
      f5e5: "Your rook on f5 takes the unguarded pawn on e5. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/6k1/8/8/2p5/1P4P1/6K1/8 w - - 0 41",
    answers: {
      b3c4: "Their pawn on b3 takes the unguarded pawn on c4. You cannot take it back.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "5q1r/3pp2p/8/1p1Q4/1P4kP/8/4PP2/1N2KBN1 w - - 1 21",
    answers: {
      d5g5: "The queen moves from d5 to g5. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "6n1/8/4p3/4P2k/8/8/1P3B2/3K4 b - - 1 29",
    proposal: "g8f6",
    after: "8/8/4pn2/4P2k/8/8/1P3B2/3K4 w - - 2 30",
    cause: "unsafe",
    plan: {
      kind: "develop",
    },
    answers: {
      e5f6: "Your knight lands on f6, where it’s unguarded. Their pawn from e5 takes your knight on f6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/8/2p1k2K/2P5/p7/2r5/8/8 b - - 1 38",
    answers: {
      c3c5: "Your rook on c3 takes the unguarded pawn on c5. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/2p1pB2/8/7P/3k4/5r2/3K1R2 b - - 0 30",
    answers: {
      f2f1: "The rook moves from f2 to f1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/3k4/2R5/1P6/P3P3/6PN/3K4/8 w - - 7 37",
    proposal: "b5b6",
    after: "8/3k4/1PR5/8/P3P3/6PN/3K4/8 b - - 0 37",
    cause: "guard",
    plan: {
      kind: "passed",
    },
    answers: {
      d7c6: "Moving your pawn from b5 stops it guarding your rook on c6. Their king from d7 takes your rook on c6. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/5k2/8/1P4R1/4K1p1/8/8/8 w - - 7 46",
    answers: {
      g5g4: "Their rook on g5 takes the unguarded pawn on g4. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "4k2b/8/6P1/p7/P3p3/8/8/1K6 w - - 1 48",
    proposal: "g6g7",
    after: "4k2b/6P1/8/p7/P3p3/8/8/1K6 b - - 0 48",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      h8g7: "Your pawn lands on g7, where it’s unguarded. Their bishop from h8 takes your pawn on g7. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/7k/8/PR6/2P5/6R1/P6P/3K4 w - - 14 54",
    answers: {
      b5h5: "The rook moves from b5 to h5. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/k7/8/6pP/1K6/7N/8 w - - 0 52",
    answers: {
      h2g4: "Their knight on h2 takes the unguarded pawn on g4. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/2k1n3/8/p5P1/8/8/3K4/8 w - - 0 47",
    proposal: "g5g6",
    after: "8/2k1n3/6P1/p7/8/8/3K4/8 b - - 0 47",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      e7g6: "Your pawn lands on g6, where it’s unguarded. Their knight from e7 takes your pawn on g6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/2p5/1P6/8/R1P2k2/8/8/6K1 w - - 0 34",
    answers: {
      b6c7: "Your pawn on b6 takes the unguarded pawn on c7. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/6kp/8/4K3/P5r1/8/8/8 b - - 5 39",
    answers: {
      g4a4: "Their rook on g4 takes the unguarded pawn on a4. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/6k1/1r1P4/8/8/5K2/8/8 b - - 0 32",
    answers: {
      b6d6: "Their rook on b6 takes the unguarded pawn on d6. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/8/8/8/p1k3p1/4Kn2/8/8 b - - 3 53",
    proposal: "g4g3",
    after: "8/8/8/8/p1k5/4Knp1/8/8 w - - 0 54",
    cause: "guard",
    plan: {
      kind: "passed",
    },
    answers: {
      e3f3: "Moving your pawn from g4 stops it guarding your knight on f3. Their king from e3 takes your knight on f3. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "3k4/8/6p1/6P1/8/5n2/8/5K2 b - - 13 54",
    answers: {
      f3g5: "Their knight on f3 takes the unguarded pawn on g5. You cannot take it back.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/8/5Q2/8/2PP2k1/8/6K1/2B5 w - - 1 31",
    answers: {
      f6g5: "The queen moves from f6 to g5. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "4k3/8/8/6B1/2Q5/P1P4B/8/RN3K2 w - - 1 29",
    answers: {
      c4g8: "The queen moves from c4 to g8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "5k2/3p1p1p/p1p2B2/8/4P3/P3K1P1/2P2P1P/1R5R w - - 1 17",
    answers: {
      b1b8: "The rook moves from b1 to b8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "1k6/8/8/4P3/8/5K2/8/q7 b - - 0 42",
    answers: {
      a1e5: "Their queen on a1 takes the unguarded pawn on e5. You cannot take it back.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/1p6/2P2k2/8/8/8/4K3/8 b - - 0 44",
    answers: {
      b7c6: "Their pawn on b7 takes the unguarded pawn on c6. You cannot take it back.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/4k3/5p1p/6PP/8/3K4/8 w - - 3 41",
    answers: {
      g4h5: "Your pawn on g4 takes the unguarded pawn on h5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      g4f5: ["e6f5"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "1n3r2/8/5k1K/p2p4/P7/8/8/8 b - - 7 40",
    answers: {
      f8h8: "The rook moves from f8 to h8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "3k4/5n2/6N1/8/PP6/8/8/3K4 w - - 8 40",
    proposal: "g6e5",
    after: "3k4/5n2/8/4N3/PP6/8/8/3K4 b - - 9 40",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      f7e5: "Your knight lands on e5, where it’s unguarded. Their knight from f7 takes your knight on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "b",
    fen: "8/8/4k3/7r/5PP1/6K1/8/8 w - - 6 40",
    answers: {
      g4h5: "Their pawn on g4 takes the unguarded rook on h5. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/8/4k3/2Pp4/3n4/4p3/8/7K w - - 6 41",
    proposal: "c5c6",
    after: "8/8/2P1k3/3p4/3n4/4p3/8/7K b - - 0 41",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      d4c6: "Your pawn lands on c6, where it’s unguarded. Their knight from d4 takes your pawn on c6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/8/8/1P3k2/4p3/5N2/K7/8 b - - 9 55",
    answers: {
      e4f3: "Their pawn on e4 takes the unguarded knight on f3. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/8/kN6/2P5/8/8/7N/2K5 w - - 2 53",
    proposal: "c5c6",
    after: "8/8/kNP5/8/8/8/7N/2K5 b - - 0 53",
    cause: "guard",
    plan: {
      kind: "passed",
    },
    answers: {
      a6b6: "Moving your pawn from c5 stops it guarding your knight on b6. Their king from a6 takes your knight on b6. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "1k6/3R4/4Q3/8/7K/1PP4P/1B5P/8 w - - 5 31",
    answers: {
      e6g8: "The queen moves from e6 to g8. The king is in check with no legal escape.",
      e6e8: "The queen moves from e6 to e8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "1k6/8/8/5p2/5PN1/8/8/5K2 b - - 5 39",
    answers: {
      f5g4: "Their pawn on f5 takes the unguarded knight on g4. You cannot take it back.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "1n2k1n1/3ppp2/2Q5/8/4N3/8/2P1bP2/2B1KBN1 w - - 0 18",
    answers: {
      c6c8: "The queen moves from c6 to c8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/p3pQ2/2pp4/1P6/5Pk1/1P2K1P1/2P1P3/1N3B2 w - - 1 24",
    answers: {
      f7g6: "The queen moves from f7 to g6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "danger",
    side: "w",
    fen: "8/2N5/5k2/7p/5K2/8/8/2r5 b - - 5 46",
    answers: {
      c1c7: "Their rook on c1 takes the unguarded knight on c7. You cannot take it back.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "1n6/8/8/1P2p1k1/4P3/8/8/K7 b - - 0 53",
    proposal: "b8c6",
    after: "8/8/2n5/1P2p1k1/4P3/8/8/K7 w - - 1 54",
    cause: "unsafe",
    plan: {
      kind: "develop",
    },
    answers: {
      b5c6: "Your knight lands on c6, where it’s unguarded. Their pawn from b5 takes your knight on c6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "3k4/8/8/7p/5PPP/8/8/2K5 w - - 1 43",
    answers: {
      g4h5: "Your pawn on g4 takes the unguarded pawn on h5. They cannot take it back.",
    },
    tier: "warmup",
    recaptures: {},
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/3k1nB1/8/8/5P2/8/4P2P/6K1 b - - 9 25",
    proposal: "f7e5",
    after: "8/3k2B1/8/4n3/5P2/8/4P2P/6K1 w - - 10 26",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      g7e5: "Your knight lands on e5, where it’s unguarded. Their bishop from g7 takes your knight on e5. You can’t take it back. Before you move, check who attacks the landing square.",
      f4e5: "Your knight lands on e5, where it’s unguarded. Their pawn from f4 takes your knight on e5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "1r3k2/p7/5p2/2pp4/8/3K4/1q6/8 b - - 5 50",
    answers: {
      b8b3: "The rook moves from b8 to b3. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "1k6/7R/8/1Np5/8/3P1B2/2P5/4K3 w - - 7 30",
    answers: {
      h7h8: "The rook moves from h7 to h8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "1nbqk3/2pppp2/7Q/8/8/2P5/1r1P1KP1/2B3N1 w - - 0 14",
    answers: {
      h6h8: "The queen moves from h6 to h8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "3k4/8/7P/8/5p2/5n2/2N5/7K w - - 1 42",
    proposal: "c2d4",
    after: "3k4/8/7P/8/3N1p2/5n2/8/7K b - - 2 42",
    cause: "unsafe",
    plan: {
      kind: "centralise",
    },
    answers: {
      f3d4: "Your knight lands on d4, where it’s unguarded. Their knight from f3 takes your knight on d4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/8/7k/3P4/2n5/3p4/7K/8 w - - 2 35",
    proposal: "d5d6",
    after: "8/8/3P3k/8/2n5/3p4/7K/8 b - - 0 35",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      c4d6: "Your pawn lands on d6, where it’s unguarded. Their knight from c4 takes your pawn on d6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/8/4Qp2/1k2pP2/4P3/3K4/8 w - - 3 42",
    answers: {
      e5f5: "Your queen on e5 takes the unguarded pawn on f5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      e5e4: ["f5e4"],
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/2k5/8/5B2/7p/3P4/5K2/8 b - - 1 48",
    proposal: "h4h3",
    after: "8/2k5/8/5B2/8/3P3p/5K2/8 w - - 0 49",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      f5h3: "Your pawn lands on h3, where it’s unguarded. Their bishop from f5 takes your pawn on h3. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/6k1/8/6K1/P7/5p1N/8/8 b - - 3 39",
    proposal: "f3f2",
    after: "8/6k1/8/6K1/P7/7N/5p2/8 w - - 0 40",
    cause: "unsafe",
    plan: {
      kind: "passed",
    },
    answers: {
      h3f2: "Your pawn lands on f2, where it’s unguarded. Their knight from h3 takes your pawn on f2. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "3bb2r/4nppp/3N4/4P2k/8/2P1PP2/8/B1K5 b - - 8 29",
    proposal: "e8d7",
    after: "3b3r/3bnppp/3N4/4P2k/8/2P1PP2/8/B1K5 w - - 9 30",
    cause: "guard",
    plan: {
      kind: "escape",
    },
    answers: {
      d6f7: "Moving your bishop from e8 stops it guarding your pawn on f7. Their knight from d6 takes your pawn on f7. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "1n1k3b/r7/1P6/p7/7K/8/6r1/8 b - - 0 32",
    answers: {
      a7h7: "The rook moves from a7 to h7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "k7/8/1Q6/8/1P6/7P/4P2K/7R w - - 9 38",
    answers: {
      h1a1: "The rook moves from h1 to a1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "5k2/8/5P2/1p2N3/1P6/1P6/P4P2/2KR4 w - - 5 27",
    answers: {
      d1d8: "The rook moves from d1 to d8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "3r4/p5b1/n1p3pr/2p1P2p/7P/6k1/8/7K b - - 0 42",
    answers: {
      d8d1: "The rook moves from d8 to d1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/3k4/8/6P1/2rN4/2P5/8/4K3 b - - 2 27",
    answers: {
      c4c3: "Your rook on c4 takes the unguarded pawn on c3. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      c4d4: ["c3d4"],
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "4k2r/2Rpppb1/5n2/8/7q/3P4/1P2PP2/1n2K1N1 w k - 0 14",
    answers: {
      c7c8: "The rook moves from c7 to c8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "4k1n1/5p2/8/4K3/3p3r/q7/5b2/8 b - - 14 38",
    answers: {
      a3c5: "The queen moves from a3 to c5. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "6n1/7r/p2p2k1/8/3p1p2/PP3p2/5P2/5K2 b - - 1 24",
    answers: {
      h7h1: "The rook moves from h7 to h1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/r7/n2k3p/3p1K2/P7/1P6/6r1/8 b - - 3 34",
    answers: {
      a7f7: "The rook moves from a7 to f7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "4k3/7R/6R1/8/8/P5p1/3K4/8 w - - 2 34",
    answers: {
      g6g8: "The rook moves from g6 to g8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/6p1/8/K1k2p1n/8/2r5/8 b - - 1 48",
    answers: {
      c2a2: "The rook moves from c2 to a2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "2b2bn1/rpp3p1/3k4/4p3/4P3/2q2PPB/7r/3K4 b - - 1 20",
    answers: {
      a7a1: "The rook moves from a7 to a1. The king is in check with no legal escape.",
      c3d2: "The queen moves from c3 to d2. The king is in check with no legal escape.",
      c3a1: "The queen moves from c3 to a1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/6k1/5p2/p1pp2rp/P7/K7/7q/6n1 b - - 1 42",
    answers: {
      g5g3: "The rook moves from g5 to g3. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "6n1/2p3kr/2b5/7p/7P/4K3/2P1P1P1/1N3BNR w - - 1 17",
    proposal: "g2g3",
    after: "6n1/2p3kr/2b5/7p/7P/4K1P1/2P1P3/1N3BNR b - - 0 17",
    cause: "line",
    plan: {
      kind: "bishop",
    },
    answers: {
      c6h1: "Your pawn leaves g2, opening a path for their bishop to your rook. Their bishop from c6 takes your rook on h1. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/1Q6/p1p5/k3p3/8/8/6K1 w - - 0 44",
    answers: {
      b6c5: "Your queen on b6 takes the unguarded pawn on c5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      b6a5: ["a4a5"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "7K/5k1P/8/2p5/r7/8/8/8 b - - 0 55",
    answers: {
      a4a8: "The rook moves from a4 to a8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/8/5R2/8/8/5N2/k1K5/8 w - - 3 51",
    answers: {
      f6a6: "The rook moves from f6 to a6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "3bk3/8/2p2r2/5p2/4n2K/8/8/8 b - - 27 43",
    answers: {
      f6h6: "The rook moves from f6 to h6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/7p/p6r/8/2Knk3/1r6/8 b - - 19 46",
    answers: {
      h5c5: "The rook moves from h5 to c5. The king is in check with no legal escape.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/8/6p1/8/2kp4/4nK2/8/8 b - - 7 42",
    proposal: "d4d3",
    after: "8/8/6p1/8/2k5/3pnK2/8/8 w - - 0 43",
    cause: "guard",
    plan: {
      kind: "passed",
    },
    answers: {
      f3e3: "Moving your pawn from d4 stops it guarding your knight on e3. Their king from f3 takes your knight on e3. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "4k3/8/2p1N3/K5p1/5p2/8/8/8 w - - 0 29",
    answers: {
      e6g5: "Your knight on e6 takes the unguarded pawn on g5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      e6f4: ["g5f4"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "2b1k3/1p1p1ppr/8/2p5/2P3Pq/3P1P2/4B3/5Kb1 b - - 3 18",
    answers: {
      h4f2: "The queen moves from h4 to f2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "5k2/8/3p3p/3b3p/8/6PK/8/2r5 b - - 1 29",
    answers: {
      c1h1: "The rook moves from c1 to h1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "3k4/7p/8/8/7r/8/5r2/2K5 b - - 7 37",
    answers: {
      h4h1: "The rook moves from h4 to h1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "1r2k1b1/2p5/p7/2p2p2/8/4p2P/4P1BP/4K3 b - - 1 23",
    answers: {
      b8b1: "The rook moves from b8 to b1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/7R/1R6/8/8/k4NK1/8/8 w - - 0 40",
    answers: {
      h7a7: "The rook moves from h7 to a7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "5rk1/5p1p/3q4/8/K7/1r6/8/8 b - - 7 31",
    answers: {
      d6b4: "The queen moves from d6 to b4. The king is in check with no legal escape.",
      d6a3: "The queen moves from d6 to a3. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "r7/p7/p7/4k3/1p6/1r2Pp1P/5P2/5K2 b - - 1 29",
    answers: {
      b3b1: "The rook moves from b3 to b1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/6k1/8/2b1p3/1P4p1/3KP3/8/8 b - - 0 34",
    answers: {
      c5b4: "Your bishop on c5 takes the unguarded pawn on b4. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      c5e3: ["d3e3"],
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/8/8/8/8/5R2/5K2/7k w - - 2 43",
    answers: {
      f3h3: "The rook moves from f3 to h3. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "6n1/8/2B1k3/8/8/2b5/1q6/3K4 b - - 4 44",
    answers: {
      b2d2: "The queen moves from b2 to d2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/7k/5K2/6Q1/8/8/8/8 w - - 13 54",
    answers: {
      g5g7: "The queen moves from g5 to g7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "2r5/8/7b/8/8/p3k3/P7/4K3 b - - 1 39",
    answers: {
      c8c1: "The rook moves from c8 to c1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/8/1P3K2/4P3/2n5/8/k7/8 b - - 16 52",
    answers: {
      c4b6: "Your knight on c4 takes the unguarded pawn on b6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      c4e5: ["f6e5"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/r1p2k2/7p/8/8/8/3r4/5K2 b - - 1 39",
    answers: {
      a7a1: "The rook moves from a7 to a1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/p1p2k2/8/8/5P2/r7/7r/4K3 b - - 3 26",
    answers: {
      a3a1: "The rook moves from a3 to a1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/2p2p2/2P5/1b6/3K1k2/3P4/8/8 b - - 0 31",
    answers: {
      b5c6: "Your bishop on b5 takes the unguarded pawn on c6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      b5d3: ["d4d3"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/1p1p4/8/p7/3k4/7r/3K4 b - - 7 42",
    answers: {
      h2h1: "The rook moves from h2 to h1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "b7/6k1/4n3/8/4p3/4n3/7K/5q2 b - - 6 40",
    answers: {
      f1g2: "The queen moves from f1 to g2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "1n6/8/3k2p1/6qp/6r1/8/7K/8 b - - 11 33",
    answers: {
      g5h4: "The queen moves from g5 to h4. The king is in check with no legal escape.",
      g4h4: "The rook moves from g4 to h4. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "5K2/8/1P3k2/8/p7/8/8/7r b - - 0 51",
    answers: {
      h1h8: "The rook moves from h1 to h8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "6k1/4R3/8/4Q3/8/6KB/4P3/2B5 w - - 15 34",
    answers: {
      e5b8: "The queen moves from e5 to b8. The king is in check with no legal escape.",
      e5g7: "The queen moves from e5 to g7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/7B/3k4/2p2p1K/2P5/3N4/8 w - - 0 44",
    answers: {
      h6f4: "Your bishop on h6 takes the unguarded pawn on f4. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      d2c4: ["d5c4"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "1n5k/8/p7/4p3/4K1b1/2q5/8/8 b - - 1 28",
    answers: {
      c3d4: "The queen moves from c3 to d4. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/5k2/1R3p2/7p/3K4/5p2/6P1/8 w - - 0 36",
    answers: {
      g2f3: "Your pawn on g2 takes the unguarded pawn on f3. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      b6f6: ["f7f6"],
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "3k4/1R6/R6K/2p5/8/8/P3P3/8 w - - 3 35",
    answers: {
      a6a8: "The rook moves from a6 to a8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "4N1k1/B1Q5/8/8/P7/5K2/5P2/8 w - - 11 32",
    answers: {
      c7g7: "The queen moves from c7 to g7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "7N/8/6n1/4p3/6p1/k2N4/2K5/8 w - - 2 57",
    answers: {
      h8g6: "Your knight on h8 takes the unguarded knight on g6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      d3e5: ["g6e5"],
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "7Q/4k3/8/P7/6P1/3R4/B7/3K4 w - - 1 51",
    answers: {
      h8d8: "The queen moves from h8 to d8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/4Q3/8/8/8/2B1P3/7k/5K2 w - - 9 41",
    answers: {
      e7h4: "The queen moves from e7 to h4. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "3R4/8/7B/2Q5/4kP2/8/4P3/4K3 w - - 1 29",
    answers: {
      d8e8: "The rook moves from d8 to e8. The king is in check with no legal escape.",
      c5e5: "The queen moves from c5 to e5. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "1r6/7k/8/5P2/3K2P1/4n3/3b4/8 b - - 0 39",
    answers: {
      e3g4: "Your knight on e3 takes the unguarded pawn on g4. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      e3f5: ["g4f5"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "1Q6/3n4/1P6/2k5/8/8/8/4K1N1 b - - 0 45",
    answers: {
      d7b8: "Your knight on d7 takes the unguarded queen on b8. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      d7b6: ["b8b6"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "1N6/5p2/7k/4qp2/8/2P5/2K5/8 b - - 1 46",
    answers: {
      e5b8: "Your queen on e5 takes the unguarded knight on b8. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      e5c3: ["c2c3"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/1p6/8/8/1qk5/8/K7 b - - 3 46",
    answers: {
      b3b2: "The queen moves from b3 to b2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "6k1/p7/K7/8/8/8/8/1q6 b - - 4 57",
    answers: {
      b1b6: "The queen moves from b1 to b6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/k7/8/N5p1/6P1/2P4K/8/7Q w - - 13 44",
    answers: {
      h1b7: "The queen moves from h1 to b7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "3B4/8/8/8/2Q3P1/k3P3/2P1K3/8 w - - 24 52",
    answers: {
      c4b3: "The queen moves from c4 to b3. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "4k3/2Q5/8/8/R5R1/8/2P1P3/5K2 w - - 1 28",
    answers: {
      g4g8: "The rook moves from g4 to g8. The king is in check with no legal escape.",
      a4a8: "The rook moves from a4 to a8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/6B1/8/4p3/r3k3/8/4K3 b - - 7 50",
    answers: {
      a3a1: "The rook moves from a3 to a1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "6n1/8/4k1K1/8/8/8/5B2/7q b - - 0 32",
    answers: {
      h1h6: "The queen moves from h1 to h6. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/R7/7k/1pp5/4B2B/8/2K5/8 w - - 4 31",
    answers: {
      a7h7: "The rook moves from a7 to h7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "2k5/8/2K5/4R3/8/8/3P4/8 w - - 7 51",
    answers: {
      e5e8: "The rook moves from e5 to e8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "3k4/5p2/6B1/1P3r2/2K4P/8/8/8 b - - 1 42",
    answers: {
      f7g6: "Your pawn on f7 takes the unguarded bishop on g6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      f5b5: ["c4b5"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "1n6/4k3/8/8/1p6/1q3p2/3N1K2/8 w - - 0 26",
    answers: {
      d2b3: "Your knight on d2 takes the unguarded queen on b3. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      d2f3: ["b3f3"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/5k2/8/p7/1r6/K7/8/6r1 b - - 11 53",
    answers: {
      g1a1: "The rook moves from g1 to a1. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/4b3/8/4p3/2p5/5p2/3Nk3/7K w - - 2 56",
    answers: {
      d2c4: "Your knight on d2 takes the unguarded pawn on c4. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      d2f3: ["e2f3"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "5k2/8/8/5pp1/4p3/8/2Q1K1R1/8 w - - 4 30",
    answers: {
      g2g5: "Your rook on g2 takes the unguarded pawn on g5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      c2e4: ["f5e4"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/6k1/1p3p2/1P1N4/8/6K1/8/8 w - - 2 51",
    answers: {
      d5b6: "Your knight on d5 takes the unguarded pawn on b6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      d5f6: ["g7f6"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "4kb2/8/5K2/r5N1/P7/8/8/8 b - - 1 45",
    answers: {
      a5a4: "Your rook on a5 takes the unguarded pawn on a4. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      a5g5: ["f6g5"],
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "2k5/R7/8/4K3/8/8/6R1/8 w - - 5 41",
    answers: {
      g2g8: "The rook moves from g2 to g8. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "7k/8/5Np1/5P1p/8/4B3/8/7K w - - 3 45",
    answers: {
      f5g6: "Your pawn on f5 takes the unguarded pawn on g6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      f6h5: ["g6h5"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/8/8/8/3r4/8/2n2k1K/8 b - - 4 48",
    answers: {
      d4h4: "The rook moves from d4 to h4. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "6k1/8/5Q2/8/8/2B5/3P4/5K2 w - - 11 50",
    answers: {
      f6g7: "The queen moves from f6 to g7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/1k2P3/8/1p3n2/5K2/4P2N/8/8 b - - 5 49",
    answers: {
      f5e7: "Your knight on f5 takes the unguarded pawn on e7. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      f5e3: ["f4e3"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "2k5/8/8/1p2KP2/8/2r1n3/6N1/8 b - - 7 46",
    answers: {
      e3g2: "Your knight on e3 takes the unguarded knight on g2. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      e3f5: ["e5f5"],
    },
  },
  {
    mode: "mate",
    side: "b",
    fen: "8/p7/5p2/8/5k1K/8/4r3/8 b - - 7 41",
    answers: {
      e2h2: "The rook moves from e2 to h2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/8/4k1K1/Qp4P1/p7/8/8 w - - 3 53",
    answers: {
      a4b4: "Your queen on a4 takes the unguarded pawn on b4. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      a4a3: ["b4a3"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/p4p2/1k6/8/4P3/6K1/4r1P1/8 b - - 1 29",
    answers: {
      e2e4: "Your rook on e2 takes the unguarded pawn on e4. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      e2g2: ["g3g2"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "2k5/8/8/2n5/1p2P3/1P3P2/8/5K2 b - - 1 28",
    answers: {
      c5b3: "Your knight on c5 takes the unguarded pawn on b3. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      c5e4: ["f3e4"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/8/3R1n2/2kp4/8/7K/P7/8 w - - 1 26",
    answers: {
      d6f6: "Your rook on d6 takes the unguarded knight on f6. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      d6d5: ["c5d5", "f6d5"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "8/4k3/P7/8/P7/1K6/r7/R7 b - - 1 37",
    answers: {
      a2a1: "Your rook on a2 takes the unguarded rook on a1. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      a2a4: ["a1a4", "b3a4"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "1k6/7p/8/8/1KP5/3b4/4NP2/8 b - - 1 30",
    answers: {
      d3e2: "Your bishop on d3 takes the unguarded knight on e2. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      d3c4: ["b4c4"],
    },
  },
  {
    mode: "capture",
    side: "b",
    fen: "1k6/8/8/1p6/2P5/4PK2/5P1r/8 b - - 1 38",
    answers: {
      b5c4: "Your pawn on b5 takes the unguarded pawn on c4. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      h2f2: ["f3f2"],
    },
  },
  {
    mode: "capture",
    side: "w",
    fen: "8/4kp2/2R3p1/2b5/8/8/1P6/4K3 w - - 1 28",
    answers: {
      c6c5: "Your rook on c6 takes the unguarded bishop on c5. They cannot take it back.",
    },
    tier: "choice",
    recaptures: {
      c6g6: ["f7g6"],
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/1R6/8/8/k1B5/2P5/8/3K4 w - - 1 33",
    answers: {
      b7a7: "The rook moves from b7 to a7. The king is in check with no legal escape.",
    },
  },
  {
    mode: "mate",
    side: "w",
    fen: "8/8/6K1/8/p1Q5/k7/7R/8 w - - 1 53",
    answers: {
      c4c3: "The queen moves from c4 to c3. The king is in check with no legal escape.",
      h2a2: "The rook moves from h2 to a2. The king is in check with no legal escape.",
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "1n6/2r5/3N1k2/6b1/8/8/8/5K2 w - - 5 60",
    answers: {
      d6e8: "The knight on e8 checks the king on f6 and attacks the rook on c7. After any legal reply it can take the rook.",
    },
    examples: {
      d6e8: {
        king: "f6",
        reply: "f6e5",
        take: "e8c7",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "8/3k4/8/3n3P/4Q3/8/8/3K4 b - - 0 64",
    answers: {
      d5c3: "The knight on c3 checks the king on d1 and attacks the queen on e4. After any legal reply it can take the queen.",
    },
    examples: {
      d5c3: {
        king: "d1",
        reply: "d1c1",
        take: "c3e4",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "3N4/8/3k4/r6P/P7/8/5K2/4R3 w - - 1 58",
    answers: {
      d8b7: "The knight on b7 checks the king on d6 and attacks the rook on a5. After any legal reply it can take the rook.",
    },
    examples: {
      d8b7: {
        king: "d6",
        reply: "d6c6",
        take: "b7a5",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "4k3/8/8/2K5/6P1/2n5/3R4/8 b - - 18 76",
    answers: {
      c3e4: "The knight on e4 checks the king on c5 and attacks the rook on d2. After any legal reply it can take the rook.",
    },
    examples: {
      c3e4: {
        king: "c5",
        reply: "c5b4",
        take: "e4d2",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "8/8/2k5/8/2P5/P1n3Q1/8/R1K5 b - - 3 48",
    answers: {
      c3e2: "The knight on e2 checks the king on c1 and attacks the queen on g3. After any legal reply it can take the queen.",
    },
    examples: {
      c3e2: {
        king: "c1",
        reply: "c1b1",
        take: "e2g3",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "1n6/8/k7/3r2p1/8/1K1N4/8/8 w - - 13 61",
    answers: {
      d3b4: "The knight on b4 checks the king on a6 and attacks the rook on d5. After any legal reply it can take the rook.",
    },
    examples: {
      d3b4: {
        king: "a6",
        reply: "a6a5",
        take: "b4d5",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "8/7N/8/k4K2/2n5/8/2R5/8 b - - 9 46",
    answers: {
      c4e3: "The knight on e3 checks the king on f5 and attacks the rook on c2. After any legal reply it can take the rook.",
    },
    examples: {
      c4e3: {
        king: "f5",
        reply: "f5e4",
        take: "e3c2",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "8/5k2/1P6/8/1B2n3/3Q4/1P6/7K b - - 12 51",
    answers: {
      e4f2: "The knight on f2 checks the king on h1 and attacks the queen on d3. After any legal reply it can take the queen.",
    },
    examples: {
      e4f2: {
        king: "h1",
        reply: "h1g1",
        take: "f2d3",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "8/4k3/1p6/8/2Q1n3/8/8/5K2 b - - 34 54",
    answers: {
      e4d2: "The knight on d2 checks the king on f1 and attacks the queen on c4. After any legal reply it can take the queen.",
    },
    examples: {
      e4d2: {
        king: "f1",
        reply: "f1e1",
        take: "d2c4",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "7k/4b3/8/Rp2p3/8/8/8/K1n5 b - - 53 71",
    answers: {
      c1b3: "The knight on b3 checks the king on a1 and attacks the rook on a5. After any legal reply it can take the rook.",
    },
    examples: {
      c1b3: {
        king: "a1",
        reply: "a1a2",
        take: "b3a5",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "8/1k6/7p/8/4r3/3N4/2K5/8 w - - 45 64",
    answers: {
      d3c5: "The knight on c5 checks the king on b7 and attacks the rook on e4. After any legal reply it can take the rook.",
    },
    examples: {
      d3c5: {
        king: "b7",
        reply: "b7a7",
        take: "c5e4",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "8/8/1k3b2/N5p1/8/r7/2K5/8 w - - 55 89",
    answers: {
      a5c4: "The knight on c4 checks the king on b6 and attacks the rook on a3. After any legal reply it can take the rook.",
    },
    examples: {
      a5c4: {
        king: "b6",
        reply: "b6a6",
        take: "c4a3",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "8/4K1k1/5N2/2n5/5q2/8/8/8 w - - 22 67",
    answers: {
      f6h5: "The knight on h5 checks the king on g7 and attacks the queen on f4. After any legal reply it can take the queen.",
    },
    examples: {
      f6h5: {
        king: "g7",
        reply: "g7g6",
        take: "h5f4",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "8/8/N3k3/p6p/8/Pr6/5K1P/3R4 w - - 0 38",
    answers: {
      a6c5: "The knight on c5 checks the king on e6 and attacks the rook on b3. After any legal reply it can take the rook.",
    },
    examples: {
      a6c5: {
        king: "e6",
        reply: "e6e5",
        take: "c5b3",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "2b5/8/p2k4/5p2/3n3P/2P5/7R/4K3 b - - 1 29",
    answers: {
      d4f3: "The knight on f3 checks the king on e1 and attacks the rook on h2. After any legal reply it can take the rook.",
    },
    examples: {
      d4f3: {
        king: "e1",
        reply: "e1d1",
        take: "f3h2",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "8/8/8/3P1nk1/4K3/p7/P7/7R b - - 4 41",
    answers: {
      f5g3: "The knight on g3 checks the king on e4 and attacks the rook on h1. After any legal reply it can take the rook.",
    },
    examples: {
      f5g3: {
        king: "e4",
        reply: "e4d3",
        take: "g3h1",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "1n2kb2/7r/1Q5p/4K3/8/6P1/1P2P3/5B2 b - - 2 25",
    answers: {
      b8d7: "The knight on d7 checks the king on e5 and attacks the queen on b6. After any legal reply it can take the queen.",
    },
    examples: {
      b8d7: {
        king: "e5",
        reply: "e5d4",
        take: "d7b6",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "4N1k1/8/6p1/6P1/4r3/7p/8/3K4 w - - 16 75",
    answers: {
      e8f6: "The knight on f6 checks the king on g8 and attacks the rook on e4. After any legal reply it can take the rook.",
    },
    examples: {
      e8f6: {
        king: "g8",
        reply: "g8f7",
        take: "f6e4",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "8/6K1/4k3/7q/1p6/1b5N/8/8 w - - 25 72",
    answers: {
      h3f4: "The knight on f4 checks the king on e6 and attacks the queen on h5. After any legal reply it can take the queen.",
    },
    examples: {
      h3f4: {
        king: "e6",
        reply: "e6d6",
        take: "f4h5",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "7r/8/8/4N1k1/2P5/1K6/3PP3/8 w - - 1 34",
    answers: {
      e5f7: "The knight on f7 checks the king on g5 and attacks the rook on h8. After any legal reply it can take the rook.",
    },
    examples: {
      e5f7: {
        king: "g5",
        reply: "g5f4",
        take: "f7h8",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "4k3/8/8/8/2PnPK2/8/8/6Q1 b - - 0 58",
    answers: {
      d4e2: "The knight on e2 checks the king on f4 and attacks the queen on g1. After any legal reply it can take the queen.",
    },
    examples: {
      d4e2: {
        king: "f4",
        reply: "f4e3",
        take: "e2g1",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "8/7k/2ppN3/8/p3q3/8/7K/8 w - - 1 44",
    answers: {
      e6g5: "The knight on g5 checks the king on h7 and attacks the queen on e4. After any legal reply it can take the queen.",
    },
    examples: {
      e6g5: {
        king: "h7",
        reply: "h7g6",
        take: "g5e4",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "8/4pk2/8/4K3/8/5q1N/8/8 w - - 5 86",
    answers: {
      h3g5: "The knight on g5 checks the king on f7 and attacks the queen on f3. After any legal reply it can take the queen.",
    },
    examples: {
      h3g5: {
        king: "f7",
        reply: "f7e8",
        take: "g5f3",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "1k3N2/8/5q2/2p5/8/6K1/8/8 w - - 7 60",
    answers: {
      f8d7: "The knight on d7 checks the king on b8 and attacks the queen on f6. After any legal reply it can take the queen.",
    },
    examples: {
      f8d7: {
        king: "b8",
        reply: "b8a7",
        take: "d7f6",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "2k5/8/8/3b1P1R/7P/7n/4K3/8 b - - 17 50",
    answers: {
      h3f4: "The knight on f4 checks the king on e2 and attacks the rook on h5. After any legal reply it can take the rook.",
    },
    examples: {
      h3f4: {
        king: "e2",
        reply: "e2d1",
        take: "f4h5",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "5k2/1K3p2/1Np1p2b/2q5/8/6p1/8/8 w - - 3 45",
    answers: {
      b6d7: "The knight on d7 checks the king on f8 and attacks the queen on c5. After any legal reply it can take the queen.",
    },
    examples: {
      b6d7: {
        king: "f8",
        reply: "f8e7",
        take: "d7c5",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "6b1/8/8/R1B4p/2k5/8/3n4/2K5 b - - 19 56",
    answers: {
      d2b3: "The knight on b3 checks the king on c1 and attacks the rook on a5. After any legal reply it can take the rook.",
    },
    examples: {
      d2b3: {
        king: "c1",
        reply: "c1b1",
        take: "b3a5",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "8/8/8/8/4P3/6P1/1k1K4/4n1Q1 b - - 25 60",
    answers: {
      e1f3: "The knight on f3 checks the king on d2 and attacks the queen on g1. After any legal reply it can take the queen.",
    },
    examples: {
      e1f3: {
        king: "d2",
        reply: "d2d1",
        take: "f3g1",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "4k3/4pp2/p7/6P1/1R6/N7/1n6/2B1K3 b - - 2 28",
    answers: {
      b2d3: "The knight on d3 checks the king on e1 and attacks the rook on b4. After any legal reply it can take the rook.",
    },
    examples: {
      b2d3: {
        king: "e1",
        reply: "e1d1",
        take: "d3b4",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "5b1r/4kp1p/8/q5P1/1N6/3K4/8/8 w - - 3 26",
    answers: {
      b4c6: "The knight on c6 checks the king on e7 and attacks the queen on a5. After any legal reply it can take the queen.",
    },
    examples: {
      b4c6: {
        king: "e7",
        reply: "e7d6",
        take: "c6a5",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "5r2/R1pkp2p/8/n7/1K6/8/6PP/8 b - - 0 26",
    answers: {
      a5c6: "The knight on c6 checks the king on b4 and attacks the rook on a7. After any legal reply it can take the rook.",
    },
    examples: {
      a5c6: {
        king: "b4",
        reply: "b4a3",
        take: "c6a7",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "2b1r3/3p3k/6p1/5p1N/1p6/3P4/P5n1/K7 w - - 0 33",
    answers: {
      h5f6: "The knight on f6 checks the king on h7 and attacks the rook on e8. After any legal reply it can take the rook.",
    },
    examples: {
      h5f6: {
        king: "h7",
        reply: "h7g7",
        take: "f6e8",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "8/8/3K4/P1n2P1p/8/2R1P3/7k/8 b - - 16 46",
    answers: {
      c5e4: "The knight on e4 checks the king on d6 and attacks the rook on c3. After any legal reply it can take the rook.",
    },
    examples: {
      c5e4: {
        king: "d6",
        reply: "d6c6",
        take: "e4c3",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "1k3N2/8/2p5/p1r4p/7P/3K1P2/6PR/8 w - - 4 39",
    answers: {
      f8d7: "The knight on d7 checks the king on b8 and attacks the rook on c5. After any legal reply it can take the rook.",
    },
    examples: {
      f8d7: {
        king: "b8",
        reply: "b8a7",
        take: "d7c5",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "1N1k2n1/8/8/3n1p1p/3q4/8/8/2K5 w - - 1 40",
    answers: {
      b8c6: "The knight on c6 checks the king on d8 and attacks the queen on d4. After any legal reply it can take the queen.",
    },
    examples: {
      b8c6: {
        king: "d8",
        reply: "d8c7",
        take: "c6d4",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "7r/5k1p/8/8/r2p1P2/7P/4K3/b4n1R b - - 5 26",
    answers: {
      f1g3: "The knight on g3 checks the king on e2 and attacks the rook on h1. After any legal reply it can take the rook.",
    },
    examples: {
      f1g3: {
        king: "e2",
        reply: "e2d1",
        take: "g3h1",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "1n2k3/7N/1p6/3r4/3P4/8/2P2P2/5K2 w - - 3 31",
    answers: {
      h7f6: "The knight on f6 checks the king on e8 and attacks the rook on d5. After any legal reply it can take the rook.",
    },
    examples: {
      h7f6: {
        king: "e8",
        reply: "e8d8",
        take: "f6d5",
      },
    },
  },
  {
    mode: "fork",
    side: "w",
    fen: "r7/3k4/8/p2Np3/P3P1p1/6P1/4K3/2R5 w - - 1 32",
    answers: {
      d5b6: "The knight on b6 checks the king on d7 and attacks the rook on a8. After any legal reply it can take the rook.",
    },
    examples: {
      d5b6: {
        king: "d7",
        reply: "d7d6",
        take: "b6a8",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "3k3r/rbpp2bp/8/7P/6PR/8/3K1P2/1N2n3 b - - 3 19",
    answers: {
      e1f3: "The knight on f3 checks the king on d2 and attacks the rook on h4. After any legal reply it can take the rook.",
    },
    examples: {
      e1f3: {
        king: "d2",
        reply: "d2c1",
        take: "f3h4",
      },
    },
  },
  {
    mode: "fork",
    side: "b",
    fen: "4k3/8/1p4p1/8/1np5/R1P1K3/8/8 b - - 1 27",
    answers: {
      b4c2: "The knight on c2 checks the king on e3 and attacks the rook on a3. After any legal reply it can take the rook.",
    },
    examples: {
      b4c2: {
        king: "e3",
        reply: "e3d2",
        take: "c2a3",
      },
    },
  },
];
