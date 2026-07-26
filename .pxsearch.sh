#!/bin/bash
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
Q=$(echo "$1" | sed 's/ /%20/g'); OUT="$2"; N="${3:-16}"
mkdir -p "$OUT"
curl -s -A "$UA" "https://pixabay.com/images/search/$Q/?safesearch=true" -o "$OUT/.page.html"
grep -o 'https://cdn.pixabay.com/photo/[^" ]*_1280\.\(jpg\|png\)' "$OUT/.page.html" \
  | grep -v "ai-generated" | awk '!seen[$0]++' | head -n "$N" > "$OUT/urls.txt"
while read -r u; do
  name=$(basename "$u" | sed 's/_1280\..*//')
  curl -s -A "$UA" -o "$OUT/$name.jpg" "$u"
done < "$OUT/urls.txt"
find "$OUT" -type f -name "*.jpg" -size -3k -delete 2>/dev/null
ls "$OUT" | grep -c jpg
