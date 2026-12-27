import fs from "node:fs";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(process.argv[2])), verbosity: 0 }).promise;
const page = await doc.getPage(1);
const vp = page.getViewport({ scale: 1 });
console.log("page:", Math.round(vp.width), "x", Math.round(vp.height));
const tc = await page.getTextContent();
const rows = new Map();
for (const it of tc.items) {
  if (!it.str.trim()) continue;
  const y = Math.round(it.transform[5]);
  const x = Math.round(it.transform[4]);
  if (!rows.has(y)) rows.set(y, []);
  rows.get(y).push(`${x}:${it.str}`);
}
[...rows.keys()].sort((a, b) => b - a).forEach((y) => console.log(`y${y}`, rows.get(y).join(" | ")));
