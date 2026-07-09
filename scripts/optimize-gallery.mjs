import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_GALLERY = path.resolve(ROOT, "public", "gallery");
const NESTED = path.resolve(PUBLIC_GALLERY, "public", "gallery");

const MAX_DIM = 2000;
const TARGET_MAX_BYTES = 1.5 * 1024 * 1024;

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function optimize(src, dst) {
  const img = sharp(src, { failOn: "none" });
  const meta = await img.metadata();
  const base = sharp(src, { failOn: "none" }).resize({
    width: meta.width && meta.height && meta.width >= meta.height ? MAX_DIM : undefined,
    height: meta.width && meta.height && meta.height > meta.width ? MAX_DIM : undefined,
    fit: "inside",
    withoutEnlargement: true,
  });

  const qualities = [82, 78, 74, 70, 66, 62, 58, 54, 50];
  let best = null;
  for (const q of qualities) {
    const buf = await base
      .clone()
      .jpeg({ quality: q, mozjpeg: true, chromaSubsampling: "4:2:0" })
      .toBuffer();
    best = buf;
    if (buf.byteLength <= TARGET_MAX_BYTES) break;
  }
  await fs.writeFile(dst, best);
}

async function main() {
  await fs.mkdir(PUBLIC_GALLERY, { recursive: true });

  if (await exists(NESTED)) {
    const files = (await fs.readdir(NESTED))
      .filter((f) => f.toLowerCase().endsWith(".jpg"))
      .sort();
    for (let i = 0; i < files.length; i++) {
      const src = path.resolve(NESTED, files[i]);
      const dst = path.resolve(PUBLIC_GALLERY, `parquedelasaludpy-${i + 1}.jpg`);
      console.log(`optimize ${files[i]} -> parquedelasaludpy-${i + 1}.jpg`);
      await optimize(src, dst);
    }
    await fs.rm(path.resolve(PUBLIC_GALLERY, "public"), { recursive: true, force: true });
    console.log("removed nested public/gallery/public");
  } else {
    const files = (await fs.readdir(PUBLIC_GALLERY))
      .filter((f) => /^parquedelasaludpy-\d+\.jpg$/.test(f))
      .sort();
    for (const f of files) {
      const p = path.resolve(PUBLIC_GALLERY, f);
      const tmp = `${p}.tmp`;
      await optimize(p, tmp);
      await fs.rename(tmp, p);
    }
    console.log(`optimized ${files.length} gallery images in place`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
