// One-off: convert src/assets masters to WebP at render-appropriate sizes.
// With `images.unoptimized: true` in next.config.ts, next/image ships the
// imported file byte-for-byte and emits no srcset, so the source file IS the
// delivered file. Size and format therefore have to be right at rest.
// Originals are left in place as masters; nothing imports them after this.
const sharp = require("sharp");
const fs = require("fs");

const jobs = [
  // Logo: rendered at h-18/md:h-28 (72/112px tall, ~168px wide) in the Navbar
  // and h-20 (~120px wide) in the Footer. 1536px wide was ~9x the largest
  // render. 420px covers 168px at 2.5x DPR. Alpha preserved.
  { src: "logo.png", out: "logo.webp", w: 420, alpha: true, q: 88, cap: 60 },

  // Full-bleed hero/section backgrounds: keep 1920 for large displays.
  { src: "hero.jpg", out: "hero.webp", w: 1920, q: 78, cap: 170 },
  { src: "dubai.jpg", out: "dubai.webp", w: 1920, q: 78, cap: 170 },

  // ServiceCard images render in an aspect-[4/3] box at 33vw desktop
  // (~648px max observed). 1024 keeps ~1.6x for retina without waste.
  // Detailed/noisy frames (garden, garbage, electronics) do not beat their
  // JPEG at q80, so quality steps down until the file clears `cap` KB.
  { src: "appliance.jpg", out: "appliance.webp", w: 1024, q: 80, cap: 85 },
  { src: "clearance.jpg", out: "clearance.webp", w: 1024, q: 80, cap: 85 },
  { src: "electronics.jpg", out: "electronics.webp", w: 1024, q: 80, cap: 85 },
  { src: "furniture.jpg", out: "furniture.webp", w: 1024, q: 80, cap: 85 },
  { src: "garbage.jpg", out: "garbage.webp", w: 1024, q: 80, cap: 85 },
  { src: "garden.jpg", out: "garden.webp", w: 1024, q: 80, cap: 85 },
  { src: "mattress.jpg", out: "mattress.webp", w: 1024, q: 80, cap: 85 },
];

(async () => {
  let before = 0;
  let after = 0;
  for (const j of jobs) {
    const sp = `src/assets/${j.src}`;
    const op = `src/assets/${j.out}`;
    const b = fs.statSync(sp).size;
    let q = j.q;
    let info;
    for (;;) {
      let p = sharp(sp).resize({ width: j.w, withoutEnlargement: true });
      p = j.alpha ? p.webp({ quality: q, alphaQuality: 100 }) : p.webp({ quality: q });
      info = await p.toFile(op);
      if (info.size <= j.cap * 1024 || q <= 58) break;
      q -= 6;
    }
    before += b;
    after += info.size;
    const pct = Math.round((1 - info.size / b) * 100);
    console.log(
      `${j.src.padEnd(18)} ${String(Math.round(b / 1024) + "KB").padStart(7)} -> ` +
        `${String(Math.round(info.size / 1024) + "KB").padStart(6)}  ` +
        `${info.width}x${info.height}  q${q}  -${pct}%`,
    );
  }
  console.log(
    `\nTOTAL ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB ` +
      `(-${Math.round((1 - after / before) * 100)}%)`,
  );
})();
