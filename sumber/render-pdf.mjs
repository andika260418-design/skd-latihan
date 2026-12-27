import fs from "node:fs";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { createCanvas } from "@napi-rs/canvas";

const [src, out, scaleArg] = process.argv.slice(2);
const scale = Number(scaleArg || 1.6);
console.log("start", src, out, scale);
const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(src)), verbosity: 0 }).promise;
console.log("pages", doc.numPages);
const page = await doc.getPage(1);
const vp = page.getViewport({ scale });
console.log("viewport", vp.width, vp.height);
const canvas = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#fff";
ctx.fillRect(0, 0, canvas.width, canvas.height);
await page.render({ canvasContext: ctx, viewport: vp }).promise;
fs.writeFileSync(out, canvas.toBuffer("image/png"));
console.log("ok", out, canvas.width + "x" + canvas.height);
