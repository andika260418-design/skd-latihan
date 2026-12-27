// parse2.mjs — bank soal dari rows-*.json (koordinat dari pdfjs) -> bank.json
// Jalankan: node sumber/parse2.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const SIDEBAR = new Set([
  "Tes Wawasan Kebangsaan",
  "Tes Intelegensia Umum",
  "Tes Karakteristik Pribadi",
]);
const MARKET = 161; // kolom teks soal
const INDENT = 197; // kolom teks pilihan
const TOL = 6;

function cleanRows(rows) {
  const out = [];
  for (const r of rows) {
    const items = r.items.filter((i) => i.x >= 120);
    if (!items.length) continue;
    const text = items.map((i) => i.str).join(" ").replace(/\s+/g, " ").trim();
    if (!text || SIDEBAR.has(text)) continue;
    out.push({ y: r.y, x0: items[0].x, items, text });
  }
  return out;
}

const join = (arr) => arr.map((s) => s.trim()).filter(Boolean).join(" ").replace(/\s+/g, " ").trim();

function parseSection(sec) {
  const rows = cleanRows(JSON.parse(fs.readFileSync(path.join(DIR, "rows-" + sec + ".json"), "utf8")));
  const starts = [];
  rows.forEach((r, i) => {
    if (/^Nomor \d+\.$/.test(r.text)) starts.push(i);
  });
  const questions = [];
  starts.forEach((start, idx) => {
    const end = idx + 1 < starts.length ? starts[idx + 1] : rows.length;
    const block = rows.slice(start + 1, end);
    const ansIdx = block.findIndex((r) => /^Jawaban:\s*[A-E]/.test(r.text));
    if (ansIdx < 0) return;
    const answer = block[ansIdx].text.match(/[A-E]/)[0];
    const stem = block.slice(0, ansIdx);
    const expl = block.slice(ansIdx + 1);

    const letterRows = stem.filter((r) => /^[A-E]$/.test(r.items[0].str));
    const opts = letterRows.map((r) => ({
      letter: r.items[0].str,
      y: r.y,
      parts: [{ y: r.y, text: r.items.slice(1).map((i) => i.str).join(" ") }],
    }));
    const qParts = [];
    if (opts.length !== 5 || opts.map((o) => o.letter).join("") !== "ABCDE") {
      console.log("  ! " + sec + " no " + (idx + 1) + " huruf opsi:", opts.map((o) => o.letter).join(""));
    }
    const letterYs = new Set(letterRows.map((r) => r.y));
    for (const r of stem) {
      if (letterYs.has(r.y)) continue; // baris huruf (termasuk yang berisi teks opsi di kanannya)
      if (r.x0 >= INDENT - TOL && opts.length) {
        let best = 0;
        for (let i = 1; i < opts.length; i++) {
          if (Math.abs(r.y - opts[i].y) < Math.abs(r.y - opts[best].y)) best = i;
        }
        opts[best].parts.push({ y: r.y, text: r.text });
      } else {
        qParts.push(r.text);
      }
    }
    questions.push({
      no: idx + 1,
      question: join(qParts),
      options: opts.map((o, i) => ({
        letter: "ABCDE"[i],
        text: join(o.parts.sort((a, b) => b.y - a.y).map((p) => p.text)),
      })),
      answer,
      explanation: join(expl.map((r) => r.text)).replace(/^[: ]*Pembahasan:?\s*/i, ""),
    });
  });
  return questions;
}

const bank = {};
for (const sec of ["twk", "tiu", "tkp"]) {
  const qs = parseSection(sec);
  bank[sec] = qs;
  const emptyOpt = qs.filter((q) => q.options.some((o) => o.text.length < 3)).map((q) => q.no);
  const shortQ = qs.filter((q) => q.question.length < 30).map((q) => q.no);
  console.log(
    sec,
    "| jumlah:",
    qs.length,
    "| opsi kosong:",
    emptyOpt.join(",") || "-",
    "| soal pendek:",
    shortQ.join(",") || "-"
  );
}
fs.writeFileSync(path.join(DIR, "bank.json"), JSON.stringify(bank, null, 1));
console.log("-> sumber/bank.json");
