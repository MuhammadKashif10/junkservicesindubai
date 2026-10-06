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
  const CW = 700,
    CH = 520,
    COLS = 2;
  const bufs = [];
  for (const f of files)
    bufs.push(
      await sharp(path.join(dir, f), { failOn: "none" })
        .resize(CW - 10, CH - 30, { fit: "inside" })
        .toBuffer(),
    );
  const rows = Math.ceil(files.length / COLS) || 1;
  const comps = [];
  for (let i = 0; i < files.length; i++) {
    comps.push({ input: bufs[i], left: (i % COLS) * CW + 5, top: Math.floor(i / COLS) * CH + 25 });
    comps.push({
      input: Buffer.from(
        `<svg width="${CW}" height="22"><text x="6" y="16" font-size="16" fill="#ffe600" font-family="monospace">${files[i].replace(".jpg", "")}</text></svg>`,
      ),
      left: (i % COLS) * CW,
      top: Math.floor(i / COLS) * CH,
    });
  }
  await sharp({ create: { width: CW * COLS, height: CH * rows, channels: 3, background: "#222" } })
    .composite(comps)
    .jpeg({ quality: 82 })
    .toFile(out);
  console.log("ok", files.length);
})();
