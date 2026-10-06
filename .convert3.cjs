const sharp = require("sharp"),
  fs = require("fs"),
  path = require("path");
const S = process.argv[2];
const OUT = path.join(__dirname, "public/blog");
const LIMIT = 260 * 1024;
const jobs = [
  ["m1-featured.jpg", "mirror-and-glass-furniture-disposal-dubai-featured.webp"],
  ["m2-wall-mirror.jpg", "mirror-and-glass-furniture-disposal-dubai-wall-mirror.webp"],
  ["m3-frame.jpg", "mirror-and-glass-furniture-disposal-dubai-gilt-frame.webp"],
  ["w1-featured.jpg", "water-dispenser-disposal-dubai-featured.webp"],
  ["w2-bottles.jpg", "water-dispenser-disposal-dubai-returnable-bottles.webp"],
  ["w3-draining.jpg", "water-dispenser-disposal-dubai-draining-down.webp"],
  ["v1-featured.jpg", "vacuum-cleaner-disposal-dubai-featured.webp"],
  ["v2-robot.jpg", "vacuum-cleaner-disposal-dubai-robot-vacuum.webp"],
  ["v3-canister.jpg", "vacuum-cleaner-disposal-dubai-motor-housing.webp"],
];
(async () => {
  for (const [src, name] of jobs) {
    const p = path.join(S, src),
      o = path.join(OUT, name);
    const md = await sharp(p).metadata();
    const w = md.width >= md.height ? 1400 : null,
      h = w ? null : 1400;
    let q = 84,
      buf;
    do {
      buf = await sharp(p)
        .resize({ width: w, height: h, withoutEnlargement: true })
        .webp({ quality: q })
        .toBuffer();
      if (buf.length <= LIMIT) break;
      q -= 6;
    } while (q >= 50);
    fs.writeFileSync(o, buf);
    const m = await sharp(o).metadata();
    console.log(`${name}  ${m.width}x${m.height}  q${q}  ${(buf.length / 1024).toFixed(0)}KB`);
  }
})();
