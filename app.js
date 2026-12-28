// app.js — logika latihan SKD
const BANK = window.SKD_BANK;
const PG = { TWK: 65, TIU: 80, TKP: 166 };
const COMP = { TWK: 30, TIU: 35, TKP: 45 }; // komposisi resmi
const MODES = {
  full: { label: "Simulasi Penuh", count: { twk: 30, tiu: 35, tkp: 45 }, minutes: 100 },
  twk:  { label: "Latihan TWK", count: { twk: 30, tiu: 0, tkp: 0 }, minutes: 0 },
  tiu:  { label: "Latihan TIU", count: { twk: 0, tiu: 35, tkp: 0 }, minutes: 0 },
  tkp:  { label: "Latihan TKP", count: { twk: 0, tiu: 0, tkp: 45 }, minutes: 0 },
};
const USED_KEY = "skd-used-v1";
const HIST_KEY = "skd-hist-v1";
const NAME_KEY = "skd-name";
const $ = (id) => document.getElementById(id);

const state = {
  mode: null, questions: [], answers: {}, flagged: new Set(), cur: 0,
  startAt: 0, deadline: 0, timerId: null, filter: "all", view: null,
  submitted: false, name: "",
};

function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
};
const DETAIL_MAX = 4; // detail soal+jawaban disimpan untuk 4 latihan terakhir (1 sesi penuh ~220 KB)

// ---------- penanda soal terpakai ----------
function used() { return store.get(USED_KEY, { twk: [], tiu: [], tkp: [] }); }
function saveUsed(u) { store.set(USED_KEY, u); }

// Ambil n soal bank yang belum terpakai; kalau habis, penanda seksi itu direset.
function takeFromBank(sec, n, u) {
  const bank = BANK[sec] || [];
  let pool = bank.map((_, i) => i).filter((i) => !u[sec].includes(i));
  if (pool.length < n) { u[sec] = []; pool = bank.map((_, i) => i); }
  const chosen = shuffle(pool).slice(0, Math.min(n, pool.length));
  u[sec].push(...chosen);
  return chosen.map((i) => ({ sec, ...bank[i], id: sec + i }));
}

function toSession(raw, sec) {
  if (sec === "TKP") {
    const opts = shuffle(raw.opts.map((o) => ({ text: o.t, weight: o.w })));
    return { sec, q: raw.q, opts, exp: raw.exp, id: raw.id || "gen" };
  }
  const opts = shuffle(raw.opts.map((t, i) => ({ text: t, correct: i === raw.ans })));
  return { sec, q: raw.q, opts, exp: raw.exp, id: raw.id || "gen" };
}

const CAP = { twk: 12, tiu: 12, tkp: 15 }; // porsi maks soal bank PDF per sesi, sisanya dibuat generator

function buildSession(mode) {
  const u = used();
  const n = MODES[mode].count;
  const G = window.SKD_GEN;
  const twk = takeFromBank("twk", Math.min(n.twk, CAP.twk), u).map((r) => toSession(r, "TWK"));
  if (twk.length < n.twk) twk.push(...G.generateTWK(n.twk - twk.length).map((r) => toSession(r, "TWK")));
  const tiu = takeFromBank("tiu", Math.min(n.tiu, CAP.tiu), u).map((r) => toSession(r, "TIU"));
  if (tiu.length < n.tiu) tiu.push(...G.generate(n.tiu - tiu.length).map((r) => toSession(r, "TIU")));
  const tkp = takeFromBank("tkp", Math.min(n.tkp, CAP.tkp), u).map((r) => toSession(r, "TKP"));
  if (tkp.length < n.tkp) tkp.push(...G.generateTKP(n.tkp - tkp.length).map((r) => toSession(r, "TKP")));
  saveUsed(u);
  // urutan sesuai ujian resmi: blok TWK, lalu TIU, lalu TKP
  return [...shuffle(twk), ...shuffle(tiu), ...shuffle(tkp)];
}

// ---------- tampilan ----------
function show(view) {
  ["view-home", "view-exam", "view-result"].forEach((v) => { $(v).hidden = v !== view; });
  window.scrollTo(0, 0);
}

function bankInfo() {
  const u = used();
  const left = (sec) => BANK[sec].length - u[sec].filter((i) => i < BANK[sec].length).length;
  $("bankInfo").textContent =
    `Bank PDF: ${BANK.twk.length} TWK, ${BANK.tiu.length} TIU, ${BANK.tkp.length} TKP. ` +
    `Tiap sesi memakai sebagian bank (12 TWK, 12 TIU, 15 TKP) dan sisanya dibuat baru oleh generator sesuai kisi-kisi SKD.`;
  $("bankResetInfo").textContent =
    "Penanda ini membuat soal tidak diulang sampai bank habis. Reset kalau kamu ingin mengulang dari awal.";
}

function startExam(mode, minsOverride) {
  state.mode = mode;
  state.questions = buildSession(mode);
  state.answers = {};
  state.flagged = new Set();
  state.cur = 0;
  state.submitted = false;
  state.startAt = Date.now();
  // Simulasi Penuh = 100 menit; mode subtes memakai durasi yang dipilih user di dialog (0 = tanpa batas)
  const mins = mode === "full" ? MODES[mode].minutes : (typeof minsOverride === "number" ? minsOverride : 0);
  state.deadline = mins ? state.startAt + mins * 60000 : Infinity;
  state.filter = "all";
  state.name = ($("nameInput").value || "").trim();
  store.set(NAME_KEY, state.name);
  $("examMode").textContent = `${MODES[mode].label} · SKD CPNS`;
  const clock = document.querySelector(".exam-clock");
  if (clock) clock.hidden = !mins; // sembunyikan jam kalau tanpa batas waktu
  $("examName").textContent = "Nama: " + (state.name || "—");
  show("view-exam");
  renderQuestion();
  clearInterval(state.timerId);
  state.timerId = setInterval(tick, 1000);
  tick();
}

function tick() {
  if (!isFinite(state.deadline)) return; // tanpa batas waktu -> tidak ada hitung mundur
  const left = Math.max(0, Math.round((state.deadline - Date.now()) / 1000));
  const m = String(Math.floor(left / 60)).padStart(2, "0");
  const s = String(left % 60).padStart(2, "0");
  $("timer").textContent = `${m}:${s}`;
  const clock = document.querySelector(".exam-clock");
  if (clock) clock.classList.toggle("low", left <= 300);
  if (left === 0 && !state.submitted) {
    alert("Waktu habis — jawaban dikirim otomatis.");
    submitExam(true);
  }
}

function renderQuestion() {
  const q = state.questions[state.cur];
  $("qMeta").textContent = `Soal ${state.cur + 1} dari ${state.questions.length}`;
  $("qText").textContent = q.q;
  const box = $("qOpts");
  box.textContent = "";
  q.opts.forEach((o, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt" + (state.answers[state.cur] === i ? " selected" : "");
    b.innerHTML = `<span class="ltr">${"ABCDE"[i]}</span><span>${escapeHtml(o.text)}</span>`;
    b.onclick = () => { state.answers[state.cur] = i; renderQuestion(); };
    box.appendChild(b);
  });
  const isFlag = state.flagged.has(state.cur);
  $("btnFlag").textContent = isFlag ? "Hapus tanda ragu-ragu" : "Tandai ragu-ragu";
  $("flagInfo").textContent = `Ditandai ragu-ragu: ${state.flagged.size}`;
  const totalSubtes = state.questions.filter((x) => x.sec === q.sec).length;
  $("sideInfo").textContent = `Subtes saat ini: ${q.sec} · ${totalSubtes} soal`;
  $("btnPrev").disabled = state.cur === 0;
  $("btnNext").disabled = state.cur === state.questions.length - 1;
  renderPalette();
}

function renderPalette() {
  const pal = $("palette");
  pal.textContent = "";
  state.questions.forEach((q, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pal" + (state.answers[i] !== undefined ? " answered" : "") +
      (state.flagged.has(i) ? " flagged" : "") + (i === state.cur ? " current" : "");
    b.textContent = i + 1;
    b.onclick = () => { state.cur = i; renderQuestion(); };
    pal.appendChild(b);
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// ---------- penilaian ----------
function scoreExam(qs, answers) {
  const r = { twk: 0, tiu: 0, tkp: 0, twkN: 0, tiuN: 0, tkpN: 0, twkQ: 0, tiuQ: 0, tkpQ: 0, twkC: 0, tiuC: 0, tkpC: 0 };
  qs.forEach((q, i) => {
    const key = q.sec.toLowerCase();
    r[key + "Q"]++;
    const sel = answers[i];
    if (sel === undefined) return;
    const o = q.opts[sel];
    if (q.sec === "TKP") { r.tkp += o.weight; r.tkpN++; r.tkpC++; }
    else if (o.correct) { r[key] += 5; r[key + "C"]++; }
    if (q.sec !== "TKP") r[key + "N"]++;
  });
  r.total = r.twk + r.tiu + r.tkp;
  return r;
}

function saveHistory(res) {
  const h = store.get(HIST_KEY, []);
  h.unshift({
    at: Date.now(), mode: state.mode, total: res.total,
    twk: res.twk, tiu: res.tiu, tkp: res.tkp,
    twkQ: res.twkQ, tiuQ: res.tiuQ, tkpQ: res.tkpQ,
    durasi: Math.max(0, Math.round((Date.now() - state.startAt) / 1000)),
    detail: { questions: state.questions, answers: state.answers, flagged: [...state.flagged] },
  });
  const list = h.slice(0, 20);
  list.forEach((e, i) => { if (i >= DETAIL_MAX) e.detail = null; });
  // kalau kuota localStorage penuh, buang detail paling lama lalu coba lagi
  while (!store.set(HIST_KEY, list)) {
    const oldest = [...list].reverse().find((e) => e.detail);
    if (!oldest) break;
    oldest.detail = null;
  }
}

const fmtDate = (ts) => new Date(ts).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "2-digit", hour: "2-digit", minute: "2-digit" });
// label mode — mode lama ("short") yang tersimpan di riwayat tetap bisa ditampilkan
const modeLabel = (m) => (MODES[m] || { label: m === "short" ? "Latihan Singkat (lama)" : m }).label;

function renderResult() {
  const { qs, answers, mode, at, live } = state.view;
  const res = (state.result = scoreExam(qs, answers));
  const maxTotal = res.twkQ * 5 + res.tiuQ * 5 + res.tkpQ * 5;
  // subtes yang benar-benar diikuti di sesi ini
  const tested = ["TWK", "TIU", "TKP"].filter((s) => res[s.toLowerCase() + "Q"] > 0);

  $("resTotal").textContent = res.total;
  $("resMeta").textContent = live
    ? `${modeLabel(mode)} · ${qs.length} soal · dari maksimal ${maxTotal}`
    : `Dari riwayat ${fmtDate(at)} · ${modeLabel(mode)} · ${qs.length} soal · maks ${maxTotal}`;

  const rows = tested.map((sec) => {
    const k = sec.toLowerCase();
    const n = res[k];
    const ok = n >= PG[sec];
    const benar = sec === "TKP" ? "&mdash;" : res[k + "C"];
    return `<tr><td>${sec}</td><td>${res[k + "Q"]}</td><td>${benar}</td><td>${n}</td><td>${PG[sec]}</td>
      <td class="${ok ? "ok" : "no"}">${ok ? "LOLOS" : "BELUM"}</td></tr>`;
  });
  $("resTable").innerHTML = rows.join("");
  $("resNote").textContent =
    `Nilai: ${tested.map((s) => `${s} ${res[s.toLowerCase()]}`).join(", ")}${tested.length < 3 ? ". Subtes yang tidak diikuti tidak dinilai." : "."}`;

  const lolos = tested.every((s) => res[s.toLowerCase()] >= PG[s]);
  const detail = tested.map((s) => `${s} ${res[s.toLowerCase()]}`).join(", ");
  $("resVerdict").innerHTML = lolos
    ? `<span class="verdict-ok">✓ Passing grade terpenuhi — ${detail}.</span>`
    : `<span class="verdict-no">✗ Belum lolos passing grade: ${tested.filter((s) => res[s.toLowerCase()] < PG[s]).join(", ")}.</span>`;

  renderReview();
  renderHistory();
  show("view-result");
  clearInterval(state.timerId);
}

// buka lagi hasil latihan lama dari riwayat
function openHistory(i) {
  const e = store.get(HIST_KEY, [])[i];
  if (!e || !e.detail) return;
  state.view = {
    qs: e.detail.questions, answers: e.detail.answers, flagged: new Set(e.detail.flagged || []),
    mode: e.mode, at: e.at, live: false,
  };
  state.filter = "all";
  document.querySelectorAll(".filter").forEach((x) => x.classList.toggle("active", x.dataset.filter === "all"));
  renderResult();
}

function renderReview() {
  const box = $("review");
  box.textContent = "";
  const items = state.view.qs
    .map((q, i) => ({ q, i, sel: state.view.answers[i] }))
    .filter(({ q, i, sel }) => {
      if (state.filter === "wrong") return q.sec !== "TKP" && sel !== undefined && !q.opts[sel].correct;
      if (state.filter === "empty") return sel === undefined;
      if (state.filter === "flag") return state.view.flagged && state.view.flagged.has(i);
      return true;
    });

  items.forEach(({ q, i, sel }) => {
    const div = document.createElement("div");
    div.className = "review-item";
    const opts = q.opts.map((o, oi) => {
      const isSel = sel === oi;
      const isKey = q.sec === "TKP" ? o.weight === 5 : o.correct;
      const cls = isSel ? (isKey ? "correct" : "wrong") : isKey ? "correct" : "";
      const w = q.sec === "TKP" ? `<span class="rw">${o.weight} poin</span>` : "";
      return `<div class="ro ${cls}">${"ABCDE"[oi]}. ${escapeHtml(o.text)}${w}</div>`;
    }).join("");
    const flagTag = state.view.flagged && state.view.flagged.has(i) ? " · ragu-ragu" : "";
    div.innerHTML =
      `<div class="tag">Soal ${i + 1} · ${q.sec}${flagTag}</div>
       <div class="rq">${escapeHtml(q.q)}</div>
       ${opts}
       <div class="exp"><b>Pembahasan:</b> ${escapeHtml(q.exp)}</div>`;
    box.appendChild(div);
  });

  if (!items.length) box.innerHTML = `<p class="note">Tidak ada soal pada filter ini.</p>`;
}

function submitExam(auto) {
  if (state.submitted) return;
  const empty = state.questions.length - Object.keys(state.answers).length;
  if (!auto && empty > 0 && !confirm(`Masih ada ${empty} soal belum dijawab (nilai 0). Kirim sekarang?`)) return;
  state.submitted = true;
  clearInterval(state.timerId);
  saveHistory(scoreExam(state.questions, state.answers));
  state.view = {
    qs: state.questions, answers: state.answers, flagged: state.flagged,
    mode: state.mode, at: Date.now(), live: true,
  };
  state.filter = "all";
  document.querySelectorAll(".filter").forEach((x) => x.classList.toggle("active", x.dataset.filter === "all"));
  renderResult();
}

// ---------- riwayat ----------
function renderHistory() {
  const h = store.get(HIST_KEY, []);
  const wrap = $("histWrap");
  if (!h.length) { wrap.innerHTML = `<p class="note">Belum ada riwayat.</p>`; return; }
  wrap.innerHTML =
    `<div class="table-wrap"><table><thead><tr><th>Waktu</th><th>Mode</th><th>Total</th><th>TWK</th><th>TIU</th><th>TKP</th><th>Soal</th></tr></thead><tbody>` +
    h.map((r, i) =>
      `<tr><td>${fmtDate(r.at)}</td><td>${modeLabel(r.mode)}</td><td><b>${r.total}</b></td>` +
      `<td>${r.twk}</td><td>${r.tiu}</td><td>${r.tkp}</td>` +
      `<td>${r.detail ? `<button class="link-btn" data-hist="${i}">Lihat</button>` : `<span class="note">tidak tersimpan</span>`}</td></tr>`
    ).join("") +
    `</tbody></table></div>
     <p class="note">Detail soal + pembahasan disimpan untuk ${DETAIL_MAX} latihan terakhir. Yang lebih lama hanya menyimpan nilai.</p>`;
}

// ---------- event ----------
$("btnFull").onclick = () => startExam("full");
$("btnTWK").onclick = () => openDurModal("twk");
$("btnTIU").onclick = () => openDurModal("tiu");
$("btnTKP").onclick = () => openDurModal("tkp");
$("btnPrev").onclick = () => { if (state.cur > 0) { state.cur--; renderQuestion(); } };
$("btnNext").onclick = () => { if (state.cur < state.questions.length - 1) { state.cur++; renderQuestion(); } };
$("btnSubmit").onclick = () => submitExam(false);
$("btnFlag").onclick = () => {
  if (state.flagged.has(state.cur)) state.flagged.delete(state.cur);
  else state.flagged.add(state.cur);
  renderQuestion();
};
$("btnHome").onclick = () => { bankInfo(); renderHistory(); show("view-home"); };
$("btnRetake").onclick = () => {
  const m = state.view ? state.view.mode : "full";
  if (m === "full" || !m) startExam("full");
  else openDurModal(m); // mode subtes: tanya ulang waktunya
};
$("histWrap").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-hist]");
  if (b) openHistory(Number(b.dataset.hist));
});
$("btnClearHist").onclick = () => {
  if (confirm("Hapus semua riwayat di browser ini?")) { store.set(HIST_KEY, []); renderHistory(); }
};
$("btnResetUsed").onclick = () => {
  if (confirm("Reset penanda soal terpakai? Soal yang sudah pernah keluar bisa muncul lagi.")) {
    saveUsed({ twk: [], tiu: [], tkp: [] });
    bankInfo();
  }
};
document.querySelectorAll(".filter").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll(".filter").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    state.filter = b.dataset.filter;
    renderReview();
  };
});

document.addEventListener("keydown", (e) => {
  if ($("view-exam").hidden) return;
  const k = e.key.toUpperCase();
  if ("ABCDE".includes(k)) {
    const idx = "ABCDE".indexOf(k);
    if (idx < state.questions[state.cur].opts.length) { state.answers[state.cur] = idx; renderQuestion(); }
  } else if (e.key === "ArrowLeft" && state.cur > 0) { state.cur--; renderQuestion(); }
  else if (e.key === "ArrowRight" && state.cur < state.questions.length - 1) { state.cur++; renderQuestion(); }
});

bankInfo();
renderHistory();
$("nameInput").value = store.get(NAME_KEY, "") || "";
$("nameInput").addEventListener("change", (e) => store.set(NAME_KEY, e.target.value.trim()));

// ---------- dialog pilih batas waktu (mode subtes) ----------
let pendingMode = null;
function openDurModal(mode) {
  pendingMode = mode;
  $("durTitle").textContent = `Latihan ${mode.toUpperCase()} \u00b7 pilih batas waktu`;
  const last = store.get("skd-dur", 0);
  const chips = [...$("durChips").children];
  const match = chips.find((c) => Number(c.dataset.dur) === last);
  chips.forEach((c) => c.classList.toggle("active", c === match));
  // pilihan custom tanpa chip (mis. 2 menit) tetap ditampilkan di kolom isi sendiri
  $("durCustom").value = match || !last ? "" : String(last);
  $("durModal").hidden = false;
}
function closeDurModal() { $("durModal").hidden = true; pendingMode = null; }
function chosenMinutes() {
  const custom = Number($("durCustom").value);
  if (custom > 0) return Math.min(480, Math.round(custom));
  const active = [...$("durChips").children].find((c) => c.classList.contains("active"));
  return active ? Number(active.dataset.dur) : 0;
}
$("durChips").addEventListener("click", (e) => {
  const c = e.target.closest(".dur-chip");
  if (!c) return;
  [...$("durChips").children].forEach((x) => x.classList.toggle("active", x === c));
  $("durCustom").value = "";
});
$("durCustom").addEventListener("input", () => {
  if ($("durCustom").value) [...$("durChips").children].forEach((c) => c.classList.remove("active"));
});
$("durCustom").addEventListener("keydown", (e) => { if (e.key === "Enter") $("durStart").click(); });
$("durStart").onclick = () => {
  if (!pendingMode) return;
  const mins = chosenMinutes();
  store.set("skd-dur", mins); // simpan pilihan terakhir untuk kali berikutnya
  const mode = pendingMode;
  closeDurModal();
  startExam(mode, mins);
};
$("durCancel").onclick = closeDurModal;
$("durModal").addEventListener("click", (e) => { if (e.target === $("durModal")) closeDurModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("durModal").hidden) closeDurModal(); });
