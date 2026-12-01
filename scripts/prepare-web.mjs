// Copies Python (Pyodide) into the app so it works offline and starts fast,
// then downloads the extra packages the lessons use (numpy, sqlite3).
import { mkdirSync, copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SRC = "node_modules/pyodide";
const OUT = "www/pyodide";
const CDN = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
const PACKAGES = ["numpy", "sqlite3"];
const strict = process.env.STRICT === "1";

mkdirSync(OUT, { recursive: true });
for (const f of ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) {
  copyFileSync(join(SRC, f), join(OUT, f));
}
console.log("Copied Pyodide core into", OUT);

const lock = JSON.parse(readFileSync(join(OUT, "pyodide-lock.json"), "utf8"));
const wanted = new Set();
const add = name => {
  const p = lock.packages[name];
  if (!p || wanted.has(name)) return;
  wanted.add(name);
  (p.depends || []).forEach(add);
};
PACKAGES.forEach(add);

let failed = 0;
for (const name of wanted) {
  const file = lock.packages[name].file_name;
  const dest = join(OUT, file);
  if (existsSync(dest)) continue;
  try {
    const res = await fetch(CDN + file);
    if (!res.ok) throw new Error("HTTP " + res.status);
    writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    console.log("Downloaded", file);
  } catch (e) {
    failed++;
    console.warn("Could not download", file, "-", e.message);
  }
}
if (failed && strict) {
  console.error(failed + " package(s) failed to download");
  process.exit(1);
}
