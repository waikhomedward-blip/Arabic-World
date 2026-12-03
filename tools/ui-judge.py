"""UI judge: how far is the interface from the design rules? (docs/UI_CYCLE.md)
Reads lab/results/ui/<device>/<state>.json from tests/e2e/ui.spec.ts and counts rule breaks per screen:
  targets   tap targets under 44 px (single-character keyboard keys: height only)
  tiny      any text under 12 px; English under 14 px; Arabic under 20 px
  contrast  text under 4.5:1 against its own surface
  scene     text with no surface behind it (straight on the 3D street) or on a see-through surface
  sizes     more than 6 different font sizes on one screen
  emoji     emoji used as UI
  offscreen tappable things outside the screen
v2 adds: more than 2 font families or 3 weights or 6 text colours or 4 corner radii on a screen, Arabic
line height under 1.7, more than one primary (filled dark) button.
Score = mean rule breaks per screen (lower is better). Writes docs/ui-revisions/UI-NNN.md + .jpg and scores.json.
Usage: python tools/ui-judge.py UI-NNN "what changed"   (run by tools/ui-rev.sh)"""
import glob, json, os, sys
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES, OUT = os.path.join(ROOT, 'lab/results/ui'), os.path.join(ROOT, 'docs/ui-revisions')
STATES = ['1-title', '2-street', '3-line', '3b-meaning', '4-reply', '5-answered', '6-typing', '7-journal', '8-evening', '9-morning']

def breaks(a):
    b = {k: 0 for k in ['targets', 'tiny', 'contrast', 'scene', 'sizes', 'emoji', 'offscreen']}  # v1 rules
    for t in a['targets']:
        key = len(t['name']) <= 2
        if t['h'] < 44 or (not key and t['w'] < 44): b['targets'] += 1
        if t['off']: b['offscreen'] += 1
    for x in a['texts']:
        if x['px'] < 12 or (not x['ar'] and x['px'] < 14) or (x['ar'] and x['px'] < 20): b['tiny'] += 1
        if x['contrast'] is not None and x['contrast'] < 4.5: b['contrast'] += 1
        if x['onScene'] or x['translucent']: b['scene'] += 1
    b['sizes'] = max(0, len(a['sizes']) - 6)
    # judge v2 (design-system conformance, reports/Premium minimal game UI design.md)
    if 'radii' in a:
        b['families'] = max(0, len({x['fam'] for x in a['texts']}) - 2)
        b['weights'] = max(0, len({x['weight'] for x in a['texts']}) - 3)
        b['ar_leading'] = sum(1 for x in a['texts'] if x['ar'] and len(x['text']) > 2 and x['lh'] < 1.7)  # single letters (keys) excluded
        b['colours'] = max(0, len({x['color'] for x in a['texts']}) - 6)
        b['radii'] = max(0, len(a['radii']) - 4)
        b['primaries'] = max(0, a['primaries'] - 1)
    b['emoji'] = len(a['emoji'])
    return b

def main():
    rev = sys.argv[1] if len(sys.argv) > 1 else 'UI-000'; notes = ' '.join(sys.argv[2:])
    devices = sorted(d for d in os.listdir(RES) if os.path.isdir(os.path.join(RES, d)))
    rows, total, n, worst = [], {}, 0, []
    for d in devices:
        for s in STATES:
            p = os.path.join(RES, d, s + '.json')
            if not os.path.exists(p): rows.append((d, s, None)); continue
            b = breaks(json.load(open(p))); rows.append((d, s, b)); n += 1
            for k, v in b.items(): total[k] = total.get(k, 0) + v
            worst.append((sum(b.values()), d, s, b))
    score = sum(total.values()) / max(1, n)
    missing = [f'{d}/{s}' for d, s, b in rows if b is None]
    os.makedirs(OUT, exist_ok=True)
    # sheet: one row per device, one column per state
    W, H, top = 170, 368, 22
    S = Image.new('RGB', (W * len(STATES), top + H * len(devices) + 4), (24, 24, 24)); dr = ImageDraw.Draw(S)
    dr.text((6, 5), f'{rev}  {score:.2f} rule breaks per screen (lower is better)  {notes[:90]}', fill=(255, 220, 120))
    for i, d in enumerate(devices):
        for j, s in enumerate(STATES):
            p = os.path.join(RES, d, s + '.png')
            if os.path.exists(p):
                im = Image.open(p).convert('RGB'); im.thumbnail((W - 4, H - 4)); S.paste(im, (j * W + 2, top + i * H + 2))
    S.save(os.path.join(OUT, f'{rev}.jpg'), quality=82)
    lines = [f'# {rev}', '', f'**{score:.2f} rule breaks per screen** ({n} screens, {len(devices)} devices). {notes}', '',
             '| Rule | Breaks |', '|---|---|'] + [f'| {k} | {v} |' for k, v in sorted(total.items(), key=lambda kv: -kv[1])]
    lines += ['', 'Worst screens:', ''] + [f'- {d} {s}: {t} ({", ".join(f"{k} {v}" for k, v in b.items() if v)})' for t, d, s, b in sorted(worst, key=lambda x: -x[0])[:6]]
    if missing: lines += ['', 'Missing states: ' + ', '.join(missing)]
    open(os.path.join(OUT, f'{rev}.md'), 'w').write('\n'.join(lines) + '\n')
    sp = os.path.join(OUT, 'scores.json'); hist = json.load(open(sp)) if os.path.exists(sp) else []
    hist = [h for h in hist if h['rev'] != rev] + [{'rev': rev, 'score': round(score, 2), 'notes': notes, 'breaks': total}]
    json.dump(hist, open(sp, 'w'), indent=1)
    print(f'{rev} {score:.2f} per screen', total, 'missing:', missing)

if __name__ == '__main__':
    main()
