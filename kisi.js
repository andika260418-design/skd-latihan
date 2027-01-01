// kisi.js — penyempurnaan generator agar selaras kisi-kisi PDF: TWK HOTS + TIU logika/numerik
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

  // ===== TWK HOTS — kasus → makna / sikap / pasal (gaya soal PDF kisi-kisi) =====
  const TWK_HOTS = [
    { s: "Sebuah perusahaan memperbolehkan karyawannya beribadah sesuai keyakinan masing-masing dan menyediakan ruang ibadah bagi semua agama. Kebijakan itu mencerminkan pengamalan Pancasila terutama sila ...", ok: "ke-1 dan ke-2: menghormati keyakinan sekaligus memanusiakan orang lain", ng: ["ke-3 dan ke-4: mendahulukan persatuan dan musyawarah", "ke-2 dan ke-5: keadilan sosial dan kesetaraan", "ke-4 dan ke-5: musyawarah dan keadilan"], e: "Menghormati ibadah adalah pengamalan sila ke-1; memfasilitasi tanpa memandang agama mengakui martabat setiap orang, inti sila ke-2." },
    { s: "Seorang pengusaha terbukti menyuap pejabat agar proyeknya dimenangkan. Ia kemudian dijerat pidana korupsi. Kasus ini menunjukkan bahwa Indonesia ...", ok: "melaksanakan Pasal 1 ayat (3): negara Indonesia adalah negara hukum", ng: ["menganut kekuasaan mutlak dari mesin pemerintahan", "mengutamakan pelaku ekonominya daripada keadilannya", "memberlakukan hukum hanya untuk pejabat negara"], e: "Semua orang kedudukan sama di depan hukum, sesuai Pasal 1 ayat (3) dan Pasal 27 ayat (1) UUD NRI 1945." },
    { s: "Kapal nelayan asing terbukti menangkap ikan di zona ekonomi eksklusif Indonesia tanpa izin. Tindakan penegakan yang paling sesuai dengan prinsip kedaulatan NKRI adalah ...", ok: "menindak sesuai hukum oleh aparat berwenang agar kedaulatan wilayah tetap terjaga", ng: ["menutup seluruh perairan Indonesia bagi pelayaran internasional", "menyerahkan penyelesaian semua kasus ke organisasi internasional", "mengabaikannya demi menjaga hubungan persahabatan"], e: "Kedaulatan wilayah ditegakkan melalui penegakan hukum sesuai ketentuan; menjebol aturan atau mengabaikannya sama-sama melanggar prinsip NKRI." },
    { s: "Sebuah kelompok membubarkan upacara adat suku tertentu karena menganggapnya kuno. Sikap yang sesuai dengan Bhinneka Tunggal Ika adalah ...", ok: "menghormati keberagaman budaya tersebut dan tetap menjaga interaksi yang rukun", ng: ["membiarkan saja karena bukan urusan kita", "mendukung pembubaran agar budaya asing tidak tersebar", "melarang semua tradisi adat di ruang publik"], e: "Bhinneka Tunggal Ika menghargai keberagaman budaya namun tetap bersatu dalam kaidah hukum." },
    { s: "Pasca perubahan UUD NRI 1945, MPR tidak lagi berkedudukan sebagai lembaga tertinggi negara. Makna perubahan ini adalah ...", ok: "kedudukan lembaga negara menjadi sederajat dengan pembagian kewenangan sesuai UUD", ng: ["MPR kehilangan hak mengubah UUD sama sekali", "kedaulatan rakyat diambil alih oleh Presiden", "kewenangan MA dihapuskan"], e: "Amandemen menyeimbangkan lembaga negara (kedaulatan rakyat dilaksanakan menurut UUD, Pasal 1 ayat 2); MPR tetap berwenang mengubah UUD dengan syarat Pasal 37." },
    { s: "Guru mempersilakan semua siswa berpendapat dalam memilih ketua kelas, lalu keputusan diambil berdasarkan suara terbanyak sambil tetap menghargai pendapat yang berbeda. Praktik ini sesuai dengan sila ...", ok: "ke-4: kerakyatan yang dipimpin hikmat kebijaksanaan dalam permusyawaratan-perwakilan", ng: ["ke-3: persatuan Indonesia", "ke-1: Ketuhanan Yang Maha Esa", "ke-5: keadilan sosial bagi seluruh rakyat"], e: "Musyawarah dan penghargaan atas pendapat orang lain adalah pengamalan sila ke-4." },
    { s: "Masyarakat suatu pulau memiliki bahasa dan tradisi berbeda-beda, namun tetap mengakui satu bangsa dan menjunjung bahasa persatuan. Hal ini menunjukkan bahwa Bhinneka Tunggal Ika berarti ...", ok: "keberagaman tetap diakui tanpa melenyapkan persatuan bangsa", ng: ["seluruh budaya daerah harus dilebur menjadi satu", "persatuan hanya bisa dibangun dari kesamaan asal daerah", "keberagaman hanya berlaku di bidang kebahasaan"], e: "Bhinneka = beraneka, Tunggal = satu; keberagaman budaya tetap hidup dalam satu ikatan bangsa." },
    { s: "Pemerintah menyediakan sekolah dan biaya pendidikan gratis di daerah terpencil. Kebijakan ini melaksanakan ketentuan UUD NRI 1945 ...", ok: "Pasal 31: negara wajib memajukan dan membiayai pendidikan nasional", ng: ["Pasal 34 ayat 1: fakir miskin dipelihara negara", "Pasal 30 ayat 1: bela negara", "Pasal 28H ayat 4: perlindungan harta"], e: "Pasal 31 ayat (1)-(2): setiap warga negara berhak mendapat pendidikan dan negara wajib membiayainya." },
    { s: "Sebuah daerah kaya sumber daya alam menolak bagi hasil dengan daerah lain. Sikap itu bertentangan dengan semangat NKRI karena ...", ok: "kesejahteraan bersama harus diperjuangkan di atas kepentingan daerah sendiri", ng: ["daerah kaya berhak menikmati seluruh kekayaannya sendiri", "bagi hasil ekonomi tidak diatur dalam konstitusi", "setiap daerah bebas memisahkan diri dari negara"], e: "Prinsip NKRI mengedepankan kebersamaan dan keadilan antardaerah, sesuai sila ke-3 dan Pasal 33." },
    { s: "Pernyataan yang paling tepat menggambarkan kedudukan Pancasila sebagai dasar negara Indonesia adalah ...", ok: "Pancasila menjadi sumber bagi seluruh peraturan perundang-undangan negara", ng: ["Pancasila hanya berlaku dalam kehidupan bermasyarakat, bukan dalam peraturan", "Pancasila merupakan peraturan pelaksana dari UUD 1945", "Pancasila sekadar pedoman upacara kenegaraan"], e: "Pancasila adalah dasar negara dan sumber dari segala sumber hukum nasional (UU 12/2011 Pasal 2)." },
  ];
  TWK_HOTS.push(
    { s: "Generasi muda memperkenalkan batik, angklung, dan tari daerah ke dunia internasional sebagai warisan Indonesia. Dampak positifnya bagi nasionalisme adalah ...", ok: "menguatkan identitas dan kebanggaan nasional di tengah globalisasi", ng: ["melemahkan kedaulatan budaya daerah", "menutup peluang kerja sama internasional", "menjadikan budaya daerah milik negara lain"], e: "Memperkenalkan budaya bangsa memperkuat identitas nasional tanpa menutup diri dari dunia." },
    { s: "Atlet nasional terus berlatih keras dan mengharumkan nama bangsa meski hadiah kompetisi kecil. Sikapnya mencerminkan ...", ok: "nasionalisme sebagai kesetiaan dan pengorbanan untuk bangsa", ng: ["sikap mengejar keuntungan pribadi semata", "kepentingan individu yang mengalahkan bangsa", "kedaerahan yang menolak persatuan"], e: "Rela berkorban demi nama bangsa adalah wujud cinta tanah air (nasionalisme)." },
    { s: "Warga di daerah perbatasan rutin mengibarkan bendera Merah Putih dan melaporkan dugaan penyelundupan ke aparat. Sikap ini merupakan ...", ok: "wujud cinta tanah air sekaligus menjaga kedaulatan wilayah", ng: ["tindakan berlebihan yang mengganggu ketertiban", "bentuk kepatuhan buta kepada negara asing", "kewajiban profesi yang bukan sebagai warga negara"], e: "Cinta tanah air ditunjukkan dengan menjaga batas wilayah dan taat aturan." },
    { s: "Perbedaan pilihan politik dalam pemilu tidak membuat warga saling menjauhi setelah pemilu selesai. Sikap tersebut sejalan dengan nasionalisme karena ...", ok: "perbedaan pendapat ditempatkan di bawah kepentingan persatuan bangsa", ng: ["pilihan politik adalah hal pribadi yang tak boleh berbeda", "semua orang harus berpendapat sama", "persaingan politik harus dihilangkan"], e: "Nasionalisme tidak menghapus perbedaan, tetapi menundukkan kepentingan golongan pada persatuan bangsa." },
    { s: "Kelompok siswa melaporkan akun yang menyebarkan hoaks pemecah belah warga melalui kanal resmi. Tindakan itu termasuk bela negara berupa ...", ok: "sikap waspada dan aktif melawan ancaman nonmiliter di bidang informasi", ng: ["mengambil alih tugas aparat keamanan", "membentuk pasukan bersenjata di sekolah", "menyerahkan urusan sepenuhnya kepada pemerintah"], e: "Ancaman hoaks dan provokasi adalah ancaman nonmiliter; melawan dengan cara sah (lapor kanal resmi) adalah bela negara." },
    { s: "Petani tetap bertahan menggarap lahan meskipun harga selalu bergejolak sehingga pasokan pangan nasional tetap terjaga. Kontribusinya pada ketahanan nasional terletak pada ...", ok: "menjaga ketahanan pangan sebagai bagian dari ketahanan nonmiliter", ng: ["memperkuat armada militer di perbatasan", "mengurangi ketergantungan pada negara blok lain ", "menghindari perdagangan internasional"], e: "Ketahanan pangan termasuk ketahanan nasional nonmiliter di bidang ekonomi." },
    { s: "Pemerintah menambah armada kapal patroli di wilayah perbatasan laut. Upaya tersebut terutama bertujuan ...", ok: "menjaga kedaulatan wilayah NKRI sebagai amanat Pasal 30", ng: ["menjalin persahabatan militer dengan negara lain", "melindungi perdagangan pelabuhan tertentu saja", "menambah penghasilan nelayan asing"], e: "Pasal 30: usaha pertahanan dan keamanan negara menjaga kedaulatan wilayah." },
    { s: "Seorang warga memilih membeli produk dalam negeri karena kualitasnya kini bersaing dengan produk impor. Sikap ini memperkuat ...", ok: "kemandirian ekonomi nasional sebagai wujud bela negara", ng: ["kebijakan proteksi yang menutup ekonomi dari dunia", "persaingan antardesa yang tidak sehat", "ketergantungan pada perdagangan internasional"], e: "Kemandirian ekonomi dengan tetap kritis dan kompetitif adalah wujud bela negara bidang ekonomi." },
    { s: "Seorang pegawai menolak hadiah dari pengusaha yang sedang mengurus izinnya, lalu melaporkan penolakan itu kepada unit pengendalian gratifikasi. Sikap tersebut menunjukkan ...", ok: "integritas dan transparansi melalui pelaporan gratifikasi", ng: ["kewaspadaan berlebihan terhadap warga", "loyalitas yang tidak pada tempatnya", "upaya menutupi konflik kepentingan"], e: "Menolak dan melaporkan gratifikasi adalah perilaku integritas yang sesuai aturan." },
    { s: "Seorang siswa mengakui kesalahannya saat merusak fasilitas sekolah dan bersedia menanggung biaya perbaikannya. Perilaku itu adalah wujud ...", ok: "tanggung jawab dan kejujuran", ng: ["tekanan dari pengurus kelas", "kemurahan hati semata tanpa pertanggungjawaban", "keinginan memperbaiki citra diri"], e: "Integritas menuntut kejujuran mengakui kesalahan dan tanggung jawab memperbaikinya." },
    { s: "Seorang pejabat mengubah laporan perjalanan dinas agar biaya yang diklaim lebih besar. Perilaku itu paling bertentangan dengan nilai dasar ASN ...", ok: "akuntabel", ng: ["harmonis", "adaptif", "kolaboratif"], e: "Akuntabel berarti kesesuaian tindakan dengan peraturan dan dapat dipertanggungjawabkan kepada rakyat." },
    { s: "Atasan meminta bawahan menutupi temuan pemeriksaan. Bawahan menolak dengan sopan dan melaporkan sesuai prosedur. Sikap bawahan ini ...", ok: "menjunjung integritas sesuai aturan yang berlaku", ng: ["melawan atasan karena menolak diperintah", "sekadar mencari pujian pimpinan puncak", "menolak perintah apa pun tanpa kejelasan"], e: "Integritas menuntut pelaksanaan kewajiban hukum dan pelaporan sesuai prosedur, bukan mentaati perintah tak sah." },
    { s: "Kalimat efektif yang benar dari kalimat berikut adalah ...", ok: "Hadirin dimohon berdiri", ng: ["Para hadirin sekalian dimohon berdiri", "Kepada para hadirin diharapkan untuk berdiri", "Para hadirin sekalian semua hadir dimohon berdiri"], e: "Kata 'hadirin' sudah berarti jamak; 'para', 'sekalian', 'semua' menjadi pemborosan makna." },
    { s: "Kata baku dari bentuk 'nasehat' adalah ...", ok: "nasihat", ng: ["nashih", "nasehat", "nasihatt"], e: "Bentuk baku menurut KBBI adalah nasihat." }
  );


  TWK_HOTS.push(
    { s: "Pemerintah membangun jalan dan jembatan penghubung menuju pulau terluar meski biayanya mahal. Dalam kerangka NKRI, tujuan kebijakan tersebut adalah ...", ok: "memperkuat persatuan dan pemerataan pembangunan wilayah", ng: ["memindahkan penduduk ke pulau terluar", "memperbesar keuntungan perusahaan konstruksi", "memisahkan wilayah pulau dari daerah induk"], e: "Konektivitas dan pemerataan pembangunan memperkokoh persatuan wilayah NKRI." },
    { s: "Ketika terjadi konflik di salah satu daerah, warga daerah lain mengirim bantuan dan menolak gerakan yang memecah belah Indonesia. Sikap tersebut mencerminkan ...", ok: "komitmen menjaga keutuhan NKRI di atas kepentingan golongan", ng: ["kepentingan daerah yang lebih tinggi dari negara", "sikap netral terhadap upaya pemisahan diri", "kebijakan luar negeri bebas aktif"], e: "Keutuhan wilayah dan persatuan adalah pangkal NKRI; warga menempatkan kepentingan bangsa di atas golongan." },
    { s: "Kalimat berikut yang paling efektif dan sesuai kaidah bahasa Indonesia baku adalah ...", ok: "Siswa diminta membawa buku pelajaran besok.", ng: ["Para siswa-siswi semuanya diminta untuk membawa buku pelajaran besok.", "Kepada siswa diminta untuk membawa buku pelajaran besok.", "Siswa dimintakan membawa buku pelajaran besok."], e: "Kalimat efektif hemat kata dan tidak ganda makna; 'para siswa-siswi', 'untuk membawa', dan 'dimintakan' salah/bonus kata." },
    { s: "Penulisan kata berikut yang sesuai kaidah ejaan bahasa Indonesia adalah ...", ok: "antarkota", ng: ["antar kota", "antar-kota", "Antar Kota"], e: "Kata 'antar-' ditulis serangkai dengan kata yang mengikutinya bila bukan kata dasar: antarkota." }
  );

  function buildTWK(f) {
    const p = pack(f.ok, f.ng, 4);
    return { q: f.s, opts: p.opts, ans: p.ans, exp: f.e, id: "twkhots-" + Math.random().toString(36).slice(2, 9) };
  }

  // semua soal TWK buatan generator = tipe HOTS (on-kisi, lebih sulit)
  window.SKD_GEN.generateTWK = function (n) {
    const order = shuffle(TWK_HOTS.map((_, i) => i));
    const out = [];
    for (let k = 0; k < n; k++) out.push(buildTWK(TWK_HOTS[order[k % order.length]]));
    return shuffle(out);
  };

  // ===== TIU LOGIKA — silogisme & penalaran analitis (ragam soal PDF kisi-kisi) =====
  const RANTAI = [
    ["dokumen pendaftaran lengkap", "berkas lolos verifikasi", "nomor ujian diterbitkan"],
    ["lampu lalu lintas hijau", "kendaraan boleh berjalan", "kendaraan tiba tepat waktu"],
    ["gedung lulus inspeksi keselamatan", "gedung boleh difungsikan", "kegiatan boleh digelar di gedung itu"],
    ["data laporan sudah diverifikasi", "laporan dapat dipublikasikan", "laporan masuk arsip resmi"],
  ];
  function silogismeKondisional() {
    const [a, b, c] = pick(RANTAI);
    const A = a[0].toUpperCase() + a.slice(1);
    const C = c[0].toUpperCase() + c.slice(1);
    if (Math.random() < 0.5) { // modus ponens
      const p = pack(C, [C + " tidak terjadi", b[0].toUpperCase() + b.slice(1) + " belum terjadi", "Tidak dapat disimpulkan"], 4);
      return {
        q: "Diketahui premis:\n(1) Jika " + a + ", maka " + b + ".\n(2) Jika " + b + ", maka " + c + ".\n(3) " + A + ".\n\nKesimpulan yang pasti benar adalah ...",
        opts: p.opts, ans: p.ans,
        exp: "Modus ponens: " + a + " → " + b + " → " + c + ". Karena " + a + " terjadi, " + b + " terjadi, lalu " + c + " terjadi.",
      };
    }
    const p = pack(A + " tidak terjadi", [A + " terjadi", C, b[0].toUpperCase() + b.slice(1)], 4);
    return {
      q: "Diketahui premis:\n(1) Jika " + a + ", maka " + b + ".\n(2) Jika " + b + ", maka " + c + ".\n(3) " + C + " tidak terjadi.\n\nKesimpulan yang pasti benar adalah ...",
      opts: p.opts, ans: p.ans,
      exp: "Modus tollens: " + a + " → " + b + " → " + c + ". Karena " + c + " tidak terjadi, maka " + b + " tidak terjadi; karenanya " + a + " tidak terjadi juga.",
    };
  }

  const KATEGORI = [
    ["peserta yang lulus seleksi administrasi", "wajib mengikuti SKD", "hadir di ruang ujian"],
    ["calon yang lolos wawancara", "harus menyerahkan berkas", "datang ke kantor dinas"],
    ["anggota yang aktif", "berhak memilih", "terdaftar dalam daftar hadir"],
  ];
  function silogismeKategoris() {
    const [A, B, C] = pick(KATEGORI);
    const nama = pick(["Rina", "Bimo", "Sari", "Dimas", "Ayu", "Fajar", "Nadia"]);
    const ok = nama + " " + C;
    const p = pack(ok, [nama + " tidak " + C, nama + " belum tentu " + C, nama + " bukan " + A], 4);
    return {
      q: "Semua " + A + " " + B + ".\nSemua " + B + " " + C + ".\n" + nama + " adalah " + A + ".\n\nSimpulan yang paling tepat adalah ...",
      opts: p.opts, ans: p.ans,
      exp: "Silogisme: semua " + A + " termasuk " + B + ", dan semua " + B + " termasuk " + C + ". Karena " + nama + " adalah " + A + ", ia pasti " + C + ".",
    };
  }

  const NAMA5 = ["Arif", "Bela", "Candra", "Dewi", "Eka", "Farhan", "Gita", "Hana", "Indra", "Joko"];
  function analitisUrutan() {
    const ns = shuffle([...NAMA5]).slice(0, 5);
    const pre = shuffle([
      ns[0] + " lebih cepat daripada " + ns[1],
      ns[1] + " lebih cepat daripada " + ns[2],
      ns[2] + " lebih cepat daripada " + ns[3],
      ns[3] + " lebih cepat daripada " + ns[4],
    ]);
    const tanyaCepat = Math.random() < 0.5;
    const ok = tanyaCepat ? ns[0] : ns[4];
    const p = pack(ok, ns.filter((x) => x !== ok), 5);
    return {
      q: "Lima pelari mengikuti lomba: " + shuffle([...ns]).join(", ") + ".\nDiketahui:\n- " + pre.join(";\n- ") + ".\n\nSiapakah pelari yang " + (tanyaCepat ? "paling cepat" : "paling lambat") + "?",
      opts: p.opts, ans: p.ans,
      exp: "Urutan dari tercepat ke terlambat: " + ns.join(" > ") + ". Jadi yang " + (tanyaCepat ? "paling cepat" : "paling lambat") + " adalah " + ok + ".",
    };
  }

  // ===== TIU numerik tambahan (lebih sulit) =====
  function bandingKuantitatif() {
    const A = pick([120, 240, 360]);
    const frac = pick([[3, 4], [2, 3], [5, 8], [2, 5]]);
    const x = (A * frac[0]) / frac[1];
    const B = pick([150, 300, 450]);
    const pers = pick([20, 40, 60, 80]);
    const y = (B * pers) / 100;
    const ok = x > y ? "x > y" : x < y ? "x < y" : "x = y";
    const p = pack(ok, ["x > y", "x < y", "x = y", "Tidak dapat ditentukan"], 4);
    return {
      q: "Jika x = " + frac[0] + "/" + frac[1] + " dari " + A + " dan y = " + pers + "% dari " + B + ", maka hubungan yang benar antara x dan y adalah ...",
      opts: p.opts, ans: p.ans,
      exp: "x = " + frac[0] + "/" + frac[1] + " × " + A + " = " + x + "; y = " + pers + "% × " + B + " = " + y + ". Jadi " + ok + ".",
    };
  }

  function persenBertingkat() {
    const a = pick([10, 20, 25, 50]);
    const b = pick([10, 20, 25, 40]);
    const net = ((1 + a / 100) * (1 - b / 100) - 1) * 100;
    const lab = (p) => (Math.abs(p) < 1e-9 ? "tidak berubah" : (p > 0 ? "naik " : "turun ") + (Math.round(Math.abs(p) * 10) / 10).toString().replace(".", ",") + "%");
    const ok = lab(net);
    const p = pack(ok, [lab(a - b), lab(-(a - b)), "tidak berubah", lab(a + b), lab(a), lab(-b), lab(a - b + 5), lab(2 * b - 5)], 4);
    return {
      q: "Harga sebuah barang naik " + a + "% pada bulan pertama, kemudian turun " + b + "% dari harga yang sudah naik itu pada bulan berikutnya. Perubahan harga akhir dibandingkan harga awal adalah ...",
      opts: p.opts, ans: p.ans,
      exp: "Misalkan harga awal 100. Setelah naik " + a + "% → " + (100 + a) + ". Lalu turun " + b + "% → " + (100 + a) * (1 - b / 100) + ". Perubahan = " + lab(net) + " (persentase bertingkat tidak bisa dijumlahkan langsung).",
    };
  }

  function rataGabungan() {
    const n1 = pick([10, 15, 20, 25]);
    const n2 = pick([15, 20, 25, 30]);
    const r1 = R(62, 80);
    const r2 = R(62, 80);
    const total = (n1 * r1 + n2 * r2) / (n1 + n2);
    const fmt = (v) => (Math.round(v * 100) / 100).toString().replace(".", ",");
    const ok = fmt(total);
    const p = pack(ok, [fmt((r1 + r2) / 2), fmt(r1), fmt(r2), fmt((r1 + r2) / 2 + 1), fmt(total + 1), fmt(total - 1), fmt(r1 + 1)], 5);
    return {
      q: "Rata-rata nilai " + n1 + " siswa adalah " + r1 + ", sedangkan rata-rata " + n2 + " siswa lainnya adalah " + r2 + ". Rata-rata nilai gabungan seluruh siswa adalah ...",
      opts: p.opts, ans: p.ans,
      exp: "Rata-rata gabungan = (" + n1 + " × " + r1 + " + " + n2 + " × " + r2 + ") ÷ " + (n1 + n2) + " = " + ok + ". Rata-rata gabungan harus memperhitungkan jumlah siswa (weighted).",
    };
  }


  // ===== TIU — kecukupan data: Pernyataan (1)/(2) cukup atau tidak =====
  const OPSI_DS = [
    "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
    "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
    "Pernyataan (1) dan (2) bersama-sama cukup untuk menjawab pertanyaan, tetapi masing-masing saja tidak cukup.",
    "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup.",
    "Pernyataan (1) dan (2) bersama-sama tidak cukup untuk menjawab pertanyaan.",
  ];
  function dsBuild(q, p1, p2, idxBenar, exp) {
    const opts = [...OPSI_DS];
    return { q: q + "\n\nPernyataan:\n(1) " + p1 + "\n(2) " + p2, opts, ans: idxBenar, exp };
  }
  function dsTotalHarga() {
    const k = R(3, 8), h = R(5, 25) * 1000;
    return dsBuild("Berapa total harga " + k + " buku yang dibeli Andi?",
      "Harga satu buku adalah Rp" + h.toLocaleString("id-ID") + ".",
      "Andi membayar dengan uang pas (tanpa kembalian).", 0,
      "(1) cukup: total = " + k + " × Rp" + h.toLocaleString("id-ID") + " = Rp" + (k * h).toLocaleString("id-ID") + ". (2) tidak cukup: uang pas tidak menyebut besarannya.");
  }
  function dsPersegi() {
    const s = R(4, 14);
    return dsBuild("Berapa luas bangun datar tersebut?",
      "Kelilingnya lebih dari 30 cm.",
      "Bangun tersebut adalah persegi dengan panjang sisi " + s + " cm.", 1,
      "(2) cukup: luas = " + s + " × " + s + " = " + s * s + " cm persegi. (1) tidak cukup karena hanya memberi batas bawah keliling.");
  }
  function dsKue() {
    const a = R(4, 12), b = R(3, 9);
    return dsBuild("Berapa banyak kue yang dibuat?",
      "Setiap kotak berisi " + a + " kue.",
      "Seluruh kue dimasukkan ke dalam " + b + " kotak.", 2,
      "Keduanya diperlukan: " + a + " × " + b + " = " + a * b + " kue. (1) saja tidak cukup karena jumlah kotak belum diketahui; (2) saja tidak cukup karena isi per kotak belum diketahui.");
  }
  function dsNilaiP() {
    const n = R(5, 12);
    return dsBuild("Berapa nilai 4 × P?",
      "P = " + n + ".",
      "P adalah bilangan prima genap.", 3,
      "(1) cukup: 4 × " + n + " = " + 4 * n + ". (2) juga cukup: satu-satunya bilangan prima genap adalah 2, jadi 4 × 2 = 8.");
  }
  function dsLomba() {
    const a = R(3, 7), b = R(2, 5);
    return dsBuild("Berapa banyak siswa yang mengikuti lomba?",
      "Ada " + a + " kelas yang mengirim wakil.",
      "Setiap kelas yang mengirim wakil mengirim lebih dari " + b + " siswa.", 4,
      "Keduanya tidak cukup: hanya ada batas bawah (> " + b + ") tanpa angka pasti jumlah per kelas, dan jumlah kelas pun belum tentu semua.");
  }
  const DS_FNS = [dsTotalHarga, dsPersegi, dsKue, dsNilaiP, dsLomba];

  // ===== komposisi TIU baru: 50% logika + 15% numerik sulit + 35% numerik lama =====
  window.SKD_GEN.generate = function (n) {
    const logic = [silogismeKondisional, silogismeKategoris, analitisUrutan];
    const numHard = [bandingKuantitatif, persenBertingkat, rataGabungan];
    const nDS = Math.round(n * 0.20);
    const nLogic = Math.round(n * 0.40);
    const nHard = Math.max(1, Math.round(n * 0.12));
    const nOld = Math.max(0, n - nDS - nLogic - nHard);
    const out = [];
    let last = -1;
    for (let i = 0; i < nLogic; i++) {
      let k;
      do { k = Math.floor(Math.random() * logic.length); } while (k === last && logic.length > 1);
      last = k;
      out.push(logic[k]());
    }
    for (let i = 0; i < nDS; i++) out.push(DS_FNS[i % DS_FNS.length]());
    for (let i = 0; i < nHard; i++) out.push(pick(numHard)());
    const old = window.SKD_GEN.generateNumerik ? window.SKD_GEN.generateNumerik(nOld) : [];
    return shuffle([...out, ...old]);
  };
})();
