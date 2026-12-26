import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + "/" + name);
const n = buf.length;
let o = 0;
let lineStart = true;
let pending = false;
for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b === 32 || b === 9) {
    if (!lineStart) pending = true;
  } else if (b === 10) {
    pending = false;
    buf[o++] = 10;
    lineStart = true;
  } else {
    if (pending) {
      buf[o++] = 32;
      pending = false;
    }
    buf[o++] = b;
    lineStart = false;
  }
}
writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", buf.subarray(0, o));
