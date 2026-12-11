// Converte uma imagem de 2 paineis (inicio/fim) em dois quadros 4:3 para o app.
// Uso: node ela-frame.cjs <imagem-2-paineis.png> <Exercise_Id>
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const [src, id] = process.argv.slice(2);
if (!src || !id) {
  console.error("uso: node ela-frame.cjs <imagem> <Exercise_Id>");
  process.exit(1);
}

const W = 1200, H = 900;

async function frame(buf, out) {
  const base = await sharp(buf)
    .resize(W, H, { fit: "cover" })
    .blur(26)
    .modulate({ brightness: 0.42, saturation: 0.9 })
    .toBuffer();
  const fg = await sharp(buf)
    .resize(W, H, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  await sharp(base)
    .composite([{ input: fg }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out);
}

(async () => {
  const meta = await sharp(src).metadata();
  const half = Math.floor(meta.width / 2);
  const dir = path.join(__dirname, "img", "ela", id);
  fs.mkdirSync(dir, { recursive: true });
  const left = await sharp(src).extract({ left: 0, top: 0, width: half - 2, height: meta.height }).png().toBuffer();
  const right = await sharp(src).extract({ left: half + 2, top: 0, width: meta.width - half - 2, height: meta.height }).png().toBuffer();
  await frame(left, path.join(dir, "0.jpg"));
  await frame(right, path.join(dir, "1.jpg"));
  console.log("ok:", dir, fs.statSync(path.join(dir, "0.jpg")).size, fs.statSync(path.join(dir, "1.jpg")).size);
})();
