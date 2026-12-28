# Latihan SKD CPNS (pribadi)

Latihan SKD CPNS yang jalan sepenuhnya di browser, tanpa server dan tanpa akun.
Isinya: soal TWK, TIU, TKP + pembahasan, penilaian passing grade di akhir,
dan riwayat latihan yang tersimpan di browser.

## Fitur

- **Simulasi Penuh** — 110 soal (30 TWK, 35 TIU, 45 TKP), nilai maks 550.
- **Latihan TWK** — 30 soal (maks 150): sebagian bank PDF, sisanya soal baru generator (Pancasila, UUD 1945, NKRI, bela negara, integritas, bahasa).
- **Latihan TIU** — 35 soal (maks 175): bank PDF +generator hitungan & verbal (sinonim/antonim/analogi/kata baku) yang dibuat baru tiap sesi.
- **Latihan TKP** — 45 soal (maks 225): bank PDF + template situasi ASN baru tiap sesi (pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, anti-radikalisme).
- Batas waktu subtes ditanyakan lewat dialog saat menu TWK/TIU/TKP diklik: pilih preset (5–90 menit), isi sendiri, atau tanpa batas waktu.
- **Pembahasan** tiap soal, dengan filter: semua / hanya yang salah / tidak dijawab.
- **Verdict passing grade** per subtes: TWK 65, TIU 80, TKP 166.
- **Acak tiap sesi** — urutan soal dan opsi diacak; soal bank yang sudah pernah
  keluar tidak dipakai lagi sampai bank habis (penanda disimpan di `localStorage`,
  bisa direset dari beranda).
- **TIU hitungan selalu baru** — 10 template soal (barisan, diskon, persentase
  untung, perbandingan berbalik, kecepatan, umur, pecahan) yang dibuat ulang
  setiap sesi beserta pembahasannya.
- **Riwayat** 20 latihan terakhir di perangkat ini; 4 terakhir menyimpan soal + jawaban,
  jadi bisa dibuka lagi lewat tombol **Lihat** (nilai, status passing grade, dan pembahasan).

## Penilaian

| Subtes | Soal | Nilai maks | Passing grade | Aturan |
|---|---|---|---|---|
| TWK | 30 | 150 | 65 | benar 5, salah/kosong 0 |
| TIU | 35 | 175 | 80 | benar 5, salah/kosong 0 |
| TKP | 45 | 225 | 166 | tiap pilihan berbobot 1–5 |
| **Total** | **110** | **550** | ketiganya harus lolos | |

## Bank soal

| Subtes | Jumlah | Sumber |
|---|---|---|
| TWK | 30 | `sumber/twk.pdf` |
| TIU | 12 | `sumber/tiu.pdf` (soal verbal & deret; sisanya butuh gambar/tabel) |
| TKP | 45 | `sumber/tkp.pdf` (bobot 1–5 diambil dari pembahasan) |

Kekurangan TIU (23 soal pada mode penuh) diisi generator `generator.js`.

### Menambah soal

Edit `questions.js` langsung, atau tambah di `sumber/bank.json` lalu jalankan
`npm run build:bank`. Format:

```js
// TWK / TIU
{ q: "pertanyaan", opts: ["A", "B", "C", "D", "E"], ans: 2, exp: "pembahasan" }

// TKP (tanpa kunci tunggal: tiap opsi punya bobot 1-5)
{ q: "pertanyaan", opts: [{ t: "opsi A", w: 4 }, ...], exp: "pembahasan" }
```

## Menjalankan lokal

Cukup buka `index.html`. Kalau ingin lewat server:

```bash
npm run serve     # http://localhost:5173
```

## Deploy ke GitHub Pages

Semua file statis, tanpa build:

```bash
git init && git add . && git commit -m "latihan SKD"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

Lalu di repo GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**,
pilih branch `main`, folder `/ (root)`.

## Struktur

```
index.html      halaman beranda / ujian / hasil
style.css       tampilan
app.js          logika ujian, penilaian, riwayat
questions.js    bank soal hasil ekstraksi PDF (format di atas)
generator.js    pembuat soal TIU hitungan baru tiap sesi
sumber/         skrip & data ekstraksi PDF (tidak dipakai saat aplikasi jalan)
```

## Catatan

- Tidak ada leaderboard, tidak ada data yang dikirim ke mana pun.
- Bank TIU dari PDF hanya 12 soal usable — kalau mau simulasi penuh yang
  seluruhnya dari bank, tambahkan soal TIU bergambar/tabel secara manual.
- Sumber soal: `sumber/twk.pdf`, `sumber/tiu.pdf`, `sumber/tkp.pdf`.
