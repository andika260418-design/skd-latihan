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
    const p = pack(num(next), [next + d, next - d, next + 1, next - 2, next + 2].map(num));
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
    const jam = R(2, 4);
    const jarak = (v1 + v2) * jam;
    const p = pack(jam + " jam", [
      jam + 1 + " jam", jam - 1 + " jam", jam + 2 + " jam",
      Math.max(1, jam - 2) + " jam", (jam * 2) + " jam",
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
    const p = pack(num(next), [next + d2, next - d1, next + 2, next - 2, terms[4] + d2].map(num));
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

  // ===== TWK: pool fakta kisi-kisi resmi (Pancasila, UUD 1945, NKRI, bela negara, integritas, bahasa) =====
  const TWK_FACTS = [
    { s: "Rumusan Pancasila yang sah dan resmi tertulis di dalam ...", ok: "Pembukaan UUD NRI Tahun 1945 alinea keempat", ng: ["Piagam Jakarta", "Pidato Soekarno 1 Juni 1945", "Keputusan MPR Nomor II/MPR/1978"], e: "Rumusan Pancasila yang sah tercantum dalam Pembukaan UUD NRI 1945 alinea keempat, disahkan PPKI pada 18 Agustus 1945." },
    { s: "Lembaga yang pertama kali membahas rancangan dasar negara adalah ...", ok: "BPUPKI", ng: ["PPKI", "KNIP", "Panitia Sembilan"], e: "BPUPKI (Dokuritsu Junbi Cosakai) dibentuk 29 April 1945; sidang pertamanya membahas dasar negara." },
    { s: "BPUPKI diketuai oleh ...", ok: "dr. K.R.T. Radjiman Wedyodiningrat", ng: ["Ir. Soekarno", "Mohammad Hatta", "Mr. Achmad Soebardjo"], e: "BPUPKI dipimpin dr. Radjiman Wedyodiningrat, dengan wakil R.P. Soeroso." },
    { s: "BPUPKI dibentuk pada tanggal ...", ok: "29 April 1945", ng: ["1 Juni 1945", "22 Juni 1945", "17 Agustus 1945"], e: "BPUPKI dibentuk 29 April 1945 oleh pemerintah pendudukan Jepang." },
    { s: "Piagam Jakarta disepakati oleh Panitia Sembilan pada ...", ok: "22 Juni 1945", ng: ["18 Agustus 1945", "1 Juni 1945", "16 Juli 1945"], e: "Piagam Jakarta disusun Panitia Sembilan sebagai rumusan dasar negara pertama, 22 Juni 1945." },
    { s: "PPKI mengesahkan UUD 1945 serta memilih presiden dan wakil presiden pada ...", ok: "18 Agustus 1945", ng: ["17 Agustus 1945", "22 Juni 1945", "29 Agustus 1945"], e: "Sidang PPKI 18 Agustus 1945 mengesahkan UUD 1945 dan memilih Soekarno-Hatta sebagai presiden dan wakil presiden." },
    { s: "Naskah proklamasi diketik oleh ...", ok: "Sayuti Melik", ng: ["Ahmad Soebardjo", "Mohammad Yamin", "Sukarni"], e: "Teks proklamasi hasil rumusan Soekarno, Hatta, dan Achmad Soebardjo diketik Sayuti Melik." },
    { s: "Proklamasi kemerdekaan RI dibacakan di ...", ok: "Jalan Pegangsaan Timur Nomor 56, Jakarta", ng: ["Lapangan Ikada, Jakarta", "Gedung Merdeka, Bandung", "Rengasdengklok"], e: "Proklamasi dibacakan Soekarno dibantu Hatta di Jalan Pegangsaan Timur No. 56 Jakarta, 17 Agustus 1945." },
    { s: "Sila ketiga Pancasila bergambar ...", ok: "pohon beringin", ng: ["rantai", "kepala banteng", "padi dan kapas"], e: "Pohon beringin (tempat berteduh) melambangkan sila ke-3, Persatuan Indonesia." },
    { s: "Lambang sila kelima Pancasila adalah ...", ok: "padi dan kapas", ng: ["kepala banteng", "bintang", "pohon beringin"], e: "Padi dan kapas (pangan dan sandang) melambangkan sila ke-5, Keadilan Sosial." },
    { s: "Rantai pada lambang Pancasila melambangkan ...", ok: "persaudaraan yang kokoh dan sederajat", ng: ["keadilan sosial bagi seluruh rakyat", "musyawarah pengambilan keputusan", "pelindung keagamaan"], e: "Rantai dari cincin segi empat dan bulat melambangkan generasi manusia yang sejenis, sama kuat, dan saling dibutuhkan." },
    { s: "Kepala banteng pada lambang Pancasila melambangkan ...", ok: "musyawarah untuk mufakat", ng: ["kekuasaan yang abadi", "pangan dan sandang", "keberanian menghadapi musuh"], e: "Kepala banteng (sosial) melambangkan sila ke-4, musyawarah-perwakilan yang dipimpin hikmat kebijaksanaan." },
    { s: "Semboyan Bhinneka Tunggal Ika berasal dari kitab ...", ok: "Sutasoma", ng: ["Arjunawiwaha", "Negarakertagama", "Ramayana"], e: "Bhinneka Tunggal Ika ditulis Mpu Tantular dalam Kakawin Sutasoma pada zaman Majapahit." },
    { s: "Peringatan Sumpah Pemuda jatuh setiap ...", ok: "28 Oktober", ng: ["20 Mei", "17 Agustus", "1 Juni"], e: "Sumpah Pemuda diikrarkan pada penutupan Kongres Pemuda II, 28 Oktober 1928." },
    { s: "Kongres Pemuda II yang melahirkan Sumpah Pemuda berlangsung tahun ...", ok: "1928", ng: ["1926", "1930", "1945"], e: "Kongres Pemuda II berlangsung 27-28 Oktober 1928 di Jakarta." },
    { s: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD diatur dalam ...", ok: "Pasal 1 ayat (2)", ng: ["Pasal 27 ayat (1)", "Pasal 30 ayat (1)", "Pasal 33 ayat (2)"], e: "Pasal 1 ayat (2) hasil perubahan UUD: kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar." },
    { s: "Pasal 27 ayat (1) UUD NRI 1945 mengatur tentang ...", ok: "persamaan kedudukan dalam hukum dan pemerintahan", ng: ["hak hidup dan hak mempertahankan kehidupan", "kebebasan memeluk agama", "perekonomian nasional"], e: "Pasal 27 ayat (1): segala warga negara bersamaan kedudukannya dalam hukum dan pemerintahan." },
    { s: "Hak hidup serta hak mempertahankan kehidupan dan penghidupan dijamin dalam Pasal ...", ok: "28A", ng: ["28E", "30", "34"], e: "Pasal 28A: tiap-tiap orang berhak hidup serta berhak mempertahankan kehidupan dan kehidupannya." },
    { s: "Kebebasan memeluk agama dan beribadat menurut agamanya dijamin dalam ...", ok: "Pasal 28E ayat (1)", ng: ["Pasal 27 ayat (2)", "Pasal 30 ayat (2)", "Pasal 31 ayat (3)"], e: "Pasal 28E ayat (1): setiap orang bebas memeluk agama dan beribadat menurut agamanya." },
    { s: "Warga negara berhak dan wajib ikut serta dalam upaya pembela negara diatur dalam ...", ok: "Pasal 27 ayat (3)", ng: ["Pasal 28F ayat (1)", "Pasal 31 ayat (1)", "Pasal 32"], e: "Pasal 27 ayat (3) adalah landasan utama bela negara bagi setiap warga negara." },
    { s: "Cabang produksi yang penting bagi negara dikuasai oleh negara diatur dalam ...", ok: "Pasal 33 ayat (2)", ng: ["Pasal 34 ayat (1)", "Pasal 30 ayat (5)", "Pasal 28H ayat (3)"], e: "Pasal 33 ayat (2): cabang produksi yang penting dan menguasai hajat hidup orang banyak dikuasai oleh negara." },
    { s: "Fakir miskin dan anak terlantar dipelihara oleh negara diatur dalam ...", ok: "Pasal 34 ayat (1)", ng: ["Pasal 33 ayat (1)", "Pasal 30 ayat (1)", "Pasal 28D ayat (3)"], e: "Pasal 34 ayat (1): fakir miskin dan anak terlantar dipelihara oleh negara." },
    { s: "Hak setiap warga negara untuk mendapatkan pendidikan diatur dalam ...", ok: "Pasal 31 ayat (1)", ng: ["Pasal 32", "Pasal 33 ayat (3)", "Pasal 28I ayat (4)"], e: "Pasal 31 ayat (1): setiap warga negara berhak untuk mendapat pendidikan." },
    { s: "Ketentuan bahwa Indonesia adalah negara hukum tercantum dalam ...", ok: "Pasal 1 ayat (3)", ng: ["Pasal 1 ayat (1)", "Pasal 27 ayat (2)", "Pasal 29 ayat (1)"], e: "Pasal 1 ayat (3): negara Indonesia adalah negara hukum." },
    { s: "Bentuk negara Indonesia ditetapkan dalam ...", ok: "Pasal 1 ayat (1): kesatuan yang berbentuk republik", ng: ["Pasal 1 ayat (3): negara hukum", "Pasal 2: MPR", "Pasal 37: amandemen UUD"], e: "Pasal 1 ayat (1): Negara Indonesia ialah kesatuan yang berbentuk republik." },
    { s: "Fungsi DPR menurut Pasal 20A UUD NRI 1945 meliputi ...", ok: "legislasi, anggaran, dan pengawasan", ng: ["eksekusi, legislasi, dan yudikasi", "mengubah dan menetapkan UUD", "memilih presiden dan wakil presiden"], e: "Pasal 20A: DPR memiliki fungsi legislasi, fungsi anggaran, dan fungsi pengawasan." },
    { s: "Masa jabatan Presiden RI menurut UUD NRI 1945 adalah ...", ok: "5 tahun, sesudahnya dapat dipilih kembali hanya untuk satu kali masa jabatan", ng: ["4 tahun dan dapat dipilih kembali tanpa batas", "6 tahun dan tidak dapat dipilih kembali", "7 tahun dan dapat dipilih dua kali"], e: "Pasal 7: presiden dijabat selama 5 tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama, hanya untuk satu kali masa jabatan." },
    { s: "Wawasan Nusantara adalah ...", ok: "cara pandang bangsa Indonesia tentang diri dan lingkungannya sebagai satu kesatuan", ng: ["doktrin militer untuk menguasai wilayah", "ideologi terbuka yang mengikuti zaman", "politik luar negeri yang pasif"], e: "Wawasan Nusantara memandang wilayah Indonesia sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan-keamanan." },
    { s: "Asas politik luar negeri Indonesia adalah ...", ok: "bebas dan aktif", ng: ["berpihak pada blok timur", "netral pasif", "ekspansif"], e: "Politik bebas aktif: tidak memihak blok mana pun dan aktif berusaha menciptakan perdamaian dunia." },
        { s: "Zona Integritas adalah prasyarat untuk meraih predikat ...", ok: "WBK (Wilayah Bebas dari Korupsi)", ng: ["WTP (Wajar Tanpa Pengecualian)", "ISO 9001", "e-Kinerja"], e: "Zona Integritas menuju WBK, dilanjutkan menuju WBBM (Wilayah Birokrasi Bersih dan Melayani)." },
    { s: "Nilai dasar ASN BerAKHLAK terdiri atas ...", ok: "Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif", ng: ["Berorientasi Pelayanan, Amanah, Kreatif, Harmonis, Loyal, Adaptif, Kolaboratif", "Berorientasi Publik, Akuntabel, Kompeten, Harmonis, Loyal, Aktif, Kooperatif", "Berorientasi Pelayanan, Akuntabel, Kompetitif, Harmonis, Loyal, Adaptif, Komunikatif"], e: "BerAKHLAK ditetapkan melalui SE Menteri PANRB Nomor 20 Tahun 2021 sebagai nilai dasar ASN." },
    { s: "Empat pilar kebangsaan Indonesia adalah ...", ok: "Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika", ng: ["Pancasila, UUD 1945, MPR, dan DPD", "Pancasila, GBHN, NKRI, dan Trisakti", "Pancasila, konstitusi, pembangunan, dan demokrasi"], e: "Empat pilar kebangsaan: Pancasila, UUD 1945, Negara Kesatuan RI, dan semboyan Bhinneka Tunggal Ika." },
    { s: "Hari Lahir Pancasila diperingati setiap ...", ok: "1 Juni", ng: ["17 Agustus", "22 Juni", "18 Agustus"], e: "Pada 1 Juni 1945 Ir. Soekarno berpidato menyampaikan konsep dasar negara; 1 Juni diperingati sebagai Hari Lahir Pancasila." },
    { s: "Hari Kesaktian Pancasila diperingati setiap ...", ok: "1 Oktober", ng: ["10 November", "5 Oktober", "22 Juni"], e: "1 Oktober diperingati sebagai Hari Kesaktian Pancasila." },
    { s: "Lambang negara Indonesia adalah ...", ok: "Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika", ng: ["Bendera Merah Putih dengan bintang emas", "Garuda dengan semboyan Tut Wuri Handayani", "Pohon beringin dengan pita Indonesia Raya"], e: "Lambang negara: Garuda Pancasila, memegang pita dengan semboyan Bhinneka Tunggal Ika." },
    { s: "Peristiwa Rengasdengklok dilakukan golongan muda untuk ...", ok: "mengamankan Soekarno-Hatta agar proklamasi tidak lewat jalur PPKI", ng: ["membatalkan perjanjian Kalijati", "merespons ultimatum Sekutu", "mengagalkan perundingan Roem-Royen"], e: "Pada 16 Agustus 1945 golongan muda membawa Soekarno-Hatta ke Rengasdengklok agar proklamasi segera dilakukan tanpa menunggu PPKI." },
    { s: "Konferensi Meja Bundar (KMB) yang mengakui kedaulatan RI berlangsung di ...", ok: "Den Haag, Belanda", ng: ["Jakarta, Indonesia", "Genewa, Swiss", "Kapal Perang Renville"], e: "KMB berlangsung Agustus-Desember 1949 di Den Haag; kedaulatan diakui 27 Desember 1949." },
    { s: "Salah satu wujud bela negara bagi warga sipil adalah ...", ok: "mengikuti pendidikan wajib bela negara", ng: ["diwajibkan masuk dinas militer penuh", "membentuk tentara swasta", "ditugaskan perang ke luar negeri"], e: "Pasal 30 ayat (1): tiap warga negara berhak dan wajib ikut usaha pertahanan dan keamanan; salah satu wujudnya lewat pendidikan bela negara." },
    { s: "Penulisan yang sesuai kaidah kata baku adalah ...", ok: "praktik", ng: ["praktek", "practek", "practice"], e: "Bentuk baku menurut KBBI adalah praktik." },
    { s: "Kata baku dari bentuk 'analisa' adalah ...", ok: "analisis", ng: ["analysis", "analista", "analise"], e: "Kata baku: analisis." },
    { s: "Penulisan baku untuk 'resiko' adalah ...", ok: "risiko", ng: ["risk", "risko", "resikko"], e: "Kata baku: risiko." },
    { s: "Bela negara bertujuan menjaga ...", ok: "kedaulatan negara, keutuhan wilayah, dan keselamatan sebangsa setanah air", ng: ["pangkat dan bintang jasa bagi peserta", "kepentingan negara lain", "monopoli perdagangan senjata"], e: "Bela negara bertujuan menjaga kedaulatan negara, keutuhan wilayah, serta keselamatan sebangsa setanah air." },
  ];

  function buildTWK(f, i) {
    const p = packN(f.ok, f.ng, 4);
    return {
      q: f.s, opts: p.opts, ans: p.ans, exp: f.e,
      id: "twkgen-" + i + "-" + Math.random().toString(36).slice(2, 7),
    };
  }
  function generateTWK(n) {
    const order = shuffle(TWK_FACTS.map((_, i) => i));
    const out = [];
    for (let k = 0; k < n; k++) {
      const idx = order[k % order.length];
      out.push(buildTWK(TWK_FACTS[idx], idx));
    }
    return out;
  }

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
  ];

  // buat n soal TKP baru
  function generateTKP(n) {
    const order = shuffle(TKP_TEMPLATES.map((_, i) => i));
    const out = [];
    for (let k = 0; k < n; k++) out.push(TKP_TEMPLATES[order[k % order.length]]());
    return out;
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
    generateTWK,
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
