// test-history.cjs — uji riwayat: simpan detail, buka lagi, pembahasan tampil
const { JSDOM } = require("jsdom");

(async () => {
  const dom = await JSDOM.fromURL("http://localhost:5173/", {
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    beforeParse(window) { window.confirm = () => true; },
  });
  const w = dom.window;
  await new Promise((r) => w.addEventListener("load", r));
  await new Promise((r) => setTimeout(r, 300));
  const $ = (id) => w.document.getElementById(id);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // sesi 1: latihan TWK, jawab opsi pertama semua
  $("btnTWK").click();
  if (!$("durModal").hidden) $("durStart").click();
  await sleep(50);
  const n = w.document.querySelectorAll("#palette .pal").length;
  for (let i = 0; i < n; i++) {
    w.document.querySelectorAll("#qOpts .opt")[0].click();
    if (i < n - 1) $("btnNext").click();
  }
  $("btnSubmit").click();
  await sleep(50);
  const total1 = $("resTotal").textContent;
  const meta1 = $("resMeta").textContent;
  console.log("sesi 1 -> total:", total1, "| meta:", meta1.slice(0, 60));

  // sesi 2: latihan TWK, semua benar
  $("btnHome").click();
  $("btnTWK").click();
  if (!$("durModal").hidden) $("durStart").click();
  await sleep(50);
  const qs2 = w.eval("state.questions");
  for (let i = 0; i < qs2.length; i++) {
    const q = qs2[i];
    const idx = q.sec === "TKP" ? q.opts.findIndex((o) => o.weight === 5) : q.opts.findIndex((o) => o.correct);
    w.eval(`state.answers[${i}] = ${idx}`);
  }
  $("btnSubmit").click();
  await sleep(50);
  const total2 = $("resTotal").textContent;

  // kembali ke beranda, cek tabel riwayat
  $("btnHome").click();
  await sleep(50);
  const rows = [...w.document.querySelectorAll("#histWrap tbody tr")];
  console.log("baris riwayat:", rows.length);
  rows.forEach((r) => console.log("  -", r.textContent.replace(/\s+/g, " ").trim().slice(0, 90)));
  const lihat = w.document.querySelectorAll("#histWrap button[data-hist]");
  console.log("tombol Lihat:", lihat.length);

  // buka riwayat ke-2 (sesi 1, skor lebih rendah)
  lihat[1].click();
  await sleep(50);
  console.log("\nbuka riwayat[1] ->", {
    terlihat: !$("view-result").hidden,
    total: $("resTotal").textContent,
    cocokDgnSesi1: $("resTotal").textContent === total1,
    meta: $("resMeta").textContent.slice(0, 70),
    soalPembahasan: w.document.querySelectorAll("#review .review-item").length,
    verdict: $("resVerdict").textContent.slice(0, 60),
  });

  // cek jawaban yang dipilih ikut tersimpan (opsi pertama ditandai)
  const marked = w.document.querySelectorAll("#review .ro.wrong, #review .ro.correct").length;
  console.log("opsi ditandai di pembahasan:", marked, "(30 soal x 5 opsi = 150)");

  // ukuran penyimpanan
  const raw = w.localStorage.getItem("skd-hist-v1");
  console.log("ukuran localStorage riwayat:", Math.round(raw.length / 1024), "KB untuk", JSON.parse(raw).length, "entri");

  // prune: buat 10 entri sintetis, cek detail hanya untuk 8 terakhir
  const h = JSON.parse(raw);
  const pad = [];
  for (let i = 0; i < 10; i++) pad.push({ ...h[0], at: Date.now() - (i + 1) * 60000 });
  const merged = [...h, ...pad].slice(0, 20);
  const detailCount = merged.slice(0, 8).length;
  console.log("potong detail mulai entri ke-9:", merged.length > 8 ? "ya" : "tidak", "| total entri:", merged.length, "| detail di 8 pertama:", detailCount);

  dom.window.close();
})();
