#!/bin/bash
# Bütün bölümleri tarar: tools/tara.sh [mobil|tablet|pc] [koyu] [ders]
for f in content/${3:-*}/[0-9]*.md; do d=$(basename $(dirname $f)); n=$(basename $f .md); r=$(node tools/cek.mjs "/ders/$d/$n" /tmp/t-$1-$d-$n.png $1 $2 | grep -vE 'çakışma yok|^/tmp'); [ -n "$r" ] && echo "# $d/$n
$r"; done; echo bitti
