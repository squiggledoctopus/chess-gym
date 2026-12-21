// Original silhouettes on a shared 48-unit grid. White has an open base,
// Black a solid plinth with a contrasting band.
const shapes = {
  k: [
    "M21 15V11H16V6H21V2H27V6H32V11H27V15Q46 8 41 24L34 36H14L7 24Q2 8 21 15Z",
    "M18 15Q24 19 30 15M24 17V26M14 30Q24 26 34 30",
  ],
  q: [
    "M13 36L4 11L15 21L15 7L24 19L33 7L33 21L44 11L35 36Z",
    "M14 30Q24 26 34 30",
  ],
  r: [
    "M13 36L15 21L8 16V5H15V11H20V5H28V11H33V5H40V16L33 21L35 36Z",
    "M12 16H36M17 22H31",
  ],
  b: ["M12 36L18 29Q3 21 24 4Q45 21 30 29L36 36Z", "M29 12L23 20M19 29H29"],
  n: [
    "M11 36Q12 29 22 22L10 28L5 22L15 11L16 4L23 9L29 5L30 11Q40 15 38 36Z",
    "M17 16L18 16M28 15Q34 20 33 29",
  ],
  p: ["M12 36Q12 30 19 24A10 10 0 1 1 29 24Q36 30 36 36Z", "M19 25H29"],
};
export function pieceSVG(piece) {
  if (piece === ".") return "";
  const [body, detail] = shapes[piece.toLowerCase()];
  const white = piece === piece.toUpperCase();
  const ink = "#10212c";
  return `<svg aria-hidden="true" data-piece="${piece}" viewBox="0 0 48 48" fill="${white ? "white" : ink}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
 <path d="${body}"/>
 <path d="M7 44V41L12 36H36L41 41V44Z"/>
 <path fill="none" stroke="${white ? ink : "white"}" stroke-width="2.4" d="${detail}${white ? "" : "M14 36H34"}"/>
 </svg>`;
}
