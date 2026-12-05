#!/bin/bash
# 把臨時預覽版推到 https://djremixlife.github.io/limainow-site/ （gh-pages 分支）。
# 正式上線（limainow-studio.com）不用這支。
set -euo pipefail
cd "$(dirname "$0")/.."
bash scripts/preview-build.sh
TMP=$(mktemp -d)
cp -R dist/. "$TMP"
cd "$TMP"
git init -q -b gh-pages
git add -A
git commit -q -m "preview build $(date '+%Y-%m-%d %H:%M')"
git push -f https://github.com/djremixlife/limainow-site.git gh-pages
cd / && rm -rf "$TMP"
echo "✅ 預覽版已更新，約 1 分鐘後生效：https://djremixlife.github.io/limainow-site/"
