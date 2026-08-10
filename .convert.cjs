const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-junkservicesindubai/d9c76292-0794-44eb-8d34-e614ec60bdeb/scratchpad/cand";
const OUT = "D:/Projects/Dubai/junkservicesindubai/public/blog";
const LIMIT = 260 * 1024;

// Both FeaturedImage and inline ArticleContent images render inside an
// aspect-[16/9] container with object-cover, so crop to 16:9 here rather than
// letting the browser hard-crop a portrait source. Every band below is
// explicit: sharp.strategy.attention has repeatedly picked the wrong band on a
// portrait whose subject sits low in the frame (see the 2026-08-08 note).
const jobs = [
  // ART-111 microwave disposal dubai
  { src: "px-17633099.jpg", crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "microwave-disposal-dubai-featured.webp" },
  { src: "px-5591849.jpg", crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "microwave-disposal-dubai-wiping-out.webp" },
  { src: "px-10251355.jpg", crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "microwave-disposal-dubai-ewaste-pile.webp" },
  // ART-112 studio apartment clearance dubai
  { src: "px-29252568.jpg", crop: { left: 0, top: 73, width: 1400, height: 788 },
    name: "studio-apartment-clearance-dubai-featured.webp" },
  { src: "px-19685797.jpg", crop: { left: 0, top: 100, width: 1400, height: 788 },
    name: "studio-apartment-clearance-dubai-kitchenette.webp" },
  { src: "px-4568695.jpg", crop: { left: 0, top: 620, width: 1400, height: 788 },
    name: "studio-apartment-clearance-dubai-packed-boxes.webp" },
  // ART-113 divorce house clearance dubai
  { src: "px-38483628.jpg", crop: { left: 0, top: 131, width: 1400, height: 788 },
    name: "divorce-house-clearance-dubai-featured.webp" },
  { src: "px-4498114.jpg", crop: { left: 0, top: 90, width: 1400, height: 788 },
    name: "divorce-house-clearance-dubai-sorted-boxes.webp" },
  { src: "px-7647750.jpg", crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "divorce-house-clearance-dubai-labelling.webp" },
];

(async () => {
  for (const j of jobs) {
    const src = path.join(S, j.src);
    if (!fs.existsSync(src)) {
      console.log(`MISSING SOURCE: ${src}`);
      continue;
    }
    const dest = path.join(OUT, j.name);
    let q = 82;
    let info;
    for (;;) {
      info = await sharp(src, { failOn: "none" })
        .extract(j.crop)
        .resize(1400, 788, { fit: "cover" })
        .webp({ quality: q })
        .toFile(dest);
      if (info.size <= LIMIT || q <= 50) break;
      q -= 8;
    }
    console.log(
      `${j.name}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB  q${q}`,
    );
  }
})();
