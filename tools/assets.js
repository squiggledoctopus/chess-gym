// Keep the static Pages entry point in sync with the browser module graph.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path/posix";

const imports = {};
function version(path) {
  const source = readFileSync(path, "utf8");
  const hash = createHash("sha256").update(source).digest("hex").slice(0, 12);
  return [source, "./" + path + "?v=" + hash];
}
function collect(path) {
  const key = "./" + path;
  if (imports[key]) return;
  const [source, url] = version(path);
  imports[key] = url;
  for (const [, relative] of source.matchAll(
    /^(?:import|export)\s+[^;]*?\bfrom\s+["'](\.[^"']+\.js)["']/gm,
  ))
    collect(join(dirname(path), relative));
}
collect("app.js");
const app = imports["./app.js"];
delete imports["./app.js"];
const html = readFileSync("index.html", "utf8");
const updated = html
  .replace(
    /href="\.\/style\.css[^"]*"/,
    'href="' + version("style.css")[1] + '"',
  )
  .replace(/  <script type="importmap">[\s\S]*?<\/script>\n/, "")
  .replace(
    /  <script type="module" src="\.\/app\.js[^"]*"><\/script>/,
    '  <script type="importmap">\n' +
      JSON.stringify({ imports }, null, 2).replace(/^/gm, "    ") +
      '\n  </script>\n  <script type="module" src="' +
      app +
      '"></script>',
  );
if (!updated.includes(app)) throw Error("Missing browser entry point");
if (process.argv.includes("--check")) {
  if (html !== updated) throw Error("Run npm run assets and commit index.html");
} else writeFileSync("index.html", updated);
