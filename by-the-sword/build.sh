set -eu
cd "$(dirname "$0")"
mkdir -p dist
# Leave the static shell and unchanged assets untouched on repeat builds.
cp -u index.html dist/
node commission-demos.cjs
cp -Ru textures encounters audio dist/
node_modules/.bin/esbuild main.ts --bundle --minify --outfile=dist/app.js --loader:.woff2=file --loader:.woff=file --loader:.png=file --external:*.webp "$@"
