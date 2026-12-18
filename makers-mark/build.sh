set -eu
cd "$(dirname "$0")"
mkdir -p dist
# Leave the static shell and unchanged assets untouched on repeat builds.
cp -u index.html dist/
cp -Ru textures dist/
node_modules/.bin/esbuild main.ts --bundle --minify --outfile=dist/app.js --loader:.woff2=file --loader:.woff=file --external:./textures/* --loader:.svg=dataurl --loader:.png=file "$@"
