const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/6e7524c6-3d25-4ef7-8dda-5099a8940950/scratchpad/final";
const OUT = "D:/Projects/Adnan/junkservicesindubai/public/blog";
const LIMIT = 260 * 1024;

// Both FeaturedImage and inline ArticleContent images render inside an
// aspect-[16/9] container with object-cover, so crop to 16:9 here rather than
// letting the browser hard-crop a portrait source. Every band below is
// explicit: sharp.strategy.attention has twice picked the wrong band on a
// portrait whose subject sits low in the frame.
const jobs = [
  // ART-096 how to plan an office clearance dubai
  { src: "px-8453801.jpg", crop: { left: 0, top: 60, width: 1200, height: 675 },
    name: "how-to-plan-an-office-clearance-dubai-featured.webp" },
  { src: "px-7071.jpg", crop: { left: 0, top: 60, width: 1200, height: 675 },
    name: "how-to-plan-an-office-clearance-dubai-workstations.webp" },
  { src: "px-2505120.jpg", crop: { left: 0, top: 60, width: 1200, height: 675 },
    name: "how-to-plan-an-office-clearance-dubai-emptied-floor.webp" },
  // ART-097 waste segregation at home dubai
  { src: "px-9475354.jpg", crop: { left: 0, top: 850, width: 1200, height: 675 },
    name: "waste-segregation-at-home-dubai-featured.webp" },
  { src: "px-4868573.jpg", crop: { left: 0, top: 950, width: 1200, height: 675 },
    name: "waste-segregation-at-home-dubai-sorted-streams.webp" },
  { src: "px-8286623.jpg", crop: { left: 0, top: 620, width: 1200, height: 675 },
    name: "waste-segregation-at-home-dubai-rinsed-containers.webp" },
  // ART-098 selling everything before leaving dubai
  { src: "px-19239905.jpg", crop: { left: 46, top: 0, width: 1107, height: 623 },
    name: "selling-everything-before-leaving-dubai-featured.webp" },
  { src: "px-8903655.jpg", crop: { left: 0, top: 62, width: 1200, height: 675 },
    name: "selling-everything-before-leaving-dubai-items-for-sale.webp" },
  { src: "px-4716782.jpg", crop: { left: 0, top: 70, width: 1200, height: 675 },
    name: "selling-everything-before-leaving-dubai-cleared-apartment.webp" },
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
