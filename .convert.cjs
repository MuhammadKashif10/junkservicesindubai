const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-adnanGMB/4cd19f80-f60c-44c2-86d2-01ad264cbe41/scratchpad/cand";
const OUT = "D:/Projects/Dubai/adnanGMB/public/blog";
const LIMIT = 260 * 1024;

// Both FeaturedImage and inline ArticleContent images render inside an
// aspect-[16/9] container with object-cover, so crop to 16:9 here rather than
// letting the browser hard-crop a portrait source. Every band below is
// explicit: sharp.strategy.attention has repeatedly picked the wrong band on a
// portrait whose subject sits low in the frame (see the 2026-08-08 note).
const jobs = [
  // ART-117 bedroom clearance dubai
  { src: "px-8142055.jpg", crop: { left: 0, top: 73, width: 1400, height: 788 },
    name: "bedroom-clearance-dubai-featured.webp" },
  { src: "px-12945027.jpg", crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "bedroom-clearance-dubai-wardrobe-contents.webp" },
  { src: "px-7005699.jpg", crop: { left: 0, top: 73, width: 1400, height: 788 },
    name: "bedroom-clearance-dubai-stripped-bed.webp" },
  // ART-118 salon and spa clearance dubai
  { src: "px-9146943.jpg", crop: { left: 0, top: 131, width: 1400, height: 788 },
    name: "salon-and-spa-clearance-dubai-featured.webp" },
  { src: "px-7750144.jpg", crop: { left: 0, top: 700, width: 1400, height: 788 },
    name: "salon-and-spa-clearance-dubai-styling-station.webp" },
  { src: "px-6628520.jpg", crop: { left: 0, top: 1300, width: 1400, height: 788 },
    name: "salon-and-spa-clearance-dubai-treatment-room.webp" },
  // ART-119 clinic furniture disposal dubai
  { src: "px-8459996.jpg", crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "clinic-furniture-disposal-dubai-featured.webp" },
  { src: "px-14267571.jpg", crop: { left: 0, top: 950, width: 1400, height: 788 },
    name: "clinic-furniture-disposal-dubai-treatment-couch.webp" },
  { src: "px-5827294.jpg", crop: { left: 0, top: 72, width: 1400, height: 788 },
    name: "clinic-furniture-disposal-dubai-storage-cabinet.webp" },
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
