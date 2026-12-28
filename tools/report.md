# Offline candidate report

Seed 811. Searched 6174 of 15000 games. Examined 356557 boards.
Generator accepted 320 for independent review. Rejected 356237.
Each attempt is an eligible board, including those outside remaining quotas.
Counts below describe heuristics. Run the separate chess.js verifier before incorporation.

## Targets

- capture/b/busy — 16
- capture/b/choice — 16
- capture/b/warmup — 8
- capture/w/busy — 16
- capture/w/choice — 16
- capture/w/warmup — 8
- consequence/b/busy — 10
- consequence/b/choice — 6
- consequence/b/opening — 20
- consequence/b/warmup — 4
- consequence/w/busy — 10
- consequence/w/choice — 6
- consequence/w/opening — 20
- consequence/w/warmup — 4
- danger/b/busy — 16
- danger/b/choice — 14
- danger/b/warmup — 10
- danger/w/busy — 16
- danger/w/choice — 14
- danger/w/warmup — 10
- mate/b/busy — 16
- mate/b/choice — 14
- mate/b/warmup — 10
- mate/w/busy — 16
- mate/w/choice — 14
- mate/w/warmup — 10

## Shortfall

None

## Rejected

- already hanging — 1899
- capture screen or ambiguous — 1660
- cause balance — 144
- competing mate or complex pattern — 28
- duplicate — 0
- mirror or near duplicate — 0
- no clear proposal — 19377
- no mate — 111802
- outside open quotas — 221298
- repeated move pattern — 15
- repeated proposal — 14

## Coverage

- capture/b/busy — bishop/compare targets (4), knight/compare targets (3), pawn/compare targets (7), rook/compare targets (2)
- capture/b/choice — bishop/compare targets (3), knight/compare targets (6), pawn/compare targets (2), queen/compare targets (1), rook/compare targets (4)
- capture/b/warmup — bishop/single (1), knight/single (1), pawn/single (2), rook/single (4)
- capture/w/busy — bishop/compare targets (2), knight/compare targets (3), pawn/compare targets (7), queen/compare targets (2), rook/compare targets (2)
- capture/w/choice — bishop/compare targets (1), knight/compare targets (5), pawn/compare targets (3), queen/compare targets (4), rook/compare targets (3)
- capture/w/warmup — knight/single (4), pawn/single (3), queen/single (1)
- consequence/b/busy — guard/escape (1), line/escape (1), unsafe/attack (1), unsafe/bishop (1), unsafe/centre (1), unsafe/develop (3), unsafe/passed (2)
- consequence/b/choice — unsafe/centralise (3), unsafe/develop (3)
- consequence/b/opening — guard/bishop (1), guard/centre (1), line/bishop (2), unsafe/attack (4), unsafe/centralise (4), unsafe/centre (8)
- consequence/b/warmup — guard/passed (2), unsafe/passed (2)
- consequence/w/busy — guard/passed (1), line/bishop (1), unsafe/attack (1), unsafe/centralise (2), unsafe/develop (1), unsafe/passed (4)
- consequence/w/choice — guard/passed (1), unsafe/centralise (2), unsafe/develop (1), unsafe/passed (2)
- consequence/w/opening — guard/centre (2), line/bishop (2), line/escape (2), unsafe/attack (2), unsafe/centralise (4), unsafe/centre (8)
- consequence/w/warmup — guard/passed (1), unsafe/passed (3)
- danger/b/busy — bishop/single (1), knight/single (4), pawn/single (6), queen/single (1), rook/single (4)
- danger/b/choice — knight/single (3), pawn/single (8), rook/single (3)
- danger/b/warmup — bishop/single (1), knight/single (1), pawn/single (4), queen/single (2), rook/single (2)
- danger/w/busy — bishop/single (4), pawn/single (7), rook/single (5)
- danger/w/choice — bishop/single (4), knight/single (3), pawn/single (3), rook/single (4)
- danger/w/warmup — knight/single (1), pawn/single (4), queen/single (2), rook/single (3)
- mate/b/busy — queen/single (3), rook/alternatives (1), rook/single (12)
- mate/b/choice — queen/alternatives (2), queen/single (3), rook/single (9)
- mate/b/warmup — queen/single (3), rook/single (7)
- mate/w/busy — queen/alternatives (2), queen/single (8), rook/single (6)
- mate/w/choice — queen/alternatives (1), queen/single (6), rook/alternatives (2), rook/single (5)
- mate/w/warmup — queen/alternatives (1), queen/single (3), rook/single (6)

## Pieces

- capture — 5 (1), 6 (26), 7 (21), 9 (1), 10 (1), 12 (1), 13 (5), 14 (1), 15 (3), 16 (4), 32 (16)
- consequence — 5 (8), 6 (6), 7 (6), 8 (2), 9 (2), 10 (1), 11 (3), 12 (2), 13 (1), 14 (4), 15 (4), 16 (1), 32 (40)
- danger — 4 (5), 5 (15), 6 (8), 7 (20), 8 (2), 9 (4), 10 (2), 11 (3), 12 (2), 13 (2), 14 (4), 15 (3), 16 (10)
- mate — 3 (2), 4 (6), 5 (12), 6 (7), 7 (21), 8 (9), 9 (4), 10 (2), 11 (2), 12 (2), 13 (3), 14 (1), 15 (3), 16 (6)
