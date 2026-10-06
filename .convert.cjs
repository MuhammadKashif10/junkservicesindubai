const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S =
  "C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-adnanGMB/7b814e87-66ce-4727-a812-bba1100321a0/scratchpad/final";
const OUT = path.join(__dirname, "public/blog");
const LIMIT = 260 * 1024;

const jobs = [
  // ART-144 glass-recycling-dubai
  {
    src: "g1.jpg",
    crop: { left: 0, top: 650, width: 1400, height: 788 },
    name: "glass-recycling-dubai-featured.webp",
  },
  {
    src: "g2.jpg",
    crop: { left: 0, top: 550, width: 1400, height: 788 },
    name: "glass-recycling-dubai-empty-jars.webp",
  },
  {
    src: "g3.jpg",
    crop: { left: 0, top: 60, width: 1280, height: 720 },
    name: "glass-recycling-dubai-broken-shards.webp",
  },

  // ART-145 textile-recycling-dubai
  {
    src: "t1.jpg",
    crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "textile-recycling-dubai-featured.webp",
  },
  {
    src: "t2.jpg",
    crop: { left: 0, top: 980, width: 1400, height: 788 },
    name: "textile-recycling-dubai-folded-stack.webp",
  },
  {
    src: "t3.jpg",
    crop: { left: 0, top: 500, width: 1400, height: 788 },
    name: "textile-recycling-dubai-fabric-offcuts.webp",
  },

  // ART-146 mobile-phone-recycling-dubai
  {
    src: "p1.jpg",
    crop: { left: 0, top: 73, width: 1400, height: 788 },
    name: "mobile-phone-recycling-dubai-featured.webp",
  },
  {
    src: "p2.jpg",
    crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "mobile-phone-recycling-dubai-opened-handset.webp",
  },
  {
    src: "p3.jpg",
    crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "mobile-phone-recycling-dubai-charging-cables.webp",
  },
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
    console.log(`${j.name}  ${m.width}x${m.height}  q${q}  ${(buf.length / 1024).toFixed(0)}KB`);
  }
})();
