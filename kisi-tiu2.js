// kisi-tiu2.js — tambahan TIU sesuai Roadmap Kisi TIU CPNS 2026 (KepmenPANRB 674/2026)
// Cakupan baru: silogisme ekuivalensi & multi-premis, penalaran induktif, analitis jadwal,
// aljabar, deret tabel, peluang, optimasi biaya. (Figural butuh gambar → belum dimungkinkan di teks.)
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function pack(correct, wrongs, count) {
    const uniq = [];
    for (const w of wrongs) if (w && w !== correct && !uniq.includes(w)) uniq.push(w);
    const picked = shuffle(uniq).slice(0, count - 1);
    const opts = shuffle([correct, ...picked]);
    return { opts, ans: opts.indexOf(correct) };
  }

  // 1) Silogisme ekuivalensi (kontraposisi)
  const PASANGAN = [
    ["lampu merah menyala", "kendaraan berhenti"],
    ["dokumen lengkap", "permohonan diproses"],
    ["mesin terlalu panas", "kipas otomatis menyala"],
    ["pintu darurat terbuka", "alarm berbunyi"],
  ];
  function silogismeEkuivalensi() {
    const [p, q] = pick(PASANGAN);
    const P = p[0].toUpperCase() + p.slice(1), Q = q[0].toUpperCase() + q.slice(1);
    const ok = "Jika " + q + " tidak terjadi, maka " + p + " tidak terjadi";
    const pr = pack(ok, [
      "Jika " + q + " terjadi, maka " + p + " terjadi",
      "Jika " + p + " tidak terjadi, maka " + q + " tidak terjadi",
      "Jika " + p + " tidak terjadi, maka " + q + " terjadi",
    ], 4);
    return {
      q: "Pernyataan \"Jika " + p + ", maka " + q + "\" ekuivalen (setara) dengan ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Ekuivalensi p → q adalah kontraposisinya: ¬q → ¬p, yaitu \"Jika " + q + " tidak terjadi, maka " + p + " tidak terjadi\". Konvers (q → p) dan invers (¬p → ¬q) tidak setara.",
    };
  }

  // 2) Silogisme multi-premis (rantai 4 proposisi)
  const RANTAI4 = [
    ["dokumen lengkap", "berkas lolos verifikasi", "nomor ujian diterbitkan", "kartu ujian dicetak"],
    ["anggaran disetujui", "kegiatan dijadwalkan", "panitia dibentuk", "acara dilaksanakan"],
    ["data terverifikasi", "laporan disahkan", "laporan dipublikasikan", "laporan diarsipkan"],
  ];
  function silogismeMulti() {
    const [a, b, c, d] = pick(RANTAI4);
    const A = a[0].toUpperCase() + a.slice(1), D = d[0].toUpperCase() + d.slice(1);
    const premis =
      "Diketahui premis:\n(1) Jika " + a + ", maka " + b + ".\n(2) Jika " + b + ", maka " + c + ".\n(3) Jika " + c + ", maka " + d + ".\n";
    if (Math.random() < 0.5) {
      const pr = pack(D, [D + " tidak terjadi", b[0].toUpperCase() + b.slice(1) + " belum terjadi", "Tidak dapat disimpulkan"], 4);
      return { q: premis + "(4) " + A + ".\n\nKesimpulan yang pasti benar adalah ...", opts: pr.opts, ans: pr.ans,
        exp: "Rantai: " + a + " → " + b + " → " + c + " → " + d + ". Karena " + a + " terjadi, semua akibat berantai terjadi, termasuk " + d + "." };
    }
    const pr = pack(A + " tidak terjadi", [A + " terjadi", c[0].toUpperCase() + c.slice(1) + " terjadi", D], 4);
    return { q: premis + "(4) " + D + " tidak terjadi.\n\nKesimpulan yang pasti benar adalah ...", opts: pr.opts, ans: pr.ans,
      exp: "Rantai: " + a + " → " + b + " → " + c + " → " + d + ". Karena " + d + " tidak terjadi, " + c + " tidak terjadi; jadi " + b + " tidak terjadi; akhirnya " + a + " tidak terjadi." };
  }

  // 3) Penalaran induktif — generalisasi pola fakta (BARU 2026)
  function penalaranInduktif() {
    const k = pick([3, 4, 6, 7, 8, 9]);
    const start = k * R(2, 4);
    const xs = [0, 1, 2, 3, 4].map((i) => start + i * k);
    const ok = "Semua bilangan pada barisan itu habis dibagi " + k;
    const pr = pack(ok, [
      "Semua bilangan pada barisan itu habis dibagi " + (k + 1),
      "Semua bilangan pada barisan itu bilangan ganjil",
      "Semua bilangan pada barisan itu habis dibagi " + (k * 2),
      "Semua bilangan pada barisan itu habis dibagi " + (k - 1),
    ], 4);
    return {
      q: "Perhatikan barisan bilangan: " + xs.join(", ") + ", ... . Berdasarkan pola tersebut, pernyataan umum (generalisasi) yang paling tepat adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Selisih tetap " + k + ", jadi semua suku adalah kelipatan " + k + " (" + xs.join(", ") + ", ...). Generalisasi yang sah adalah yang berlaku untuk semua bilangan pada pola.",
    };
  }

  // 4) Penalaran analitis — jadwal HOTS (5 pegawai, 5 hari)
  const JADWAL_NAMA = ["Alya", "Bagas", "Cinta", "Daffa", "Eka", "Farah", "Gilang", "Hesti", "Irfan", "Jihan"];
  function analitisJadwal() {
    const [rD, rE, rB, rC, rA] = shuffle([...JADWAL_NAMA]).slice(0, 5);
    // solusi unik: Senin D, Selasa E, Rabu B, Kamis C, Jumat A
    const pr = pack(rB, [rA, rC, rD, rE], 5);
    return {
      q: "Lima pegawai (" + [rA, rB, rC, rD, rE].join(", ") + ") mendapat giliran piket Senin sampai Jumat, masing-masing tepat satu hari.\nDiketahui:\n- " + rD + " bertugas sebelum " + rA + ".\n- " + rE + " bertugas tepat setelah " + rD + ".\n- " + rB + " bertugas tepat sebelum " + rC + ".\n- " + rB + " tidak bertugas pada hari Senin.\n- " + rC + " tidak bertugas pada hari Jumat.\n\nSiapa yang bertugas pada hari Rabu?",
      opts: pr.opts, ans: pr.ans,
      exp: "Pasangan " + rD + "-" + rE + " dan " + rB + "-" + rC + " menempel. Karena " + rC + " bukan hari Jumat dan " + rB + " bukan Senin, urutan yang satu-satunya memenuhi semua syarat adalah " + rD + " (Senin), " + rE + " (Selasa), " + rB + " (Rabu), " + rC + " (Kamis), " + rA + " (Jumat). Hari Rabu = " + rB + ".",
    };
  }

  // 5) Berhitung — persamaan aljabar linear
  function aljabarLinear() {
    const x0 = R(3, 12);
    const d = R(2, 4);
    const a = d + R(2, 5);
    const c = R(3, 20);
    const e = c + (a - d) * x0;
    const ok = String(x0);
    const pr = pack(ok, [String(x0 + 1), String(x0 - 1), String(x0 + 2), String(x0 - 2)], 4);
    return {
      q: "Jika " + a + "x + " + c + " = " + d + "x + " + e + ", maka nilai x adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Kumpulkan x di satu sisi: " + a + "x − " + d + "x = " + e + " − " + c + " → " + (a - d) + "x = " + (e - c) + " → x = " + x0 + ".",
    };
  }

  // 6) Deret tabel — pola kisi 3x3
  function deretTabel() {
    const k = R(2, 9);
    const cell = (i, j) => (i + 1) * (j + 1) * k;
    const b = pick([[0, 0], [1, 1], [2, 2], [0, 2], [2, 0]]);
    const rows = [];
    for (let i = 0; i < 3; i++) {
      const r = [];
      for (let j = 0; j < 3; j++) r.push(i === b[0] && j === b[1] ? "?" : String(cell(i, j)));
      rows.push("| " + r.join(" | ") + " |");
    }
    const ok = String(cell(b[0], b[1]));
    const pr = pack(ok, [String(Number(ok) + k), String(Math.max(1, Number(ok) - k)), String(Number(ok) + 2 * k), String(Number(ok) - 2 * k > 0 ? Number(ok) - 2 * k : Number(ok) + 3 * k)], 4);
    return {
      q: "Perhatikan tabel angka berikut (pola baris dan kolom konsisten):\n\n" + rows.join("\n") + "\n\nNilai yang tepat untuk sel \"?\" adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Setiap sel = (nomor baris × nomor kolom) × " + k + ". Misal baris 1 kolom 1 = 1×1×" + k + " = " + k + "; baris 2 kolom 3 = 2×3×" + k + " = " + (6 * k) + ". Jadi sel \"?\" = " + (b[0] + 1) + "×" + (b[1] + 1) + "×" + k + " = " + ok + ".",
    };
  }

  // 7) Soal cerita HOTS — peluang sederhana
  const BOLA = [[3, 5], [2, 3], [4, 5], [3, 4], [5, 7], [2, 5], [4, 7], [3, 7]];
  function peluangBola() {
    const [a, b] = pick(BOLA);
    const ok = a + "/" + (a + b);
    const pr = pack(ok, [b + "/" + (a + b), a + "/" + b, (a + b) + "/" + a, "1/" + a], 4);
    return {
      q: "Sebuah kotak berisi " + a + " bola merah dan " + b + " bola biru. Satu bola diambil secara acak dari kotak. Peluang yang terambil adalah bola merah adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Peluang = banyak kejadian diharapkan ÷ banyak kemungkinan = " + a + " ÷ (" + a + " + " + b + ") = " + ok + ".",
    };
  }

  // 8) Soal cerita HOTS — optimasi biaya (paket vs satuan)
  function optimasiBiaya() {
    const s = pick([6000, 8000, 10000, 12000]);
    const m = pick([3, 4]);
    const p = m * s - pick([2000, 4000, 6000]);
    const N = R(9, 20);
    let best = Infinity;
    for (let x = 0; x <= Math.ceil(N / m); x++) {
      const cost = x * p + Math.max(0, N - x * m) * s;
      if (cost < best) best = cost;
    }
    const rp = (n) => "Rp" + n.toLocaleString("id-ID");
    const ok = rp(best);
    const pr = pack(ok, [rp(N * s), rp(Math.ceil(N / m) * p), rp(best + s), rp(best + p), rp(best + 2 * s), rp(best - s > 0 ? best - s : best + 3 * s), rp(best + s * 3)], 4);
    return {
      q: "Panitia harus menyediakan paling sedikit " + N + " buku. Toko menjual buku satuan seharga " + rp(s) + ", sedangkan paket berisi " + m + " buku dijual " + rp(p) + ". Biaya paling hemat yang harus dikeluarkan adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Bandingkan kombinasi paket dan satuan. Kombinasi termurah adalah " + ok + " (paket " + rp(p) + " per " + m + " buku lebih murah daripada " + rp(m * s) + " bila dibeli satuan; hitung sisa buku yang belum tercakup dengan harga satuan).",
    };
  }

  // ===== Pemasangan: 45% tipe baru (roadmap 2026) + 55% campuran sebelumnya =====
  const NEW_FNS = [silogismeEkuivalensi, silogismeMulti, penalaranInduktif, analitisJadwal, aljabarLinear, deretTabel, peluangBola, optimasiBiaya];
  const prevGenerate = window.SKD_GEN.generate;
  window.SKD_GEN.generate = function (n) {
    const nNew = Math.max(1, Math.round(n * 0.45));
    const order = shuffle(NEW_FNS.slice());
    const out = [];
    for (let i = 0; i < nNew; i++) out.push(order[i % order.length]());
    const rest = prevGenerate(n - nNew);
    return shuffle([...out, ...rest]);
  };
})();
