const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-junkservicesindubai/8b6bb000-98cc-42c7-86be-fe57308948f5/scratchpad/final";
const OUT = "D:/Projects/Dubai/junkservicesindubai/public/blog";
const LIMIT = 260 * 1024;

// Both FeaturedImage and inline ArticleContent images render inside an
// aspect-[16/9] container with object-cover, so crop to 16:9 here rather than
// letting the browser hard-crop a portrait source. Every band below is
// explicit: sharp.strategy.attention has twice picked the wrong band on a
// portrait whose subject sits low in the frame.
const jobs = [
  // ART-102 storage unit clean out dubai
  { src: "px-37691781.jpg", crop: { left: 0, top: 70, width: 1200, height: 675 },
    name: "storage-unit-clean-out-dubai-featured.webp" },
  { src: "px-29653988.jpg", crop: { left: 0, top: 750, width: 1200, height: 675 },
    name: "storage-unit-clean-out-dubai-stored-boxes.webp" },
  { src: "px-5759145.jpg", crop: { left: 0, top: 120, width: 1200, height: 675 },
    name: "storage-unit-clean-out-dubai-facility-aisle.webp" },
  // ART-103 balcony junk removal dubai
  { src: "px-16150782.jpg", crop: { left: 0, top: 600, width: 1200, height: 675 },
    name: "balcony-junk-removal-dubai-featured.webp" },
  { src: "px-30963921.jpg", crop: { left: 0, top: 60, width: 1200, height: 675 },
    name: "balcony-junk-removal-dubai-weathered-furniture.webp" },
  { src: "px-32587066.jpg", crop: { left: 0, top: 400, width: 1200, height: 675 },
    name: "balcony-junk-removal-dubai-tower-balconies.webp" },
  // ART-104 maid room clearance dubai
  { src: "px-35618218.jpg", crop: { left: 0, top: 110, width: 1200, height: 675 },
    name: "maid-room-clearance-dubai-featured.webp" },
  { src: "px-35110643.jpg", crop: { left: 0, top: 650, width: 1200, height: 675 },
    name: "maid-room-clearance-dubai-narrow-doorway.webp" },
  { src: "px-4820731.jpg", crop: { left: 0, top: 500, width: 1200, height: 675 },
    name: "maid-room-clearance-dubai-overflow-store.webp" },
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
