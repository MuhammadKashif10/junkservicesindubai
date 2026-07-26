const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/7f03e460-9ac2-462b-bfee-7d311dac0ee7/scratchpad/img";
const OUT = "D:/Projects/Adnan/junkservicesindubai/public/blog";
const LIMIT = 260 * 1024;

const jobs = [
  // ART-069 garage clean out
  { src: `${S}/cluttered_garage/clutter-360058.jpg`, name: "garage-clean-out-dubai-featured.webp" },
  { src: `${S}/pxl_garage_storage/px-5090640.jpg`, name: "garage-clean-out-dubai-stored-items.webp" },
  { src: `${S}/pxl_garage_storage/px-17181949.jpg`, name: "garage-clean-out-dubai-cleared.webp" },
  // ART-070 broken furniture
  { src: `${S}/crop-bulkywaste.jpg`, name: "broken-furniture-removal-dubai-featured.webp" },
  { src: `${S}/pxl_old_furniture/px-11105148.jpg`, name: "broken-furniture-removal-dubai-damaged-cabinet.webp" },
  { src: `${S}/bulky_waste/chair-97968.jpg`, name: "broken-furniture-removal-dubai-dismantled-armchair.webp" },
  // ART-071 freezer
  { src: `${S}/pxl_chest_freezer/px-8289912.jpg`, name: "freezer-removal-dubai-featured.webp" },
  { src: `${S}/pxl_chest_freezer/px-38289057.jpg`, name: "freezer-removal-dubai-empty-interior.webp" },
  { src: `${S}/pxl_chest_freezer/px-5498226.jpg`, name: "freezer-removal-dubai-display-freezers.webp" },
];

(async () => {
  for (const j of jobs) {
    if (!fs.existsSync(j.src)) {
      console.log(`MISSING SOURCE: ${j.src}`);
      continue;
    }
    const dest = path.join(OUT, j.name);
    let q = 80;
    let info;
    for (;;) {
      info = await sharp(j.src)
        .resize(1400, 1400, { fit: "inside", withoutEnlargement: true })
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
