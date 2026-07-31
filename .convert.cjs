const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/ce73016f-d500-4117-be5d-31647e810428/scratchpad/img";
const OUT = "D:/Projects/Adnan/junkservicesindubai/public/blog";
const LIMIT = 260 * 1024;

// Both FeaturedImage and inline ArticleContent images render inside an
// aspect-[16/9] container with object-cover, so crop to 16:9 here rather than
// letting the browser hard-crop a portrait source.
const jobs = [
  // ART-087 paint disposal dubai
  { src: `${S}/pxl_paintbucket/px-1887946.jpg`, name: "paint-disposal-dubai-featured.webp" },
  { src: `${S}/pxl_paintbucket/px-5691680.jpg`, name: "paint-disposal-dubai-dried-paint-tin.webp" },
  { src: `${S}/pxl_paintbucket/px-9222200.jpg`, name: "paint-disposal-dubai-tin-and-roller.webp" },
  // ART-088 battery disposal dubai
  { src: `${S}/pxl_usedbatteries/px-1084213.jpg`, name: "battery-disposal-dubai-featured.webp" },
  { src: `${S}/pxl_usedbatteries/px-3639037.jpg`, name: "battery-disposal-dubai-battery-terminals.webp" },
  { src: `${S}/pxl_battery/px-19810744.jpg`, name: "battery-disposal-dubai-rechargeable-cells.webp" },
  // ART-089 moving day waste disposal dubai
  { src: `${S}/pxl_packingboxes/px-4553261.jpg`, name: "moving-day-waste-disposal-dubai-featured.webp" },
  { src: `${S}/pxl_cardboardrecycling/px-1555199.jpg`, name: "moving-day-waste-disposal-dubai-flattened-cardboard.webp" },
  { src: `${S}/pxl_bubblewrap/px-6144421.jpg`, name: "moving-day-waste-disposal-dubai-bubble-wrap.webp" },
];

(async () => {
  for (const j of jobs) {
    if (!fs.existsSync(j.src)) {
      console.log(`MISSING SOURCE: ${j.src}`);
      continue;
    }
    const dest = path.join(OUT, j.name);
    let q = 82;
    let info;
    for (;;) {
      info = await sharp(j.src, { failOn: "none" })
        .resize(1400, 788, { fit: "cover", position: sharp.strategy.attention })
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
