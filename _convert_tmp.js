const sharp = require("sharp");
const out = "D:/Projects/Adnan/junkservicesindubai/public/blog";
const jobs = [
  {
    in: "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/509a4d7b-62cf-4d0b-9154-32beb3041638/scratchpad/sofa/1571460.jpg",
    out: "sofa-removal-dubai-featured.webp",
    w: 1600,
    h: 900,
  },
  {
    in: "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/509a4d7b-62cf-4d0b-9154-32beb3041638/scratchpad/sofa/2029667.jpg",
    out: "sofa-removal-dubai-sectional-couch.webp",
    w: 1200,
    h: 675,
  },
  {
    in: "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/509a4d7b-62cf-4d0b-9154-32beb3041638/scratchpad/sofa/1866149.jpg",
    out: "sofa-removal-dubai-donation-couch.webp",
    w: 1200,
    h: 675,
  },
  {
    in: "C:/Users/devar/AppData/Local/Temp/claude/D--Projects-Adnan-junkservicesindubai/509a4d7b-62cf-4d0b-9154-32beb3041638/scratchpad/sofa/276724.jpg",
    out: "sofa-removal-dubai-villa-living-room.webp",
    w: 1200,
    h: 675,
  },
];
(async () => {
  for (const j of jobs) {
    await sharp(j.in)
      .resize(j.w, j.h, { fit: "cover", position: sharp.strategy.attention })
      .webp({ quality: 82 })
      .toFile(`${out}/${j.out}`);
    const meta = await sharp(`${out}/${j.out}`).metadata();
    console.log(`${j.out} -> ${meta.width}x${meta.height} ${(meta.size / 1024).toFixed(0)}KB`);
  }
})();
