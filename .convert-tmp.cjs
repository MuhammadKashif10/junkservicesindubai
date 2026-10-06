const sharp = require("sharp");
const path = require("path");

const SRC =
  "/tmp/claude-1000/-mnt-d-Projects-Dubai-adnanGMB/f06f3df6-0079-4831-92ba-442cfff84e0f/scratchpad/img";
const OUT = "/mnt/d/Projects/Dubai/adnanGMB/public/blog";

const jobs = [
  ["3616756", "pre-renovation-house-clearance-dubai-featured.webp"],
  ["36035072", "pre-renovation-house-clearance-dubai-kitchen-in-progress.webp"],
  ["19503382", "pre-renovation-house-clearance-dubai-hallway-repaint.webp"],

  ["7857551", "ship-sell-or-dispose-when-relocating-dubai-featured.webp"],
  ["6826029", "ship-sell-or-dispose-when-relocating-dubai-photographing-furniture.webp"],
  ["7345391", "ship-sell-or-dispose-when-relocating-dubai-donation-box.webp"],

  ["38573375", "renting-storage-vs-disposing-dubai-featured.webp"],
  ["31670364", "renting-storage-vs-disposing-dubai-covered-furniture.webp"],
  ["6069544", "renting-storage-vs-disposing-dubai-sorting-trunk.webp"],
];

(async () => {
  for (const [id, name] of jobs) {
    const out = path.join(OUT, name);
    const info = await sharp(path.join(SRC, `${id}.jpg`))
      .resize(1400, 788, { fit: "cover", position: sharp.strategy.attention })
      .webp({ quality: 80 })
      .toFile(out);
    console.log(`${name} ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
  }
})();
