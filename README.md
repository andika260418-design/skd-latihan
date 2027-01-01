# Latihan SKD CPNS (pribadi)

Latihan SKD CPNS yang jalan sepenuhnya di browser, tanpa server dan tanpa akun.
Isinya: soal TWK, TIU, TKP + pembahasan, penilaian passing grade di akhir,
dan riwayat latihan yang tersimpan di browser.

## Fitur

- **Simulasi Penuh** — 110 soal (30 TWK, 35 TIU, 45 TKP), nilai maks 550.
- **Latihan TWK** — 30 soal (maks 150, 5 opsi): sebagian bank PDF, sisanya soal baru generator yang dibagi merata ke 5 area kisi-kisi (Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Indonesia), termasuk tipe sejarah pergerakan, antikorupsi, konflik kepentingan, Perppu, Wawasan Nusantara, kalimat utama/simpulan paragraf, dan EYD.
- **Latihan TIU** — 35 soal (maks 175) dengan komposisi tetap: 12 verbal (4 silogisme, 4 penalaran induktif berbasis bukti, 4 penalaran analitis), 14 numerik (4 berhitung, 4 deret angka, 3 perbandingan kuantitatif/tabel, 3 soal cerita), 9 figural (3 serial, 3 analogi, 3 matriks). Bank PDF dipakai lebih dulu sesuai kategori soal, sisanya dibuat generator baru tiap sesi.
- **Latihan TKP** — 45 soal (maks 225): bank PDF + 18 template situasi ASN baru tiap sesi yang dibagi merata ke 6 aspek kisi-kisi (pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, anti-radikalisme).
- Batas waktu subtes ditanyakan lewat dialog saat menu TWK/TIU/TKP diklik: pilih preset (5–90 menit), isi sendiri, atau tanpa batas waktu.
- **Pembahasan** tiap soal, dengan filter: semua / hanya yang salah / tidak dijawab.
- **Verdict passing grade** per subtes: TWK 65, TIU 80, TKP 166.
- **Acak tiap sesi** — urutan soal dan opsi diacak; soal bank yang sudah pernah
  keluar tidak dipakai lagi sampai bank habis (penanda disimpan di `localStorage`,
  bisa direset dari beranda).
- **TIU selalu baru** — soal bank PDF dipakai lebih dulu sesuai kategori, sisanya
  dibuat generator: numerik (barisan, diskon, persentase, perbandingan berbalik,
  kecepatan, umur, pecahan, aljabar, deret tabel/spiral, tabel relasi Urutan–Nilai,
  pasangan operasi sama), verbal-logika (silogisme, penalaran induktif berbasis
  bukti memperkuat/memperlemah dugaan, penalaran analitis, kecukupan data, tabel
  kombinasi pernyataan benar), dan figural SVG (serial, analogi, matriks) —
  lengkap dengan gambar dan pembahasan.
- **Riwayat** 20 latihan terakhir di perangkat ini; 4 terakhir menyimpan soal + jawaban,
  jadi bisa dibuka lagi lewat tombol **Lihat** (nilai, status passing grade, dan pembahasan).
- **Tanya AI** (opsional, pakai kunci API sendiri) — di pembahasan tiap soal ada tombol
  **Tanya AI** untuk mendiskusikan soal dengan Google Gemini (ada kuota gratis), OpenAI,
  Groq, atau OpenRouter. Lihat bagian [Tanya AI](#tanya-ai-opsional).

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
| TIU | 13 | `sumber/tiu.pdf` (verbal-logika, berhitung, deret; soal bergambar/tabel dilewati) |
| TKP | 45 | `sumber/tkp.pdf` (bobot 1–5 diambil dari pembahasan) |

Kekurangan TIU (22 soal pada mode penuh) diisi generator sesuai komposisi tetap:
12 verbal + 14 numerik + 9 figural. Tiap soal TIU bank punya `kat` (kategori) agar
bisa dipakai pada slot yang sesuai.

### Menambah soal

Edit `questions.js` langsung, atau tambah di `sumber/bank.json` lalu jalankan
`npm run build:bank`. Format:

```js
// TWK / TIU  (TIU: kat = silogisme | induktif | analitis | berhitung | deret | kuantitatif | cerita)
{ q: "pertanyaan", opts: ["A", "B", "C", "D", "E"], ans: 2, exp: "pembahasan", kat: "silogisme" }

// TKP (tanpa kunci tunggal: tiap opsi punya bobot 1-5)
{ q: "pertanyaan", opts: [{ t: "opsi A", w: 4 }, ...], exp: "pembahasan" }
```

## Menjalankan lokal

Cukup buka `index.html`. Kalau ingin lewat server:

```bash
npm run serve     # http://localhost:5173
```

## Tanya AI (opsional)

Fitur Tanya AI memakai kunci API milikmu sendiri; tidak ada kunci yang ditanam di situs
maupun server perantara.

1. Buat kunci gratis di [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
   (login akun Google → **Create API key**).
2. Selesaikan satu latihan, lalu di bagian **Pembahasan** buka
   **Koneksi AI untuk "Tanya AI"**, pilih **Google Gemini**, tempel kunci, klik **Tes koneksi**.
3. Klik **Tanya AI** pada soal mana pun di pembahasan.

Kunci disimpan hanya di `localStorage` browser ini dan dikirim langsung dari browser ke
penyedia AI. Model bawaan Gemini adalah `gemini-3.8-flash`; kolom **Model** bisa diisi nama
model lain. Penyedia lain (OpenAI, Groq, OpenRouter) membutuhkan kunci masing-masing.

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
index.html        halaman beranda / ujian / hasil
style.css         tampilan (termasuk gaya gambar figural)
app.js            logika ujian, penilaian, riwayat
questions.js      bank soal hasil ekstraksi PDF (format di atas)
generator.js      pembuat soal TKP dan TIU numerik + pendaftaran pool TIU
kisi.js           TWK 5 area kisi-kisi + TIU logika/numerik/kecukupan data
kisi-tiu2.js      TIU tambahan roadmap 2026 (induktif bukti, deret spiral/relasi, tabel pernyataan, dll.)
figural.js        pembuat soal TIU figural SVG (serial, analogi, matriks)
komposisi-tiu.js  komposisi tetap TIU 35 soal + pemanggil pool per kategori
sumber/           skrip & data ekstraksi PDF (tidak dipakai saat aplikasi jalan)
```

## Catatan

- Tidak ada leaderboard; tanpa fitur Tanya AI, tidak ada data yang dikirim ke mana pun.
- Bank TIU dari PDF yang bisa dipakai sebagai teks ada 13 soal — soal
  bergambar/tabel dari PDF dilewati dan digantikan generator figural SVG.
- Sumber soal: `sumber/twk.pdf`, `sumber/tiu.pdf`, `sumber/tkp.pdf`.
