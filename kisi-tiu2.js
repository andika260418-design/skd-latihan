// kisi-tiu2.js — tambahan TIU sesuai Roadmap Kisi TIU CPNS 2026 (KepmenPANRB 674/2026)
// Cakupan baru: silogisme ekuivalensi & multi-premis, penalaran induktif, analitis jadwal,
// aljabar, deret tabel, peluang, optimasi biaya. Soal figural ada di figural.js;
// komposisi tetap tiap sesi diatur komposisi-tiu.js.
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
      "Jika " + q + " tidak terjadi, maka " + p + " terjadi",
    ], 5);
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
      const pr = pack(D, [D + " tidak terjadi", b[0].toUpperCase() + b.slice(1) + " belum terjadi", "Tidak dapat disimpulkan", "Jika " + d + ", maka " + a], 5);
      return { q: premis + "(4) " + A + ".\n\nKesimpulan yang pasti benar adalah ...", opts: pr.opts, ans: pr.ans,
        exp: "Rantai: " + a + " → " + b + " → " + c + " → " + d + ". Karena " + a + " terjadi, semua akibat berantai terjadi, termasuk " + d + "." };
    }
    const pr = pack(A + " tidak terjadi", [A + " terjadi", c[0].toUpperCase() + c.slice(1) + " terjadi", D, "Tidak dapat disimpulkan"], 5);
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
    ], 5);
    return {
      q: "Perhatikan barisan bilangan: " + xs.join(", ") + ", ... . Berdasarkan pola tersebut, pernyataan umum (generalisasi) yang paling tepat adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Selisih tetap " + k + ", jadi semua suku adalah kelipatan " + k + " (" + xs.join(", ") + ", ...). Generalisasi yang sah adalah yang berlaku untuk semua bilangan pada pola.",
    };
  }

  // 3b) Penalaran induktif — kesimpulan rumus suku ke-n (pola kuadratik)
  function induktifRumus() {
    const c = pick([1, 2, 3, 4]);
    const xs = [1, 2, 3, 4, 5].map((n) => n * n + c);
    const ok = "Un = n² + " + c;
    const pr = pack(ok, [
      "Un = n² + " + (c + 1),
      c > 1 ? "Un = n² + " + (c - 1) : "Un = n²",
      "Un = 2n² + " + c,
      "Un = n² − " + c,
      "Un = (n + 1)² + " + c,
    ], 5);
    return {
      q: "Perhatikan barisan bilangan: " + xs.join(", ") + ", ... . Berdasarkan pola tersebut, rumus suku ke-n (Un) yang paling tepat adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Selisih antarsuku: " + xs.slice(1).map((v, i) => v - xs[i]).join(", ") + " (naik tetap 2), tanda barisan kuadratik berkoefisien n². Coba Un = n² + " + c + ": n=1 → " + xs[0] + ", n=2 → " + xs[1] + ", n=3 → " + xs[2] + ". Cocok untuk semua suku, jadi Un = n² + " + c + ".",
    };
  }

  // 3c) Penalaran induktif — generalisasi pola barisan geometri
  function induktifGeometri() {
    const a = pick([2, 3, 4, 5]);
    const r = pick([2, 3]);
    const xs = [0, 1, 2, 3, 4].map((i) => a * Math.pow(r, i));
    const ok = "Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan " + r;
    const pr = pack(ok, [
      "Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan " + (r + 1),
      "Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan " + (r - 1),
      "Setiap suku diperoleh dengan menambahkan " + (xs[1] - xs[0]) + " pada suku sebelumnya",
      "Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan " + r + " lalu ditambah " + r,
      "Setiap suku diperoleh dengan membagi suku sebelumnya dengan " + r,
    ], 5);
    return {
      q: "Perhatikan barisan bilangan: " + xs.join(", ") + ", ... . Berdasarkan pola tersebut, pernyataan umum (generalisasi) yang paling tepat adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Perbandingan dua suku berurutan tetap: " + xs[1] + " ÷ " + xs[0] + " = " + xs[2] + " ÷ " + xs[1] + " = " + xs[3] + " ÷ " + xs[2] + " = " + r + ". Jadi setiap suku diperoleh dengan mengalikan suku sebelumnya dengan " + r + " (barisan geometri dengan rasio " + r + ").",
    };
  }

  // 3d) Penalaran induktif — kesimpulan sisa pembagian (modulo)
  function induktifSisa() {
    const d = pick([3, 4, 5, 6, 7, 9]);
    const sisa = pick([1, 2]);
    const start = d * R(2, 4) + sisa;
    const xs = [0, 1, 2, 3, 4].map((i) => start + i * d);
    const ok = "Setiap suku bila dibagi " + d + " bersisa " + sisa;
    let lain = 0;
    for (let r = 1; r < d; r++) if (r !== sisa) { lain = r; break; }
    const pr = pack(ok, [
      "Setiap suku habis dibagi " + d,
      "Setiap suku bila dibagi " + d + " bersisa " + lain,
      "Setiap suku bila dibagi " + (d + 1) + " bersisa " + sisa,
      "Setiap suku bila dibagi " + (d + 2) + " bersisa " + sisa,
      "Setiap suku merupakan bilangan kelipatan " + d,
    ], 5);
    return {
      q: "Perhatikan barisan bilangan: " + xs.join(", ") + ", ... . Berdasarkan pola tersebut, pernyataan umum (generalisasi) yang paling tepat adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Beda antarsuku tetap " + d + ". Cek pembagian oleh " + d + ": " + xs.slice(0, 3).map((x) => x + " = " + d + " × " + Math.floor(x / d) + " + " + (x % d)).join("; ") + "; dan seterusnya. Jadi setiap suku bila dibagi " + d + " selalu bersisa " + sisa + ".",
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
    const pr = pack(ok, [String(x0 + 1), String(x0 - 1), String(x0 + 2), String(x0 - 2)], 5);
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
    const val = cell(b[0], b[1]);
    const ok = String(val);
    const wrongs = [val + k, val + 2 * k, val + 3 * k, val + 4 * k, val - k, val - 2 * k, val + 1, val - 1]
      .filter((v) => v > 0 && v !== val)
      .map(String);
    const pr = pack(ok, wrongs, 5);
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
    const pr = pack(ok, [b + "/" + (a + b), a + "/" + b, (a + b) + "/" + a, "1/" + a], 5);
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
    const pr = pack(ok, [rp(N * s), rp(Math.ceil(N / m) * p), rp(best + s), rp(best + p), rp(best + 2 * s), rp(best - s > 0 ? best - s : best + 3 * s), rp(best + s * 3)], 5);
    return {
      q: "Panitia harus menyediakan paling sedikit " + N + " buku. Toko menjual buku satuan seharga " + rp(s) + ", sedangkan paket berisi " + m + " buku dijual " + rp(p) + ". Biaya paling hemat yang harus dikeluarkan adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Bandingkan kombinasi paket dan satuan. Kombinasi termurah adalah " + ok + " (paket " + rp(p) + " per " + m + " buku lebih murah daripada " + rp(m * s) + " bila dibeli satuan; hitung sisa buku yang belum tercakup dengan harga satuan).",
    };
  }

  // ===== 3e) Penalaran induktif berbasis bukti (PDF TIU #6-8: memperkuat/memperlemah dugaan) =====
  const kap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const tas = (arr) => { let t = []; return () => { if (!t.length) t = shuffle(arr.slice()); return t.pop(); }; };

  const MEKANISME = [
    {
      ctx: "Perajin anyaman memasang cincin pemandu pada alat penarik serat dan mendapati lebih sedikit simpul lepas. Ia menduga cincin menekan kegagalan simpul karena menjaga tarikan serat tetap merata saat dianyam.",
      cause: "pemasangan cincin pemandu", mid: "tarikan serat selama dianyam lebih merata", eff: "simpul anyaman lebih tahan saat diberi beban",
      unit: "anyaman uji", ext: "pengukuran tarikan serat", out: "uji ketahanan simpul",
      salah: "Tarikan serat justru lebih berfluktuasi ketika cincin pemandu dipasang, dan ketahanan simpul tidak berbeda pada beban yang setara.",
    },
    {
      ctx: "Pengelola gudang memasang kipas sirkulasi di ruang penyimpanan dan mendapati lebih sedikit sayur yang layu. Ia menduga kipas menjaga suhu ruangan lebih stabil sehingga sayur tidak cepat layu.",
      cause: "pemasangan kipas sirkulasi", mid: "suhu ruangan selama penyimpanan lebih stabil", eff: "sayur lebih sedikit yang layu",
      unit: "ruang penyimpanan", ext: "pengukuran suhu ruangan", out: "pemeriksaan tingkat kelayuan sayur",
      salah: "Suhu ruangan justru lebih berfluktuasi ketika kipas dipasang, dan tingkat kelayuan sayur tidak berbeda pada durasi penyimpanan yang sama.",
    },
    {
      ctx: "Guru menerapkan kuis singkat di akhir pelajaran dan mendapati nilai ulangan siswa meningkat. Ia menduga kuis singkat membuat siswa lebih sering mengingat kembali materi sehingga pemahaman mereka bertambah.",
      cause: "penerapan kuis singkat di akhir pelajaran", mid: "siswa lebih sering mengingat kembali materi", eff: "nilai ulangan siswa meningkat",
      unit: "kelas", ext: "pencatatan kegiatan mengingat kembali materi", out: "pemeriksaan nilai ulangan",
      salah: "Siswa di kelas yang memakai kuis justru lebih jarang mengingat kembali materi, dan nilai ulangannya tidak lebih tinggi daripada kelas pembanding.",
    },
    {
      ctx: "Puskesmas mengirim pesan pengingat jadwal minum obat kepada pasien dan mendapati lebih banyak pasien yang berobat teratur. Ia menduga pesan pengingat membuat pasien lebih jarang lupa jadwal sehingga kepatuhan berobat meningkat.",
      cause: "pengiriman pesan pengingat jadwal", mid: "pasien lebih jarang lupa jadwal minum obat", eff: "pasien lebih teratur berobat",
      unit: "kelompok pasien", ext: "pencatatan kelupaan jadwal", out: "pemeriksaan kepatuhan berobat",
      salah: "Pasien yang menerima pesan pengingat justru lebih sering lupa jadwal, dan kepatuhan berobatnya tidak lebih baik daripada pasien pembanding.",
    },
    {
      ctx: "Dinas perhubungan memasang lampu peringatan di tikungan dan mendapati kecelakaan berkurang. Ia menduga lampu membuat pengemudi mengurangi kecepatan sehingga risiko selip menurun.",
      cause: "pemasangan lampu peringatan", mid: "pengemudi mengurangi kecepatan di tikungan", eff: "kecelakaan di tikungan berkurang",
      unit: "tikungan jalan", ext: "pengukuran kecepatan kendaraan", out: "pencatatan kecelakaan",
      salah: "Pengemudi di tikungan berlampu justru tidak mengurangi kecepatan, dan jumlah kecelakaan tidak lebih sedikit daripada tikungan pembanding.",
    },
  ];
  const AMBIL_MEKANISME = tas(MEKANISME);

  function buktiPenguatMekanisme() {
    const m = AMBIL_MEKANISME();
    const ok = "Pada " + m.unit + " dengan kondisi lain disetarakan, " + m.cause + " membuat " + m.mid + " sehingga " + m.eff + ".";
    const pr = pack(ok, [
      "Pada " + m.unit + " yang sama, " + m.cause + " dapat dilakukan tanpa mengubah urutan kerja.",
      kap(m.ext) + " dan " + m.out + " dapat dilakukan dengan prosedur yang sama untuk semua unit uji.",
      "Jumlah " + m.unit + " pada kelompok yang memperoleh perlakuan sama banyak dengan kelompok pembanding yang tidak memperolehnya.",
      m.salah,
    ], 5);
    return {
      q: m.ctx + " Hasil pengujian manakah yang jika benar paling MEMPERKUAT dugaan tersebut?",
      opts: pr.opts, ans: pr.ans,
      exp: "Dugaan menyebut rantai sebab: " + m.cause + " → " + m.mid + " → " + m.eff + ". Penguat terkuat adalah temuan yang langsung menunjukkan kedua mata rantai itu pada kondisi setara. Opsi lain hanya menjelaskan kemudahan, prosedur, atau keseimbangan sampel; temuan yang berlawanan arah justru melemahkan dugaan.",
    };
  }

  function buktiPelemahMekanisme() {
    const m = AMBIL_MEKANISME();
    const ok = m.salah;
    const pr = pack(ok, [
      "Data " + m.ext + " sebelum " + m.cause + " diterapkan sudah tersedia dan tercatat lengkap.",
      "Alat untuk " + m.ext + " telah dikalibrasi dan " + m.out + " dilakukan dengan prosedur yang sama pada semua " + m.unit + ".",
      m.cause + " dapat diterapkan tanpa mengubah urutan kerja di " + m.unit + ".",
      "Sebagian " + m.unit + " menyesuaikan jadwal selama pengujian " + m.cause + " berlangsung.",
    ], 5);
    return {
      q: m.ctx + " Hasil pengujian manakah yang jika benar paling MEMPERLEMAH dugaan tersebut?",
      opts: pr.opts, ans: pr.ans,
      exp: "Dugaan bertumpu pada perantara " + m.mid + " yang kemudian menimbulkan " + m.eff + ". Temuan yang melemahkan harus mengganggu rantai itu: perantara tidak membaik (atau memburuk) dan hasil akhirnya tidak lebih baik daripada pembanding. Ketersediaan data, kalibrasi alat, dan prosedur yang sama hanya menunjukkan pengujian dapat dilakukan, bukan hasilnya.",
    };
  }

  const DOSIS = [
    {
      ctx: "Petugas perpustakaan menambah jumlah rak buku baru di ruang baca dan mendapati lebih banyak pengunjung membaca di tempat. Ia menduga rak yang lebih banyak dan mudah dijangkau membuat pengunjung lebih mudah menemukan buku sehingga minat baca meningkat.",
      ok: "Pada ruang baca dengan kondisi lain disetarakan, semakin banyak rak buku baru ditambahkan, kemudahan pengunjung menemukan buku meningkat, dan jumlah pengunjung yang membaca di tempat bertambah; ruang baca tanpa rak baru tidak menunjukkan perubahan.",
      treatment: "penambahan rak buku baru", mid: "kemudahan pengunjung menemukan buku", eff: "jumlah pengunjung yang membaca di tempat", unit: "ruang baca",
    },
    {
      ctx: "Pemilik warung memasang lebih banyak lampu penerangan dan mendapati pembeli lebih sering singgah pada malam hari. Ia menduga penerangan membuat warung lebih terlihat sehingga pembeli tertarik singgah.",
      ok: "Pada warung dengan kondisi lain disetarakan, semakin banyak lampu penerangan dipasang, tingkat penerangan warung meningkat, dan jumlah pembeli yang singgah pada malam hari bertambah; warung tanpa penambahan lampu tidak menunjukkan perubahan.",
      treatment: "penambahan lampu penerangan", mid: "tingkat penerangan warung", eff: "jumlah pembeli yang singgah pada malam hari", unit: "warung",
    },
    {
      ctx: "Pelatih menambah frekuensi latihan lari atlet dan mendapati catatan waktu mereka membaik. Ia menduga latihan yang lebih sering meningkatkan daya tahan sehingga waktu tempuh menjadi lebih singkat.",
      ok: "Pada atlet dengan kondisi lain disetarakan, semakin sering latihan lari diberikan, daya tahan atlet meningkat, dan kecepatan lari atlet bertambah; atlet yang tidak mengalami penambahan frekuensi latihan tidak menunjukkan perubahan.",
      treatment: "penambahan frekuensi latihan lari", mid: "daya tahan atlet", eff: "kecepatan lari atlet", unit: "atlet",
    },
    {
      ctx: "Pengelola hotel menambah staf kebersihan dan mendapati skor kepuasan tamu naik. Ia menduga staf yang lebih banyak membuat kamar lebih cepat dibersihkan sehingga tamu lebih puas.",
      ok: "Pada hotel dengan kondisi lain disetarakan, semakin banyak staf kebersihan ditambah, kecepatan kamar dibersihkan meningkat, dan skor kepuasan tamu bertambah; hotel tanpa penambahan staf tidak menunjukkan perubahan.",
      treatment: "penambahan staf kebersihan", mid: "kecepatan kamar dibersihkan", eff: "skor kepuasan tamu", unit: "hotel",
    },
    {
      ctx: "Peneliti menambah dosis pupuk organik pada lahan uji dan mendapati pertumbuhan tanaman semakin cepat. Ia menduga pupuk menambah unsur hara tanah sehingga tanaman tumbuh lebih cepat.",
      ok: "Pada lahan uji dengan kondisi lain disetarakan, semakin besar dosis pupuk organik diberikan, kandungan unsur hara tanah meningkat, dan kecepatan pertumbuhan tanaman bertambah; lahan tanpa pupuk organik tidak menunjukkan perubahan.",
      treatment: "penambahan dosis pupuk organik", mid: "kandungan unsur hara tanah", eff: "kecepatan pertumbuhan tanaman", unit: "lahan uji",
    },
  ];
  const AMBIL_DOSIS = tas(DOSIS);

  function buktiPenguatDosis() {
    const d = AMBIL_DOSIS();
    const pr = pack(d.ok, [
      "Semua " + d.unit + " yang diamati memperoleh " + d.treatment + " yang sama sehingga tidak ada kelompok pembanding tanpa perlakuan.",
      "Peningkatan " + d.mid + " dan " + d.eff + " hanya teramati pada satu " + d.unit + " tertentu.",
      "Sebelum " + d.treatment + ", " + d.mid + " dan " + d.eff + " sudah berada pada kondisi terbaiknya.",
      "Pengukuran " + d.mid + " dan pencatatan " + d.eff + " dapat dilakukan dengan prosedur yang sama.",
    ], 5);
    return {
      q: d.ctx + " Hasil pengujian manakah yang jika benar paling MEMPERKUAT dugaan tersebut?",
      opts: pr.opts, ans: pr.ans,
      exp: "Dugaan menyatakan hubungan sebab-akibat yang melewati " + d.mid + ". Semakin besar pemberian perlakuan diikuti peningkatan perantara dan hasil akhir, sementara kelompok tanpa perlakuan tidak berubah, menunjukkan pola dosis-respons yang mendukung dugaan. Opsi tanpa pembanding, hanya satu kasus, atau kondisi awal yang sudah terbaik justru tidak memperkuat dugaan.",
    };
  }

  const KALIBRASI = [
    {
      q: "Petugas memeriksa saluran bawah lantai dengan cairan penanda untuk mendeteksi kebocoran yang mencapai ambang uji saat pompa beroperasi. Karena cairan penanda tidak ditemukan di ruang bawah, petugas menduga selama uji tidak terjadi kebocoran yang mencapai ambang tersebut. Hasil pemeriksaan manakah yang jika benar paling MEMPERKUAT dugaan petugas?",
      ok: "Dalam kalibrasi pada tekanan dan durasi uji yang sama, cairan penanda dari kebocoran sebesar ambang terdeteksi di ruang bawah untuk setiap bagian saluran.",
      ng: [
        "Cairan penanda mudah dibedakan dari cairan biasa, baik di wadah maupun pada pencahayaan ruang bawah.",
        "Pompa dapat menjaga tekanan tetap selama cairan penanda berada di saluran.",
        "Cairan dari beberapa sambungan dapat mengalir menuju rongga tertutup yang tidak diperiksa dan tidak selalu meninggalkan jejak di ruang bawah.",
        "Nomor seri pompa dan pembacaan tekanan dicatat selama uji.",
      ],
      e: "Dugaan bergantung pada apakah kebocoran sebesar ambang benar-benar dapat terdeteksi pada tekanan dan durasi uji tersebut. Kalibrasi yang menunjukkan penanda dari kebocoran sebesar ambang selalu terdeteksi di setiap bagian saluran langsung menguji keandalan hasil kosong. Kemudahan mengenali penanda dan kestabilan pompa hanya membantu prosedur; kemungkinan aliran ke rongga tertutup justru melemahkan dugaan.",
    },
    {
      q: "Petugas kesehatan memeriksa sampel darah warga dengan tes cepat untuk mendeteksi infeksi yang mencapai ambang uji. Karena hasil tes negatif, petugas menduga warga tersebut tidak terinfeksi pada tingkat yang terdeteksi selama pemeriksaan. Hasil pemeriksaan manakah yang jika benar paling MEMPERKUAT dugaan petugas?",
      ok: "Dalam validasi pada ambang dan prosedur yang sama, tes cepat mendeteksi infeksi sebesar ambang pada setiap sampel uji.",
      ng: [
        "Hasil tes cepat mudah dibaca karena hanya menampilkan dua warna.",
        "Suhu ruang pemeriksaan dapat dijaga tetap stabil selama tes berlangsung.",
        "Sebagian sampel dapat tercemar saat pengambilan sehingga hasilnya tidak dapat dipercaya.",
        "Nomor sampel dan tanggal pemeriksaan dicatat lengkap.",
      ],
      e: "Hasil negatif hanya bermakna bila tes mampu mendeteksi infeksi pada tingkat ambang yang dimaksud. Validasi pada ambang dan prosedur yang sama menunjukkan kemampuan deteksi itu, sehingga dugaan tidak terinfeksi menjadi lebih kuat. Kemudahan membaca hasil dan stabilitas suhu hanya mendukung prosedur; kemungkinan sampel tercemar justru melemahkan dugaan.",
    },
    {
      q: "Teknisi memeriksa jaringan pipa dengan alat sensor untuk mendeteksi kebocoran gas yang mencapai ambang uji. Karena sensor tidak berbunyi, teknisi menduga tidak ada kebocoran gas yang mencapai ambang tersebut selama pemeriksaan. Hasil pemeriksaan manakah yang jika benar paling MEMPERKUAT dugaan teknisi?",
      ok: "Dalam kalibrasi pada tekanan dan konsentrasi yang sama, sensor mendeteksi kebocoran gas sebesar ambang pada setiap sambungan pipa.",
      ng: [
        "Sensor mudah dipasang dan tidak mengganggu aliran gas di dalam pipa.",
        "Tekanan gas dapat dijaga tetap selama pemeriksaan berlangsung.",
        "Gas dari sambungan tertentu dapat mengalir ke rongga tertutup yang tidak diperiksa sensor.",
        "Nomor pipa dan pembacaan tekanan dicatat selama pemeriksaan.",
      ],
      e: "Dugaan bahwa tidak ada kebocoran mencapai ambang mengandalkan kemampuan sensor mendeteksi kebocoran sebesar itu. Kalibrasi pada tekanan dan konsentrasi yang sama yang menunjukkan sensor selalu mendeteksi kebocoran sebesar ambang langsung menguatkan dugaan. Kemudahan pemasangan dan kestabilan tekanan hanya mendukung prosedur; kemungkinan gas mengalir ke rongga tertutup justru melemahkan dugaan.",
    },
    {
      q: "Petugas memeriksa permukaan jalan dengan alat pemindai untuk mendeteksi retakan yang mencapai ambang uji. Karena alat tidak menemukan retakan, petugas menduga tidak ada retakan yang mencapai ambang tersebut pada ruas jalan yang diperiksa. Hasil pemeriksaan manakah yang jika benar paling MEMPERKUAT dugaan petugas?",
      ok: "Dalam kalibrasi pada kedalaman dan kecepatan pemindaian yang sama, alat mendeteksi retakan sebesar ambang pada setiap bagian ruas jalan.",
      ng: [
        "Alat pemindai mudah dioperasikan oleh petugas lapangan.",
        "Kecepatan kendaraan pemindai dapat dijaga tetap selama pemeriksaan.",
        "Retakan di bagian tertentu dapat tertutup lapisan aspal baru sehingga tidak terlihat pemindai.",
        "Nomor ruas jalan dan waktu pemindaian dicatat lengkap.",
      ],
      e: "Hasil tanpa retakan hanya meyakinkan bila alat memang mampu mendeteksi retakan sebesar ambang pada kondisi pemindaian yang dipakai. Kalibrasi yang menunjukkan kemampuan itu untuk setiap bagian ruas jalan menguatkan dugaan. Kemudahan operasi dan kecepatan yang stabil hanya soal prosedur; kemungkinan retakan tertutup lapisan baru justru melemahkan dugaan.",
    },
  ];
  const AMBIL_KALIBRASI = tas(KALIBRASI);

  function buktiPenguatKalibrasi() {
    const k = AMBIL_KALIBRASI();
    const pr = pack(k.ok, k.ng, 5);
    return { q: k.q, opts: pr.opts, ans: pr.ans, exp: k.e };
  }

  const PRASYARAT = [
    {
      ctx: "Jaringan toko buku mengukur proporsi pelanggan yang kembali berbelanja dalam 30 hari. Setelah sebagian cabang memasang meja rekomendasi, proporsi itu lebih tinggi pada cabang yang memasang meja. Kepala jaringan menganggap pemasangan meja meningkatkan proporsi pelanggan yang kembali dalam 30 hari.",
      ok: "Jaringan memilih cabang berdasarkan proporsi pelanggan kembali dalam 30 hari; sebelum pemasangan, proporsi tersebut sudah lebih tinggi di cabang terpilih.",
      ng: [
        "Jaringan mencatat identitas pelanggan dengan cara yang sama di setiap cabang.",
        "Judul yang ditampilkan di meja rekomendasi juga dijual di toko tanpa meja.",
        "Catatan tanggal dan cabang setiap pembelian memungkinkan penghitungan proporsi sebelum dan sesudah pemasangan.",
        "Beberapa cabang menyesuaikan letak meja agar pelanggan tetap dapat melewati rak.",
      ],
      e: "Argumen bertumpu pada selisih antarcabang setelah pemasangan. Bila cabang yang dipilih memang sudah memiliki proporsi pelanggan kembali yang lebih tinggi sebelum meja dipasang, selisih itu dapat mencerminkan kondisi awal, sehingga atribusi kepada meja melemah. Pencatatan konsisten dan ketersediaan data hanya menjelaskan cara mengukur; kemudahan melewati rak dan kesamaan judul tidak menunjukkan perubahan proporsi.",
    },
    {
      ctx: "Perusahaan mengirim sebagian karyawan mengikuti pelatihan layanan lalu mengukur kepuasan pelanggan. Skor kepuasan di unit yang karyawannya mengikuti pelatihan lebih tinggi. Manajer menganggap pelatihan meningkatkan kepuasan pelanggan.",
      ok: "Unit kerja yang karyawannya dikirim mengikuti pelatihan memang dipilih karena sudah memiliki skor kepuasan pelanggan yang lebih tinggi sebelum pelatihan.",
      ng: [
        "Semua unit memakai kuesioner yang sama untuk mengukur kepuasan pelanggan.",
        "Skor kepuasan pelanggan sebelum pelatihan tercatat lengkap di setiap unit.",
        "Materi pelatihan disusun oleh konsultan yang sama untuk semua peserta.",
        "Biaya pelatihan ditanggung sepenuhnya oleh perusahaan.",
      ],
      e: "Bila unit yang dikirim pelatihan sudah unggul dalam kepuasan pelanggan sebelum pelatihan, keunggulan sesudah pelatihan bukan bukti efek pelatihan. Kuesioner yang sama dan pencatatan lengkap hanya menunjukkan pengukuran dapat dibandingkan; materi yang sama dan pembiayaan tidak menjelaskan selisih skor.",
    },
    {
      ctx: "Sekolah memberikan kelas tambahan kepada sebagian siswa menjelang ujian. Nilai ujian siswa yang mengikuti kelas tambahan lebih tinggi. Kepala sekolah menganggap kelas tambahan meningkatkan nilai ujian.",
      ok: "Siswa yang mengikuti kelas tambahan dipilih dari kelas unggulan yang nilai ujiannya sudah lebih tinggi sebelum kelas tambahan dimulai.",
      ng: [
        "Semua siswa mengerjakan soal ujian yang sama.",
        "Daftar hadir kelas tambahan dicatat pada setiap pertemuan.",
        "Kelas tambahan dilaksanakan setelah jam sekolah selesai.",
        "Guru mata pelajaran yang sama mengajar kelas tambahan tersebut.",
      ],
      e: "Jika siswa peserta kelas tambahan sudah memiliki nilai lebih tinggi sebelum kelas dimulai, perbedaan nilai sesudahnya dapat disebabkan kondisi awal, bukan kelas tambahan. Soal yang sama dan daftar hadir hanya mendukung keterbandingan; waktu pelaksanaan dan guru yang sama tidak menunjukkan efek kelas.",
    },
    {
      ctx: "Pemerintah kota meluncurkan aplikasi pengaduan di sebagian kecamatan. Jumlah pengaduan yang ditindaklanjuti lebih tinggi di kecamatan yang memakai aplikasi. Kepala dinas menganggap aplikasi meningkatkan jumlah pengaduan yang ditindaklanjuti.",
      ok: "Kecamatan yang dipilih memakai aplikasi sudah memiliki jumlah pengaduan yang ditindaklanjuti lebih tinggi daripada kecamatan lain sebelum aplikasi diluncurkan.",
      ng: [
        "Petugas memakai format pencatatan pengaduan yang sama di semua kecamatan.",
        "Sosialisasi aplikasi dilakukan di setiap kecamatan pengguna.",
        "Aplikasi dapat diakses warga melalui telepon pintar.",
        "Aplikasi pengaduan tersedia dalam dua pilihan bahasa.",
      ],
      e: "Selisih sesudah peluncuran tidak dapat diatribusikan kepada aplikasi bila kecamatan pengguna sudah lebih tinggi capaiannya sebelum aplikasi ada. Format pencatatan yang sama dan sosialisasi hanya menjelaskan pelaksanaan; akses telepon pintar dan pilihan bahasa tidak menunjukkan perbedaan hasil.",
    },
  ];
  const AMBIL_PRASYARAT = tas(PRASYARAT);

  function buktiPelemahPrasyarat() {
    const p = AMBIL_PRASYARAT();
    const pr = pack(p.ok, p.ng, 5);
    return {
      q: p.ctx + " Keterangan manakah yang jika benar paling MEMPERLEMAH pendapat tersebut?",
      opts: pr.opts, ans: pr.ans,
      exp: p.e,
    };
  }

  const PENYEBAB_LAIN = [
    {
      ctx: "Kantor wilayah yang mengikuti pelatihan layanan menunjukkan waktu penyelesaian berkas lebih cepat daripada kantor lain. Kepala kantor menganggap pelatihan membuat petugas bekerja lebih cepat.",
      unit: "kantor wilayah", cause: "pelatihan layanan", eff: "waktu penyelesaian berkas",
      ok: "Pada periode yang sama, kantor wilayah tersebut juga menerima penambahan komputer baru, dan komputer yang lebih banyak diketahui mempercepat waktu penyelesaian berkas.",
    },
    {
      ctx: "Toko yang memasang kipas pendingin mengalami kenaikan jumlah pembeli pada siang hari. Pemilik menganggap kipas membuat toko lebih sejuk sehingga pembeli tertarik datang.",
      unit: "toko", cause: "pemasangan kipas pendingin", eff: "jumlah pembeli pada siang hari",
      ok: "Pada periode yang sama, toko tersebut juga memberikan diskon besar khusus pada siang hari, dan diskon diketahui meningkatkan jumlah pembeli pada siang hari.",
    },
    {
      ctx: "Kurir yang memakai aplikasi rute baru menyelesaikan lebih banyak pengiriman per hari. Manajer menganggap aplikasi rute membuat kurir bekerja lebih efisien.",
      unit: "kelompok kurir", cause: "pemakaian aplikasi rute baru", eff: "jumlah pengiriman per hari",
      ok: "Pada periode yang sama, kelompok kurir tersebut juga menerima bonus tambahan per pengiriman, dan bonus diketahui meningkatkan jumlah pengiriman per hari.",
    },
    {
      ctx: "Siswa yang mengikuti jam belajar tambahan di sekolah memperoleh nilai lebih tinggi. Guru menganggap jam belajar tambahan meningkatkan nilai siswa.",
      unit: "kelompok siswa", cause: "jam belajar tambahan", eff: "nilai siswa",
      ok: "Pada periode yang sama, siswa yang mengikuti jam belajar tambahan juga mengikuti bimbingan belajar sore berbayar, dan bimbingan tersebut diketahui meningkatkan nilai siswa.",
    },
  ];
  const AMBIL_PENYEBAB = tas(PENYEBAB_LAIN);

  function buktiPelemahPenyebabLain() {
    const a = AMBIL_PENYEBAB();
    const pr = pack(a.ok, [
      "Semua " + a.unit + " mencatat " + a.eff + " dengan prosedur yang sama.",
      "Data " + a.eff + " tersedia untuk periode sebelum dan sesudah " + a.cause + ".",
      "Sebagian " + a.unit + " menyesuaikan jadwal pelaksanaan " + a.cause + " selama pengamatan.",
      "Pelaksanaan " + a.cause + " berlangsung selama periode pengamatan di " + a.unit + ".",
    ], 5);
    return {
      q: a.ctx + " Keterangan manakah yang jika benar paling MEMPERLEMAH pendapat tersebut?",
      opts: pr.opts, ans: pr.ans,
      exp: "Melemahnya atribusi terjadi bila ada penyebab lain yang ikut bekerja pada kelompok yang sama. " + a.ok + " Karena perubahan dapat disebabkan faktor lain itu, kesimpulan bahwa " + a.cause + " penyebab utamanya menjadi lemah. Opsi lain hanya menjelaskan prosedur pencatatan, ketersediaan data, atau pelaksanaan.",
    };
  }

  // ===== 6) Deret spiral angka (pola PDF TIU #24) =====
  const SPIRAL_POS = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1], [2, 0], [1, 0], [1, 1]];
  function deretSpiral() {
    const d = pick([3, 4, 5, 6, 7]);
    const start = R(5, 18);
    const seq = SPIRAL_POS.map((_, i) => start + i * d);
    const hole = pick([0, 1, 2, 3, 4, 5, 6, 7]);
    const grid = [0, 1, 2].map((r) => [0, 1, 2].map((c) => {
      const idx = SPIRAL_POS.findIndex((p) => p[0] === r && p[1] === c);
      return idx === hole ? "?" : String(seq[idx]);
    }));
    const rows = grid.map((r) => "| " + r.join(" | ") + " |");
    const val = seq[hole];
    const wrongs = [val + d, val - d, val + 2 * d, val - 2 * d, val + 1, val - 1, val + 3 * d, val - 3 * d]
      .filter((v) => v > 0 && v !== val).map(String);
    const ok = String(val);
    const pr = pack(ok, wrongs, 5);
    const seqTeks = seq.map((v, i) => (i === hole ? "?" : String(v))).join(", ");
    return {
      q: "Perhatikan susunan angka berikut. Angka dibaca mengikuti spiral searah jarum jam dari kiri atas menuju pusat.\n\n" + rows.join("\n") + "\n\nNilai yang tepat untuk sel \"?\" adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Urutan spiral searah jarum jam dari kiri atas: " + seqTeks + ". Setiap langkah bertambah " + d + " (pola tetap). Jadi sel \"?\" = " + val + ".",
    };
  }

  // ===== 7) Tabel relasi Urutan-Nilai linear (pola PDF TIU #26-27) =====
  function deretRelasi() {
    const m = pick([-4, -3, -2, 2, 3, 4, 5]);
    const cand = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    const us = shuffle(cand.slice()).slice(0, 7).sort((x, y) => x - y);
    const b = m > 0 ? R(10, 45) : R(Math.abs(m) * us[6] + 5, Math.abs(m) * us[6] + 45);
    const hole = R(1, 5);
    const u0 = us[hole];
    const val = m * u0 + b;
    const rows = us.map((u) => "| " + u + " | " + (u === u0 ? "x" : String(m * u + b)) + " |");
    const wrongRaw = [val + 1, val - 1, val + 2, val - 2, val + Math.abs(m), val - Math.abs(m), val + m, val - m, val + 5, val - 5];
    const wrongs = wrongRaw.filter((v, i) => v > 0 && v !== val && wrongRaw.indexOf(v) === i).map(String);
    const pr = pack(String(val), wrongs, 5);
    const known = us.filter((u) => u !== u0);
    const u1 = known[0], u2 = known[1];
    const y1 = m * u1 + b, y2 = m * u2 + b;
    return {
      q: "Tabel berikut menunjukkan pasangan Urutan (u) dan Nilai (y) yang mengikuti pola linear.\n\n| Urutan (u) | Nilai (y) |\n| --- | --- |\n" + rows.join("\n") + "\n\nBerapakah nilai x?",
      opts: pr.opts, ans: pr.ans,
      exp: "Bandingkan perubahan nilai dengan perubahan urutan: (" + y2 + " − " + y1 + ") ÷ (" + u2 + " − " + u1 + ") = " + m + ", jadi kemiringannya " + m + ". Konstanta b = " + y1 + " − (" + m + " × " + u1 + ") = " + b + ", sehingga y = " + m + "u + " + b + ". Untuk u = " + u0 + ": x = " + m + "(" + u0 + ") + " + b + " = " + val + ".",
    };
  }

  // ===== 8) Tabel data + kombinasi pernyataan benar (pola PDF TIU #21) =====
  function tabelPernyataan() {
    const kegiatan = ["Bank sampah", "Kebun warga", "Daur ulang", "Kerajinan"];
    const cols = ["RW 01", "RW 02", "RW 03"];
    let data, tot, rowTot, truth, stmts;
    const label = (arr) => arr.length === 1 ? String(arr[0]) : (arr.length === 2 ? arr[0] + " dan " + arr[1] : arr.slice(0, -1).join(", ") + ", dan " + arr[arr.length - 1]);
    for (;;) {
      data = kegiatan.map(() => {
        let row;
        do { row = cols.map(() => R(6, 22)); } while (new Set(row).size < 3);
        return row;
      });
      tot = cols.map((_, c) => data.reduce((s, row) => s + row[c], 0));
      rowTot = data.map((row) => row.reduce((s, v) => s + v, 0));
      const r1 = R(0, 3), r2 = R(0, 3);
      const cA = R(0, 2);
      const cB = pick([0, 1, 2].filter((c) => c !== cA));
      const cC = pick([0, 1, 2].filter((c) => c !== cA && c !== cB));
      const t1 = Math.random() < 0.5;
      const v1 = t1 ? rowTot[r1] : rowTot[r1] + pick([-3, -2, -1, 1, 2, 3]);
      const maxCol = [0, 1, 2].reduce((best, c) => (data[r2][c] > data[r2][best] ? c : best), 0);
      const t2 = Math.random() < 0.5;
      const cMax = t2 ? maxCol : pick([0, 1, 2].filter((c) => c !== maxCol));
      const t3 = Math.random() < 0.5;
      const diff = Math.abs(tot[cB] - tot[cC]);
      const v3 = t3 ? diff : diff + pick([1, 2, 3]);
      const t4 = Math.random() < 0.5;
      const sumAll = tot[0] + tot[1] + tot[2];
      const v4 = t4 ? sumAll : sumAll + pick([1, 2, 3, 4, 5]);
      stmts = [
        "Jumlah peserta " + kegiatan[r1] + " dari ketiga RW adalah " + v1 + " orang.",
        cols[cMax] + " memiliki peserta " + kegiatan[r2] + " terbanyak.",
        "Selisih total peserta " + cols[cB] + " dan " + cols[cC] + " adalah " + v3 + " orang.",
        "Total seluruh peserta ketiga RW adalah " + v4 + " orang.",
      ];
      truth = [t1, t2, t3, t4];
      const jml = truth.filter(Boolean).length;
      if (jml >= 1 && jml <= 3) break;
    }
    const benar = truth.map((t, i) => (t ? i + 1 : 0)).filter((x) => x);
    const semuaNonKosong = [];
    for (let mask = 1; mask < 16; mask++) {
      const set = [];
      for (let i = 0; i < 4; i++) if (mask & (1 << i)) set.push(i + 1);
      semuaNonKosong.push(set);
    }
    const kunciSet = benar.join(",");
    const lain = shuffle(semuaNonKosong.filter((s) => s.join(",") !== kunciSet));
    const optsLabel = shuffle([benar].concat(lain.slice(0, 4)).map(label));
    const okLabel = label(benar);
    const rows = data.map((row, i) => "| " + kegiatan[i] + " | " + row.join(" | ") + " |");
    return {
      q: "Perhatikan tabel jumlah peserta kegiatan lingkungan di tiga RW berikut. Setiap peserta hanya terdaftar pada satu kegiatan.\n\n| Kegiatan | RW 01 | RW 02 | RW 03 |\n| --- | --- | --- | --- |\n" + rows.join("\n") + "\n\nPernyataan:\n(1) " + stmts[0] + "\n(2) " + stmts[1] + "\n(3) " + stmts[2] + "\n(4) " + stmts[3] + "\n\nKombinasi yang memuat seluruh pernyataan benar adalah ....",
      opts: optsLabel, ans: optsLabel.indexOf(okLabel),
      exp: "Hitung jumlah dan bandingkan data pada tabel. Pernyataan yang benar: " + benar.join(", ") + ". Jadi kombinasinya: " + okLabel + ".",
    };
  }

  // ===== 9) Pasangan operasi dengan hasil sama (pola PDF TIU #12-13) =====
  function operasiSama() {
    const kali = Math.random() < 0.5;
    const ks = [25, 30, 35, 40, 45];
    const dens = [25, 28, 30, 35, 36, 39, 42, 45, 54, 63];
    const rats = [24, 28, 30, 32, 35, 36, 40, 42, 45, 48, 50];
    if (kali) {
      const buat = (sama) => {
        for (let coba = 0; coba < 200; coba++) {
          const a = R(22, 48), c = R(22, 56), k = pick(ks);
          let b = c * k, d = a * k;
          if (!sama) {
            const delta = pick([5, 10, 15, 20, 25, 30]);
            if (Math.random() < 0.5) b += delta; else d += delta;
          }
          if ((a * b === c * d) === sama) {
            return { teks: a + " × " + b + " sama dengan " + c + " × " + d, a: a, b: b, c: c, d: d, sama: sama };
          }
        }
        if (sama) return { teks: "32 × 1470 sama dengan 42 × 1120", a: 32, b: 1470, c: 42, d: 1120, sama: true };
        return { teks: "32 × 1470 sama dengan 42 × 1130", a: 32, b: 1470, c: 42, d: 1130, sama: false };
      };
      const benar = buat(true);
      const salah = [];
      const teksPakai = new Set([benar.teks]);
      let guard = 0;
      while (salah.length < 4 && guard < 500) {
        guard++;
        const w = buat(false);
        if (w.a * w.b !== w.c * w.d && !teksPakai.has(w.teks)) { teksPakai.add(w.teks); salah.push(w); }
      }
      const pr = pack(benar.teks, salah.map((x) => x.teks), 5);
      return {
        q: "Pengelola gudang menyusun lima rencana pengemasan. Jumlah barang pada setiap rencana dihitung dari banyaknya paket dikalikan isi setiap paket. Pasangan rencana yang memuat jumlah barang sama adalah ...",
        opts: pr.opts, ans: pr.ans,
        exp: "Hitung hasil kedua ruas: " + benar.a + " × " + benar.b + " = " + (benar.a * benar.b) + " dan " + benar.c + " × " + benar.d + " = " + (benar.c * benar.d) + ", keduanya sama. Pasangan lain menghasilkan nilai berbeda. Tips: coret nol di akhir secara berpasangan di kedua ruas lalu periksa angka terakhir hasil perkalian.",
      };
    }
    const buat = (sama) => {
      for (let coba = 0; coba < 200; coba++) {
        const r = pick(rats), r2 = sama ? r : pick(rats.filter((x) => x !== r));
        const d1 = pick(dens);
        const d2 = pick(dens.filter((x) => x !== d1));
        const A = r * d1, B = r2 * d2;
        if (((A / d1) === (B / d2)) === sama) {
          return { teks: A + " ÷ " + d1 + " sama dengan " + B + " ÷ " + d2, A: A, d1: d1, B: B, d2: d2 };
        }
      }
      if (sama) return { teks: "1800 ÷ 45 sama dengan 1200 ÷ 30", A: 1800, d1: 45, B: 1200, d2: 30 };
      return { teks: "2430 ÷ 35 sama dengan 1680 ÷ 25", A: 2430, d1: 35, B: 1680, d2: 25 };
    };
    const benar = buat(true);
    const salah = [];
    const teksPakai = new Set([benar.teks]);
    let guard = 0;
    while (salah.length < 4 && guard < 500) {
      guard++;
      const w = buat(false);
      if ((w.A / w.d1) !== (w.B / w.d2) && !teksPakai.has(w.teks)) { teksPakai.add(w.teks); salah.push(w); }
    }
    const pr = pack(benar.teks, salah.map((x) => x.teks), 5);
    return {
      q: "Perhatikan lima pasangan operasi berikut. Pasangan operasi yang kedua hasil pembagiannya bernilai sama adalah ...",
      opts: pr.opts, ans: pr.ans,
      exp: "Hitung hasil bagi atau gunakan perkalian silang. " + benar.A + " ÷ " + benar.d1 + " = " + (benar.A / benar.d1) + " dan " + benar.B + " ÷ " + benar.d2 + " = " + (benar.B / benar.d2) + ", keduanya sama. Pasangan lain hasilnya berbeda.",
    };
  }

  // ===== pendaftaran pool TIU (dipakai komposisi-tiu.js) =====
  const POOL = (window.SKD_TIU_POOL = window.SKD_TIU_POOL || {});
  const reg = (k, fns) => { POOL[k] = (POOL[k] || []).concat(fns); };
  reg("silogisme", [silogismeEkuivalensi, silogismeMulti]);
  reg("induktif", [buktiPenguatMekanisme, buktiPenguatDosis, buktiPenguatKalibrasi, buktiPelemahPrasyarat, buktiPelemahPenyebabLain, buktiPelemahMekanisme]);
  reg("analitis", [analitisJadwal]);
  reg("berhitung", [aljabarLinear, operasiSama]);
  reg("deret", [deretTabel, deretSpiral, deretRelasi, penalaranInduktif, induktifRumus, induktifGeometri, induktifSisa]);
  reg("kuantitatif", [tabelPernyataan]);
  reg("cerita", [peluangBola, optimasiBiaya]);

  // ===== Pemasangan: 45% tipe baru (roadmap 2026) + 55% campuran sebelumnya =====
  const NEW_FNS = [silogismeEkuivalensi, silogismeMulti, buktiPenguatMekanisme, buktiPenguatDosis, buktiPenguatKalibrasi, buktiPelemahPrasyarat, buktiPelemahPenyebabLain, buktiPelemahMekanisme, analitisJadwal, aljabarLinear, operasiSama, deretTabel, deretSpiral, deretRelasi, tabelPernyataan, peluangBola, optimasiBiaya];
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
