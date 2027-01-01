// figural.js — soal TIU figural (serial, analogi, matriks) berbasis gambar SVG.
// Setiap fungsi mengembalikan { q, fig, opts:[{text, fig}], ans, exp } — 5 pilihan gambar unik.
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const POOL = (window.SKD_TIU_POOL = window.SKD_TIU_POOL || {});

  const STROKE = 'fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const FILL = 'fill="currentColor"';
  const svg = (inner, label) =>
    '<svg viewBox="0 0 100 100" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + inner + "</svg>";

  function poly(cx, cy, r, n, rot) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (((rot || 0) - 90 + (i * 360) / n) * Math.PI) / 180;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(" ");
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // ---- glyph asimetris yang bisa diputar (tidak punya simetri putar) ----
  const GLYPHS = [
    { nama: "panah", inner: '<polygon points="50,8 84,40 64,40 64,92 36,92 36,40 16,40" ' + FILL + "/>" },
    { nama: "bendera", inner: '<line x1="34" y1="10" x2="34" y2="90" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><polygon points="36,14 84,31 36,48" ' + FILL + "/>" },
    { nama: "balok L", inner: '<polygon points="20,12 46,12 46,60 86,60 86,88 20,88" ' + STROKE + '/><circle cx="72" cy="36" r="9" ' + FILL + "/>" },
    { nama: "setengah lingkaran", inner: '<path d="M 10 52 A 40 40 0 0 1 90 52 Z" ' + STROKE + '/><circle cx="50" cy="52" r="8" ' + FILL + "/>" },
  ];
  const ARROW = GLYPHS[0];
  const DIRS = ["atas", "kanan atas", "kanan", "kanan bawah", "bawah", "kiri bawah", "kiri", "kiri atas"];

  function glyphSvg(g, deg, label) {
    return svg('<g transform="rotate(' + deg + " 50 50)\">" + g.inner + "</g>", label);
  }
  function arrowOpt(idx) {
    const k = ((idx % 8) + 8) % 8;
    const t = "Panah menunjuk " + DIRS[k];
    return { text: t, fig: glyphSvg(ARROW, k * 45, t) };
  }

  const SEGI = { 3: "tiga", 4: "empat", 5: "lima", 6: "enam", 7: "tujuh", 8: "delapan", 9: "sembilan" };
  function polygonOpt(n) {
    const t = "Segi " + SEGI[n] + " (" + n + " sisi)";
    return { text: t, fig: svg('<polygon points="' + poly(50, 52, 38, n, 0) + '" ' + STROKE + "/>", t) };
  }

  // ---- pembungkus gambar soal ----
  const QBOX = '<span class="figbox figq" aria-label="Gambar yang dicari">?</span>';
  const ARROW_MARK = '<span class="figarrow" aria-hidden="true">→</span>';
  const box = (s) => '<span class="figbox">' + s + "</span>";
  function rowFig(parts) {
    return '<div class="figrow">' + parts.map((p) => (p === "?" ? QBOX : box(p))).join(ARROW_MARK) + "</div>";
  }
  function matrixFig(cells) {
    return '<div class="figmatrix">' + cells.map((p) => (p === "?" ? QBOX : box(p))).join("") + "</div>";
  }

  function packFig(correct, wrongs) {
    const seenT = new Set([correct.text]);
    const seenF = new Set([correct.fig]);
    const opts = [correct];
    for (const w of wrongs) {
      if (opts.length >= 5) break;
      if (!w || seenT.has(w.text) || seenF.has(w.fig)) continue;
      seenT.add(w.text);
      seenF.add(w.fig);
      opts.push(w);
    }
    if (opts.length < 5) throw new Error("figural: pengecoh kurang untuk " + correct.text);
    const shuffled = shuffle(opts);
    return { opts: shuffled, ans: shuffled.indexOf(correct) };
  }

  // ---- 3x3 titik terisi ----
  function dotsFig(n) {
    let inner = "";
    for (let i = 0; i < 9; i++) {
      const cx = 20 + (i % 3) * 30, cy = 20 + Math.floor(i / 3) * 30;
      inner += i < n
        ? '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="currentColor"/>'
        : '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".3"/>';
    }
    return svg(inner, n + " titik hitam");
  }
  function dotsOpt(n) {
    return { text: n + " titik hitam", fig: dotsFig(n) };
  }

  // ---- 3x3 kotak dengan satu titik hitam (posisi 0..7 searah jarum jam dari kiri atas) ----
  const POS = ["pojok kiri atas", "tengah atas", "pojok kanan atas", "tengah kanan", "pojok kanan bawah", "tengah bawah", "pojok kiri bawah", "tengah kiri"];
  const POS_RC = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1], [2, 0], [1, 0]];
  function posFig(p) {
    const rc = POS_RC[p];
    let inner = "";
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      inner += '<rect x="' + (8 + j * 30) + '" y="' + (8 + i * 30) + '" width="24" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="3" opacity=".28"/>';
    }
    inner += '<circle cx="' + (20 + rc[1] * 30) + '" cy="' + (20 + rc[0] * 30) + '" r="8" fill="currentColor"/>';
    return svg(inner, "Titik hitam di " + POS[p]);
  }
  function posOpt(p) {
    return { text: "Titik hitam di " + POS[p], fig: posFig(p) };
  }

  // ---- titik di kuadran (mask 4 bit: TL, TR, BL, BR) ----
  const QNAME = ["kiri atas", "kanan atas", "kiri bawah", "kanan bawah"];
  const QPOS = [[30, 30], [70, 30], [30, 70], [70, 70]];
  function maskText(mask) {
    const parts = QNAME.filter((_, b) => mask & (1 << b));
    const list = parts.length === 1 ? parts[0]
      : parts.length === 2 ? parts[0] + " dan " + parts[1]
      : parts.slice(0, -1).join(", ") + ", dan " + parts[parts.length - 1];
    return "Titik di " + list;
  }
  function maskFig(mask) {
    let inner = "";
    for (let b = 0; b < 4; b++) {
      const x = QPOS[b][0], y = QPOS[b][1];
      inner += mask & (1 << b)
        ? '<circle cx="' + x + '" cy="' + y + '" r="11" fill="currentColor"/>'
        : '<circle cx="' + x + '" cy="' + y + '" r="11" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".2"/>';
    }
    return svg(inner, maskText(mask));
  }
  function maskOpt(mask) {
    return { text: maskText(mask), fig: maskFig(mask) };
  }

  // ---- bangun luar berisi bangun dalam ----
  const ISI_OUT = {
    lingkaran: '<circle cx="50" cy="50" r="40" ' + STROKE + "/>",
    persegi: '<rect x="12" y="12" width="76" height="76" rx="6" ' + STROKE + "/>",
    segitiga: '<polygon points="' + poly(50, 56, 42, 3, 0) + '" ' + STROKE + "/>",
    "belah ketupat": '<polygon points="' + poly(50, 50, 42, 4, 0) + '" ' + STROKE + "/>",
  };
  const ISI_IN = {
    lingkaran: '<circle cx="50" cy="50" r="15" ' + FILL + "/>",
    persegi: '<rect x="35" y="35" width="30" height="30" rx="3" ' + FILL + "/>",
    segitiga: '<polygon points="' + poly(50, 53, 17, 3, 0) + '" ' + FILL + "/>",
    "belah ketupat": '<polygon points="' + poly(50, 50, 17, 4, 0) + '" ' + FILL + "/>",
  };
  const ISI_TYPES = Object.keys(ISI_OUT);
  function isiOpt(outer, inner) {
    const t = cap(outer) + " berisi " + inner;
    return { text: t, fig: svg(ISI_OUT[outer] + ISI_IN[inner], t) };
  }

  // ===== FIGURAL SERIAL (4 gambar + ?) =====
  function serialRotasi() {
    const step = pick([1, 3]); // 45° atau 135° per langkah (saling prima dengan 8)
    const start = R(0, 7);
    const frames = [0, 1, 2, 3].map((i) => (start + i * step) % 8);
    const ans = (start + 4 * step) % 8;
    const p = packFig(arrowOpt(ans), shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter((k) => k !== ans)).map(arrowOpt));
    const deg = step * 45;
    return {
      q: "Perhatikan barisan gambar berikut. Panah berputar dengan pola tetap searah jarum jam. Gambar yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: rowFig(frames.map((k) => arrowOpt(k).fig).concat("?")),
      opts: p.opts, ans: p.ans,
      exp: "Panah berputar " + deg + "° searah jarum jam setiap langkah: " + frames.map((k) => DIRS[k]).join(" → ") + ". Setelah " + DIRS[frames[3]] + ", putaran " + deg + "° berikutnya membuat panah menunjuk " + DIRS[ans] + ".",
    };
  }

  function serialHitung() {
    const ad = pick([[1, 1], [2, 1], [3, 1], [1, 2]]);
    const a = ad[0], d = ad[1];
    const counts = [0, 1, 2, 3].map((i) => a + i * d);
    const ans = a + 4 * d;
    const p = packFig(dotsOpt(ans), shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => n !== ans)).map(dotsOpt));
    return {
      q: "Perhatikan barisan gambar berikut. Jumlah titik hitam berubah dengan pola tetap. Gambar yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: rowFig(counts.map(dotsFig).concat("?")),
      opts: p.opts, ans: p.ans,
      exp: "Jumlah titik bertambah " + d + " setiap gambar: " + counts.join(", ") + ". Berikutnya " + counts[3] + " + " + d + " = " + ans + " titik hitam.",
    };
  }

  function serialGerak() {
    const k = pick([1, 3]);
    const start = R(0, 7);
    const frames = [0, 1, 2, 3].map((i) => (start + i * k) % 8);
    const ans = (start + 4 * k) % 8;
    const p = packFig(posOpt(ans), shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter((x) => x !== ans)).map(posOpt));
    return {
      q: "Perhatikan barisan gambar berikut. Titik hitam bergeser mengelilingi tepi kotak 3 × 3 dengan pola tetap searah jarum jam. Gambar berikutnya adalah ...",
      fig: rowFig(frames.map(posFig).concat("?")),
      opts: p.opts, ans: p.ans,
      exp: "Titik bergeser " + k + " langkah searah jarum jam setiap gambar: " + frames.map((x) => POS[x]).join(" → ") + ". Dari " + POS[frames[3]] + " maju " + k + " langkah, titik tiba di " + POS[ans] + ".",
    };
  }

  function serialSisi() {
    const s0 = pick([3, 4]);
    const ns = [0, 1, 2, 3].map((i) => s0 + i);
    const ans = s0 + 4;
    const p = packFig(polygonOpt(ans), shuffle([3, 4, 5, 6, 7, 8, 9].filter((n) => n !== ans)).map(polygonOpt));
    return {
      q: "Perhatikan barisan gambar berikut. Banyak sisi bangun berubah dengan pola tetap. Gambar berikutnya adalah ...",
      fig: rowFig(ns.map((n) => polygonOpt(n).fig).concat("?")),
      opts: p.opts, ans: p.ans,
      exp: "Banyak sisi bertambah 1 setiap gambar: " + ns.join(", ") + " sisi. Berikutnya " + ns[3] + " + 1 = " + ans + " sisi, yaitu segi " + SEGI[ans] + ".",
    };
  }

  // ===== FIGURAL ANALOGI (A : B = C : ?) =====
  function analogiRotasi() {
    const pair = shuffle(GLYPHS.slice()).slice(0, 2);
    const a = pair[0], c = pair[1];
    const k = pick([1, 2, 3, 4, 5, 6]);
    const deg = k * 45;
    const label = (g, d, s) => cap(g.nama) + " diputar " + d + "° " + s;
    const correct = { text: label(c, deg, "searah jarum jam"), fig: glyphSvg(c, deg, label(c, deg, "searah jarum jam")) };
    const wrongs = shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter((x) => x !== k)).map((x) => {
      const d = x * 45, t = label(c, d, "searah jarum jam");
      return { text: t, fig: glyphSvg(c, d, t) };
    });
    const p = packFig(correct, wrongs);
    return {
      q: "Perhatikan hubungan gambar berikut (A : B = C : ?). Gambar yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: rowFig([glyphSvg(a, 0, cap(a.nama) + " posisi awal"), glyphSvg(a, deg, label(a, deg, "searah jarum jam")), glyphSvg(c, 0, cap(c.nama) + " posisi awal"), "?"]),
      opts: p.opts, ans: p.ans,
      exp: "Dari A ke B, " + a.nama + " diputar " + deg + "° searah jarum jam. Maka C juga diputar " + deg + "° searah jarum jam: " + c.nama + " menempati posisi yang sama seperti B.",
    };
  }

  function analogiSisi() {
    let s, d, t, ans;
    for (let i = 0; i < 200; i++) {
      s = pick([3, 4, 5]);
      d = pick([1, 2, 3]);
      const b = s + d;
      if (b > 8) continue;
      const cand = [3, 4, 5, 6, 7].filter((x) => x !== s && x !== b && x + d <= 9);
      if (!cand.length) continue;
      t = pick(cand);
      ans = t + d;
      break;
    }
    const p = packFig(polygonOpt(ans), shuffle([4, 5, 6, 7, 8, 9].filter((n) => n !== ans)).map(polygonOpt));
    return {
      q: "Perhatikan hubungan banyak sisi bangun berikut (A : B = C : ?). Bangun yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: rowFig([polygonOpt(s).fig, polygonOpt(s + d).fig, polygonOpt(t).fig, "?"]),
      opts: p.opts, ans: p.ans,
      exp: "Bangun A bersisi " + s + " dan B bersisi " + (s + d) + ": banyak sisi bertambah " + d + ". Bangun C bersisi " + t + ", jadi jawabannya bersisi " + t + " + " + d + " = " + ans + " (segi " + SEGI[ans] + ").",
    };
  }

  function analogiGeser() {
    const k = pick([1, 2, 3]);
    const p0 = R(0, 7);
    const p1 = (p0 + k) % 8;
    const q0 = pick([0, 1, 2, 3, 4, 5, 6, 7].filter((x) => x !== p0 && x !== p1));
    const ans = (q0 + k) % 8;
    const p = packFig(posOpt(ans), shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter((x) => x !== ans)).map(posOpt));
    return {
      q: "Perhatikan perpindahan titik hitam pada kotak 3 × 3 berikut (A : B = C : ?). Gambar yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: rowFig([posFig(p0), posFig(p1), posFig(q0), "?"]),
      opts: p.opts, ans: p.ans,
      exp: "Dari A ke B, titik bergeser " + k + " langkah searah jarum jam. Dari C (" + POS[q0] + "), titik bergeser " + k + " langkah searah jarum jam sehingga tiba di " + POS[ans] + ".",
    };
  }

  function analogiTukar() {
    const t = shuffle(ISI_TYPES.slice());
    const x = t[0], y = t[1], p = t[2], q = t[3];
    const correct = isiOpt(q, p);
    const wrongs = [isiOpt(p, q), isiOpt(q, x), isiOpt(x, p), isiOpt(y, q)];
    const pk = packFig(correct, wrongs);
    return {
      q: "Perhatikan hubungan gambar berikut (A : B = C : ?). Gambar yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: rowFig([isiOpt(x, y).fig, isiOpt(y, x).fig, isiOpt(p, q).fig, "?"]),
      opts: pk.opts, ans: pk.ans,
      exp: "Dari A ke B, bentuk luar dan bentuk dalam bertukar posisi: " + x + " berisi " + y + " menjadi " + y + " berisi " + x + ". Maka C (" + p + " berisi " + q + ") menjadi " + q + " berisi " + p + ".",
    };
  }

  // ===== FIGURAL MATRIKS (3 × 3 dengan satu sel ?) =====
  function matriksHitung() {
    const combos = [];
    for (let base = 1; base <= 3; base++) for (let dr = 1; dr <= 2; dr++) for (let dc = 1; dc <= 2; dc++) {
      if (base + 2 * dr + 2 * dc <= 9) combos.push({ base: base, dr: dr, dc: dc });
    }
    const c = pick(combos);
    const m = R(0, 8);
    const mi = Math.floor(m / 3), mj = m % 3;
    const ans = c.base + mi * c.dr + mj * c.dc;
    const cells = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      cells.push(i * 3 + j === m ? "?" : dotsFig(c.base + i * c.dr + j * c.dc));
    }
    const p = packFig(dotsOpt(ans), shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => n !== ans)).map(dotsOpt));
    return {
      q: "Perhatikan matriks gambar berikut. Jumlah titik hitam pada setiap baris dan kolom mengikuti pola yang konsisten. Gambar yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: matrixFig(cells),
      opts: p.opts, ans: p.ans,
      exp: "Setiap bergerak ke kanan, jumlah titik bertambah " + c.dc + "; setiap bergerak ke bawah, bertambah " + c.dr + ". Sel ? (baris " + (mi + 1) + ", kolom " + (mj + 1) + ") = " + c.base + " + " + mj + "×" + c.dc + " + " + mi + "×" + c.dr + " = " + ans + " titik hitam.",
    };
  }

  function matriksRotasi() {
    const o = R(0, 7), dr = pick([1, 2, 3]), dc = pick([1, 2, 3]);
    const k = (i, j) => (o + i * dr + j * dc) % 8;
    const m = R(0, 8);
    const mi = Math.floor(m / 3), mj = m % 3;
    const ans = k(mi, mj);
    const cells = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      cells.push(i * 3 + j === m ? "?" : arrowOpt(k(i, j)).fig);
    }
    const p = packFig(arrowOpt(ans), shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter((x) => x !== ans)).map(arrowOpt));
    return {
      q: "Perhatikan matriks gambar berikut. Panah berputar dengan pola yang konsisten pada setiap baris dan kolom. Gambar yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: matrixFig(cells),
      opts: p.opts, ans: p.ans,
      exp: "Dari sel kiri atas (panah menunjuk " + DIRS[o] + "), setiap ke kanan panah berputar " + (dc * 45) + "° searah jarum jam dan setiap ke bawah " + (dr * 45) + "°. Sel ? (baris " + (mi + 1) + ", kolom " + (mj + 1) + "): " + (o * 45) + "° + " + mj + "×" + (dc * 45) + "° + " + mi + "×" + (dr * 45) + "° ≡ " + (ans * 45) + "° → panah menunjuk " + DIRS[ans] + ".",
    };
  }

  function matriksGabung() {
    const perm = shuffle([0, 1, 2, 3]);
    const bit = (b) => 1 << perm[b];
    const c00 = bit(0), c01 = bit(1), c10 = bit(2), c11 = bit(3);
    const masks = [
      c00, c01, c00 | c01,
      c10, c11, c10 | c11,
      c00 | c10, c01 | c11, c00 | c01 | c10 | c11,
    ];
    const m = R(0, 8);
    const mi = Math.floor(m / 3), mj = m % 3;
    const ans = masks[m];
    const cells = masks.map((x, i) => (i === m ? "?" : maskFig(x)));
    const p = packFig(maskOpt(ans), shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].filter((x) => x !== ans)).map(maskOpt));
    let exp;
    if (mj === 2) exp = "Pada baris " + (mi + 1) + ", sel ketiga adalah gabungan titik sel pertama dan kedua: " + maskText(masks[mi * 3]) + " ∪ " + maskText(masks[mi * 3 + 1]) + " → " + maskText(ans) + ".";
    else if (mi === 2) exp = "Pada kolom " + (mj + 1) + ", sel ketiga adalah gabungan titik sel pertama dan kedua: " + maskText(masks[mj]) + " ∪ " + maskText(masks[3 + mj]) + " → " + maskText(ans) + ".";
    else if (mj === 0) exp = "Baris " + (mi + 1) + ": sel ketiga adalah gabungan sel pertama dan kedua, jadi sel pertama = sel ketiga dikurangi titik pada sel kedua → " + maskText(ans) + ".";
    else exp = "Baris " + (mi + 1) + ": sel ketiga adalah gabungan sel pertama dan kedua, jadi sel kedua = sel ketiga dikurangi titik pada sel pertama → " + maskText(ans) + ".";
    return {
      q: "Perhatikan matriks gambar berikut. Gambar ketiga pada setiap baris dan kolom merupakan gabungan titik dari dua gambar sebelumnya. Gambar yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: matrixFig(cells),
      opts: p.opts, ans: p.ans,
      exp: exp,
    };
  }

  function matriksSisi() {
    const combos = [];
    for (let base = 3; base <= 4; base++) for (let dr = 1; dr <= 2; dr++) for (let dc = 1; dc <= 2; dc++) {
      if (base + 2 * dr + 2 * dc <= 9) combos.push({ base: base, dr: dr, dc: dc });
    }
    const c = pick(combos);
    const m = R(0, 8);
    const mi = Math.floor(m / 3), mj = m % 3;
    const ans = c.base + mi * c.dr + mj * c.dc;
    const cells = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      cells.push(i * 3 + j === m ? "?" : polygonOpt(c.base + i * c.dr + j * c.dc).fig);
    }
    const p = packFig(polygonOpt(ans), shuffle([4, 5, 6, 7, 8, 9].filter((n) => n !== ans)).map(polygonOpt));
    return {
      q: "Perhatikan matriks bangun berikut. Banyak sisi bangun bertambah dengan pola yang konsisten pada setiap baris dan kolom. Bangun yang tepat untuk menggantikan tanda tanya adalah ...",
      fig: matrixFig(cells),
      opts: p.opts, ans: p.ans,
      exp: "Setiap bergerak ke kanan, banyak sisi bertambah " + c.dc + "; setiap bergerak ke bawah, bertambah " + c.dr + ". Sel ? (baris " + (mi + 1) + ", kolom " + (mj + 1) + ") = " + c.base + " + " + mj + "×" + c.dc + " + " + mi + "×" + c.dr + " = " + ans + " sisi (segi " + SEGI[ans] + ").",
    };
  }

  POOL.figuralSerial = [serialRotasi, serialHitung, serialGerak, serialSisi];
  POOL.figuralAnalogi = [analogiRotasi, analogiSisi, analogiGeser, analogiTukar];
  POOL.figuralMatriks = [matriksHitung, matriksRotasi, matriksGabung, matriksSisi];
})();
