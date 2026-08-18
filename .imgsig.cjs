// Perceptual duplicate check mandated by the 2026-08-11 sync-log entry.
// The ID manifest cannot catch a photo whose ID was never recorded, so compare
// a 16x16 greyscale signature of every NEW image against every existing
// public/blog/*.webp. Confirmed duplicate scored 15.0; genuinely distinct pairs
// scored 21.6+; one 15.5 pair was a false positive (two flat pale textures).
// Treat anything under 20 as a suspect needing visual comparison.
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "public/blog");
const NEW = [
  'appliance-removal-for-kitchen-renovation-dubai-featured.webp',
  'appliance-removal-for-kitchen-renovation-dubai-backsplash-install.webp',
  'appliance-removal-for-kitchen-renovation-dubai-finished-kitchen.webp',
  'sustainable-office-furniture-disposal-dubai-featured.webp',
  'sustainable-office-furniture-disposal-dubai-warehouse-storage.webp',
  'sustainable-office-furniture-disposal-dubai-chair-frame-detail.webp',
  'how-often-is-waste-collected-in-dubai-featured.webp',
  'how-often-is-waste-collected-in-dubai-outdoor-bin.webp',
  'how-often-is-waste-collected-in-dubai-bin-detail.webp',
];
const THRESHOLD = 20;

const sig = async (f) =>
  [...(await sharp(path.join(DIR, f))
    .greyscale()
    .resize(16, 16, { fit: "fill" })
    .raw()
    .toBuffer())];

// RMS difference over the 256 cells. Scale-free, so it survives re-cropping.
const dist = (a, b) => {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += (a[i] - b[i]) ** 2;
  return Math.sqrt(s / a.length);
};

(async () => {
  const all = fs.readdirSync(DIR).filter((f) => f.endsWith(".webp"));
  const existing = all.filter((f) => !NEW.includes(f));
  console.log(`comparing ${NEW.length} new against ${existing.length} existing\n`);

  const newSigs = {};
  for (const f of NEW) newSigs[f] = await sig(f);

  let suspects = 0;
  for (const e of existing) {
    const es = await sig(e);
    for (const n of NEW) {
      const d = dist(newSigs[n], es);
      if (d < THRESHOLD) {
        suspects++;
        console.log(`  SUSPECT ${d.toFixed(1)}  ${n}  vs  ${e}`);
      }
    }
  }
  // Also compare the new images against each other.
  for (let i = 0; i < NEW.length; i++)
    for (let j = i + 1; j < NEW.length; j++) {
      const d = dist(newSigs[NEW[i]], newSigs[NEW[j]]);
      if (d < THRESHOLD) {
        suspects++;
        console.log(`  SUSPECT ${d.toFixed(1)}  ${NEW[i]}  vs  ${NEW[j]} (intra-batch)`);
      }
    }

  // Report the closest match per new image so a clean run still shows headroom.
  console.log("\nclosest existing match per new image:");
  for (const n of NEW) {
    let best = { d: Infinity, f: null };
    for (const e of existing) {
      const d = dist(newSigs[n], await sig(e));
      if (d < best.d) best = { d, f: e };
    }
    console.log(`  ${best.d.toFixed(1)}  ${n}  ->  ${best.f}`);
  }
  console.log(`\n${suspects === 0 ? "SIGNATURE PASS — 0 suspects" : `${suspects} suspect(s) need visual comparison`}`);
})();
