const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const S =
  "C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-adnanGMB/2441dc90-fab7-4a79-bb01-585d2d722361/scratchpad/hi";
const OUT = "D:/Projects/Dubai/adnanGMB/public/blog";
const LIMIT = 260 * 1024;

// Both FeaturedImage and inline ArticleContent images render inside an
// aspect-[16/9] container with object-cover, so crop to 16:9 here rather than
// letting the browser hard-crop a portrait source. Every band below is
// explicit: sharp.strategy.attention has repeatedly picked the wrong band on a
// portrait whose subject sits low in the frame (see the 2026-08-08 note).
// Sources are 2000px wide; crop height for 16:9 is 1125, then resize to 1400.
const jobs = [
  // ART-129 clearing a rented villa in dubai
  // Landscape 2000x1334. Key and hand sit centre-left; centre band.
  { src: "px-31015267.jpg", crop: { left: 0, top: 104, width: 2000, height: 1125 },
    name: "clearing-a-rented-villa-in-dubai-featured.webp" },
  // Portrait 2000x2667. Band centred on the open recess, drawer bank and the
  // window reveal, dropping the empty ceiling and most of the bare floor.
  { src: "px-31759521.jpg", crop: { left: 0, top: 1000, width: 2000, height: 1125 },
    name: "clearing-a-rented-villa-in-dubai-fitted-wardrobes.webp" },
  // Portrait 2000x3000. Band on the villa elevation and the hedge below it,
  // dropping empty sky above and the road in the bottom third.
  { src: "px-17174766.jpg", crop: { left: 0, top: 620, width: 2000, height: 1125 },
    name: "clearing-a-rented-villa-in-dubai-villa-frontage.webp" },

  // ART-130 house clearance and charity donation dubai
  // Landscape 2000x1333. Subject (tub, carton, clipboard) sits low; bias down.
  { src: "px-6995065.jpg", crop: { left: 0, top: 190, width: 2000, height: 1125 },
    name: "house-clearance-charity-donation-dubai-featured.webp" },
  // Landscape 2000x1333. Rails fill the frame; centre band.
  { src: "px-6068952.jpg", crop: { left: 0, top: 104, width: 2000, height: 1125 },
    name: "house-clearance-charity-donation-dubai-clothing-rails.webp" },
  // Portrait 2000x3000. Band on the lower stacks of plates and bowls, dropping
  // the dark upper shelf. Replaces a 4498118 frame that the QA gate flagged as
  // the same shoot as ART-113's 4498114.
  { src: "px-8112377.jpg", crop: { left: 0, top: 1780, width: 2000, height: 1125 },
    name: "house-clearance-charity-donation-dubai-crockery-stacks.webp" },

  // ART-131 commercial vs residential junk removal dubai
  // Portrait 2000x3000. Band on the bench desks, chairs and yellow screens,
  // dropping the exposed-services ceiling that dominates the top half.
  { src: "px-8297848.jpg", crop: { left: 0, top: 1450, width: 2000, height: 1125 },
    name: "commercial-vs-residential-junk-removal-dubai-featured.webp" },
  // Landscape 2000x1333. Sofa and window sit centre; slight downward bias.
  { src: "px-30554297.jpg", crop: { left: 0, top: 150, width: 2000, height: 1125 },
    name: "commercial-vs-residential-junk-removal-dubai-apartment-living-room.webp" },
  // Landscape 2000x1335. Hand, pen and form are centred; centre band.
  { src: "px-955394.jpg", crop: { left: 0, top: 105, width: 2000, height: 1125 },
    name: "commercial-vs-residential-junk-removal-dubai-approval-signoff.webp" },
];

(async () => {
  for (const j of jobs) {
    const src = path.join(S, j.src);
    const out = path.join(OUT, j.name);
    let q = 82;
    let buf;
    do {
      buf = await sharp(src)
        .extract(j.crop)
        .resize(1400, 788, { fit: "fill" })
        .webp({ quality: q })
        .toBuffer();
      if (buf.length <= LIMIT) break;
      q -= 6;
    } while (q >= 50);
    fs.writeFileSync(out, buf);
    const m = await sharp(out).metadata();
    console.log(
      `${j.name}  ${m.width}x${m.height}  q${q}  ${(buf.length / 1024).toFixed(0)}KB`,
    );
  }
})();
