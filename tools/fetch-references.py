"""Download the public reference photos listed in docs/visual-revisions/CREDITS.md (Wikimedia Commons, CC/PD)
into research-private/references/golden/{street,people}/ for the visual judge. That folder is gitignored and is
never committed. Safe to rerun: files already present are skipped. Usage: python3 tools/fetch-references.py"""
import json, os, time, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {'User-Agent': 'ArabicWorldReferenceFetcher/1.0 (visual research; contact via repository)'}
rows = [l for l in open(os.path.join(ROOT, 'docs/visual-revisions/CREDITS.md'), encoding='utf-8') if l.startswith(('| street-', '| people-'))]
got = 0
for line in rows:
    cells = [c.strip() for c in line.strip().strip('|').split('|')]
    name, src = cells[0], cells[4]
    folder = os.path.join(ROOT, 'research-private/references/golden', 'street' if name.startswith('street') else 'people')
    os.makedirs(folder, exist_ok=True); out = os.path.join(folder, name)
    if os.path.exists(out) and os.path.getsize(out) > 1000: got += 1; continue
    title = 'File:' + urllib.parse.unquote(src.split('/wiki/File:')[1])
    api = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url', 'iiurlwidth': 1024, 'format': 'json'})
    for attempt in range(8):
        try:
            page = list(json.load(urllib.request.urlopen(urllib.request.Request(api, headers=UA), timeout=30))['query']['pages'].values())[0]
            data = urllib.request.urlopen(urllib.request.Request(page['imageinfo'][0]['thumburl'], headers=UA), timeout=60).read()
            open(out, 'wb').write(data); got += 1; break
        except Exception as e:  # Commons rate-limits (429): back off and retry
            time.sleep(10 * (attempt + 1))
    time.sleep(6)
print(f'reference photos present: {got}/{len(rows)}')
