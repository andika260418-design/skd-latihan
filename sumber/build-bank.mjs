// build-bank.mjs -> questions.js (bank untuk aplikasi)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const bank = JSON.parse(fs.readFileSync(path.join(DIR, "bank.json"), "utf8"));

// TIU yang teksnya rusak saat diekstrak (tabel / gambar / simbol matematika hilang)
const TIU_DROP = new Set([13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]);

// Kategori soal TIU yang dipakai (untuk komposisi tetap 12 verbal + 14 numerik + 9 figural)
const KAT_TIU = {
  1: "silogisme", 2: "silogisme", 3: "silogisme", 4: "silogisme", 5: "silogisme",
  6: "induktif", 7: "induktif", 8: "induktif",
  9: "analitis", 10: "analitis",
  11: "berhitung", 12: "berhitung",
  23: "deret",
};

const clean = (s) => s.replace(/\s+/g, " ").trim();

function weightsOf(exp) {
  const w = {};
  const re = /(?:Opsi\s+)?([A-E])\s*\((\d)\s*poin\)/gi;
  let m;
  while ((m = re.exec(exp))) w[m[1].toUpperCase()] = Number(m[2]);
  return w;
}

const out = { twk: [], tiu: [], tkp: [] };

for (const q of bank.twk) {
  out.twk.push({
    q: clean(q.question),
    opts: q.options.map((o) => clean(o.text)),
    ans: "ABCDE".indexOf(q.answer),
    exp: clean(q.explanation),
  });
}

for (const q of bank.tiu) {
  if (TIU_DROP.has(q.no)) continue;
  if (!KAT_TIU[q.no]) throw new Error("Kategori TIU belum dipetakan untuk soal no " + q.no);
  out.tiu.push({
    q: clean(q.question),
    opts: q.options.map((o) => clean(o.text)),
    ans: "ABCDE".indexOf(q.answer),
    exp: clean(q.explanation),
    kat: KAT_TIU[q.no],
  });
}

for (const q of bank.tkp) {
  const w = weightsOf(q.explanation);
  out.tkp.push({
    q: clean(q.question),
    opts: q.options.map((o) => ({ t: clean(o.text), w: w[o.letter] })),
    exp: clean(q.explanation),
  });
}

const js =
  "// Bank soal SKD CPNS — hasil ekstraksi sumber/*.pdf\n" +
  "// Format TWK/TIU: { q, opts:[5 teks], ans: indeks benar, exp }  (TIU juga: kat = kategori komposisi)\n" +
  "// Format TKP    : { q, opts:[{t,w}], exp }  (w = bobot 1-5)\n" +
  "window.SKD_BANK = " +
  JSON.stringify(out) +
  ";\n";

fs.writeFileSync(path.join(DIR, "..", "questions.js"), js);
console.log("twk", out.twk.length, "tiu", out.tiu.length, "tkp", out.tkp.length);
console.log("ukuran questions.js:", Math.round(js.length / 1024), "KB");
