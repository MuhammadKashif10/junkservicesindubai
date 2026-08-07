// One-off: bring the 12 over-weight live blog images down to the current
// pipeline standard (16:9, <=1400px long edge, <=180KB).
//
// Five of them are PORTRAITS being hard-cropped by CSS into an aspect-[16/9]
// object-cover box (Notable Finding #18), so most of their bytes were never
// visible to a reader in the first place. Cropping here makes the framing a
// decision rather than something the browser does unattended.
//
// Originals are backed up to the session scratchpad before this runs.
const sharp = require("sharp");
const fs = require("fs");

const SRC =
  "C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-junkservicesindubai/c25f7197-3e94-4fe2-9cba-5cacf836c4b5/scratchpad/blogbak";
const OUT = "public/blog";
const CAP = 180 * 1024;

// `top` is the explicit 16:9 band. Centred unless a later pass overrides it.
const jobs = [
  // --- portraits: CSS was cropping these blind ---
  { f: "apartment-junk-removal-dubai-featured.webp", top: 539, w: 1400 },
  { f: "apartment-junk-removal-dubai-street.webp", top: 539, w: 1400 },
  { f: "bulky-waste-collection-dubai-sofa-awaiting-collection.webp", top: 435, w: 1400 },
  { f: "home-junk-removal-dubai-featured.webp", top: 750, w: 1600 },
  { f: "villa-junk-removal-dubai-featured.webp", top: 656, w: 1400 },
  // --- landscapes: re-encode, light centre crop where not already 16:9 ---
  { f: "scrap-metal-removal-dubai-featured.webp", top: 0, w: 1600 },
  { f: "electronics-disposal-dubai-featured.webp", top: 0, w: 1600 },
  { f: "garden-waste-removal-dubai-featured.webp", top: 0, w: 1600 },
  { f: "outdoor-furniture-removal-dubai-featured.webp", top: 0, w: 1600 },
  { f: "appliance-removal-dubai-recycling.webp", top: 0, w: 1200 },
  { f: "villa-junk-removal-dubai-pool.webp", top: 72, w: 1400 },
  { f: "home-junk-removal-dubai-living-room.webp", top: 83, w: 1600 },
];

(async () => {
  let before = 0;
  let after = 0;
  for (const j of jobs) {
    const sp = `${SRC}/${j.f}`;
    const b = fs.statSync(sp).size;
    const meta = await sharp(sp).metadata();
    const band = Math.round((j.w * 9) / 16);
    const top = Math.min(j.top, Math.max(0, meta.height - band));
    // Never upscale: a 1200px source stays 1200px. Upscaling to a nominal
    // 1400 standard costs bytes and quality for pixels that were invented.
    const targetW = Math.min(1400, j.w);
    const targetH = Math.round((targetW * 9) / 16);
    let q = 80;
    let info;
    for (;;) {
      info = await sharp(sp)
        .extract({ left: 0, top, width: j.w, height: Math.min(band, meta.height - top) })
        .resize(targetW, targetH, { fit: "cover" })
        .webp({ quality: q })
        .toFile(`${OUT}/${j.f}`);
      if (info.size <= CAP || q <= 56) break;
      q -= 6;
    }
    before += b;
    after += info.size;
    console.log(
      `${String(Math.round(b / 1024) + "KB").padStart(7)} -> ` +
        `${String(Math.round(info.size / 1024) + "KB").padStart(6)}  q${String(q).padEnd(3)} ` +
        `${meta.width}x${meta.height} -> ${info.width}x${info.height}  ${j.f}`,
    );
  }
  console.log(
    `\nTOTAL ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB ` +
      `(-${Math.round((1 - after / before) * 100)}%)`,
  );
})();
