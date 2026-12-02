#!/bin/bash
# 臨時預覽版：放在 https://djremixlife.github.io/limainow-site/ （子路徑），不會被 Google 收錄。
# 正式上線（limainow-studio.com）不用這支，改用 npm run build ＋ public/CNAME。
set -euo pipefail
cd "$(dirname "$0")/.."
BASE=/limainow-site
PUBLIC_NOINDEX=1 npx astro build
# 臨時網址在子路徑底下，把站內絕對路徑補上前綴
find dist -name '*.html' -print0 | xargs -0 perl -pi -e "s#(href|src|content)=\"/(?!/|limainow-site/)#\$1=\"$BASE/#g; s#url=/(?!limainow-site/)#url=$BASE/#g"
rm -f dist/CNAME
printf 'User-agent: *\nDisallow: /\n' > dist/robots.txt
touch dist/.nojekyll
echo "preview build ok"
