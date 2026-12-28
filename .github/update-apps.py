"""Keep the static Pages gallery complete without fetching GitHub from the browser."""
from html import escape, unescape
from pathlib import Path
import re
from urllib.parse import quote

gallery = Path('apps.html')
start = '      <!-- Automatic cards -->\n'
end = '      <!-- End automatic cards -->'
before, generated = gallery.read_text(encoding='utf-8').split(start)
_, after = generated.split(end)
cards = []
for page in sorted(Path('.').glob('*/index.html')):
    folder = page.parent.name
    if folder.startswith('.') or folder == 'makers-mark':  # Redirect to By The Sword
        continue
    slug = quote(folder)
    if f'href="{slug}/"' in before:
        continue
    with page.open(encoding='utf-8', errors='replace') as stream:
        title = re.search(r'<title\b[^>]*>(.*?)</title>', stream.read(65536), re.I | re.S)
    name = unescape(title[1].strip()) if title else folder.replace('-', ' ').title()
    cards.append(f'''      <article class="card">
        <div class="body">
          <h2><a href="{slug}/">{escape(name)}</a></h2>
          <div class="meta">
            <ul class="tags"><li>Browser app</li></ul>
            <a class="src" href="https://github.com/JonReacher/Musings/tree/main/{slug}">Source ↗</a>
          </div>
        </div>
      </article>
''')

gallery.write_text(before + start + ''.join(cards) + end + after, encoding='utf-8')
