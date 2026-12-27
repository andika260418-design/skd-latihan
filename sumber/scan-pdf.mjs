import fs from "node:fs";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";

const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(process.argv[2])), verbosity: 0 }).promise;
const page = await doc.getPage(1);
const OPS = pdfjs.OPS;
const nameOf = {};
for (const k in OPS) nameOf[OPS[k]] = k;

const ol = await page.getOperatorList();
let fill = [0, 0, 0], stroke = [0, 0, 0], lw = 1;
const rc = new Map(), sc = new Map(); // resolusi warna
function mul(m, n) { // [a,b,c,d,e,f]
  return [
    m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
  ];
}
let ctm = [1, 0, 0, 1, 0, 0];
const stack = [];
let path = null;
const shapes = [];
let nDraw = 0;
for (let i = 0; i < ol.fnArray.length; i++) {
  const nm = nameOf[ol.fnArray[i]];
  const a = ol.argsArray[i];
  if (nm === "save") stack.push(ctm.slice());
  else if (nm === "restore") ctm = stack.pop() || ctm;
  else if (nm === "transform") ctm = mul(ctm, a);
  else if (nm === "setFillRGBColor") fill = a.map((v) => Math.round(v * 255));
  else if (nm === "setStrokeRGBColor") stroke = a.map((v) => Math.round(v * 255));
  else if (nm === "setLineWidth") lw = a[0];
  else if (nm === "constructPath") {
    const ops = a[0], args = a[2] || a[1] || [];
    // cari rectangle
    let idx = 0;
    for (let j = 0; j < ops.length; j++) {
      const o = ops[j];
      const onc = o & 63;
      if (o === OPS.rectangle || onc === OPS.rectangle) {
        const [x, y, w, h] = args.slice(idx, idx + 4); idx += 4;
        const p1 = [x, y], p2 = [x + w, y + h];
        const tx = (p) => [p[0] * ctm[0] + p[1] * ctm[2] + ctm[4], p[0] * ctm[1] + p[1] * ctm[3] + ctm[5]];
        shapes.push({ rect: [...tx(p1), ...tx(p2)] });
      } else if (o === OPS.moveTo || onc === OPS.moveTo || o === OPS.lineTo || onc === OPS.lineTo) {
        // abaikan, cukup catat bentuk non-rect via count args
        idx += 2;
        if (o === OPS.lineTo || onc === OPS.lineTo) { /* segment */ }
      } else if (o === OPS.curveTo || onc === OPS.curveTo) { idx += 6; }
      else if (o === OPS.closePath || onc === OPS.closePath) { /* no args */ }
    }
    path = { count: 1 };
  } else if (nm === "fill" || (nm && nm.startsWith("eoFill")) || nm === "fillStroke" || nm === "eoFillStroke") {
    const key = fill.join(",");
    rc.set(key, (rc.get(key) || 0) + 1);
    nDraw++;
  } else if (nm === "stroke" || nm === "closeStroke") {
    const key = stroke.join(",");
    sc.set(key, (sc.get(key) || 0) + 1);
  }
}
console.log("fill colors:", [...rc.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12));
console.log("stroke colors:", [...sc.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8));
console.log("jumlah segmen gambar:", nDraw, "| rect terdeteksi:", shapes.length);
console.log("contoh rect:", shapes.slice(0, 14).map((s) => s.rect.map((v) => Math.round(v / 10) ).join(",")).join(" | "));
