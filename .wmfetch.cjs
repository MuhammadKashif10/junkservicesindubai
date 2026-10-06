// Wikimedia Commons search -> download candidates. <query> <outdir> <count>
// Commons files are variously licensed; the manifest records each file's
// license so only compatible ones are shipped.
const fs = require("fs"),
  path = require("path"),
  https = require("https");
const [q, outdir, countArg] = process.argv.slice(2);
const COUNT = Number(countArg || 14);
fs.mkdirSync(outdir, { recursive: true });
const UA = "JunkServicesDubai-ImageSourcing/1.0 (contact via site)";
const get = (url, bin) =>
  new Promise((res, rej) => {
    https
      .get(url, { headers: { "User-Agent": UA } }, (r) => {
        if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
          r.resume();
          return res(get(r.headers.location, bin));
        }
        if (r.statusCode !== 200) {
          r.resume();
          return rej(new Error("HTTP " + r.statusCode));
        }
        const c = [];
        r.on("data", (d) => c.push(d));
        r.on("end", () => res(bin ? Buffer.concat(c) : Buffer.concat(c).toString()));
      })
      .on("error", rej);
  });
(async () => {
  const api =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search" +
    "&gsrsearch=" +
    encodeURIComponent("filetype:bitmap " + q) +
    "&gsrnamespace=6&gsrlimit=" +
    COUNT * 3 +
    "&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1400";
  const j = JSON.parse(await get(api, false));
  const pages = Object.values(j.query?.pages || {});
  const man = [];
  let n = 0;
  for (const p of pages) {
    if (n >= COUNT) break;
    const ii = p.imageinfo && p.imageinfo[0];
    if (!ii) continue;
    const md = ii.extmetadata || {};
    const lic = (md.LicenseShortName?.value || "").toLowerCase();
    if (!/cc0|public domain|cc by-sa|cc by(?!-nd|-nc)/.test(lic)) continue;
    if (/nc|nd/.test(lic.replace("and", ""))) continue;
    const name = "wm-" + String(n).padStart(2, "0");
    try {
      const buf = await get(ii.thumburl || ii.url, true);
      if (buf.length < 12000) continue;
      fs.writeFileSync(path.join(outdir, name + ".jpg"), buf);
      man.push({
        file: name + ".jpg",
        title: p.title,
        license: md.LicenseShortName?.value,
        author: (md.Artist?.value || "")
          .replace(/<[^>]*>/g, "")
          .trim()
          .slice(0, 80),
        landing: ii.descriptionurl,
      });
      n++;
    } catch {}
  }
  fs.writeFileSync(path.join(outdir, "manifest.json"), JSON.stringify(man, null, 1));
  console.log("  " + q + ": " + n);
})();
