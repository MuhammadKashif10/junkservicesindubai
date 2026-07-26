#!/bin/bash
# Pexels search -> download candidates. $1=query $2=outdir $3=count
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
Q=$(echo "$1" | sed 's/ /%20/g'); OUT="$2"; N="${3:-16}"
mkdir -p "$OUT"
curl -s -A "$UA" --max-time 60 "https://www.pexels.com/search/$Q/" -o "$OUT/.page.html"
grep -o 'https://images\.pexels\.com/photos/[0-9]*/[^"?\\ ]*\.jpe\?g' "$OUT/.page.html" \
  | sed 's/\\u0026.*//' | awk -F/ '{print $5"|"$0}' | awk -F'|' '!seen[$1]++{print $2}' \
  | head -n "$N" > "$OUT/urls.txt"
while read -r u; do
  id=$(echo "$u" | awk -F/ '{print $5}')
  curl -s -A "$UA" --max-time 60 -o "$OUT/px-$id.jpg" "${u%%\?*}?auto=compress&cs=tinysrgb&w=1200"
done < "$OUT/urls.txt"
find "$OUT" -type f -name "*.jpg" -size -3k -delete 2>/dev/null
ls "$OUT" | grep -c jpg
