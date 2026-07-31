const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S = "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/08a35794-3dda-429e-b53b-57288113df59/scratchpad/img";
const OUT = "D:/Projects/Adnan/junkservicesindubai/public/blog";
const LIMIT = 260 * 1024;

const jobs = [
  // ART-084 junk removal vs skip hire
  { src: `${S}/pxl_dumpster/px-33842119.jpg`, name: "junk-removal-vs-skip-hire-dubai-featured.webp" },
  { src: `${S}/pxl_wastecontainer/px-31868429.jpg`, name: "junk-removal-vs-skip-hire-dubai-skip-on-street.webp" },
  { src: `${S}/px_bulkywaste/bulky-waste-2049012.jpg`, name: "junk-removal-vs-skip-hire-dubai-furniture-for-collection.webp" },
  // ART-085 hazardous household waste
  { src: `${S}/pxl_cleaning/px-5217889.jpg`, name: "hazardous-household-waste-disposal-dubai-featured.webp" },
  { src: `${S}/pxl_paintcans/px-7120503.jpg`, name: "hazardous-household-waste-disposal-dubai-aerosol-cans.webp" },
  { src: `${S}/px_bulkywaste/energy-saving-7437499.jpg`, name: "hazardous-household-waste-disposal-dubai-used-bulbs.webp" },
  // ART-086 waste disposal cost
  { src: `${S}/pxl_garbagebags/px-9469167.jpg`, name: "waste-disposal-cost-dubai-featured.webp" },
  { src: `${S}/pxl_wastecontainer/px-8287258.jpg`, name: "waste-disposal-cost-dubai-glass-recycling.webp" },
  { src: `${S}/px_wastebins/garbage-cans-7290247.jpg`, name: "waste-disposal-cost-dubai-wheelie-bins.webp" },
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
      info = await sharp(j.src, { failOn: "none" })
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
