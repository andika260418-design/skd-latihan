// Ekstrak baris teks + koordinat dari PDF pakai pdfjs-dist (bersih dari artefak kolom).
// Output: sumber/rows-<sec>.json  ->  [{sec, page, y, x, text}]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";

const DIR = path.dirname(fileURLToPath(import.meta.url));

async function rowsOf(file) {
  const data = new Uint8Array(fs.readFileSync(file));
  const doc = await pdfjs.getDocument({ data, verbosity: 0 }).promise;
  const rows = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    // gabungkan item per baris berdasarkan koordinat y (dibulatkan)
    const buckets = new Map();
    for (const it of tc.items) {
      if (!it.str.trim()) continue;
      const x = it.transform[4];
      const y = Math.round(it.transform[5] * 2) / 2;
      const key = y;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push({ x, str: it.str });
    }
    const ys = [...buckets.keys()].sort((a, b) => b - a); // atas -> bawah
    for (const y of ys) {
      const items = buckets.get(y).sort((a, b) => a.x - b.x);
      rows.push({ page: p, y, items });
    }
  }
  return rows;
}

if (process.argv[2]) {
  const rows = await rowsOf(path.join(DIR, process.argv[2]));
  rows.forEach((r) => {
    console.log(
      `p${r.page} y${r.y}`,
      r.items.map((i) => `${Math.round(i.x)}:${i.str}`).join(" | ")
    );
  });
} else {
  for (const sec of ["twk", "tiu", "tkp"]) {
    const rows = await rowsOf(path.join(DIR, sec + ".pdf"));
    fs.writeFileSync(path.join(DIR, "rows-" + sec + ".json"), JSON.stringify(rows));
    console.log(sec, "rows:", rows.length);
  }
}
