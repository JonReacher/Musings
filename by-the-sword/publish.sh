set -eu
cd "$(dirname "$0")"
bash build.sh
cp dist/app.js dist/app.css dist/*.woff dist/*.woff2 dist/*.png .
