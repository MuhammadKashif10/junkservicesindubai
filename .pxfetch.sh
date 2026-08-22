#!/bin/bash
# Pexels search -> filter against .recorded_ids.json -> download candidates.
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
Q=$(echo "$1" | sed 's/ /%20/g'); OUT="$2"; N="${3:-12}"
mkdir -p "$OUT"
curl -s -A "$UA" --max-time 60 "https://www.pexels.com/search/$Q/" -o "$OUT/.page.html"
grep -o 'https://images\.pexels\.com/photos/[0-9]*/[^"?\ ]*\.jpe\?g' "$OUT/.page.html" \
  | sed 's/\u0026.*//' | awk -F/ '{print $5"|"$0}' | awk -F'|' '!seen[$1]++{print $2}' > "$OUT/all.txt"
node -e '
const fs=require("fs");
const used=JSON.parse(fs.readFileSync("./.recorded_ids.json","utf8"));
const lines=fs.readFileSync(process.argv[1],"utf8").trim().split("\n").filter(Boolean);
const keep=[],drop=[];
for(const u of lines){const id=Number(u.split("/")[4]);
  const near=used.filter(r=>Math.abs(r-id)<=200);
  if(near.length) drop.push(id); else keep.push(u);}
fs.writeFileSync(process.argv[2],keep.join("\n"));
if(drop.length) console.error("  filtered: "+drop.join(" "));
' "$OUT/all.txt" "$OUT/urls.txt"
head -n "$N" "$OUT/urls.txt" > "$OUT/dl.txt"
while read -r u; do
  id=$(echo "$u" | awk -F/ '{print $5}')
  curl -s -A "$UA" --max-time 60 -o "$OUT/px-$id.jpg" "${u%%\?*}?auto=compress&cs=tinysrgb&w=1400"
done < "$OUT/dl.txt"
find "$OUT" -type f -name "*.jpg" -size -3k -delete 2>/dev/null
echo "  downloaded: $(ls "$OUT" | grep -c '\.jpg$')"
