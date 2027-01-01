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

  // ===== TWK — 5 area kisi-kisi PDF (Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Indonesia) =====
  // Setiap area punya bank soal sendiri; generateTWK membagi soal secara merata ke 5 area.
  const TWK_AREAS = ["nasionalisme", "integritas", "bela negara", "pilar negara", "bahasa indonesia"];
  const TWK_HOTS = {
    nasionalisme: [
      { s: "Generasi muda memperkenalkan batik, angklung, dan tari daerah ke dunia internasional sebagai warisan Indonesia. Dampak positifnya bagi nasionalisme adalah ...", ok: "menguatkan identitas dan kebanggaan nasional di tengah globalisasi", ng: ["melemahkan kedaulatan budaya daerah", "menutup peluang kerja sama internasional", "menjadikan budaya daerah milik negara lain", "menghapus identitas budaya daerah agar diterima dunia"], e: "Memperkenalkan budaya bangsa memperkuat identitas nasional tanpa menutup diri dari dunia." },
      { s: "Atlet nasional terus berlatih keras dan mengharumkan nama bangsa meski hadiah kompetisi kecil. Sikapnya mencerminkan ...", ok: "nasionalisme sebagai kesetiaan dan pengorbanan untuk bangsa", ng: ["sikap mengejar keuntungan pribadi semata", "kepentingan individu yang mengalahkan bangsa", "kedaerahan yang menolak persatuan", "mengutamakan popularitas dan hadiah pribadi"], e: "Rela berkorban demi nama bangsa adalah wujud cinta tanah air (nasionalisme)." },
      { s: "Perbedaan pilihan politik dalam pemilu tidak membuat warga saling menjauhi setelah pemilu selesai. Sikap tersebut sejalan dengan nasionalisme karena ...", ok: "perbedaan pendapat ditempatkan di bawah kepentingan persatuan bangsa", ng: ["pilihan politik adalah hal pribadi yang tak boleh berbeda", "semua orang harus berpendapat sama", "persaingan politik harus dihilangkan", "mengharuskan semua warga memilih partai yang sama"], e: "Nasionalisme tidak menghapus perbedaan, tetapi menundukkan kepentingan golongan pada persatuan bangsa." },
      { s: "Warga di daerah perbatasan rutin mengibarkan bendera Merah Putih dan melaporkan dugaan penyelundupan ke aparat. Sikap ini merupakan ...", ok: "wujud cinta tanah air sekaligus menjaga kedaulatan wilayah", ng: ["tindakan berlebihan yang mengganggu ketertiban", "bentuk kepatuhan buta kepada negara asing", "kewajiban profesi yang bukan sebagai warga negara", "kewajiban yang hanya berlaku bagi aparat keamanan"], e: "Cinta tanah air ditunjukkan dengan menjaga batas wilayah dan taat aturan." },
      { s: "Pada 1912, Sarekat Dagang Islam yang dirintis H. Samanhudi berkembang menjadi Sarekat Islam di bawah H.O.S. Tjokroaminoto. Anggotanya tidak hanya pedagang, tetapi juga petani, buruh, dan rakyat kecil di berbagai daerah. Ciri yang paling membedakan Sarekat Islam dari Budi Utomo pada masa awal pergerakan nasional adalah ...", ok: "keanggotaannya terbuka bagi berbagai kalangan masyarakat, bukan hanya priyayi dan pelajar", ng: ["perjuangannya langsung mengangkat senjata melawan Belanda", "tujuannya hanya memajukan pendidikan kaum priyayi Jawa", "organisasinya berada di bawah pimpinan langsung pemerintah kolonial", "basis massanya terbatas pada pelajar sekolah kedokteran"], e: "Budi Utomo pada awalnya beranggotakan priyayi dan pelajar Jawa serta bergerak di bidang pendidikan, sedangkan Sarekat Islam terbuka bagi pedagang, petani, buruh, dan rakyat kecil di berbagai daerah." },
      { s: "Lahirnya Budi Utomo pada 20 Mei 1908 menjadi tonggak penting dalam sejarah pergerakan nasional. Perubahan paling mendasar dalam pola perjuangan bangsa yang ditandai peristiwa tersebut adalah ...", ok: "perjuangan beralih dari perlawanan fisik bersifat lokal menjadi pergerakan organisasi modern yang mengutamakan pendidikan", ng: ["perjuangan bangsa sepenuhnya bersandar pada bantuan negara asing", "tujuan kemerdekaan langsung dicapai melalui perundingan diplomatik", "perlawanan bersenjata dihentikan dan diganti politik kooperatif penuh", "organisasi pergerakan hanya boleh bergerak di bidang ekonomi"], e: "Budi Utomo merupakan organisasi pergerakan modern pertama; perjuangan yang sebelumnya banyak berupa perlawanan lokal dan fisik mulai digantikan pergerakan organisasi terpelajar yang menekankan pendidikan dan kesadaran kebangsaan." },
      { s: "Pemerintah daerah berencana membangun pusat perdagangan di kawasan perbatasan. Sebagian pelaku usaha mengusulkan agar seluruh fasilitas diprioritaskan bagi perusahaan besar karena dinilai cepat meningkatkan investasi, sementara pelaku UMKM lokal memiliki produk unggulan tetapi masih terbatas akses pasar, modal, dan teknologi. Kebijakan yang paling mencerminkan nasionalisme adalah ...", ok: "memberi UMKM lokal akses dan pendampingan agar mampu bersaing tanpa menutup peluang investasi", ng: ["memprioritaskan perusahaan besar karena investasinya paling cepat", "menutup pasar bagi investor asing agar modal lokal tidak tersaingi", "membatasi UMKM hanya pada pasar daerahnya sendiri", "menyerahkan seluruh pengelolaan pusat perdagangan kepada perusahaan besar"], e: "Nasionalisme ekonomi mengutamakan penguatan kemampuan ekonomi bangsa dengan memanfaatkan potensi domestik; UMKM lokal perlu diberi akses dan pendampingan, bukan dipinggirkan atau ditutup dari persaingan." },
    ],
    integritas: [
      { s: "Seorang pegawai menolak hadiah dari pengusaha yang sedang mengurus izinnya, lalu melaporkan penolakan itu kepada unit pengendalian gratifikasi. Sikap tersebut menunjukkan ...", ok: "integritas dan transparansi melalui pelaporan gratifikasi", ng: ["kewaspadaan berlebihan terhadap warga", "loyalitas yang tidak pada tempatnya", "upaya menutupi konflik kepentingan", "ketidakmampuan menjaga hubungan baik dengan pengusaha"], e: "Menolak dan melaporkan gratifikasi adalah perilaku integritas yang sesuai aturan." },
      { s: "Seorang siswa mengakui kesalahannya saat merusak fasilitas sekolah dan bersedia menanggung biaya perbaikannya. Perilaku itu adalah wujud ...", ok: "tanggung jawab dan kejujuran", ng: ["tekanan dari pengurus kelas", "kemurahan hati semata tanpa pertanggungjawaban", "keinginan memperbaiki citra diri", "rasa takut dihukum sehingga mengakui kesalahan"], e: "Integritas menuntut kejujuran mengakui kesalahan dan tanggung jawab memperbaikinya." },
      { s: "Seorang pejabat mengubah laporan perjalanan dinas agar biaya yang diklaim lebih besar. Perilaku itu paling bertentangan dengan nilai dasar ASN ...", ok: "akuntabel", ng: ["harmonis", "adaptif", "kolaboratif", "kompeten"], e: "Akuntabel berarti kesesuaian tindakan dengan peraturan dan dapat dipertanggungjawabkan kepada rakyat." },
      { s: "Atasan meminta bawahan menutupi temuan pemeriksaan. Bawahan menolak dengan sopan dan melaporkan sesuai prosedur. Sikap bawahan ini ...", ok: "menjunjung integritas sesuai aturan yang berlaku", ng: ["melawan atasan karena menolak diperintah", "sekadar mencari pujian pimpinan puncak", "menolak perintah apa pun tanpa kejelasan", "mengutamakan loyalitas kepada atasan di atas aturan"], e: "Integritas menuntut pelaksanaan kewajiban hukum dan pelaporan sesuai prosedur, bukan mentaati perintah tak sah." },
      { s: "Seorang kepala seksi yang penghasilannya tergolong tinggi tetap memakai sepeda motor lamanya untuk berangkat kerja, menggelar resepsi pernikahan anaknya secara sederhana, dan hanya membeli barang ketika benar-benar dibutuhkan. Dalam sembilan nilai antikorupsi KPK, perilaku tersebut paling tepat mencerminkan nilai ...", ok: "sederhana", ng: ["kemandirian", "keberanian", "kepedulian", "disiplin"], e: "Sembilan nilai antikorupsi KPK: jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, dan adil. Hidup sesuai kemampuan tanpa gaya hidup berlebihan mencerminkan nilai sederhana." },
      { s: "Seorang petugas pemeriksa kelengkapan izin usaha mengatakan kepada pemohon bahwa berkasnya tidak akan diproses jika pemohon tidak menyerahkan uang Rp2.000.000 di luar biaya resmi. Menurut pengelompokan tindak pidana korupsi dalam UU 31/1999 jo. UU 20/2001, perbuatan petugas tersebut paling tepat dikategorikan sebagai ...", ok: "pemerasan", ng: ["suap", "gratifikasi", "penggelapan", "perbuatan curang"], e: "Tujuh kelompok tindak pidana korupsi: kerugian keuangan negara, suap, penggelapan dalam jabatan, pemerasan, perbuatan curang, benturan kepentingan dalam pengadaan, dan gratifikasi. Petugas memanfaatkan jabatannya untuk memaksa pemohon menyerahkan uang agar berkas diproses — termasuk pemerasan." },
      { s: "Seorang ASN ditunjuk sebagai anggota tim penilai proposal hibah pelatihan UMKM. Saat membuka daftar pengusul, ia mendapati salah satu lembaga pengusul dipimpin oleh adik iparnya. Penilaian belum dimulai dan ia merasa mampu bersikap objektif. Tindakan paling tepat adalah ...", ok: "melaporkan konflik kepentingan kepada atasan dan mengundurkan diri dari tim penilai", ng: ["tetap menilai karena merasa mampu bersikap objektif", "menilai secara ketat lembaga tersebut agar tidak dianggap memihak", "mengeluarkan lembaga tersebut dari daftar pengusul tanpa prosedur", "meminta adik iparnya menarik proposal tanpa memberi tahu tim"], e: "Sesuai Permenpan-RB No. 17 Tahun 2024 tentang Pengelolaan Konflik Kepentingan, ASN yang memiliki hubungan kekerabatan dengan pihak yang dinilai wajib mengungkapkan konflik kepentingan dan tidak ikut menilai." },
      { s: "Tim pengelola bantuan pendidikan menemukan sebagian anggaran belum tersalurkan karena data penerima perlu diperbarui. Kepala instansi mengusulkan agar dana tersebut dialihkan untuk pengadaan perangkat pembelajaran. Perubahan peruntukan memerlukan persetujuan sesuai ketentuan, sementara verifikasi penerima masih berlangsung. Tindakan paling tepat adalah ...", ok: "menolak pengalihan sebelum ada persetujuan dan menuntaskan verifikasi penerima sesuai ketentuan", ng: ["langsung mengalihkan dana karena usulan pimpinan sudah cukup", "membiarkan dana mengendap tanpa melaporkan kendala verifikasi", "mengalihkan sebagian dana lalu melaporkannya setelah kegiatan selesai", "menyerahkan keputusan sepenuhnya kepada kepala instansi tanpa catatan"], e: "Integritas dalam pengelolaan keuangan publik menuntut kepatuhan pada ketentuan anggaran, akuntabilitas, dan tanggung jawab memenuhi hak penerima manfaat." },
    ],
    "bela negara": [
      { s: "Kelompok siswa melaporkan akun yang menyebarkan hoaks pemecah belah warga melalui kanal resmi. Tindakan itu termasuk bela negara berupa ...", ok: "sikap waspada dan aktif melawan ancaman nonmiliter di bidang informasi", ng: ["mengambil alih tugas aparat keamanan", "membentuk pasukan bersenjata di sekolah", "menyerahkan urusan sepenuhnya kepada pemerintah", "menyebarkan klarifikasi di grup tanpa sumber resmi"], e: "Ancaman hoaks dan provokasi adalah ancaman nonmiliter; melawan dengan cara sah (lapor kanal resmi) adalah bela negara." },
      { s: "Petani tetap bertahan menggarap lahan meskipun harga selalu bergejolak sehingga pasokan pangan nasional tetap terjaga. Kontribusinya pada ketahanan nasional terletak pada ...", ok: "menjaga ketahanan pangan sebagai bagian dari ketahanan nonmiliter", ng: ["memperkuat armada militer di perbatasan", "mengurangi ketergantungan pada negara blok lain", "menghindari perdagangan internasional", "menolak menjual hasil panen ke luar daerah"], e: "Ketahanan pangan termasuk ketahanan nasional nonmiliter di bidang ekonomi." },
      { s: "Pemerintah menambah armada kapal patroli di wilayah perbatasan laut. Upaya tersebut terutama bertujuan ...", ok: "menjaga kedaulatan wilayah NKRI sebagai amanat Pasal 30", ng: ["menjalin persahabatan militer dengan negara lain", "melindungi perdagangan pelabuhan tertentu saja", "menambah penghasilan nelayan asing", "memperluas wilayah tangkap nelayan asing"], e: "Pasal 30: usaha pertahanan dan keamanan negara menjaga kedaulatan wilayah." },
      { s: "Seorang warga memilih membeli produk dalam negeri karena kualitasnya kini bersaing dengan produk impor. Sikap ini memperkuat ...", ok: "kemandirian ekonomi nasional sebagai wujud bela negara", ng: ["kebijakan proteksi yang menutup ekonomi dari dunia", "persaingan antardesa yang tidak sehat", "ketergantungan pada perdagangan internasional", "penolakan semua produk impor tanpa menilai kualitas"], e: "Kemandirian ekonomi dengan tetap kritis dan kompetitif adalah wujud bela negara bidang ekonomi." },
      { s: "Sekelompok mahasiswa terpilih mengikuti kompetisi inovasi digital tingkat nasional yang dapat meningkatkan peluang karier mereka. Pada waktu yang sama, wilayah tempat tinggal mereka dilanda banjir besar dan posko bencana kekurangan relawan pengelola data pengungsi. Kemampuan mahasiswa tersebut sesuai dengan kebutuhan posko. Tindakan paling tepat adalah ...", ok: "membantu posko lebih dahulu karena kebutuhan mendesak, lalu mengatur jadwal agar kompetisi tetap dapat diikuti", ng: ["mengikuti kompetisi saja karena sudah terpilih mewakili kampus", "membantu posko dengan meninggalkan kompetisi tanpa pemberitahuan", "mengumpulkan donasi lalu menyerahkannya tanpa terlibat di posko", "meminta panitia kompetisi menunda acara demi kepentingan pribadi"], e: "Rela berkorban dalam bela negara berarti mendahulukan kepentingan bangsa dan masyarakat saat ada kebutuhan mendesak, tanpa mengabaikan tanggung jawab lain secara gegabah." },
      { s: "Pemerintah mempertimbangkan kerja sama dengan perusahaan teknologi asing untuk mengelola sistem logistik pelabuhan nasional. Biaya ditawarkan lebih rendah, tetapi hasil kajian menunjukkan seluruh kendali operasi dan pemulihan gangguan berada di pusat pengelolaan luar negeri. Sikap pemerintah yang paling tepat adalah ...", ok: "menolak kerja sama yang menempatkan kendali sistem strategis sepenuhnya di pihak luar negeri", ng: ["menerima karena biaya operasionalnya lebih murah", "menerima dengan syarat perusahaan menyediakan pelatihan singkat", "menolak semua bentuk kerja sama teknologi asing tanpa kajian", "menyerahkan pengelolaan kepada perusahaan asing agar lebih efisien"], e: "Kedaulatan negara menuntut sistem strategis tetap berada dalam kendali nasional; ketergantungan penuh pada pusat operasi luar negeri membahayakan layanan dan keamanan nasional." },
      { s: "Pemerintah daerah melakukan asesmen ancaman banjir pada kawasan permukiman di sepanjang sungai. Sebanyak 1.200 rumah memerlukan perlindungan sebelum musim hujan berikutnya. Tanggul sementara dapat mengurangi paparan banjir pada musim hujan terdekat jika disertai pemeliharaan, sedangkan rehabilitasi vegetasi di hulu bermanfaat jangka panjang tetapi baru terasa beberapa tahun kemudian. Prioritas yang paling tepat adalah ...", ok: "membangun tanggul sementara beserta pemeliharaannya untuk melindungi 1.200 rumah, sambil menyiapkan rehabilitasi vegetasi hulu", ng: ["hanya merehabilitasi vegetasi hulu karena paling berkelanjutan", "hanya membangun tanggul sementara tanpa program jangka panjang", "menunda semua tindakan sampai musim hujan berlalu", "memindahkan seluruh warga tanpa mempertimbangkan kesiapan mereka"], e: "Mitigasi ancaman nonmiliter mempertimbangkan urgensi dan keberlanjutan: perlindungan segera bagi 1.200 rumah tetap diperlukan, sementara rehabilitasi hulu disiapkan untuk jangka panjang." },
    ],
    "pilar negara": [
      { s: "Sebuah perusahaan memperbolehkan karyawannya beribadah sesuai keyakinan masing-masing dan menyediakan ruang ibadah bagi semua agama. Kebijakan itu mencerminkan pengamalan Pancasila terutama sila ...", ok: "ke-1 dan ke-2: menghormati keyakinan sekaligus memanusiakan orang lain", ng: ["ke-3 dan ke-4: mendahulukan persatuan dan musyawarah", "ke-2 dan ke-5: keadilan sosial dan kesetaraan", "ke-4 dan ke-5: musyawarah dan keadilan", "ke-1 dan ke-5: kebebasan beragama dan keadilan sosial"], e: "Menghormati ibadah adalah pengamalan sila ke-1; memfasilitasi tanpa memandang agama mengakui martabat setiap orang, inti sila ke-2." },
      { s: "Seorang pengusaha terbukti menyuap pejabat agar proyeknya dimenangkan. Ia kemudian dijerat pidana korupsi. Kasus ini menunjukkan bahwa Indonesia ...", ok: "melaksanakan Pasal 1 ayat (3): negara Indonesia adalah negara hukum", ng: ["menganut kekuasaan mutlak dari mesin pemerintahan", "mengutamakan pelaku ekonominya daripada keadilannya", "memberlakukan hukum hanya untuk pejabat negara", "menunjukkan hukum hanya berlaku bagi pelaku usaha kecil"], e: "Semua orang kedudukan sama di depan hukum, sesuai Pasal 1 ayat (3) dan Pasal 27 ayat (1) UUD NRI 1945." },
      { s: "Pasca perubahan UUD NRI 1945, MPR tidak lagi berkedudukan sebagai lembaga tertinggi negara. Makna perubahan ini adalah ...", ok: "kedudukan lembaga negara menjadi sederajat dengan pembagian kewenangan sesuai UUD", ng: ["MPR kehilangan hak mengubah UUD sama sekali", "kedaulatan rakyat diambil alih oleh Presiden", "kewenangan MA dihapuskan", "kewenangan DPR dihapus setelah amandemen"], e: "Amandemen menyeimbangkan lembaga negara (kedaulatan rakyat dilaksanakan menurut UUD, Pasal 1 ayat 2); MPR tetap berwenang mengubah UUD dengan syarat Pasal 37." },
      { s: "Guru mempersilakan semua siswa berpendapat dalam memilih ketua kelas, lalu keputusan diambil berdasarkan suara terbanyak sambil tetap menghargai pendapat yang berbeda. Praktik ini sesuai dengan sila ...", ok: "ke-4: kerakyatan yang dipimpin hikmat kebijaksanaan dalam permusyawaratan-perwakilan", ng: ["ke-3: persatuan Indonesia", "ke-1: Ketuhanan Yang Maha Esa", "ke-5: keadilan sosial bagi seluruh rakyat", "ke-2: kemanusiaan yang adil dan beradab"], e: "Musyawarah dan penghargaan atas pendapat orang lain adalah pengamalan sila ke-4." },
      { s: "Pemerintah menyediakan sekolah dan biaya pendidikan gratis di daerah terpencil. Kebijakan ini melaksanakan ketentuan UUD NRI 1945 ...", ok: "Pasal 31: negara wajib memajukan dan membiayai pendidikan nasional", ng: ["Pasal 34 ayat 1: fakir miskin dipelihara negara", "Pasal 30 ayat 1: bela negara", "Pasal 28H ayat 4: perlindungan harta", "Pasal 28C ayat 1: hak mengembangkan diri"], e: "Pasal 31 ayat (1)-(2): setiap warga negara berhak mendapat pendidikan dan negara wajib membiayainya." },
      { s: "Pernyataan yang paling tepat menggambarkan kedudukan Pancasila sebagai dasar negara Indonesia adalah ...", ok: "Pancasila menjadi sumber bagi seluruh peraturan perundang-undangan negara", ng: ["Pancasila hanya berlaku dalam kehidupan bermasyarakat, bukan dalam peraturan", "Pancasila merupakan peraturan pelaksana dari UUD 1945", "Pancasila sekadar pedoman upacara kenegaraan", "Pancasila hanya menjadi pedoman bagi lembaga negara, bukan masyarakat"], e: "Pancasila adalah dasar negara dan sumber dari segala sumber hukum nasional (UU 12/2011 Pasal 2)." },
      { s: "Pemerintah membangun jalan dan jembatan penghubung menuju pulau terluar meski biayanya mahal. Dalam kerangka NKRI, tujuan kebijakan tersebut adalah ...", ok: "memperkuat persatuan dan pemerataan pembangunan wilayah", ng: ["memindahkan penduduk ke pulau terluar", "memperbesar keuntungan perusahaan konstruksi", "memisahkan wilayah pulau dari daerah induk", "memperkuat militer di wilayah perbatasan"], e: "Konektivitas dan pemerataan pembangunan memperkokoh persatuan wilayah NKRI." },
      { s: "Ketika terjadi konflik di salah satu daerah, warga daerah lain mengirim bantuan dan menolak gerakan yang memecah belah Indonesia. Sikap tersebut mencerminkan ...", ok: "komitmen menjaga keutuhan NKRI di atas kepentingan golongan", ng: ["kepentingan daerah yang lebih tinggi dari negara", "sikap netral terhadap upaya pemisahan diri", "kebijakan luar negeri bebas aktif", "kepentingan golongan yang harus diutamakan"], e: "Keutuhan wilayah dan persatuan adalah pangkal NKRI; warga menempatkan kepentingan bangsa di atas golongan." },
      { s: "Dalam keadaan yang dinilai sebagai kegentingan yang memaksa, Presiden menetapkan peraturan pemerintah pengganti undang-undang (Perppu). Pada persidangan berikutnya, DPR menolak memberikan persetujuan terhadap peraturan tersebut. Berdasarkan Pasal 22 UUD NRI 1945, penilaian yang paling tepat adalah ...", ok: "DPR berhak menolak, dan Perppu tersebut harus dicabut karena tidak mendapat persetujuan", ng: ["DPR tidak berhak menolak Perppu yang ditetapkan Presiden", "Perppu tetap berlaku sampai berakhirnya masa jabatan Presiden", "Perppu berubah menjadi undang-undang meskipun ditolak DPR", "Presiden dapat membubarkan DPR karena menolak Perppu"], e: "Pasal 22 UUD NRI 1945: Presiden berhak menetapkan Perppu dalam hal ihwal kegentingan yang memaksa; Perppu harus mendapat persetujuan DPR, dan jika ditolak harus dicabut." },
      { s: "Dalam sebuah forum perencanaan pembangunan, seorang peserta berpendapat bahwa perairan di antara pulau-pulau Indonesia merupakan pemisah antarwilayah sehingga pembangunan cukup dipusatkan pada pulau-pulau besar. Berdasarkan Wawasan Nusantara dan Pasal 25A UUD NRI 1945, penilaian yang paling tepat terhadap pendapat tersebut adalah ...", ok: "pendapat itu keliru karena laut di antara pulau merupakan bagian wilayah NKRI yang mempersatukan bangsa", ng: ["pendapat itu benar karena pulau kecil tidak perlu dibangun", "pendapat itu benar karena perairan bukan bagian wilayah Indonesia", "pendapat itu keliru karena semua pembangunan harus dipusatkan di pulau kecil", "pendapat itu keliru karena laut dikelola sepenuhnya oleh pemerintah daerah"], e: "Pasal 25A: NKRI adalah negara kesatuan berbentuk republik yang wilayahnya meliputi darat, laut, dan udara; laut antarpulau adalah penghubung yang mempersatukan, bukan pemisah." },
      { s: "Pemerintah sebuah provinsi berencana menjalin kerja sama promosi pariwisata dengan pemerintah daerah di negara lain. Dalam pembahasan, sebagian anggota DPRD mengusulkan agar gubernur sekaligus menandatangani perjanjian diplomatik yang mengatur hubungan resmi kedua negara. Sikap yang paling tepat terhadap usulan tersebut adalah ...", ok: "menolak usulan itu karena perjanjian diplomatik merupakan kewenangan pemerintah pusat, sedangkan daerah hanya berwenang kerja sama sesuai ketentuan", ng: ["menyetujui karena gubernur mewakili pemerintah daerah", "menyetujui selama isinya menguntungkan pariwisata daerah", "menolak seluruh kerja sama karena daerah tidak boleh berhubungan dengan luar negeri", "menyerahkan penandatanganan kepada DPRD agar lebih demokratis"], e: "Indonesia negara kesatuan; perjanjian diplomatik dengan negara lain adalah kewenangan pemerintah pusat, sedangkan pemerintah daerah dapat melakukan kerja sama luar negeri dalam batas kewenangannya sesuai peraturan." },
      { s: "Sebuah kota akan menyelenggarakan festival budaya yang melibatkan komunitas dari berbagai suku. Karena keterbatasan waktu, panitia tidak dapat menampilkan seluruh kesenian secara lengkap. Sebagian peserta mengusulkan pembagian waktu berdasarkan jumlah anggota komunitas, sedangkan peserta lain mengusulkan pertunjukan bersama yang memadukan unsur budaya daerah. Kebijakan yang paling sesuai dengan prinsip Bhinneka Tunggal Ika adalah ...", ok: "menampilkan pertunjukan bersama yang memadukan unsur budaya daerah tanpa menghapus identitas tiap komunitas", ng: ["mengutamakan komunitas dengan anggota terbanyak agar adil", "hanya menampilkan kesenian dari suku mayoritas di kota itu", "menyeragamkan semua penampilan agar mudah diatur panitia", "membatalkan festival karena tidak mungkin menampilkan semua kesenian"], e: "Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu: keberagaman identitas budaya tetap dihargai dalam kebersamaan." },
    ],
    "bahasa indonesia": [
      { s: "Kalimat efektif yang benar dari kalimat berikut adalah ...", ok: "Hadirin dimohon berdiri", ng: ["Para hadirin sekalian dimohon berdiri", "Kepada para hadirin diharapkan untuk berdiri", "Para hadirin sekalian semua hadir dimohon berdiri", "Para hadirin dimohon untuk berdiri"], e: "Kata 'hadirin' sudah berarti jamak; 'para', 'sekalian', 'semua' menjadi pemborosan makna." },
      { s: "Kata baku dari bentuk 'nasehat' adalah ...", ok: "nasihat", ng: ["nashih", "nasehat", "nasihatt", "nashiat"], e: "Bentuk baku menurut KBBI adalah nasihat." },
      { s: "Kalimat berikut yang paling efektif dan sesuai kaidah bahasa Indonesia baku adalah ...", ok: "Siswa diminta membawa buku pelajaran besok.", ng: ["Para siswa-siswi semuanya diminta untuk membawa buku pelajaran besok.", "Kepada siswa diminta untuk membawa buku pelajaran besok.", "Siswa dimintakan membawa buku pelajaran besok.", "Kepada para siswa diharapkan membawa buku pelajaran besok."], e: "Kalimat efektif hemat kata dan tidak ganda makna; 'para siswa-siswi', 'untuk membawa', dan 'dimintakan' salah/bonus kata." },
      { s: "Penulisan kata berikut yang sesuai kaidah ejaan bahasa Indonesia adalah ...", ok: "antarkota", ng: ["antar kota", "antar-kota", "Antar Kota", "antara kota"], e: "Kata 'antar-' ditulis serangkai dengan kata yang mengikutinya bila bukan kata dasar: antarkota." },
      { s: "Perhatikan paragraf berikut.\n(1) Diversifikasi pangan berbasis bahan lokal dapat memperkuat ketahanan pangan keluarga. (2) Sagu, jagung, dan umbi-umbian tumbuh baik di banyak wilayah sehingga mudah diperoleh. (3) Ketika harga beras naik, keluarga yang terbiasa mengolah pangan lokal tidak terlalu terbebani. (4) Dengan demikian, pangan lokal menjadi penyangga yang andal bagi keluarga.\n\nKalimat utama paragraf tersebut adalah ...", ok: "kalimat (1)", ng: ["kalimat (2)", "kalimat (3)", "kalimat (4)", "kalimat (2) dan (3)"], e: "Paragraf deduktif menempatkan kalimat utama di awal; kalimat (1) menyatakan gagasan umum, sedangkan kalimat (2)-(4) memberi penjelasan dan penegasan." },
      { s: "Perhatikan paragraf berikut.\n(1) Nelayan di sebuah desa pesisir dahulu menjual hasil tangkapan langsung kepada tengkulak dengan harga yang ditentukan sepihak. (2) Setelah membentuk koperasi, mereka menyimpan ikan di ruang pendingin bersama dan menjualnya secara berkelompok. (3) Ikan yang tetap segar membuat koperasi dapat menunggu harga yang lebih baik di pasar kota. (4) Pendapatan sebagian besar anggota koperasi pun meningkat.\n\nSimpulan paragraf tersebut adalah ...", ok: "Koperasi membantu nelayan memperoleh harga jual yang lebih baik.", ng: ["Tengkulak memberikan harga yang lebih tinggi kepada nelayan.", "Nelayan sebaiknya menjual ikan langsung setelah ditangkap.", "Ruang pendingin membuat kualitas ikan menurun sehingga harganya jatuh.", "Koperasi hanya menguntungkan pengurus, bukan anggota."], e: "Kalimat (1) kontras dengan (2)-(4): koperasi, penyimpanan bersama, menunggu harga lebih baik, pendapatan meningkat. Simpulan yang tepat: koperasi membantu nelayan memperoleh harga jual yang lebih baik." },
      { s: "Perhatikan dua kalimat berikut.\n(1) Pemerintah desa berencana menambah panel surya di rumah warga.\n(2) Oleh karena itu warga diajak berpartisipasi menjaga kebersihan panel.\n\nPerbaikan kalimat (2) yang paling sesuai dengan kaidah EYD V adalah ...", ok: "Oleh karena itu, warga diajak berpartisipasi menjaga kebersihan panel.", ng: ["Oleh karena itu warga diajak berpartisipasi menjaga kebersihan panel.", "Oleh karena itu; warga diajak berpartisipasi menjaga kebersihan panel.", "Oleh karena itu warga diajak berpartisipasi, menjaga kebersihan panel.", "Oleh karena itu: warga diajak berpartisipasi menjaga kebersihan panel."], e: "Unsur penghubung antarkalimat seperti 'oleh karena itu' diikuti tanda koma sesuai EYD V." },
    ],
  };

  function buildTWK(f) {
    const p = pack(f.ok, f.ng, 5);
    return { q: f.s, opts: p.opts, ans: p.ans, exp: f.e, id: "twkhots-" + Math.random().toString(36).slice(2, 9) };
  }

  // semua soal TWK buatan generator = 5 area kisi-kisi, dibagi merata per sesi
  window.SKD_GEN.generateTWK = function (n) {
    const bags = {};
    TWK_AREAS.forEach((a) => { bags[a] = shuffle(TWK_HOTS[a].slice()); });
    const order = shuffle(TWK_AREAS.slice());
    const out = [];
    for (let k = 0; k < n; k++) {
      const area = order[k % order.length];
      if (!bags[area].length) bags[area] = shuffle(TWK_HOTS[area].slice());
      const item = buildTWK(bags[area].pop());
      item.area = area;
      out.push(item);
    }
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
    const B = b[0].toUpperCase() + b.slice(1);
    const C = c[0].toUpperCase() + c.slice(1);
    if (Math.random() < 0.5) { // modus ponens
      const p = pack(C, [C + " tidak terjadi", B + " belum terjadi", "Tidak dapat disimpulkan", "Jika " + b + ", maka " + a], 5);
      return {
        q: "Diketahui premis:\n(1) Jika " + a + ", maka " + b + ".\n(2) Jika " + b + ", maka " + c + ".\n(3) " + A + ".\n\nKesimpulan yang pasti benar adalah ...",
        opts: p.opts, ans: p.ans,
        exp: "Modus ponens: " + a + " → " + b + " → " + c + ". Karena " + a + " terjadi, " + b + " terjadi, lalu " + c + " terjadi.",
      };
    }
    const p = pack(A + " tidak terjadi", [A + " terjadi", C, B, "Tidak dapat disimpulkan"], 5);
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
    const p = pack(ok, [nama + " tidak " + C, nama + " belum tentu " + C, nama + " bukan " + A, nama + " belum tentu " + B], 5);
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
  // Semua kombinasi perbandingan kuantitatif yang hanya punya SATU pernyataan benar
  // (x = 2y atau y = 2x akan membuat dua opsi benar sekaligus, jadi dibuang).
  const BANDING = (() => {
    const out = [];
    for (const A of [120, 240, 360])
      for (const fr of [[3, 4], [2, 3], [5, 8], [2, 5]])
        for (const B of [150, 300, 450])
          for (const pers of [20, 40, 60, 80]) {
            const x = (A * fr[0]) / fr[1];
            const y = (B * pers) / 100;
            if (x === 2 * y || y === 2 * x) continue;
            out.push({ A: A, fn: fr[0], fd: fr[1], B: B, pers: pers, x: x, y: y });
          }
    return out;
  })();
  function bandingKuantitatif() {
    const c = pick(BANDING);
    const ok = c.x > c.y ? "x > y" : c.x < c.y ? "x < y" : "x = y";
    const p = pack(ok, ["x > y", "x < y", "x = y", "x = 2y", "y = 2x"], 5);
    return {
      q: "Jika x = " + c.fn + "/" + c.fd + " dari " + c.A + " dan y = " + c.pers + "% dari " + c.B + ", maka hubungan yang benar antara x dan y adalah ...",
      opts: p.opts, ans: p.ans,
      exp: "x = " + c.fn + "/" + c.fd + " × " + c.A + " = " + c.x + "; y = " + c.pers + "% × " + c.B + " = " + c.y + ". Jadi " + ok + " (bukan x = 2y atau y = 2x).",
    };
  }

  function persenBertingkat() {
    const a = pick([10, 20, 25, 50]);
    const b = pick([10, 20, 25, 40]);
    const net = ((1 + a / 100) * (1 - b / 100) - 1) * 100;
    const lab = (p) => (Math.abs(p) < 1e-9 ? "tidak berubah" : (p > 0 ? "naik " : "turun ") + (Math.round(Math.abs(p) * 10) / 10).toString().replace(".", ",") + "%");
    const ok = lab(net);
    const p = pack(ok, [lab(a - b), lab(-(a - b)), "tidak berubah", lab(a + b), lab(a), lab(-b), lab(a - b + 5), lab(2 * b - 5)], 5);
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
    let r2 = R(62, 80);
    if (r2 === r1) r2 = r1 === 80 ? 79 : r1 + 1;
    const total = (n1 * r1 + n2 * r2) / (n1 + n2);
    const fmt = (v) => (Math.round(v * 100) / 100).toString().replace(".", ",");
    const ok = fmt(total);
    const avg = (r1 + r2) / 2;
    const p = pack(ok, [
      fmt(total + 1), fmt(total - 1), fmt(r1), fmt(r2), fmt(total + 2), fmt(total - 2),
      fmt(avg), fmt(avg + 1), fmt(avg - 1), fmt(r1 + 1), fmt(r2 - 1),
    ], 5);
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

  // ===== pendaftaran pool TIU (dipakai komposisi-tiu.js) =====
  const POOL = (window.SKD_TIU_POOL = window.SKD_TIU_POOL || {});
  const reg = (k, fns) => { POOL[k] = (POOL[k] || []).concat(fns); };
  reg("silogisme", [silogismeKondisional, silogismeKategoris]);
  reg("analitis", [analitisUrutan]);
  reg("kuantitatif", [bandingKuantitatif].concat(DS_FNS));
  reg("berhitung", [persenBertingkat, rataGabungan]);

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
