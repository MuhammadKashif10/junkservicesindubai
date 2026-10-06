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
  const CW = 760,
    CH = 580,
    COLS = 2;
  const bufs = [],
    good = [];
  for (const f of files) {
    try {
      bufs.push(
        await sharp(path.join(dir, f), { failOn: "none" })
          .resize(CW - 12, CH - 34, { fit: "inside" })
          .toBuffer(),
      );
      good.push(f);
    } catch (e) {}
  }
  const rows = Math.ceil(good.length / COLS) || 1;
  const comps = [];
  for (let i = 0; i < good.length; i++) {
    comps.push({ input: bufs[i], left: (i % COLS) * CW + 6, top: Math.floor(i / COLS) * CH + 28 });
    comps.push({
      input: Buffer.from(
        `<svg width="${CW}" height="26"><text x="8" y="19" font-size="19" fill="#ffe600" font-family="monospace">${good[i].replace(".jpg", "")}</text></svg>`,
      ),
      left: (i % COLS) * CW,
      top: Math.floor(i / COLS) * CH,
    });
  }
  await sharp({ create: { width: CW * COLS, height: CH * rows, channels: 3, background: "#222" } })
    .composite(comps)
    .jpeg({ quality: 82 })
    .toFile(out);
  console.log("ok", good.length);
})();
