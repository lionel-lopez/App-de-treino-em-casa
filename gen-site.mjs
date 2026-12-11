import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const out = path.join(dir, "site-build", "img");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const ex = JSON.parse(fs.readFileSync(path.join(dir, "exercises.json"), "utf8"));

for (const e of ex) {
  const d = path.join(out, e.id);
  fs.mkdirSync(d, { recursive: true });
  // Usa a primeira imagem, reduz para ~160px de largura, qualidade 60
  const src = path.join(dir, "img", e.imagens[0]);
  if (fs.existsSync(src)) {
    await sharp(src)
      .resize(160, 120, { fit: "cover" })
      .jpeg({ quality: 60 })
      .toFile(path.join(d, "0.jpg"));
  }
}

console.log("thumbs gerados para", ex.length, "exercícios");
const total = (await fs.promises.readdir(out, { withFileTypes: true })).flatMap(d =>
  fs.promises.readdir(path.join(out, d.name), { withFileTypes: true })
).filter(f => f.isFile()).length;
console.log("arquivos de imagem:", total);
