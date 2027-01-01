// generator.js — bank soal TIU hitungan yang dibuat baru setiap sesi.
// Semua fungsi mengembalikan { q, opts:[5 teks], ans: indeks, exp }.
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const rp = (n) => "Rp" + n.toLocaleString("id-ID");
  const num = (n) => Number(n).toLocaleString("id-ID");

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // correct: teks jawaban benar, wrongs: kandidat pengecoh (sudah diformat)
  function pack(correct, wrongs) {
    const seen = new Set([correct]);
    const opts = [correct];
    for (const w of wrongs) {
      if (opts.length >= 5) break;
      if (seen.has(w)) continue;
      seen.add(w);
      opts.push(w);
    }
    let n = 1;
    while (opts.length < 5) opts.push(String(n++)); // jaring pengaman
    const shuffled = shuffle(opts);
    return { opts: shuffled, ans: shuffled.indexOf(correct) };
  }

  // 1. Barisan aritmetika
  function aritmetika() {
    const a = R(3, 18), d = R(2, 9);
    const t = [0, 1, 2, 3, 4].map((i) => a + i * d);
    const next = a + 5 * d;
    const p = pack(num(next), [next + d, next - d, next + 1, next - 1, next + 2, next - 2, next + d + 1, next - d - 1].map(num));
    return {
      q: `Perhatikan barisan berikut: ${t.map(num).join(", ")}, .... Bilangan berikutnya adalah ...`,
      opts: p.opts, ans: p.ans,
      exp: `Selisih setiap suku tetap ${d}. Suku berikutnya = ${num(t[4])} + ${d} = ${num(next)}.`,
    };
  }

  // 2. Barisan dengan selisih bertingkat
  function bertingkat() {
    const a = R(2, 12), d = R(2, 5), step = R(2, 4);
    const terms = [a];
    let cur = a, diff = d;
    for (let i = 0; i < 4; i++) { cur += diff; terms.push(cur); diff += step; }
    const next = cur + diff;
    const p = pack(num(next), [next - diff + 1, next + step, next - step, next + diff, next - 1].map(num));
    return {
      q: `Perhatikan barisan berikut: ${terms.map(num).join(", ")}, .... Bilangan berikutnya adalah ...`,
      opts: p.opts, ans: p.ans,
      exp: `Selisih antarsuku naik ${step} setiap langkah (${d}, ${d + step}, ${d + 2 * step}, ...). Selisih terakhir ${diff}, jadi suku berikutnya = ${num(cur)} + ${diff} = ${num(next)}.`,
    };
  }

  // 3. Barisan kelipatan
  function kelipatan() {
    const a = R(2, 7);
    const t = [a, a * 2 - 1, (a * 2 - 1) * 2 - 1, ((a * 2 - 1) * 2 - 1) * 2 - 1];
    const next = t[3] * 2 - 1;
    const p = pack(num(next), [t[3] * 2, next + 1, next - 2, t[3] * 3, next + 3].map(num));
    return {
      q: `Perhatikan barisan berikut: ${t.map(num).join(", ")}, .... Bilangan berikutnya adalah ...`,
      opts: p.opts, ans: p.ans,
      exp: `Polanya setiap suku dikali 2 lalu dikurangi 1: ${num(t[3])} × 2 − 1 = ${num(next)}.`,
    };
  }

  // 4. Diskon bertingkat
  function diskon() {
    const H = R(2, 12) * 50000;
    const p1 = pick([10, 20, 25, 30]);
    const p2 = pick([10, 20, 25]);
    const after1 = H - (H * p1) / 100;
    const final = after1 - (after1 * p2) / 100;
    const p = pack(rp(final), [
      rp(H - (H * (p1 + p2)) / 100),
      rp(after1),
      rp(final + 5000),
      rp(final - 5000),
      rp(H - (H * p2) / 100),
      rp(final + 10000),
      rp(final - 10000),
    ]);
    return {
      q: `Sebuah barang berharga ${rp(H)} mendapat diskon ${p1}%, kemudian diskon lagi ${p2}% dari harga yang sudah didiskon. Berapa harga yang harus dibayar?`,
      opts: p.opts, ans: p.ans,
      exp: `Setelah diskon pertama: ${rp(H)} − ${p1}% = ${rp(after1)}. Setelah diskon kedua: ${rp(after1)} − ${p2}% = ${rp(final)}. Diskon bertingkat tidak sama dengan menjumlahkan persentasenya.`,
    };
  }

  // 5. Persentase keuntungan
  function untung() {
    const beli = R(4, 15) * 10000;
    const u = pick([10, 15, 20, 25, 30]);
    const jual = beli + (beli * u) / 100;
    const p = pack(u + "%", [u + 5 + "%", u - 5 + "%", u * 2 + "%", Math.round(u / 2) + "%", u + 2 + "%"]);
    return {
      q: `Seorang pedagang membeli barang seharga ${rp(beli)} dan menjualnya seharga ${rp(jual)}. Berapa persen keuntungannya?`,
      opts: p.opts, ans: p.ans,
      exp: `Untung = ${rp(jual)} − ${rp(beli)} = ${rp(jual - beli)}. Persentase untung = ${rp(jual - beli)} ÷ ${rp(beli)} × 100% = ${u}%.`,
    };
  }

  // 6. Perbandingan berbalik nilai
  function berbalik() {
    const k = pick([2, 3]);
    const p1 = R(4, 12);
    const h1 = k * R(3, 8);
    const h2 = h1 / k;
    const p2 = p1 * k;
    const p = pack(num(h2) + " hari", [
      num(h1 * k) + " hari", num(h1 + k) + " hari", num(h1 - k) + " hari",
      num(h2 + 1) + " hari", num(h2 - 1) + " hari",
    ]);
    return {
      q: `Suatu pekerjaan selesai dalam ${h1} hari oleh ${p1} pekerja. Jika dikerjakan ${p2} pekerja dengan kecepatan kerja sama, berapa hari pekerjaan itu selesai?`,
      opts: p.opts, ans: p.ans,
      exp: `Total beban kerja = ${p1} × ${h1} hari-orang. Dengan ${p2} pekerja: (${p1} × ${h1}) ÷ ${p2} = ${h2} hari. Semakin banyak pekerja, semakin sedikit hari (perbandingan berbalik nilai).`,
    };
  }

  // 7. Kecepatan berpapasan
  function berpapasan() {
    const v1 = R(8, 16) * 5, v2 = R(8, 16) * 5;
    const jam = R(3, 5);
    const jarak = (v1 + v2) * jam;
    const p = pack(jam + " jam", [
      jam + 1 + " jam", jam - 1 + " jam", jam + 2 + " jam",
      jam - 2 + " jam", (jam * 2) + " jam",
    ]);
    return {
      q: `Kota A dan B berjarak ${num(jarak)} km. Kendaraan pertama berangkat dari A dengan kecepatan ${v1} km/jam, kendaraan kedua berangkat bersamaan dari B dengan kecepatan ${v2} km/jam menuju A. Berapa jam kemudian keduanya berpapasan?`,
      opts: p.opts, ans: p.ans,
      exp: `Kecepatan mendekat = ${v1} + ${v2} = ${v1 + v2} km/jam. Waktu berpapasan = ${num(jarak)} ÷ ${v1 + v2} = ${jam} jam.`,
    };
  }

  // 8. Umur
  function umur() {
    let B, n, m, k, A;
    for (let i = 0; i < 200; i++) {
      B = R(5, 25); n = R(2, 12); m = R(2, 5);
      const num2 = m * (B + n) - n;
      if (num2 > 0 && num2 % B === 0 && num2 / B >= 2 && num2 / B > m) {
        k = num2 / B; A = num2;
        break;
      }
    }
    if (!k) { B = 10; n = 10; m = 2; k = 3; A = 30; }
    const p = pack(num(B) + " tahun", [
      num(B + 2) + " tahun", num(B - 2) + " tahun", num(n) + " tahun",
      num(A) + " tahun", num(B + 5) + " tahun",
    ]);
    return {
      q: `Umur A sekarang ${k} kali umur B. ${n} tahun mendatang umur A menjadi ${m} kali umur B. Berapa umur B sekarang?`,
      opts: p.opts, ans: p.ans,
      exp: `Misal umur B = b, maka umur A = ${k}b. Persamaan: ${k}b + ${n} = ${m}(b + ${n}) → ${k}b + ${n} = ${m}b + ${m * n} → ${k - m}b = ${m * n - n} → b = ${B}. Jenis soal ini paling cepat dikerjakan dengan menguji pilihan jawaban.`,
    };
  }

  // 9. Pecahan dari suatu bilangan
  function pecahan() {
    const a = R(1, 4), b = R(a + 1, 7);
    const c = a * R(3, 12);
    const answer = (c * b) / a;
    const p = pack(num(answer), [answer + b, answer - b, answer + a, answer * 2, answer - 1].map(num));
    return {
      q: `Jika ${a}/${b} dari suatu bilangan adalah ${c}, berapa bilangan tersebut?`,
      opts: p.opts, ans: p.ans,
      exp: `Bilangan itu = ${c} ÷ (${a}/${b}) = ${c} × ${b}/${a} = ${num(answer)}.`,
    };
  }

  // 10. Barisan selang-seling
  function selangSeling() {
    const a = R(2, 9), d1 = R(2, 5), d2 = R(2, 6);
    const terms = [a];
    for (let i = 0; i < 4; i++) terms.push(terms[i] + (i % 2 === 0 ? d1 : d2));
    const next = terms[4] + d1;
    const p = pack(num(next), [next + d1, next - d1, next + d2, next - d2, next + 1, next - 1, next + 2, next - 2].map(num));
    return {
      q: `Perhatikan barisan berikut: ${terms.map(num).join(", ")}, .... Bilangan berikutnya adalah ...`,
      opts: p.opts, ans: p.ans,
      exp: `Barisan ini berselang-seling: suku ganjil ditambah ${d1}, suku genap ditambah ${d2}. Suku ke-6 = ${num(terms[4])} + ${d1} = ${num(next)}.`,
    };
  }

  const TEMPLATES = [aritmetika, bertingkat, kelipatan, diskon, untung, berbalik, berpapasan, umur, pecahan, selangSeling];

  // versi umum pack: jumlah opsi bebas, jawaban selalu ikut
  function packN(correct, wrongs, count) {
    const uniq = [];
    for (const w of wrongs) if (w && w !== correct && !uniq.includes(w)) uniq.push(w);
    const picked = shuffle(uniq).slice(0, count - 1);
    const opts = shuffle([correct, ...picked]);
    return { opts, ans: opts.indexOf(correct) };
  }

  // ===== TIU VERBAL (kisi-kisi TIU: sinonim, antonim, analogi, kata baku) =====
  const SINONIM = [
    ["abadi", "kekal"], ["akurat", "tepat"], ["anggun", "elegan"], ["cemerlang", "gemilang"],
    ["cermat", "teliti"], ["damai", "tenteram"], ["fasih", "lancar"], ["gesit", "cekatan"],
    ["ikhlas", "tulus"], ["kentara", "jelas"], ["lengang", "sepi"], ["mukjizat", "keajaiban"],
    ["mustahil", "tak mungkin"], ["purba", "kuno"], ["resah", "gelisah"], ["sentosa", "damai"],
    ["takzim", "hormat"], ["tamat", "usai"], ["ulet", "gigih"], ["waspada", "siaga"],
  ];
  const ANTONIM = [
    ["akhir", "awal"], ["berani", "takut"], ["basah", "kering"], ["dalam", "dangkal"],
    ["gembira", "sedih"], ["jujur", "bohong"], ["kaya", "miskin"], ["luntur", "awet"],
    ["naik", "turun"], ["panas", "dingin"], ["ramai", "sepi"], ["sombong", "rendah hati"],
    ["sempit", "lebar"], ["telaten", "ceroboh"], ["terang", "gelap"], ["tua", "muda"],
    ["ujung", "pangkal"], ["wajar", "janggal"],
  ];
  const ANALOGI = [
    ["Padi : Beras = Tebu : ...", "gula", ["petani", "sawah", "gudang"], "Padi diolah menjadi beras; tebu diolah menjadi gula (bahan menjadi hasil)."],
    ["Gigi : Mulut = ... : Tangan", "jari", ["cincin", "sarung tangan", "kepalan"], "Gigi bagian dari mulut; jari bagian dari tangan."],
    ["Mata : Melihat = Telinga : ...", "mendengar", ["bicara", "suara", "lidah"], "Mata alat untuk melihat; telinga alat untuk mendengar."],
    ["Jantung : Darah = Kabel : ...", "listrik", ["lampu", "tegangan", "gelap"], "Jantung mengalirkan darah; kabel menghantarkan listrik."],
    ["Nelayan : Perahu = Petani : ...", "cangkul", ["sawah", "padi", "gudang"], "Nelayan bekerja dengan perahu; petani bekerja dengan cangkul."],
    ["Gula : Manis = Cuka : ...", "asam", ["cair", "bau", "botol"], "Gula berciri manis; cuka berciri asam."],
    ["Pelangi : Warna = Musik : ...", "nada", ["gitar", "lirik", "piano"], "Pelangi tersusun dari warna; musik tersusun dari nada."],
    ["Sapi : Hewan = Rumput : ...", "tumbuhan", ["nasi", "batu", "awan"], "Sapi termasuk hewan; rumput termasuk tumbuhan."],
    ["Jam : Waktu = Timbangan : ...", "berat", ["gram", "seimbang", "timbunan"], "Jam alat pengukur waktu; timbangan alat pengukur berat."],
    ["Pelukis : Kanvas = Penulis : ...", "kertas", ["puisi", "meja", "tinta"], "Pelukis berkarya di atas kanvas; penulis berkarya di atas kertas."],
  ];
  const BAKU = [
    ["praktik", "praktek"], ["analisis", "analisa"], ["karier", "karir"], ["izin", "ijin"],
    ["apotek", "apotik"], ["risiko", "resiko"], ["provinsi", "propinsi"], ["objek", "obyek"],
    ["teknologi", "tehnologi"], ["aktivitas", "aktifitas"], ["esai", "essai"], ["manajemen", "menajemen"],
    ["kualitas", "kwalitas"], ["hipotesis", "hipotesa"],
  ];

  function soalVokab(pairs, label) {
    const [kata, pasangan] = pick(pairs);
    const others = pairs.filter((x) => x[1] !== pasangan).map((x) => x[1]);
    const p = packN(pasangan, others, 5);
    return {
      q: label + ' dari kata "' + kata + '" adalah ...',
      opts: p.opts, ans: p.ans,
      exp: label === "Sinonim"
        ? 'Sinonim "' + kata + '" adalah "' + pasangan + '".'
        : 'Antonim "' + kata + '" adalah "' + pasangan + '".',
    };
  }
  function soalAnalogiRaw() {
    const s = pick(ANALOGI);
    const p = packN(s[1], s[2], 5);
    return { q: s[0], opts: p.opts, ans: p.ans, exp: s[3] };
  }
  function soalBakuRaw() {
    const pair = pick(BAKU);
    const others = BAKU.filter((b) => b[0] !== pair[0]).map((b) => b[1]);
    const p = packN(pair[0], others, 5);
    return {
      q: "Manakah penulisan yang sesuai kaidah kata baku?",
      opts: p.opts, ans: p.ans,
      exp: 'Bentuk baku adalah "' + pair[0] + '" (bukan "' + pair[1] + '"), sesuai KBBI dan EYD.',
    };
  }
  const VERBAL_FNS = [
    () => soalVokab(SINONIM, "Sinonim"),
    () => soalVokab(ANTONIM, "Antonim"),
    soalAnalogiRaw,
    soalBakuRaw,
  ];

  // ===== TKP: template situasi ASN (pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, anti-radikalisme) =====
  const NAMA = ["Bu Ratna", "Pak Heru", "Sinta", "Dewi", "Rian", "Nia", "Bu Wulan", "Pak Joko", "Lina", "Yoga"];

  // ranked[0] = sikap paling tepat (bobot 5) sampai ranked[4] paling kurang tepat (bobot 1)
  function weightPack(ranked) {
    const weights = [5, 4, 3, 2, 1];
    return shuffle(ranked.map((t, i) => ({ t, w: weights[i] })));
  }
  function tkpRaw(q, ranked, exp) {
    return { q, opts: weightPack(ranked), exp, id: "tkpgen-" + Math.random().toString(36).slice(2, 9) };
  }

  const TKP_TEMPLATES = [
    () => { const n1 = pick(NAMA);
      return tkpRaw(`Pada jam layanan sibuk di loket pelayanan, ${n1} menemukan sistem aplikasi layanan mati total sementara antrean warga masih banyak. Sebagai petugas, sikap yang paling tepat adalah ...`,
      ["Menginformasikan kondisi kepada antrean, menghubungi ICT/pimpinan lalu mencari jalan layanan alternatif",
       "Melanjutkan pelayanan secara manual dan mencatatnya agar bisa dimasukkan ke sistem nanti",
       "Menunggu sistem pulih sambil mengerjakan pekerjaan lain di dalam ruangan",
       "Meminta warga datang besok karena sistem sedang tidak bisa dipakai",
       "Biarkan warga menunggu tanpa penjelasan apa pun agar tidak banyak pertanyaan"],
      "Kunci: transparan, komunikatif, dan proaktif mencari solusi — inti pelayanan publik."); },
    () => { const n1 = pick(NAMA);
      return tkpRaw(`${n1} datang 10 menit sebelum jam tutup dengan kebutuhan yang mendesak (surat keterangan untuk keperluan jenazah). Sikap kamu ...`,
      ["Melayani hingga selesai karena kebutuhan mendesak dan memenuhi kewajiban pelayanan",
       "Menerima berkas lalu mengabari warga untuk mengambil besok pagi",
       "Menolak secara sopan karena sudah melewati jam efektif layanan",
       "Memarahi warga karena datang pada jam mepet",
       "Menutup loket lebih awal agar dapat pulang tepat waktu"],
      "Ciri pelayanan baik: menyesuaikan diri terhadap kebutuhan mendesak warga, bukan sebaliknya."); },
    () => { const n1 = pick(NAMA);
      return tkpRaw(`Saat menyerahkan berkas, ${n1} diam-diam memberikan amplop berisi uang dan meminta urusannya dipercepat melampaui antrean. Tindakan kamu ...`,
      ["Menolak dengan sopan dan menegaskan layanan tetap sesuai urutan yang adil bagi semua",
       "Tidak menerima amplop, tetapi tetap diam-diam mempercepat berkas yang bersangkutan",
       "Mengembalikan amplop tanpa penjelasan apa pun supaya tidak canggung",
       "Menerima, kemudian menyerahkan isinya ke kas dan tetap tidak mempercepat",
       "Menerima dan mempercepat karena warga yang meminta"],
      "Integritas: menolak gratifikasi DAN tetap adil. Percepatan tanpa hak pun harus ditolak."); },
    () => { const n1 = pick(NAMA);
      return tkpRaw(`Dalam ${n1 === "Pak Joko" ? "proyek" : "tugas"} lintas unit, rekan dari unit lain sangat lambat merespons permintaan data sehingga progres tim terancam. Sikap kamu ...`,
      ["Mengajak bicara/rapat singkat untuk menyepakati jadwal serta titik kontrol progres bersama",
       "Menunggu sampai rekan sibuknya selesai tanpa memberi kabar apa pun",
       "Langsung melapor ke pimpinan tanpa upaya berkoordinasi terlebih dulu",
       "Mengerjakan sendiri bagian rekan supaya tugas cepat selesai",
       "Mengeluh soal rekan di grup kerja agar ia merasa malu"],
      "Jejaring kerja: membangun dialog dan kesepakatan cara kerja sebelum melapor atau menyerahkan diri bekerja sendiri."); },
    () => { const n1 = pick(NAMA);
      return tkpRaw(`Kamu dipercaya menjadi koordinator tugas lintas bagian walaupun bukan pejabat tertinggi. Beberapa anggota berpengalaman cenderung tidak mematuhi arahanmu. Sikap kamu ...`,
      ["Mengakui keahlian setiap anggota, membagi peran sesuai keahlian, dan membangun komunikasi yang saling menghargai",
       "Meminta setiap keputusan disetujui pimpinan supaya anggota tidak berani melawan",
       "Mengerjakan sendiri bagian yang paling sulit agar rapat tidak buntu",
       "Menghindari konfrontasi dan membiarkan anggota mengerjakan sesuka mereka",
       "Mengingatkan bahwa kamu koordinator dan wajib dituruti"],
      "Kepemimpinan jejaring berbasis kepercayaan, pembagian peran yang tepat, dan komunikasi dua arah."); },
    () => {
      return tkpRaw("Di rumah kantor yang ditempati bersama pegawai lintas daerah, salah satu rekan rutin berbuka/beristirahat dengan kebiasaan adat yang berbeda dan terasa asing bagi kebanyakan anggota. Sikap kamu ...",
      ["Menghargai kebiasaan tersebut dan mengajak anggota lain memahami perbedaan sebagai kekayaan budaya",
       "Mengizinkan asalkan tidak tampak di depan anggota lain",
       "Meminta rekan menyimpan kebiasaan itu di luar rumah kantor",
       "Membiarkan anggota lain berkomentar negatif tentang kebiasaan itu",
       "Menegur rekan karena menjadikan kantor tidak nyaman"],
      "Sosial budaya: menghormati keberagaman dan menjaga keharmonisan tanpa menghakimi."); },
    () => { const n1 = pick(NAMA);
      return tkpRaw(`Tugas survei ke ${n1} berupa pendataan di desa adat muncul di hari yang sama dengan upacara adat besar sehingga banyak warga tidak bisa ditemui. Sikap kamu ...`,
      ["Menyesuaikan jadwal menghormati kegiatan adat sambil menyusun strategi agar target pendataan tetap tercapai",
       "Menunda seluruh pekerjaan sampai upacara selesai tanpa rencana pengejaran target",
       "Memaksa warga meninggalkan upacara supaya bisa didata hari itu juga",
       "Melapor ke pimpinan bahwa tugas tidak dapat dilakukan karena warga tidak menghargai program",
       "Mengisi sendiri data yang belum didapat agar target terlihat tercapai"],
      "Menghormati budaya lokal dan tetap profesional mengelola target: keduanya penting, bukan pilih salah satu."); },
    () => { const n1 = pick(NAMA);
      return tkpRaw(`Instansi menerapkan aplikasi layanan baru. ${n1}, warga lanjut usia, kebingungan dan hampir meninggalkan loket karena tidak terbiasa memakai telepon pintar. Sikap kamu ...`,
      ["Membimbing dengan sabar langkah demi langkah dan menawarkan buku panduan bergambar",
       "Menyuruh warga menanyakan pada kalangan yang lebih paham teknologi",
       "Menolak melayani karena fitur sudah dijelaskan di pengumuman",
       "Menerima pengaduan, lalu memberikan form manual tanpa tindak lanjut apa pun",
       "Menjauhi warga agar tidak bertanya lebih banyak"],
      "TIK + pelayanan: teknologi harus ramah/gak eksklusif — bantu warga menjembatani kesenjangan digital."); },
    () => {
      return tkpRaw("Komputer kerjamu mengalami kerusakan dan sebagian data kerja tidak terbaca. Kamu pernah disarankan membuat cadangan rutin tetapi belum melakukannya. Sikap yang paling bertanggung jawab adalah ...",
      ["Mengusahakan pemulihan data, mengatur ulang sistem cadangan otomatis, dan melaporkan insiden agar jadi pelajaran bersama",
       "Mencadangkan data baru mulai hari ini dan membiarkan data lama hilang",
       "Menyalahkan unit ICT karena tidak memberi tahu cara mencadangkan",
       "Merahasiakan kejadian supaya tidak dicap lalai",
       "Menunggu perintah pimpinan sebelum melakukan apa pun"],
      "Tanggung jawab TIK: solutif, transparan, dan pembentukan pencegahan agar tidak terulang."); },
    () => {
      return tkpRaw("Akun media sosial instansi yang kamu tangani ramai dikritik lewat komplain warga mengenai layanan. Beberapa komplain bernada kasar. Sikap kamu ...",
      ["Menjawab dengan santun, mengarahkan ke saluran resmi aduan, lalu menyalurkan pola keluhan ke pimpinan untuk perbaikan",
       "Menghapus komplain yang kasar agar citra instansi tetap baik",
       "Membalas dengan nada tinggi karena warga tidak tahu alur kerja",
       "Membiarkan tanpa respon sampai kejadian mereda",
       "Menutup akun supaya tidak menerima komplain lagi"],
      "Media sosial pelayanan: mendengar, merespons santun, dan mengubah masukan menjadi perbaikan."); },
    () => {
      return tkpRaw("Pimpinan mempercayakan tugas di luar bidang keahlianmu karena kekurangan orang. Sikap kamu ...",
      ["Berterima kasih dipercaya, mempelajari tugas dengan cepat, dan meminta bimbingan seperlunya",
       "Menerima tetapi mengerjakan setengah-setengah karena bukan bidangmu",
       "Menolak dengan alasan tidak memiliki kemampuan",
       "Menerima lalu memindahkan sebagian besar pekerjaan ke rekan lain",
       "Mengerjakan hanya bagian yang mudah dan membiarkan sisanya"],
      "Profesionalisme: mau belajar hal baru — kompetensi bertumbuh lewat tantangan."); },
    () => { const n1 = pick(NAMA);
      return tkpRaw(`${n1}, rekan satu tim, meminta kamu menandatangani daftar hadir untuknya karena ada keperluan keluarga. Sikap kamu ...`,
      ["Menolak dengan sopan dan menyarankan mengajukan izin resmi kepada pimpinan",
       "Menolak permintaannya, tetapi tetap menandai hadir untuknya agar tidak ditanya",
       "Mengabulkan karena seperti itu kebiasaan di ruangan",
       "Mengabulkan dan meminta bayaran kecil",
       "Melaporkannya kepada pimpinan tanpa memberi kesempatan penjelasan"],
      "Disiplin & integritas: absen mewakili orang lain adalah pelanggaran; jalur resminya adalah izin."); },
    () => {
      return tkpRaw("Instansi kamu ditunjuk menjalin kerja sama dengan lembaga mitra untuk program layanan masyarakat. Mitra tersebut pernah kecewa karena komunikasi dengan instansi kamu lambat dan janjinya tidak tertulis. Sikap kamu ...",
      ["Mendengar keberatan mitra, menyepakati peran dan tenggat secara tertulis, lalu menetapkan narahubung tetap",
       "Menjelaskan bahwa kejadian lalu bukan kesalahanmu dan memulai kerja sama dari awal",
       "Menyusun jadwal kerja sama sendiri tanpa perlu membahas keberatan mitra",
       "Menunggu mitra menghubungi lebih dulu karena mereka yang berkepentingan",
       "Melaporkan bahwa mitra sulit diajak kerja sama tanpa berupaya memperbaiki komunikasi"],
      "Jejaring kerja: kepercayaan dibangun dengan mendengar, kesepakatan tertulis, dan komunikasi yang jelas."); },
    () => {
      return tkpRaw("Warga sebuah kampung menolak dipindahkan ke hunian sementara setelah bencana karena menurut adat mereka tanah leluhur tidak boleh ditinggalkan. Padahal lokasi lama rawan longsor. Sikap kamu ...",
      ["Menghormati keyakinan warga, melibatkan tokoh adat, dan mencari solusi yang aman tanpa merendahkan tradisi",
       "Menjelaskan risiko longsor dan tetap membujuk warga agar segera pindah",
       "Meminta pimpinan memerintahkan warga pindah karena alasan keselamatan",
       "Membiarkan warga bertahan karena menghormati adat mereka",
       "Menyebut tradisi warga sebagai penghambat program"],
      "Sosial budaya: solusi masalah publik perlu peka terhadap nilai budaya dan partisipatif."); },
    () => {
      return tkpRaw("Kamu hendak menyusun laporan kinerja yang datanya memuat informasi pribadi warga. Rekan menyarankan memakai aplikasi AI daring agar cepat, cukup mengunggah seluruh berkas ke aplikasi tersebut. Sikap kamu ...",
      ["Memanfaatkan AI untuk menyusun kerangka, tetapi mengolah data pribadi secara aman dan memeriksa ulang hasilnya",
       "Tidak memakai AI sama sekali dan menyusun seluruh laporan secara manual",
       "Mengunggah berkas setelah menghapus nama warga, tanpa memeriksa keamanan aplikasi",
       "Mengunggah seluruh berkas karena aplikasinya populer dan rekan sudah memakainya",
       "Mengunggah data lalu menyalahkan rekan bila terjadi kebocoran"],
      "Profesionalisme: teknologi dimanfaatkan untuk efektivitas dengan tetap menjaga keamanan data pribadi dan akurasi."); },
    () => {
      return tkpRaw("Di grup warga tempat kamu menjadi anggota, tersebar video yang memancing kemarahan terhadap kelompok agama tertentu. Video itu belum jelas sumbernya dan beberapa warga mulai saling menyerang. Sikap kamu ...",
      ["Mengingatkan warga untuk memverifikasi, membagikan klarifikasi dari sumber resmi, dan melaporkan konten provokatif",
       "Mengirim pesan agar berhenti berdebat tanpa memeriksa kebenaran video",
       "Keluar dari grup agar tidak terlibat",
       "Membiarkan karena takut dianggap menghakimi",
       "Ikut membagikan video agar warga lain tahu"],
      "Anti radikalisme: hoaks SARA perlu diverifikasi, diklarifikasi, dan dilaporkan, bukan disebarkan atau dibiarkan."); },
    () => {
      return tkpRaw("Rekan kerja satu ruangan mulai sering menyebut kelompok lain sebagai musuh dan mengajak anggota tim menjauhi rekan yang berbeda keyakinan. Ia juga mengirim konten ajakan bermusuhan di grup kerja. Sikap kamu ...",
      ["Menegurnya secara pribadi dengan santun, menolak ajakan tersebut, dan melaporkan ke atasan bila berlanjut",
       "Tidak ikut ajakannya dan melaporkan konten itu ke atasan tanpa membicarakannya lebih dulu",
       "Mengingatkannya di depan tim agar anggota lain tidak terpengaruh",
       "Mendiamkan karena itu urusan pribadi rekan",
       "Ikut menjauhi rekan yang berbeda keyakinan agar tim tetap kompak"],
      "Anti radikalisme: sikap tegas menolak ajakan intoleran, menegur dengan santun, dan melapor bila mengarah pada radikalisme."); },
    () => {
      return tkpRaw("Kamu mengetahui seorang remaja di lingkunganmu mulai mengagumi konten ajakan kekerasan atas nama kelompok dan menutup diri dari keluarga. Ia belum melakukan tindakan apa pun, tetapi beberapa temannya mulai terpengaruh. Sikap kamu ...",
      ["Mendekatinya dengan empati, melibatkan keluarga dan tokoh setempat, mengarahkannya ke kegiatan positif, serta melapor ke pihak berwenang bila ada indikasi radikalisasi",
       "Mengingatkan keluarganya untuk mengawasi dan melaporkan ke aparat setempat",
       "Membiarkan karena belum ada tindakan yang melanggar hukum",
       "Menjauhinya agar tidak ikut terpengaruh",
       "Menyebarkan identitas remaja di media sosial agar warga waspada"],
      "Anti radikalisme: pencegahan mengutamakan pendekatan persuasif, peran keluarga dan tokoh, kegiatan positif, serta koordinasi dengan pihak berwenang."); },
  ];

  // aspek tiap template (urutan sama dengan TKP_TEMPLATES) agar distribusi aspek seimbang
  const TKP_ASPECT_OF = [
    "pelayanan publik", "pelayanan publik", "pelayanan publik",
    "jejaring kerja", "jejaring kerja",
    "sosial budaya", "sosial budaya",
    "tik", "tik", "tik",
    "profesionalisme", "profesionalisme",
    "jejaring kerja", "sosial budaya", "profesionalisme",
    "anti radikalisme", "anti radikalisme", "anti radikalisme",
  ];

  // ===== pendaftaran pool TIU (dipakai komposisi-tiu.js) =====
  const POOL = (window.SKD_TIU_POOL = window.SKD_TIU_POOL || {});
  POOL.deret = [aritmetika, bertingkat, kelipatan, selangSeling];
  POOL.berhitung = [diskon, untung, pecahan];
  POOL.cerita = [berbalik, berpapasan, umur];

  // buat n soal TKP baru — semua aspek kisi-kisi (6 aspek) dibagi merata
  function generateTKP(n) {
    const aspects = Array.from(new Set(TKP_ASPECT_OF));
    const bags = {};
    TKP_TEMPLATES.forEach((f, i) => {
      const a = TKP_ASPECT_OF[i];
      if (!bags[a]) bags[a] = [];
      bags[a].push(f);
    });
    aspects.forEach((a) => shuffle(bags[a]));
    const order = shuffle(aspects.slice());
    const out = [];
    for (let k = 0; k < n; k++) {
      const a = order[k % order.length];
      if (!bags[a].length) bags[a] = shuffle(TKP_TEMPLATES.filter((_, i) => TKP_ASPECT_OF[i] === a));
      const item = bags[a].pop()();
      item.aspect = a;
      out.push(item);
    }
    return shuffle(out);
  }

  window.SKD_GEN = {
    // n soal TIU baru: numerik + verbal bercampur
    generate(n) {
      const out = [];
      let last = -1;
      for (let i = 0; i < n; i++) {
        if (Math.random() < 0.45) {
          out.push(pick(VERBAL_FNS)());
        } else {
          let idx;
          do { idx = Math.floor(Math.random() * TEMPLATES.length); } while (idx === last && TEMPLATES.length > 1);
          last = idx;
          out.push(TEMPLATES[idx]());
        }
      }
      return out;
    },
    // hanya numerik (dipakai modul kisi.js untuk campuran baru)
    generateNumerik(n) {
      const out = []; let last = -1;
      for (let i = 0; i < n; i++) {
        let idx; do { idx = Math.floor(Math.random() * TEMPLATES.length); } while (idx === last && TEMPLATES.length > 1);
        last = idx; out.push(TEMPLATES[idx]());
      }
      return out;
    },
    generateTKP,
  };
})();
