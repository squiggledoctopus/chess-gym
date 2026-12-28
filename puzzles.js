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
    fen: "8/3p4/k2p4/8/8/5K2/5B2/8 w - - 7 33",
    proposal: "f2c5",
    after: "8/3p4/k2p4/2B5/8/5K2/8/8 b - - 8 33",
    cause: "unsafe",
    answers: {
      d6c5: "Your bishop lands on c5, where it’s unguarded. Their pawn from d6 takes your bishop on c5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/4n3/p7/8/2k4N/8/8/7K w - - 1 41",
    proposal: "h4g6",
    after: "8/4n3/p5N1/8/2k5/8/8/7K b - - 2 41",
    cause: "unsafe",
    answers: {
      e7g6: "Your knight lands on g6, where it’s unguarded. Their knight from e7 takes your knight on g6. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "7k/8/3P3n/5P2/4P3/8/8/1K6 w - - 1 38",
    proposal: "e4e5",
    after: "7k/8/3P3n/4PP2/8/8/8/1K6 b - - 0 38",
    cause: "guard",
    answers: {
      h6f5: "Moving your pawn from e4 stops it guarding your pawn on f5. Their knight from h6 takes your pawn on f5. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/8/7k/1P6/4p3/5N2/4PP2/4K3 w - - 0 29",
    proposal: "e2e3",
    after: "8/8/7k/1P6/4p3/4PN2/5P2/4K3 b - - 0 29",
    cause: "guard",
    answers: {
      e4f3: "Moving your pawn from e2 stops it guarding your knight on f3. Their pawn from e4 takes your knight on f3. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/8/k3P1n1/6pp/8/6B1/8/1K6 w - - 8 46",
    proposal: "g3f4",
    after: "8/8/k3P1n1/6pp/5B2/8/8/1K6 b - - 9 46",
    cause: "unsafe",
    answers: {
      g6f4: "Your bishop lands on f4, where it’s unguarded. Their knight from g6 takes your bishop on f4. You can’t take it back. Before you move, check who attacks the landing square.",
      g5f4: "Your bishop lands on f4, where it’s unguarded. Their pawn from g5 takes your bishop on f4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/r1n1k3/8/p2P1K2/2P5/8/8/8 w - - 1 35",
    proposal: "c4c5",
    after: "8/r1n1k3/8/p1PP1K2/8/8/8/8 b - - 0 35",
    cause: "guard",
    answers: {
      c7d5: "Moving your pawn from c4 stops it guarding your pawn on d5. Their knight from c7 takes your pawn on d5. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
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
  },
  {
    mode: "consequence",
    side: "w",
    fen: "8/p4k2/4b2p/2K5/2N5/2P1P1P1/P6P/8 w - - 3 29",
    proposal: "c4a5",
    after: "8/p4k2/4b2p/N1K5/8/2P1P1P1/P6P/8 b - - 4 29",
    cause: "line",
    answers: {
      e6a2: "Your knight leaves c4, opening a path for their bishop to your pawn. Their bishop from e6 takes your pawn on a2. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "1r1k2n1/1b4p1/p1p5/5p2/4N3/8/P1P1P1B1/3K4 w - - 0 17",
    proposal: "g2h3",
    after: "1r1k2n1/1b4p1/p1p5/5p2/4N3/7B/P1P1P3/3K4 b - - 1 17",
    cause: "guard",
    answers: {
      f5e4: "Moving your bishop from g2 stops it guarding your knight on e4. Their pawn from f5 takes your knight on e4. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "w",
    fen: "1n6/5k1r/p3p3/6p1/8/N4B2/P3K1P1/8 w - - 10 26",
    proposal: "f3d5",
    after: "1n6/5k1r/p3p3/3B2p1/8/N7/P3K1P1/8 b - - 11 26",
    cause: "unsafe",
    answers: {
      e6d5: "Your bishop lands on d5, where it’s unguarded. Their pawn from e6 takes your bishop on d5. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/5k2/8/7n/8/4P2P/8/1K6 b - - 19 45",
    proposal: "h5f4",
    after: "8/5k2/8/8/5n2/4P2P/8/1K6 w - - 20 46",
    cause: "unsafe",
    answers: {
      e3f4: "Your knight lands on f4, where it’s unguarded. Their pawn from e3 takes your knight on f4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/1k6/7p/7N/4n3/8/8/4K3 b - - 1 45",
    proposal: "e4g3",
    after: "8/1k6/7p/7N/8/6n1/8/4K3 w - - 2 46",
    cause: "unsafe",
    answers: {
      h5g3: "Your knight lands on g3, where it’s unguarded. Their knight from h5 takes your knight on g3. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "3k4/8/3p4/2p5/8/3N4/8/6K1 b - - 0 36",
    proposal: "d6d5",
    after: "3k4/8/8/2pp4/8/3N4/8/6K1 w - - 0 37",
    cause: "guard",
    answers: {
      d3c5: "Moving your pawn from d6 stops it guarding your pawn on c5. Their knight from d3 takes your pawn on c5. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/7k/8/3p1p2/1n6/2N5/5P2/6K1 b - - 1 27",
    proposal: "b4c2",
    after: "8/7k/8/3p1p2/8/2N5/2n2P2/6K1 w - - 2 28",
    cause: "guard",
    answers: {
      c3d5: "Moving your knight from b4 stops it guarding your pawn on d5. Their knight from c3 takes your pawn on d5. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "8/2p5/5n1k/8/8/2NP4/4K3/8 b - - 1 34",
    proposal: "f6e4",
    after: "8/2p5/7k/8/4n3/2NP4/4K3/8 w - - 2 35",
    cause: "unsafe",
    answers: {
      c3e4: "Your knight lands on e4, where it’s unguarded. Their knight from c3 takes your knight on e4. You can’t take it back. Before you move, check who attacks the landing square.",
      d3e4: "Your knight lands on e4, where it’s unguarded. Their pawn from d3 takes your knight on e4. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "6n1/5k2/7p/8/1RP5/8/4K3/2B5 b - - 2 28",
    proposal: "g8e7",
    after: "8/4nk2/7p/8/1RP5/8/4K3/2B5 w - - 3 29",
    cause: "guard",
    answers: {
      c1h6: "Moving your knight from g8 stops it guarding your pawn on h6. Their bishop from c1 takes your pawn on h6. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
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
  },
  {
    mode: "consequence",
    side: "b",
    fen: "6n1/1p2b3/2np1k2/6p1/4B3/8/2K2P2/8 b - - 0 27",
    proposal: "c6e5",
    after: "6n1/1p2b3/3p1k2/4n1p1/4B3/8/2K2P2/8 w - - 1 28",
    cause: "line",
    answers: {
      e4b7: "Your knight leaves c6, opening a path for their bishop to your pawn. Their bishop from e4 takes your pawn on b7. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "r1b5/k2p4/5p1n/p1p5/8/PPK2P2/3R4/8 b - - 10 31",
    proposal: "c8b7",
    after: "r7/kb1p4/5p1n/p1p5/8/PPK2P2/3R4/8 w - - 11 32",
    cause: "guard",
    answers: {
      d2d7: "Moving your bishop from c8 stops it guarding your pawn on d7. Their rook from d2 takes your pawn on d7. You can’t take it back. Before you move, check what the piece leaves behind.",
    },
  },
  {
    mode: "consequence",
    side: "b",
    fen: "4kbn1/5pp1/8/4p1P1/8/8/1PK1P2R/8 b - - 0 22",
    proposal: "f8a3",
    after: "4k1n1/5pp1/8/4p1P1/8/b7/1PK1P2R/8 w - - 1 23",
    cause: "unsafe",
    answers: {
      b2a3: "Your bishop lands on a3, where it’s unguarded. Their pawn from b2 takes your bishop on a3. You can’t take it back. Before you move, check who attacks the landing square.",
    },
  },
];
