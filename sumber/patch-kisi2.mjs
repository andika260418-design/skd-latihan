import fs from "node:fs";
let s = fs.readFileSync("kisi.js", "utf8");

// 1) 4 item TWK tambahan (penyeimbang proporsi ala PDF: NKRI & bahasa)
const twkExtra = `
  TWK_HOTS.push(
    { s: "Pemerintah membangun jalan dan jembatan penghubung menuju pulau terluar meski biayanya mahal. Dalam kerangka NKRI, tujuan kebijakan tersebut adalah ...", ok: "memperkuat persatuan dan pemerataan pembangunan wilayah", ng: ["memindahkan penduduk ke pulau terluar", "memperbesar keuntungan perusahaan konstruksi", "memisahkan wilayah pulau dari daerah induk"], e: "Konektivitas dan pemerataan pembangunan memperkokoh persatuan wilayah NKRI." },
    { s: "Ketika terjadi konflik di salah satu daerah, warga daerah lain mengirim bantuan dan menolak gerakan yang memecah belah Indonesia. Sikap tersebut mencerminkan ...", ok: "komitmen menjaga keutuhan NKRI di atas kepentingan golongan", ng: ["kepentingan daerah yang lebih tinggi dari negara", "sikap netral terhadap upaya pemisahan diri", "kebijakan luar negeri bebas aktif"], e: "Keutuhan wilayah dan persatuan adalah pangkal NKRI; warga menempatkan kepentingan bangsa di atas golongan." },
    { s: "Kalimat berikut yang paling efektif dan sesuai kaidah bahasa Indonesia baku adalah ...", ok: "Siswa diminta membawa buku pelajaran besok.", ng: ["Para siswa-siswi semuanya diminta untuk membawa buku pelajaran besok.", "Kepada siswa diminta untuk membawa buku pelajaran besok.", "Siswa dimintakan membawa buku pelajaran besok."], e: "Kalimat efektif hemat kata dan tidak ganda makna; 'para siswa-siswi', 'untuk membawa', dan 'dimintakan' salah/bonus kata." },
    { s: "Penulisan kata berikut yang sesuai kaidah ejaan bahasa Indonesia adalah ...", ok: "antarkota", ng: ["antar kota", "antar-kota", "Antar Kota"], e: "Kata 'antar-' ditulis serangkai dengan kata yang mengikutinya bila bukan kata dasar: antarkota." }
  );
`;
s = s.replace("  function buildTWK(f) {", twkExtra + "\n  function buildTWK(f) {");

// 2) fungsi TIU tipe kecukupan data (format (1)/(2) khas PDF)
const ds = `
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

`;
s = s.replace("  // ===== komposisi TIU baru", ds + "  // ===== komposisi TIU baru");

// 3) komposisi baru: logika 40% + kecukupan data 20% + numerik sulit 12% + numerik lama sisa
const genBaru = `  window.SKD_GEN.generate = function (n) {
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
    return shuffle([...out, ...old, ...shuffle(DS_FNS).map((f) => f())].slice(0, n));
  };
})();`;
s = s.replace(/  window\.SKD_GEN\.generate = function \(n\) \{[\s\S]*?\n  \};\n\}\)\(\);\s*$/, genBaru + "\n");
fs.writeFileSync("kisi.js", s);
console.log("patch kisi2 diterapkan; DS_FNS:", s.includes("DS_FNS"), "| TWK ekstra:", s.includes("menuju pulau terluar"));
