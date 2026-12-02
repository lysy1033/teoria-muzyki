#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Kontrola jakości grafik kursu (nie zmienia plików projektu).

  python3 tools/sprawdz_grafiki.py                      # wszystkie grafiki: źródła + ostrzeżenia + reguły plików SVG
  python3 tools/sprawdz_grafiki.py --lekcje 5.1,5.2     # tylko wybrane lekcje
  python3 tools/sprawdz_grafiki.py --id g-5-1-01        # tylko wybrane grafiki
  python3 tools/sprawdz_grafiki.py --render             # + pomiary w przeglądarce (nachodzenie tekstu, wyjście poza obraz, font na telefonie)
  python3 tools/sprawdz_grafiki.py --zrzuty KATALOG     # + zrzuty każdej grafiki: jasny, ciemny, telefon (PNG)

Wymaga: PyYAML; dla --render/--zrzuty: Python Playwright (chromium).
"""
import argparse
import glob
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import grafiki as G  # noqa: E402

BASE = G.BASE_DIR
KURS = os.path.join(BASE, 'teoria-muzyki', 'kurs')
SKIP = {'README.md', 'przewodnik-stylu.md', 'RAPORT-REDAKCYJNY.md', 'mapa-kursu.md',
        'patenty-songwriterskie-spec.md', 'przebudowa-v2-mapa-tonacji.md',
        'przebudowa-v3-od-akordow.md', 'plan-przebudowy-v3.md'}
SVG_NS = '{http://www.w3.org/2000/svg}'
ALLOWED = {'svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan', 'defs', 'title', 'desc', 'use', 'clipPath', 'symbol'}
COLOR_ATTR = re.compile(r'^(#|rgb|hsl|oklch|color\()|^(red|blue|green|white|black|gray|grey|orange|purple|yellow)$', re.I)


def lesson_id(path, raw):
    m = re.search(r'^id:\s*"?([^"\n]+)"?', raw, re.M)
    return m.group(1).strip() if m else os.path.basename(path).split('-')[0]


def collect(lessons=None, ids=None):
    out = []
    for p in sorted(glob.glob(os.path.join(KURS, '**', '*.md'), recursive=True)):
        if os.path.basename(p) in SKIP:
            continue
        raw = open(p, encoding='utf-8').read()
        lid = lesson_id(p, raw)
        if lessons and lid not in lessons:
            continue
        for m in re.finditer(r'```grafika\s*\n(.*?)\n```', raw, re.S):
            spec = G.parse_spec(m.group(1))
            gid = str(spec.get('id', '?'))
            if ids and gid not in ids:
                continue
            out.append({'lesson': lid, 'file': os.path.relpath(p, BASE), 'gid': gid, 'typ': spec.get('typ'), 'block': m.group(1), 'spec': spec})
    return out


SYS_KEYS = {'klucz', 'wyroznij_8', 'znaki', 'rola_znakow', 'numeruj_znaki', 'metrum', 'bez_kresek', 'wyroznij_linie',
            'rola_linii', 'numery_linii', 'odstep', 'koniec', 'tab', 'podpis', 'takty', 'tytul'}
DANE_KEYS = {
    'diagram-gryfu': {'progi', 'struny', 'wyciszone', 'pokaz', 'dzwieki', 'tlo', 'zakresy', 'podpisy', 'strzalki', 'panele', 'legenda', 'podpis'},
    'diagram-akordu': {'akordy', 'separator', 'etykiety', 'legenda', 'podpis', 'liczba_progow'},
    'klawiatura': {'od', 'do', 'podpisy', 'podpisy_czarnych', 'wyszarz_czarne', 'klawisze', 'luki', 'panele', 'legenda', 'podpis'},
    'kolo': {'pola', 'wewnetrzne', 'srodek', 'strzalki', 'kierunki', 'legenda', 'podpis'},
    'pieciolinia': {'systemy', 'uklad', 'legenda', 'podpis'} | SYS_KEYS,
    'tabela-graficzna': {'tabela', 'tabele', 'podpis'},
}


def check_dane_keys(spec):
    """Nieznane klucze w polu dane (renderer by je po cichu pominął)."""
    d = spec.get('dane')
    allowed = DANE_KEYS.get(str(spec.get('typ', '')).strip())
    if not isinstance(d, dict) or not allowed:
        return []
    bad = sorted(k for k in d if k not in allowed)
    return [f'nieznane klucze w dane: {", ".join(bad)} (renderer je pomija)'] if bad else []


def check_svg_file(gid):
    """Reguły dla plików assets/grafiki/<id>.svg."""
    path = os.path.join(G.ASSETS_DIR, f'{gid}.svg')
    if not os.path.exists(path):
        return []
    probs = []
    raw = open(path, encoding='utf-8').read()
    if '–' in raw or '—' in raw:
        probs.append('zawiera półpauzę lub pauzę (Gate 19)')
    try:
        root = ET.fromstring(raw)
    except ET.ParseError as e:
        return [f'błąd XML: {e}']
    vb = root.get('viewBox')
    if not vb:
        probs.append('brak viewBox')
    else:
        w = float(vb.split()[2])
        if w > 480:
            probs.append(f'viewBox szerszy niż 480 ({w:g}); tekst będzie za mały na telefonie')
    small = 0
    for el in root.iter():
        tag = el.tag.replace(SVG_NS, '')
        if tag not in ALLOWED:
            probs.append(f'niedozwolony element <{tag}>')
        for a in ('fill', 'stroke', 'stop-color', 'color'):
            v = el.get(a)
            if v and COLOR_ATTR.search(v.strip()):
                probs.append(f'kolor na sztywno {a}="{v}" w <{tag}> (użyj klas)')
        if el.get('style') and re.search(r'(fill|stroke|color|font)', el.get('style')):
            probs.append(f'atrybut style z kolorem/fontem w <{tag}>')
        if el.get('font-family'):
            probs.append(f'font-family w <{tag}> (użyj klas g-t-*)')
        if el.get('id') and not el.get('id').startswith(gid):
            probs.append(f'id="{el.get("id")}" musi zaczynać się od "{gid}"')
        if tag == 'text':
            fs = el.get('font-size')
            if not fs:
                probs.append('<text> bez font-size')
            elif float(re.sub(r'[^\d.]', '', fs) or 0) < 12:
                small += 1
    if small:
        probs.append(f'{small} tekstów mniejszych niż 12 (minimum 12, treść 14+)')
    return sorted(set(probs))


PAGE = '''<!doctype html><html lang="pl" data-theme="{theme}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Noto+Music&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{css}">
<style>body{{background:var(--color-paper);padding:12px;margin:0 auto;max-width:820px}} .item{{margin-bottom:28px}}</style>
</head><body>{body}</body></html>'''

MEASURE_JS = r'''
() => {
  const res = [];
  document.querySelectorAll('.item').forEach(item => {
    const gid = item.dataset.gid;
    const probs = [];
    item.querySelectorAll('svg.g-svg').forEach(svg => {
      const vb = svg.viewBox.baseVal;
      const r = svg.getBoundingClientRect();
      const scale = r.width / vb.width;
      const scrolls = svg.style.minWidth !== '';
      const texts = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim());
      const boxes = [];
      texts.forEach(tx => {
        let b; try { b = tx.getBBox(); } catch (e) { return; }
        if (b.width === 0) return;
        if (b.x < vb.x - 1 || b.y < vb.y - 1 || b.x + b.width > vb.x + vb.width + 1 || b.y + b.height > vb.y + vb.height + 1)
          probs.push(`tekst poza obrazem: "${tx.textContent.trim().slice(0, 30)}"`);
        const fs = parseFloat(tx.getAttribute('font-size') || '14');
        if (!scrolls && fs * scale < 8.5 && !tx.classList.contains('g-t-music'))
          probs.push(`na telefonie tekst ${(fs * scale).toFixed(1)}px: "${tx.textContent.trim().slice(0, 30)}"`);
        const sh = b.height * 0.22;
        boxes.push({b: {x: b.x, y: b.y + sh, width: b.width, height: b.height - 2 * sh}, s: tx.textContent.trim(), music: tx.classList.contains('g-t-music')});
      });
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i].b, c = boxes[j].b;
        if (boxes[i].music || boxes[j].music) continue;
        const ix = Math.min(a.x + a.width, c.x + c.width) - Math.max(a.x, c.x);
        const iy = Math.min(a.y + a.height, c.y + c.height) - Math.max(a.y, c.y);
        if (ix > 1.5 && iy > 2.5) {
          const area = ix * iy, small = Math.min(a.width * a.height, c.width * c.height);
          if (area > 0.18 * small) probs.push(`nachodzą teksty: "${boxes[i].s.slice(0, 25)}" / "${boxes[j].s.slice(0, 25)}"`);
        }
      }
    });
    res.push({gid, probs: [...new Set(probs)]});
  });
  return res;
}
'''


def browser_checks(items, shots_dir=None):
    from playwright.sync_api import sync_playwright
    css = 'file://' + os.path.join(BASE, 'css', 'style.css')
    body = ''.join(f'<div class="item" data-gid="{it["gid"]}"><div class="reader-content">{it["html"]}</div></div>' for it in items)
    import tempfile
    tmp_dir = tempfile.mkdtemp(prefix='gryf-grafiki-check-')
    results = {}
    with sync_playwright() as p:
        b = p.chromium.launch()
        for theme, width in (('light', 390), ('light', 900), ('dark', 900)):
            path = os.path.join(tmp_dir, f'page-{theme}-{width}.html')
            open(path, 'w', encoding='utf-8').write(PAGE.format(theme=theme, css=css, body=body))
            pg = b.new_page(viewport={'width': width, 'height': 1000})
            pg.goto('file://' + path)
            pg.wait_for_timeout(1500)
            pg.evaluate('document.fonts.ready')
            if theme == 'light':
                for r in pg.evaluate(MEASURE_JS):
                    for pr in r['probs']:
                        if width == 900 and 'telefonie' in pr:
                            continue
                        results.setdefault(r['gid'], set()).add(pr)
            if shots_dir:
                os.makedirs(shots_dir, exist_ok=True)
                tag = {('light', 390): 'telefon', ('light', 900): 'jasny', ('dark', 900): 'ciemny'}[(theme, width)]
                for it in items:
                    loc = pg.locator(f'.item[data-gid="{it["gid"]}"]').first
                    try:
                        loc.screenshot(path=os.path.join(shots_dir, f'{it["gid"]}-{tag}.png'))
                    except Exception as e:
                        results.setdefault(it['gid'], set()).add(f'zrzut nieudany: {e}')
            pg.close()
        b.close()
    return results


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lekcje')
    ap.add_argument('--id')
    ap.add_argument('--render', action='store_true')
    ap.add_argument('--zrzuty')
    ap.add_argument('--json')
    args = ap.parse_args()
    lessons = set(args.lekcje.split(',')) if args.lekcje else None
    ids = set(args.id.split(',')) if args.id else None
    items = collect(lessons, ids)
    counts = {'plik': 0, 'dane': 0, 'brak': 0}
    report = {}
    for it in items:
        start = len(G.WARNINGS)
        html, source = G.render_graphic_block(it['block'], return_source=True)
        it['html'], it['source'] = html, source
        counts[source] += 1
        probs = [m for gid, m in G.WARNINGS[start:]]
        if source == 'dane':
            probs += check_dane_keys(it['spec'])
        probs += check_svg_file(it['gid'])
        if it['typ'] in ('schemat', 'infografika', 'ilustracja') and source != 'plik':
            probs.append('typ pojęciowy wymaga pliku assets/grafiki/<id>.svg')
        report[it['gid']] = set(probs)
    if args.render or args.zrzuty:
        for gid, probs in browser_checks(items, args.zrzuty).items():
            report.setdefault(gid, set()).update(probs)
    print(f'Grafik: {len(items)} | z pliku SVG: {counts["plik"]} | z danych: {counts["dane"]} | brak (karta zastępcza): {counts["brak"]}')
    bad = 0
    for it in items:
        probs = sorted(report.get(it['gid'], []))
        if probs:
            bad += 1
            print(f'\n[{it["lesson"]}] {it["gid"]} ({it["typ"]}, {it["source"]}) - {it["file"]}')
            for pr in probs:
                print(f'   - {pr}')
    print(f'\nGrafik z problemami: {bad}')
    if args.zrzuty:
        print(f'Zrzuty: {args.zrzuty}/<id>-jasny.png, -ciemny.png, -telefon.png')
    if args.json:
        json.dump({it['gid']: {'lesson': it['lesson'], 'source': it['source'], 'probs': sorted(report.get(it['gid'], []))} for it in items},
                  open(args.json, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
