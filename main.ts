import * as fs from "node:fs";
import * as path from "node:path";

// Best One Line of Python: flatten arbitrarily nested JSON lists from stdin
// using anonymous self-applying recursion — no named function needed.
const ONE_LINER =
  "print((lambda f: f(f, __import__('json').load(__import__('sys').stdin)))(lambda s, x: [y for i in x for y in (s(s, i) if isinstance(i, list) else [i])]))";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, ONE_LINER, "utf8");
console.log(`Wrote ${ONE_LINER.length} chars to ${outFile}`);
