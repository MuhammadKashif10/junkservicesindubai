#!/bin/bash
# Pixabay search -> filter against .recorded_ids.json -> download candidates.
# $1=query $2=outdir $3=count
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
Q=$(echo "$1" | sed 's/ /%20/g'); OUT="$2"; N="${3:-12}"
mkdir -p "$OUT"
curl -sL -A "$UA" --max-time 60 "https://pixabay.com/images/search/$Q/?safesearch=true" -o "$OUT/.page.html"
grep -o 'https://cdn.pixabay.com/photo/[^" ]*_1280\.\(jpg\|png\)' "$OUT/.page.html" \
  | grep -v "ai-generated" | awk '!seen[$0]++' > "$OUT/all.txt"
node -e '
const fs=require("fs");
const used=JSON.parse(fs.readFileSync("./.recorded_ids.json","utf8"));
const lines=fs.readFileSync(process.argv[1],"utf8").trim().split("\n").filter(Boolean);
const keep=[],drop=[];
for(const u of lines){
  const m=/-(\d+)_1280\./.exec(u); const id=m?Number(m[1]):0;
  if(used.some(r=>Math.abs(r-id)<=200)) drop.push(id); else keep.push(u);
}
fs.writeFileSync(process.argv[2],keep.join("\n"));
if(drop.length) console.error("  filtered: "+drop.join(" "));
' "$OUT/all.txt" "$OUT/urls.txt"
head -n "$N" "$OUT/urls.txt" > "$OUT/dl.txt"
while read -r u; do
  name=$(basename "$u" | sed 's/_1280\..*//')
  curl -sL -A "$UA" --max-time 60 -o "$OUT/$name.jpg" "$u"
done < "$OUT/dl.txt"
find "$OUT" -type f -name "*.jpg" -size -3k -delete 2>/dev/null
echo "  downloaded: $(ls "$OUT" | grep -c '\.jpg$')"
