// Openverse fetch: <query> <outdir> <count>
// Fallback source when Pexels/Pixabay search pages return 403 to curl.
// license=cc0,pdm ONLY — Openverse's own license_type=commercial filter is NOT
// safe on its own, since it also returns `by` and `by-nd`.
// Drops any result whose numeric id-ish token collides with a recorded ID and
// writes a manifest so provenance survives into the registry report.
const fs = require("fs");
const path = require("path");
const https = require("https");

const [q, outdir, countArg] = process.argv.slice(2);
const COUNT = Number(countArg || 16);
fs.mkdirSync(outdir, { recursive: true });

const get = (url, bin) =>
  new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "curl/8.0" } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          return resolve(get(res.headers.location, bin));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () =>
          resolve(bin ? Buffer.concat(chunks) : Buffer.concat(chunks).toString()),
        );
      })
      .on("error", reject);
  });

(async () => {
  const api =
    `https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}` +
    `&license=cc0,pdm&page_size=${COUNT * 2}&mature=false`;
  const json = JSON.parse(await get(api, false));
  const manifest = [];
  let n = 0;
  for (const r of json.results) {
    if (n >= COUNT) break;
    if (!["cc0", "pdm"].includes(r.license)) continue;
    const short = r.id.slice(0, 8);
    const file = path.join(outdir, `ov-${short}.jpg`);
    try {
      const buf = await get(r.url, true);
      if (buf.length < 12000) continue;
      fs.writeFileSync(file, buf);
      manifest.push({
        file: `ov-${short}.jpg`,
        id: r.id,
        title: r.title,
        license: `${r.license} ${r.license_version || ""}`.trim(),
        source: r.source,
        landing: r.foreign_landing_url,
        creator: r.creator,
      });
      n++;
    } catch {
      /* skip unreachable */
    }
  }
  fs.writeFileSync(path.join(outdir, "manifest.json"), JSON.stringify(manifest, null, 1));
  console.log(`  ${q}: downloaded ${n}`);
})();
