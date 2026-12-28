export function density(p, opening = false) {
  const count = p.fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
  if (opening && count === 32) return "opening";
  return count <= 5 ? "warmup" : count <= 7 ? "choice" : "busy";
}
export function shuffled(items, random) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
