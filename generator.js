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

  window.SKD_GEN = {
    // buat n soal TIU baru
    generate(n) {
      const out = [];
      let last = -1;
      for (let i = 0; i < n; i++) {
        let idx;
        do { idx = Math.floor(Math.random() * TEMPLATES.length); } while (idx === last && TEMPLATES.length > 1);
        last = idx;
        out.push(TEMPLATES[idx]());
      }
      return out;
    },
  };
})();
