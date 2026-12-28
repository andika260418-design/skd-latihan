// test-flow.cjs — uji alur: mulai latihan -> jawab -> hasil -> pembahasan -> riwayat
const { JSDOM } = require("jsdom");

(async () => {
  const dom = await JSDOM.fromURL("http://localhost:5173/", {
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    beforeParse(window) {
      window.confirm = () => true;
    },
  });
  const w = dom.window;
  await new Promise((r) => w.addEventListener("load", r));
  await new Promise((r) => setTimeout(r, 300));

  const $ = (id) => w.document.getElementById(id);
  console.log("bank info:", $("bankInfo").textContent.slice(0, 90));

  for (const btn of ["btnTWK", "btnFull"]) {
    $("view-home").hidden = false;
    $(btn).click();
    if (!$("durModal").hidden) $("durStart").click(); // mode subtes: konfirmasi dialog waktu (default)
    await new Promise((r) => setTimeout(r, 50));
    const n = w.document.querySelectorAll("#palette .pal").length;
    console.log(`\n[${btn}] soal:`, n, "| meta:", $("qMeta").textContent);

    // jawab semua: pilih opsi pertama tiap soal
    for (let i = 0; i < n; i++) {
      w.document.querySelectorAll("#qOpts .opt")[0].click();
      if (i < n - 1) $("btnNext").click();
    }
    console.log("palette answered:", w.document.querySelectorAll("#palette .pal.answered").length);
    $("btnSubmit").click();
    await new Promise((r) => setTimeout(r, 50));

    console.log("hasil terlihat:", !$("view-result").hidden);
    console.log("total:", $("resTotal").textContent, "|", $("resMeta").textContent);
    console.log("verdict:", $("resVerdict").textContent);
    console.log("subtes:", [...w.document.querySelectorAll("#resTable tr")].map((tr) => tr.textContent.replace(/\s+/g, " ").trim()).join(" || "));
    console.log("pembahasan items:", w.document.querySelectorAll("#review .review-item").length);

    // uji filter
    w.document.querySelector('.filter[data-filter="empty"]').click();
    console.log("filter kosong:", w.document.querySelectorAll("#review .review-item").length, "(harus 0)");
    w.document.querySelector('.filter[data-filter="all"]').click();

    $("btnHome").click();
    await new Promise((r) => setTimeout(r, 30));
  }

  // uji panel Tanya AI (tanpa kunci -> hanya hint, tanpa jaringan)
  const aiBtn = w.document.querySelector("#review button[data-ai]");
  if (aiBtn) {
    aiBtn.click();
    await new Promise((r) => setTimeout(r, 30));
    console.log("panel AI terbuka:", !$("aiModal").hidden, "| bubble konteks:", w.document.querySelectorAll("#aiChat .msg").length);
    $("aiSend").click();
    await new Promise((r) => setTimeout(r, 30));
    console.log("tanpa kunci -> hint:", JSON.stringify($("aiHint").textContent.slice(0, 40)));
    $("aiClose").click();
  }

  console.log("\nriwayat tersimpan:", JSON.parse(w.localStorage.getItem("skd-hist-v1") || "[]").length);
  console.log("riwayat rows:", w.document.querySelectorAll("#histWrap tbody tr").length);
  console.log("bank info setelah 2 sesi:", $("bankInfo").textContent.slice(0, 160));
  dom.window.close();
})();
