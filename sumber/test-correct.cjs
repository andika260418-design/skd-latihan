// test-correct.cjs — uji penilaian: semua benar harus 550, kosong semua harus 0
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

  // ---- 1. semua benar ----
  $("btnFull").click();
  await new Promise((r) => setTimeout(r, 50));
  const qs = w.eval("state.questions");
  console.log("jumlah soal:", qs.length, "| komposisi:", ["TWK", "TIU", "TKP"].map((s) => s + "=" + qs.filter((q) => q.sec === s).length).join(" "));
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    const idx = q.sec === "TKP" ? q.opts.findIndex((o) => o.weight === 5) : q.opts.findIndex((o) => o.correct);
    w.eval(`state.answers[${i}] = ${idx}`);
  }
  const res = w.eval("scoreExam(state.questions, state.answers)");
  console.log("semua benar ->", { twk: res.twk, tiu: res.tiu, tkp: res.tkp, total: res.total });
  w.eval('state.view = { qs: state.questions, answers: state.answers, mode: "full", at: Date.now(), live: true }; renderResult();');
  console.log("verdict:", $("resVerdict").textContent);

  // ---- 2. tidak dijawab semua ----
  $("btnHome").click();
  $("btnTKP").click();
  if (!$("durModal").hidden) $("durStart").click();
  await new Promise((r) => setTimeout(r, 50));
  w.eval("state.answers = {}");
  const res2 = w.eval("scoreExam(state.questions, state.answers)");
  console.log("kosong semua ->", { twk: res2.twk, tiu: res2.tiu, tkp: res2.tkp, total: res2.total });

  // ---- 3. cek penilaian TKP berbobot ----
  const tkp = w.eval("state.questions.filter(q=>q.sec==='TKP')[0]");
  console.log("contoh TKP weights:", tkp.opts.map((o) => o.weight).sort().join(","), "| pembahasan ada:", tkp.exp.length > 50);

  // ---- 4. cek penanda soal terpakai ----
  console.log("used:", w.localStorage.getItem("skd-used-v1"));
  dom.window.close();
})();
