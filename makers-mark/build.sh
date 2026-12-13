set -e
mkdir -p dist
cp index.html dist/
node_modules/.bin/esbuild main.ts --bundle --minify --outfile=dist/app.js --loader:.woff2=file --loader:.woff=file --loader:.png=file
cp -R textures dist/
