import fs from "node:fs";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { createCanvas } from "@napi-rs/canvas";

const src = "sumber/latihan-skd-ui.pdf";
const doc = await pdfjs.getDocument({
  data: new Uint8Array(fs.readFileSync(src)),
  verbosity: 0,
  useSystemFonts: false,
  disableFontFace: true,
  isEvalSupported: false,
  standardFontDataUrl: "node_modules/pdfjs-dist/standard_fonts/",
}).promise;
for (let p = 1; p <= Math.min(doc.numPages, 3); p++) {
  const page = await doc.getPage(p);
  const vp = page.getViewport({ scale: 2 });
  const canvas = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport: vp, background: "#fff" }).promise;
  fs.writeFileSync("sumber/ui-page" + p + ".png", canvas.toBuffer("image/png"));
  console.log("page", p, "ok", canvas.width + "x" + canvas.height);
}
