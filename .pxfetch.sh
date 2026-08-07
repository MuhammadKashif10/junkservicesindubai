#!/bin/bash
# Pexels search -> filter against already-used IDs -> download candidates.
# $1=query  $2=outdir  $3=count
# Filtering happens BEFORE download (registry SOURCE_IDS check moved to the
# cheapest point in the pipeline, per the 2026-08-04 process note).
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
Q=$(echo "$1" | sed 's/ /%20/g'); OUT="$2"; N="${3:-16}"
USED="C:/Users/mkash/AppData/Local/Temp/claude/D--Projects-Dubai-junkservicesindubai/c25f7197-3e94-4fe2-9cba-5cacf836c4b5/scratchpad/used-ids.json"
mkdir -p "$OUT"
curl -s -A "$UA" --max-time 60 "https://www.pexels.com/search/$Q/" -o "$OUT/.page.html"
grep -o 'https://images\.pexels\.com/photos/[0-9]*/[^"?\\ ]*\.jpe\?g' "$OUT/.page.html" \
  | sed 's/\\u0026.*//' | awk -F/ '{print $5"|"$0}' | awk -F'|' '!seen[$1]++{print $2}' \
  > "$OUT/all.txt"
# Drop any ID that is an exact match, or within 200, of a recorded ID.
node -e '
const fs=require("fs");
const used=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));
const lines=fs.readFileSync(process.argv[2],"utf8").trim().split("\n").filter(Boolean);
const keep=[],drop=[];
for(const u of lines){
  const id=Number(u.split("/")[4]);
  const near=used.filter(r=>Math.abs(r-id)<=200);
  if(near.length) drop.push(id+"(near "+near.join(",")+")"); else keep.push(u);
}
fs.writeFileSync(process.argv[3],keep.join("\n"));
if(drop.length) console.error("  filtered out: "+drop.join(" "));
' "$USED" "$OUT/all.txt" "$OUT/urls.txt"
head -n "$N" "$OUT/urls.txt" > "$OUT/dl.txt"
while read -r u; do
  id=$(echo "$u" | awk -F/ '{print $5}')
  curl -s -A "$UA" --max-time 60 -o "$OUT/px-$id.jpg" "${u%%\?*}?auto=compress&cs=tinysrgb&w=1200"
done < "$OUT/dl.txt"
find "$OUT" -type f -name "*.jpg" -size -3k -delete 2>/dev/null
echo "  downloaded: $(ls "$OUT" | grep -c '\.jpg$')"
