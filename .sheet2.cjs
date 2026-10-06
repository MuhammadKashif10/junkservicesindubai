const sharp = require("sharp"),
  fs = require("fs"),
  path = require("path");
(async () => {
  const dir = process.argv[2],
    out = process.argv[3];
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".jpg"))
    .sort();
  const CW = 380,
    CH = 300,
    COLS = 4;
  const good = [],
    bufs = [];
  for (const f of files) {
    try {
      bufs.push(
        await sharp(path.join(dir, f), { failOn: "none" })
          .resize(CW - 10, CH - 30, { fit: "inside" })
          .toBuffer(),
      );
      good.push(f);
    } catch (e) {
      console.log("skip", f);
    }
  }
  const rows = Math.ceil(good.length / COLS) || 1;
  const canvas = sharp({
    create: { width: CW * COLS, height: CH * rows, channels: 3, background: "#222" },
  });
  const comps = [];
  for (let i = 0; i < good.length; i++) {
    comps.push({ input: bufs[i], left: (i % COLS) * CW + 5, top: Math.floor(i / COLS) * CH + 25 });
    const label = Buffer.from(
      `<svg width="${CW}" height="22"><text x="6" y="16" font-size="15" fill="#ffe600" font-family="monospace">${good[i].replace(".jpg", "")}</text></svg>`,
    );
    comps.push({ input: label, left: (i % COLS) * CW, top: Math.floor(i / COLS) * CH });
  }
  await canvas.composite(comps).jpeg({ quality: 78 }).toFile(out);
  console.log("ok", good.length);
})();
