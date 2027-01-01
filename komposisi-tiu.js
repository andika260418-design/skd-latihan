// komposisi-tiu.js — komposisi tetap TIU (35 soal) sesuai kisi-kisi resmi:
// 12 verbal   : 4 silogisme, 4 penalaran induktif, 4 penalaran analitis
// 14 numerik  : 4 berhitung, 4 deret angka, 3 perbandingan kuantitatif, 3 soal cerita
//  9 figural  : 3 serial, 3 analogi, 3 matriks
// Pool fungsi tiap kategori didaftarkan generator.js, kisi.js, kisi-tiu2.js, figural.js.
(function () {
  const POOL = (window.SKD_TIU_POOL = window.SKD_TIU_POOL || {});
  const PLAN = {
    silogisme: 4, induktif: 4, analitis: 4,
    berhitung: 4, deret: 4, kuantitatif: 3, cerita: 3,
    figuralSerial: 3, figuralAnalogi: 3, figuralMatriks: 3,
  };
  const URUTAN = Object.keys(PLAN);
  const TOTAL = URUTAN.reduce((s, k) => s + PLAN[k], 0); // 35

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Komposisi untuk n soal: n = 35 -> PLAN persis; n lain -> proporsional (metode sisa terbesar).
  function scaledPlan(n) {
    if (n === TOTAL) return { ...PLAN };
    const out = {};
    if (!(n > 0)) return out;
    const rows = URUTAN.map((k) => {
      const exact = (PLAN[k] * n) / TOTAL;
      const base = Math.floor(exact);
      return { k: k, base: base, frac: exact - base };
    });
    let sisa = n - rows.reduce((s, r) => s + r.base, 0);
    const order = rows.slice().sort((a, b) => b.frac - a.frac || URUTAN.indexOf(a.k) - URUTAN.indexOf(b.k));
    for (let i = 0; sisa > 0; i++, sisa--) order[i % order.length].base++;
    rows.forEach((r) => { if (r.base > 0) out[r.k] = r.base; });
    return out;
  }

  // Buat `count` soal untuk satu kategori; tipe bergiliran diacak dan tidak berulang berurutan.
  function build(cat, count) {
    const fns = POOL[cat];
    if (!Array.isArray(fns) || !fns.length) throw new Error("Kategori TIU belum terdaftar: " + cat);
    const out = [];
    let bag = [];
    let last = null;
    for (let i = 0; i < count; i++) {
      if (!bag.length) bag = shuffle(fns.slice());
      if (bag.length > 1 && bag[bag.length - 1] === last) bag.unshift(bag.pop());
      const fn = bag.pop();
      last = fn;
      const q = fn();
      q.kat = cat;
      out.push(q);
    }
    return out;
  }

  // n soal TIU sesuai komposisi (dipakai juga oleh SKD_GEN.generate bila modul ini termuat).
  function buildAll(n) {
    const plan = scaledPlan(n);
    const out = [];
    URUTAN.forEach((cat) => { if (plan[cat]) out.push(...build(cat, plan[cat])); });
    return shuffle(out);
  }

  if (window.SKD_GEN) window.SKD_GEN.generate = buildAll;
  window.SKD_TIU = { PLAN: PLAN, URUTAN: URUTAN, TOTAL: TOTAL, scaledPlan: scaledPlan, build: build, buildAll: buildAll };
})();
