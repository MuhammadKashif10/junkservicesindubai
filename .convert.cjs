const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "/tmp/claude-1000/-mnt-d-Projects-Dubai-adnanGMB/e09a9cdb-af84-4bfd-ab89-454ac4d4883a/scratchpad/img";
const OUT = "/mnt/d/Projects/Dubai/adnanGMB/public/blog";
const LIMIT = 260 * 1024;

const jobs = [
  // ART appliance-removal-for-kitchen-renovation-dubai
  { src: "hi-15124970.jpg", crop: { left: 0, top: 100, width: 2000, height: 1125 },
    name: "appliance-removal-for-kitchen-renovation-dubai-featured.webp" },
  { src: "hi-8293686.jpg", crop: { left: 0, top: 1000, width: 2000, height: 1125 },
    name: "appliance-removal-for-kitchen-renovation-dubai-backsplash-install.webp" },
  { src: "hi-6265838.jpg", crop: { left: 0, top: 110, width: 2000, height: 1125 },
    name: "appliance-removal-for-kitchen-renovation-dubai-finished-kitchen.webp" },

  // ART sustainable-office-furniture-disposal-dubai
  { src: "hi-31176635.jpg", crop: { left: 0, top: 100, width: 2000, height: 1125 },
    name: "sustainable-office-furniture-disposal-dubai-featured.webp" },
  { src: "hi-4170172.jpg", crop: { left: 0, top: 100, width: 2000, height: 1125 },
    name: "sustainable-office-furniture-disposal-dubai-warehouse-storage.webp" },
  { src: "hi-15316722.jpg", crop: { left: 0, top: 1100, width: 2000, height: 1125 },
    name: "sustainable-office-furniture-disposal-dubai-chair-frame-detail.webp" },

  // ART how-often-is-waste-collected-in-dubai
  { src: "hi-8783849.jpg", crop: { left: 0, top: 104, width: 2000, height: 1125 },
    name: "how-often-is-waste-collected-in-dubai-featured.webp" },
  { src: "hi-38559880.jpg", crop: { left: 0, top: 150, width: 2000, height: 1125 },
    name: "how-often-is-waste-collected-in-dubai-outdoor-bin.webp" },
  { src: "hi-119812.jpg", crop: { left: 0, top: 180, width: 2000, height: 1125 },
    name: "how-often-is-waste-collected-in-dubai-bin-detail.webp" },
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
