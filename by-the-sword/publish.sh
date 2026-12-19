set -eu
cd "$(dirname "$0")"
target=${1:-.}
bash build.sh

# Give returning players a fresh URL whenever a bundle changes.
node <<'NODE'
const fs = require('node:fs')
const { createHash } = require('node:crypto')
let html = fs.readFileSync('index.html', 'utf8')
for (const file of ['app.js', 'app.css']) {
  const hash = createHash('sha256').update(fs.readFileSync('dist/' + file)).digest('hex').slice(0, 12)
  const pattern = new RegExp('"' + file.replace('.', '\\.') + '(?:\\?[^"]*)?"', 'g')
  if (html.match(pattern)?.length !== 1) throw new Error('Expected one reference to ' + file)
  html = html.replace(pattern, '"' + file + '?v=career-' + hash + '"')
}
fs.writeFileSync('dist/index.html', html)
NODE

cp dist/app.js dist/app.css dist/*.woff dist/*.woff2 dist/*.png dist/index.html "$target/"
