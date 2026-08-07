const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-junkservicesindubai/c25f7197-3e94-4fe2-9cba-5cacf836c4b5/scratchpad/final";
const OUT = "D:/Projects/Dubai/junkservicesindubai/public/blog";
const LIMIT = 260 * 1024;

// Both FeaturedImage and inline ArticleContent images render inside an
// aspect-[16/9] container with object-cover, so crop to 16:9 here rather than
// letting the browser hard-crop a portrait source. Every band below is
// explicit: sharp.strategy.attention has twice picked the wrong band on a
// portrait whose subject sits low in the frame.
const jobs = [
  // ART-105 junk removal for property managers dubai
  { src: "px-7937362.jpg", crop: { left: 0, top: 80, width: 1400, height: 788 },
    name: "junk-removal-for-property-managers-dubai-featured.webp" },
  { src: "px-7533757.jpg", crop: { left: 0, top: 80, width: 1400, height: 788 },
    name: "junk-removal-for-property-managers-dubai-unit-corridor.webp" },
  { src: "px-33094438.jpg", crop: { left: 0, top: 80, width: 1400, height: 788 },
    name: "junk-removal-for-property-managers-dubai-residential-block.webp" },
  // ART-106 diy junk removal vs professional service
  { src: "px-4971224.jpg", crop: { left: 0, top: 73, width: 1400, height: 788 },
    name: "diy-junk-removal-vs-professional-dubai-featured.webp" },
  { src: "px-14356376.jpg", crop: { left: 0, top: 790, width: 1400, height: 788 },
    name: "diy-junk-removal-vs-professional-dubai-dumped-sofa.webp" },
  { src: "px-4487485.jpg", crop: { left: 0, top: 73, width: 1400, height: 788 },
    name: "diy-junk-removal-vs-professional-dubai-loading-crew.webp" },
  // ART-107 baby furniture disposal dubai
  { src: "px-37185810.jpg", crop: { left: 0, top: 620, width: 1400, height: 788 },
    name: "baby-furniture-disposal-dubai-featured.webp" },
  { src: "px-7491085.jpg", crop: { left: 0, top: 73, width: 1400, height: 788 },
    name: "baby-furniture-disposal-dubai-dismantled-cot.webp" },
  { src: "px-4713256.jpg", crop: { left: 0, top: 73, width: 1400, height: 788 },
    name: "baby-furniture-disposal-dubai-nursery-corner.webp" },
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
