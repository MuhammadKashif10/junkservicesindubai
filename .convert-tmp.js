const sharp = require("sharp");
const path = require("path");

const SRC = "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/3e6caae2-32e4-4c08-943b-f35cf1115cdc/scratchpad/img";
const OUT = "D:/Projects/Adnan/junkservicesindubai/public/blog";

const jobs = [
  ["8581019", "decluttering-services-dubai-featured.webp"],
  ["8454347", "decluttering-services-dubai-overflowing-wardrobe.webp"],
  ["8581413", "decluttering-services-dubai-keep-donate-trash-boxes.webp"],
  ["4246098", "end-of-tenancy-clearance-cost-dubai-featured.webp"],
  ["7218121", "end-of-tenancy-clearance-cost-dubai-carrying-table-out.webp"],
  ["8296968", "end-of-tenancy-clearance-cost-dubai-calculator-notebook.webp"],
  ["8962383", "how-to-get-your-security-deposit-back-dubai-featured.webp"],
  ["7414956", "how-to-get-your-security-deposit-back-dubai-property-walkthrough.webp"],
  ["6489084", "how-to-get-your-security-deposit-back-dubai-emptied-hallway.webp"],
];

(async () => {
  for (const [id, name] of jobs) {
    const out = path.join(OUT, name);
    const info = await sharp(path.join(SRC, `${id}.jpg`))
      .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(out);
    console.log(`${name} ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
  }
})();
