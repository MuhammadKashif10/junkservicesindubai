const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S =
  "C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-adnanGMB/d0caa7c0-793d-4ffe-8648-e8d6898ee51a/scratchpad/img";
const OUT = path.join(__dirname, "public/blog");
const LIMIT = 260 * 1024;

const jobs = [
  // ART donate-old-office-furniture-dubai
  { src: "px-6794970.jpg", crop: { left: 0, top: 120, width: 1400, height: 788 },
    name: "donate-old-office-furniture-dubai-featured.webp" },
  { src: "px-19037688.jpg", crop: { left: 0, top: 1000, width: 1400, height: 788 },
    name: "donate-old-office-furniture-dubai-classroom-desks.webp" },
  { src: "px-33686723.jpg", crop: { left: 0, top: 100, width: 1400, height: 788 },
    name: "donate-old-office-furniture-dubai-stacked-chairs.webp" },

  // ART selling-used-office-furniture-dubai
  { src: "px-18435547.jpg", crop: { left: 0, top: 80, width: 1400, height: 788 },
    name: "selling-used-office-furniture-dubai-featured.webp" },
  { src: "px-295480.jpg", crop: { left: 0, top: 80, width: 1400, height: 788 },
    name: "selling-used-office-furniture-dubai-boardroom-chairs.webp" },
  { src: "px-20388126.jpg", crop: { left: 0, top: 610, width: 1400, height: 788 },
    name: "selling-used-office-furniture-dubai-single-chair.webp" },

  // ART data-destruction-office-electronics-dubai
  { src: "px-32892856.jpg", crop: { left: 0, top: 80, width: 1400, height: 788 },
    name: "data-destruction-office-electronics-dubai-featured.webp" },
  { src: "px-17235421.jpg", crop: { left: 0, top: 80, width: 1400, height: 788 },
    name: "data-destruction-office-electronics-dubai-printer-panel.webp" },
  { src: "px-17489152.jpg", crop: { left: 0, top: 75, width: 1400, height: 788 },
    name: "data-destruction-office-electronics-dubai-tower-servers.webp" },
];

(async () => {
  for (const j of jobs) {
    const src = path.join(S, j.src);
    const out = path.join(OUT, j.name);
    let q = 82;
    let buf;
    do {
      buf = await sharp(src)
        .extract(j.crop)
        .resize(1400, 788, { fit: "fill" })
        .webp({ quality: q })
        .toBuffer();
      if (buf.length <= LIMIT) break;
      q -= 6;
    } while (q >= 50);
    fs.writeFileSync(out, buf);
    const m = await sharp(out).metadata();
    console.log(
      `${j.name}  ${m.width}x${m.height}  q${q}  ${(buf.length / 1024).toFixed(0)}KB`,
    );
  }
})();
