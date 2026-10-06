const rec = require("./.recorded_ids.json");
const ids = process.argv.slice(2).map(Number);
for (const id of ids) {
  const exact = rec.includes(id);
  const near = rec.filter((r) => r !== id && Math.abs(r - id) <= 200);
  const st = exact ? "EXACT-BLOCKED" : near.length ? `NEAR-BLOCKED (${near.join(",")})` : "ok";
  console.log(`${String(id).padEnd(10)} ${st}`);
}
