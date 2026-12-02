#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Gryfologika: silnik grafik kursu.

Każdy blok ```grafika z lekcji jest zamieniany na HTML w tej kolejności:
  1. plik assets/grafiki/<id>.svg, jeśli istnieje (grafiki pojęciowe, ilustracje),
  2. renderer danych wybrany WYŁĄCZNIE po polu `typ` (gryf, akordy, klawiatura,
     koło, pięciolinia, tabela), zasilany polem `dane`,
  3. karta "grafika w przygotowaniu" + ostrzeżenie w buildzie.

SVG nie zawierają kolorów ani fontów: używają klas z css/style.css (sekcja
"GRAFIKI KURSU"), więc działają w motywie jasnym i ciemnym.
Schematy pól `dane` i zasady rysowania: tools/GRAFIKI.md.
Gate 19: w wyniku nie ma półpauz ani pauz.
"""

import html as _html
import math
import os
import re

import yaml

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, 'assets', 'grafiki')

WARNINGS = []  # (id, komunikat)


# ==============================================================================
# Narzędzia tekstowe i SVG
# ==============================================================================

def clean(text):
    if text is None:
        return ''
    return str(text).replace('–', '-').replace('—', '-')


def esc(text):
    return _html.escape(clean(text), quote=True)


def fmt(v):
    """Krótki zapis liczby do atrybutu SVG."""
    if isinstance(v, int):
        return str(v)
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


def text_width(text, size, bold=False, mono=False):
    """Szacunkowa szerokość tekstu (Plus Jakarta Sans / IBM Plex Mono)."""
    text = clean(text)
    if mono:
        return len(text) * size * 0.6
    w = 0.0
    for ch in text:
        if ch in 'iIl.,:;|!\'1 ':
            w += 0.3
        elif ch in 'mwMW':
            w += 0.85
        elif ch.isupper() or ch.isdigit():
            w += 0.66
        else:
            w += 0.55
    return w * size * (1.06 if bold else 1.0)


def wrap(text, max_width, size, bold=False):
    """Łamie tekst na linie mieszczące się w max_width."""
    words = clean(text).split()
    lines, cur = [], ''
    for w in words:
        cand = (cur + ' ' + w).strip()
        if cur and text_width(cand, size, bold) > max_width:
            lines.append(cur)
            cur = w
        else:
            cur = cand
    if cur:
        lines.append(cur)
    return lines


def t(x, y, text, size=14, cls='g-t', anchor='start', extra=''):
    a = '' if anchor == 'start' else f' text-anchor="{anchor}"'
    return f'<text x="{fmt(x)}" y="{fmt(y)}" font-size="{fmt(size)}" class="{cls}"{a}{extra}>{esc(text)}</text>'


def arrow_head(x1, y1, x2, y2, size=7, cls='g-fill-ink'):
    """Grot strzałki w punkcie (x2, y2), skierowany od (x1, y1)."""
    ang = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - size * math.cos(ang - 0.42), y2 - size * math.sin(ang - 0.42))
    p2 = (x2 - size * math.cos(ang + 0.42), y2 - size * math.sin(ang + 0.42))
    return f'<polygon points="{fmt(x2)},{fmt(y2)} {fmt(p1[0])},{fmt(p1[1])} {fmt(p2[0])},{fmt(p2[1])}" class="{cls}"/>'


def svg_open(w, h, label, min_width=None, scale=1.0, extra_cls=''):
    disp = round(w * scale)
    style = f' style="min-width:{min_width}px"' if min_width else ''
    cls = ('g-svg ' + extra_cls).strip()
    return (f'<svg class="{cls}" viewBox="0 0 {fmt(w)} {fmt(h)}" width="{disp}" '
            f'xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{esc(label)}"{style}>')


def scroll_min(width):
    """Szerokie SVG nie skalują się poniżej ~70% (na telefonie przewijane)."""
    return round(width * 0.78) if width > 418 else None


# ==============================================================================
# Role dźwięków (przewodnik stylu)
# ==============================================================================

ROLE_ALIASES = {
    'tonika': 'tonika', 'pryma': 'tonika', 'root': 'tonika',
    'tercja': 'tercja', 'kwinta': 'kwinta', 'septyma': 'septyma',
    'charakterystyczny': 'charakterystyczny', 'char': 'charakterystyczny',
    'prowadzacy': 'prowadzacy', 'prowadzący': 'prowadzacy',
    'dodany': 'dodany', 'napiecie': 'dodany', 'napięcie': 'dodany',
    'burdon': 'burdon', 'nieakordowy': 'nieakordowy', 'inne': 'inne',
    'wyrozniony': 'wyrozniony', 'wyróżniony': 'wyrozniony',
    'usuniety': 'usuniety', 'usunięty': 'usuniety',
    'struna-pusta': 'struna-pusta', 'pusta': 'struna-pusta',
    'neutral': 'neutral',
}
DEGREE_ROLE = {
    '1': 'tonika', '8': 'tonika', 'r': 'tonika',
    '3': 'tercja', 'b3': 'tercja', '#3': 'tercja',
    '5': 'kwinta', 'b5': 'kwinta', '#5': 'kwinta',
    '7': 'septyma', 'b7': 'septyma', 'bb7': 'septyma', 'maj7': 'septyma',
    '9': 'dodany', 'b9': 'dodany', '#9': 'dodany', '2': 'dodany', 'b2': 'dodany',
    '11': 'dodany', '#11': 'dodany', '4': 'dodany', '#4': 'dodany',
    '13': 'dodany', 'b13': 'dodany', '6': 'dodany', 'b6': 'dodany',
}
ROLE_NAMES = {
    'tonika': 'tonika (pryma)', 'tercja': 'tercja', 'kwinta': 'kwinta', 'septyma': 'septyma',
    'charakterystyczny': 'dźwięk charakterystyczny', 'prowadzacy': 'dźwięk prowadzący',
    'dodany': 'dźwięk dodany (2, 4, 6, 9, 11, 13)', 'burdon': 'burdon',
    'nieakordowy': 'dźwięk nieakordowy', 'inne': 'pozostałe dźwięki',
    'wyrozniony': 'wyróżnienie', 'usuniety': 'dźwięk usunięty', 'struna-pusta': 'pusta struna',
}


def norm_role(role, gid=''):
    """Zwraca (klasa_css, nazwa_roli) dla roli lub kategorii."""
    if role is None or role == '':
        return 'r-inne', 'inne'
    r = str(role).strip().lower()
    m = re.match(r'^(?:k|kategoria|para|pietro|piętro|kat)[-_ ]?(\d)$', r)
    if m:
        return f'k-{m.group(1)}', f'k{m.group(1)}'
    if r in ROLE_ALIASES:
        name = ROLE_ALIASES[r]
        css = {'usuniety': 'r-inne', 'struna-pusta': 'r-neutral'}.get(name, f'r-{name}')
        return css, name
    if r in DEGREE_ROLE:
        name = DEGREE_ROLE[r]
        return f'r-{name}', name
    WARNINGS.append((gid, f'nieznana rola "{role}" (użyto "inne")'))
    return 'r-inne', 'inne'


def legend_html(used, custom=None, gid='', names=None):
    """Legenda HTML z ról użytych w grafice albo z listy `legenda` w danych."""
    items = []
    if isinstance(custom, list):
        for it in custom:
            if not isinstance(it, dict):
                continue
            css, name = norm_role(it.get('rola'), gid)
            sw = 'g-sw'
            if name == 'usuniety':
                sw += ' g-sw-dash'
            elif name == 'struna-pusta':
                sw += ' g-sw-ring'
            items.append(f'<li class="{css}"><span class="{sw}"></span>{esc(it.get("tekst", ROLE_NAMES.get(name, name)))}</li>')
    else:
        order = list(ROLE_NAMES.keys())
        roles = [r for r in order if r in used]
        if len(roles) < 2 and not (roles and roles[0] not in ('inne',)):
            return ''
        for name in roles:
            css, _ = norm_role(name, gid)
            sw = 'g-sw'
            if name == 'usuniety':
                sw += ' g-sw-dash'
            elif name == 'struna-pusta':
                sw += ' g-sw-ring'
            items.append(f'<li class="{css}"><span class="{sw}"></span>{esc((names or {}).get(name, ROLE_NAMES[name]))}</li>')
    if not items:
        return ''
    return '<ul class="g-legend g-html">' + ''.join(items) + '</ul>'


def subtitle_html(d):
    p = d.get('podpis') if isinstance(d, dict) else None
    return f'<p class="g-table-note">{esc(p)}</p>' if p else ''


# ==============================================================================
# Nazwy dźwięków
# ==============================================================================

NAT_PC = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11, 'H': 11}
LETTERS = 'CDEFGAB'
ACC = {'': 0, '#': 1, '♯': 1, 'x': 2, '##': 2, '𝄪': 2, 'b': -1, '♭': -1, 'bb': -2, '𝄫': -2, 'n': 0, '♮': 0}
NOTE_RE = re.compile(r'^\s*([A-Ha-h])(##|bb|#|b|x|♯|♭|𝄪|𝄫)?(-?\d)?\s*$')


def parse_note(name, default_oct=4):
    """'F#4' -> (litera, alteracja, oktawa)."""
    m = NOTE_RE.match(str(name))
    if not m:
        raise ValueError(f'nieczytelna nazwa dźwięku: {name}')
    letter = m.group(1).upper()
    if letter == 'H':
        letter = 'B'
    acc = ACC.get(m.group(2) or '', 0)
    octv = int(m.group(3)) if m.group(3) else default_oct
    return letter, acc, octv


def midi_of(name):
    letter, acc, octv = parse_note(name)
    return (octv + 1) * 12 + NAT_PC[letter] + acc


# ==============================================================================
# 1. GRYF (diagram-gryfu)
# ==============================================================================

STRING_ALIASES = {'e': 1, 'b': 2, 'h': 2, 'g': 3, 'd': 4, 'a': 5, 'E': 6, 'B': 2, 'G': 3, 'D': 4, 'A': 5}
STRING_NAMES = {1: 'e', 2: 'B', 3: 'G', 4: 'D', 5: 'A', 6: 'E'}


def norm_string(s):
    if isinstance(s, int):
        return s
    st = str(s).strip().rstrip('.')
    if st.isdigit():
        return int(st)
    if st in STRING_ALIASES:
        return STRING_ALIASES[st]
    raise ValueError(f'nieznana struna: {s}')


def render_fretboard(spec, d, gid):
    progi = d.get('progi', [0, 5])
    lo, hi = int(min(progi)), int(max(progi))
    panels = d.get('panele') or [{}]
    common = d.get('dzwieki') or []
    background = d.get('tlo') or []
    active = d.get('struny')
    muted = [norm_string(x) for x in (d.get('wyciszone') or [])]
    ranges = d.get('zakresy') or []
    tops = d.get('podpisy') or []
    arrows = d.get('strzalki') or []
    used_roles = set()
    parts = []

    for panel in panels:
        notes = panel.get('dzwieki', common) or []
        role_map = {str(k): v for k, v in (panel.get('role') or {}).items()}
        tonic = panel.get('tonika')
        others = panel.get('rola_pozostalych')
        degree_map = {str(k): str(v) for k, v in (panel.get('stopnie') or {}).items()}
        inside = panel.get('pokaz', d.get('pokaz', 'etykieta'))
        p_arrows = panel.get('strzalki', arrows)
        p_bg = panel.get('tlo', background)

        has_under = any(('stopien' in n) or degree_map for n in notes if isinstance(n, dict))
        rs = 44 if has_under else 30
        cw = 50
        G = 36
        OC = 34 if lo == 0 else 0
        x0 = G + OC if lo == 0 else G + 6
        n_cells = hi if lo == 0 else hi - lo + 1
        n_cells = max(n_cells, 3)
        title = panel.get('tytul')
        top = 14 + (22 if title else 0) + (18 if (tops or ranges) else 0)
        T = top + 12
        board_top = T - 12
        board_bot = T + 5 * rs + (24 if has_under else 12)
        W = x0 + n_cells * cw + 14
        H = board_bot + 30

        def cx_of(f):
            if lo == 0:
                return (G + OC / 2) if f == 0 else x0 + (f - 0.5) * cw
            return x0 + (f - lo + 0.5) * cw

        def cy_of(s):
            return T + (s - 1) * rs

        out = [svg_open(W, H, panel.get('tytul') or spec.get('tytul', ''), scroll_min(W))]
        if title:
            out.append(t(4, 16, title, 14, 'g-t g-t-b'))
        # deska
        out.append(f'<rect x="{fmt(x0)}" y="{fmt(board_top)}" width="{fmt(n_cells * cw)}" height="{fmt(board_bot - board_top)}" rx="3" class="g-wood"/>')
        # zakresy progów (pasy na desce)
        for rg in ranges:
            a, b = int(rg.get('od', lo)), int(rg.get('do', hi))
            css, _ = norm_role(rg.get('kategoria', rg.get('rola', 'k1')), gid)
            xa = cx_of(a) - cw / 2 if not (lo == 0 and a == 0) else G
            xb = cx_of(b) + cw / 2
            out.append(f'<g class="{css}"><rect x="{fmt(xa)}" y="{fmt(board_top - 16)}" width="{fmt(xb - xa)}" height="{fmt(board_bot - board_top + 16)}" rx="5" class="g-box-soft-n" opacity="0.85"/>')
            if rg.get('etykieta'):
                out.append(t((xa + xb) / 2, board_top - 4, rg['etykieta'], 11.5, 'g-t-r g-t-b', 'middle'))
            out.append('</g>')
        # markery progów
        for f in (3, 5, 7, 9, 15, 17, 19, 21):
            if (lo <= f <= hi) and f > 0:
                out.append(f'<circle cx="{fmt(cx_of(f))}" cy="{fmt(T + 2.5 * rs)}" r="5" class="g-inlay"/>')
        for f in (12, 24):
            if lo <= f <= hi:
                out.append(f'<circle cx="{fmt(cx_of(f))}" cy="{fmt(T + 1.5 * rs)}" r="5" class="g-inlay"/>')
                out.append(f'<circle cx="{fmt(cx_of(f))}" cy="{fmt(T + 3.5 * rs)}" r="5" class="g-inlay"/>')
        # progi (druty)
        for k in range(0, n_cells + 1):
            x = x0 + k * cw
            if k == 0 and lo in (0, 1):
                out.append(f'<rect x="{fmt(x - 5)}" y="{fmt(board_top)}" width="6" height="{fmt(board_bot - board_top)}" rx="1.5" class="g-nut"/>')
            else:
                out.append(f'<line x1="{fmt(x)}" y1="{fmt(board_top)}" x2="{fmt(x)}" y2="{fmt(board_bot)}" class="g-fret" stroke-width="2"/>')
        # numery progów
        frets = range(1, hi + 1) if lo == 0 else range(lo, lo + n_cells)
        for f in frets:
            out.append(t(cx_of(f), board_bot + 17, str(f), 12, 'g-t-m g-t-mono', 'middle'))
        if lo == 0:
            out.append(t(cx_of(0), board_bot + 17, '0', 12, 'g-t-m g-t-mono', 'middle'))
        # struny
        x_start = G if lo == 0 else x0
        for s in range(1, 7):
            y = cy_of(s)
            dim = active is not None and s not in [norm_string(a) for a in active]
            cls = 'g-string' + (' g-string-dim' if dim else '')
            out.append(f'<line x1="{fmt(x_start)}" y1="{fmt(y)}" x2="{fmt(x0 + n_cells * cw)}" y2="{fmt(y)}" class="{cls}" stroke-width="{fmt(1 + (s - 1) * 0.32)}"/>')
            lab_cls = 'g-t g-t-b g-t-mono' + (' g-string-dim' if dim else '')
            out.append(t(G - 13, y + 4.5, STRING_NAMES[s], 13, lab_cls, 'middle'))
            out.append(t(G - 28, y + 4, str(s), 11.5, 'g-t-m g-t-mono' + (' g-string-dim' if dim else ''), 'middle'))
        for s in muted:
            out.append(t(cx_of(0) if lo == 0 else x0 - 10, cy_of(s) + 5, '×', 16, 'g-t-m g-t-b', 'middle'))
        # podpisy nad gryfem
        for p in tops:
            out.append(t(cx_of(int(p.get('prog', lo))), board_top - 5, p.get('tekst', ''), 11.5, 'g-t-m g-t-b', 'middle'))
        # tło (blade kropki)
        for n in p_bg:
            try:
                s, f = norm_string(n['struna']), int(n['prog'])
            except Exception:
                continue
            if lo <= f <= hi or (lo == 0 and f == 0):
                out.append(f'<circle cx="{fmt(cx_of(f))}" cy="{fmt(cy_of(s))}" r="7" class="g-dot-bg"/>')
        # strzałki (etykiety rysowane na końcu, nad kropkami)
        late = []
        for a in p_arrows:
            try:
                s1, f1 = norm_string(a['od'][0]), int(a['od'][1])
                s2, f2 = norm_string(a['do'][0]), int(a['do'][1])
            except Exception:
                WARNINGS.append((gid, f'zła strzałka {a}'))
                continue
            css, _ = norm_role(a.get('rola', 'wyrozniony'), gid)
            xa, ya, xb, yb = cx_of(f1), cy_of(s1), cx_of(f2), cy_of(s2)
            dist = math.hypot(xb - xa, yb - ya) or 1
            ux, uy = (xb - xa) / dist, (yb - ya) / dist
            xa2, ya2, xb2, yb2 = xa + ux * 15, ya + uy * 15, xb - ux * 16, yb - uy * 16
            mx, my = (xa2 + xb2) / 2 - uy * 16, (ya2 + yb2) / 2 + ux * 16 - 14
            out.append(f'<g class="{css}"><path d="M{fmt(xa2)} {fmt(ya2)} Q{fmt(mx)} {fmt(my)} {fmt(xb2)} {fmt(yb2)}" class="g-line-r" stroke-width="2"/>')
            out.append(arrow_head(mx, my, xb2, yb2, 8, 'g-fill-ri'))
            out.append('</g>')
            if a.get('etykieta'):
                lw = text_width(a['etykieta'], 12, True) + 10
                late.append(f'<g class="{css}"><rect x="{fmt(mx - lw / 2)}" y="{fmt(my - 10)}" width="{fmt(lw)}" height="19" rx="9" class="g-paper"/>'
                            + t(mx, my + 4, a['etykieta'], 12, 'g-t-r g-t-b', 'middle') + '</g>')
        # dźwięki
        for n in notes:
            if not isinstance(n, dict):
                continue
            try:
                s, f = norm_string(n['struna']), int(n['prog'])
            except Exception:
                WARNINGS.append((gid, f'zły dźwięk {n}'))
                continue
            if not (lo <= f <= hi or (lo == 0 and f == 0)):
                WARNINGS.append((gid, f'dźwięk poza zakresem progów: struna {s} próg {f}'))
                continue
            label = str(n.get('etykieta', n.get('nazwa', '')))
            role = n.get('rola')
            if role_map and label in role_map:
                role = role_map[label]
            elif tonic and label == str(tonic):
                role = 'tonika'
            elif (role_map or tonic) and others and label not in role_map:
                role = others
            elif role is None and others:
                role = others
            css, name = norm_role(role, gid)
            used_roles.add(name)
            deg = n.get('stopien', degree_map.get(label))
            shown = {'etykieta': label, 'stopien': deg or label, 'palec': n.get('palec', '')}.get(inside, label)
            shown = clean(shown)
            x, y = cx_of(f), cy_of(s)
            out.append(f'<g class="{css}">')
            if name == 'usuniety':
                out.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="12" class="g-dot-removed"/>')
                txt_cls = 'g-t-m g-t-b'
            elif name == 'struna-pusta' or (f == 0 and n.get('pusta_obwodka')):
                out.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="12" class="g-dot-hollow"/>')
                txt_cls = 'g-t g-t-b'
            else:
                lw = text_width(shown, 11.5, True)
                if lw > 20:
                    pw = lw + 12
                    out.append(f'<rect x="{fmt(x - pw / 2)}" y="{fmt(y - 12)}" width="{fmt(pw)}" height="24" rx="12" class="g-dot"/>')
                else:
                    out.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="12" class="g-dot"/>')
                if name == 'tonika' or n.get('obwodka'):
                    if lw > 20:
                        pw = lw + 18
                        out.append(f'<rect x="{fmt(x - pw / 2)}" y="{fmt(y - 15)}" width="{fmt(pw)}" height="30" rx="15" class="g-dot-ring"/>')
                    else:
                        out.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="15" class="g-dot-ring"/>')
                txt_cls = 'g-dot-t'
            size = 12.5 if len(shown) <= 2 else 11
            out.append(t(x, y + size * 0.36, shown, size, txt_cls, 'middle'))
            if has_under and deg and inside != 'stopien':
                out.append(t(x, y + 28, deg, 11.5, 'g-t-r g-t-b', 'middle'))
            if n.get('palec') and inside != 'palec':
                out.append(t(x + 14, y - 10, str(n['palec']), 11, 'g-t-m g-t-b', 'middle'))
            out.append('</g>')
        out.extend(late)
        out.append('</svg>')
        parts.append(''.join(out))

    body = parts[0] if len(parts) == 1 else '<div class="g-stack">' + ''.join(parts) + '</div>'
    legend = legend_html(used_roles, d.get('legenda'), gid) if d.get('legenda', True) is not False else ''
    return body + legend + subtitle_html(d)


# ==============================================================================
# 2. AKORDY (diagram-akordu)
# ==============================================================================

def parse_shape(chwyt):
    """'x32010' albo [x,3,2,0,1,0] -> lista 6 wartości od struny 6 do 1 (None = wyciszona)."""
    if isinstance(chwyt, (list, tuple)):
        vals = list(chwyt)
    else:
        s = str(chwyt).strip()
        vals = re.findall(r'\(\d+\)|\d|[xX]', s) if '(' in s else (s.split() if ' ' in s or '-' in s else list(s))
        if '-' in s and ' ' not in s:
            vals = s.split('-')
    out = []
    for v in vals:
        v = str(v).strip('()')
        out.append(None if v.lower() == 'x' else int(v))
    if len(out) != 6:
        raise ValueError(f'chwyt musi mieć 6 strun: {chwyt}')
    return out


def render_chords(spec, d, gid):
    chords = d.get('akordy') or []
    sep = d.get('separator')
    cells = []
    used = set()
    for i, c in enumerate(chords):
        try:
            frets = parse_shape(c['chwyt'])
        except Exception as e:
            WARNINGS.append((gid, f'akord {c.get("nazwa")}: {e}'))
            continue
        fingers = parse_shape(c['palce']) if c.get('palce') else None
        roles = c.get('role') or [None] * 6
        if isinstance(roles, str):
            roles = roles.split()
        names = c.get('dzwieki')
        if isinstance(names, str):
            names = names.split()
        fretted = [f for f in frets if f]
        start = c.get('prog_startowy')
        if not start:
            start = 1 if (not fretted or max(fretted) <= 4) else min(fretted)
        n_fr = int(c.get('liczba_progow', d.get('liczba_progow', 0))) or max(4, (max(fretted) - start + 1) if fretted else 4)
        sp, fs = 24, 30
        left = 42
        top = 68 if c.get('opis') else 50
        W = left + 5 * sp + 22
        gh = n_fr * fs
        bottom_rows = (18 if names else 0)
        cap_lines = wrap(c.get('podpis', ''), W - 8, 12) if c.get('podpis') else []
        H = top + gh + 12 + bottom_rows + len(cap_lines) * 15 + 6
        o = [svg_open(W, H, c.get('nazwa', 'akord'))]
        o.append(t(W / 2, 20, c.get('nazwa', ''), 18, 'g-t g-t-b', 'middle'))
        if c.get('opis'):
            o.append(t(W / 2, 36, c['opis'], 12, 'g-t-m', 'middle'))
        # siatka
        for k in range(n_fr + 1):
            y = top + k * fs
            if k == 0 and start == 1 and not c.get('bez_siodelka'):
                o.append(f'<rect x="{left - 1}" y="{top - 5}" width="{5 * sp + 2}" height="6" rx="1.5" class="g-nut"/>')
            else:
                o.append(f'<line x1="{left}" y1="{y}" x2="{left + 5 * sp}" y2="{y}" class="g-fret" stroke-width="1.6"/>')
        for k in range(6):
            x = left + k * sp
            o.append(f'<line x1="{x}" y1="{top}" x2="{x}" y2="{top + gh}" class="g-string" stroke-width="{fmt(2.2 - k * 0.25)}"/>')
        if start > 1 or c.get('bez_siodelka') or c.get('etykieta_progu'):
            o.append(t(left - 17, top + fs * 0.5 + 5, str(c.get('etykieta_progu', start)), 13, 'g-t g-t-b g-t-mono', 'end'))
        # barré
        bar = c.get('barre')
        if bar:
            bf = int(bar.get('prog', start))
            s_from, s_to = norm_string(bar.get('od', 6)), norm_string(bar.get('do', 1))
            xa = left + (6 - max(s_from, s_to)) * sp
            xb = left + (6 - min(s_from, s_to)) * sp
            y = top + (bf - start + 0.5) * fs
            o.append(f'<rect x="{xa - 10}" y="{fmt(y - 10)}" width="{xb - xa + 20}" height="20" rx="10" class="g-fill-muted" opacity="0.45"/>')
        # kropki i oznaczenia nad progiem 0
        for k in range(6):
            x = left + k * sp
            f = frets[k]
            role = roles[k] if k < len(roles) else None
            css, name = norm_role(role, gid) if role not in (None, 'x', '-') else ('r-inne', 'inne')
            if f is None:
                o.append(t(x, top - 12, '×', 15, 'g-t-m g-t-b', 'middle'))
                continue
            lab = ''
            mode = c.get('etykiety', d.get('etykiety', 'stopnie' if any(r not in (None, 'x', '-') for r in roles) else 'palce'))
            if mode == 'stopnie' and role not in (None, 'x', '-'):
                lab = str(role) if re.match(r'^(?:b{1,2}|#)?\d{1,2}$|^maj7$', str(role)) else ''
            elif mode == 'palce' and fingers and fingers[k]:
                lab = str(fingers[k])
            elif mode == 'dzwieki' and names and k < len(names):
                lab = names[k]
            if f == 0:
                if role not in (None, 'x', '-'):
                    used.add(name)
                    o.append(f'<g class="{css}"><circle cx="{x}" cy="{top - 16}" r="8" class="g-line-r" stroke-width="2.2"/></g>')
                else:
                    o.append(f'<circle cx="{x}" cy="{top - 16}" r="7" class="g-line-ink" stroke-width="1.8"/>')
                continue
            used.add(name)
            y = top + (f - start + 0.5) * fs
            o.append(f'<g class="{css}"><circle cx="{x}" cy="{fmt(y)}" r="10.5" class="g-dot"/>')
            if name == 'tonika':
                o.append(f'<circle cx="{x}" cy="{fmt(y)}" r="13.5" class="g-dot-ring"/>')
            if lab:
                sz = 11 if len(lab) <= 2 else 9.5
                o.append(t(x, y + sz * 0.36, lab, sz, 'g-dot-t', 'middle'))
            o.append('</g>')
        yb = top + gh + 16
        if names:
            for k in range(6):
                if k < len(names) and names[k] not in ('x', '-', ''):
                    o.append(t(left + k * sp, yb, names[k], 10.5, 'g-t-m g-t-mono', 'middle'))
            yb += 18
        for li, line in enumerate(cap_lines):
            o.append(t(W / 2, yb + li * 15, line, 12, 'g-t', 'middle'))
        o.append('</svg>')
        cells.append('<div class="g-cell">' + ''.join(o) + '</div>')
        if sep and i < len(chords) - 1:
            cells.append(f'<div class="g-grid-sep" aria-hidden="true">{esc(sep)}</div>')
    body = '<div class="g-grid">' + ''.join(cells) + '</div>'
    legend = legend_html(used, d.get('legenda'), gid, {'tonika': 'pryma akordu (1)'}) if d.get('legenda', True) is not False else ''
    return body + legend + subtitle_html(d)


# ==============================================================================
# 3. KLAWIATURA
# ==============================================================================

PL_NAMES = {0: 'c', 1: 'cis', 2: 'd', 3: 'dis', 4: 'e', 5: 'f', 6: 'fis', 7: 'g', 8: 'gis', 9: 'a', 10: 'ais', 11: 'h'}
PL_FLAT = {1: 'des', 3: 'es', 6: 'ges', 8: 'as', 10: 'b'}
EN_SHARP = {1: 'C#', 3: 'D#', 6: 'F#', 8: 'G#', 10: 'A#'}
EN_FLAT = {1: 'Db', 3: 'Eb', 6: 'Gb', 8: 'Ab', 10: 'Bb'}
WHITE_PC = [0, 2, 4, 5, 7, 9, 11]
WHITE_NAME = {0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B'}


def render_keyboard(spec, d, gid):
    panels = d.get('panele') or [d]
    parts, used = [], set()
    for p in panels:
        lo, hi = midi_of(p.get('od', d.get('od', 'C4'))), midi_of(p.get('do', d.get('do', 'C5')))
        if lo % 12 not in WHITE_PC:
            lo -= 1
        if hi % 12 not in WHITE_PC:
            hi += 1
        whites = [m for m in range(lo, hi + 1) if m % 12 in WHITE_PC]
        WW = {'obie_pl': 46, 'obie': 42, 'pl': 40}.get(p.get('podpisy_czarnych', d.get('podpisy_czarnych', 'brak')), 34)
        WH, BW, BH = 120, round(WW * 0.6), 74
        mode = p.get('podpisy', d.get('podpisy', 'nazwy'))
        bmode = p.get('podpisy_czarnych', d.get('podpisy_czarnych', 'brak'))
        dim_black = p.get('wyszarz_czarne', d.get('wyszarz_czarne', False))
        arcs = p.get('luki') or []
        up_arcs = [a for a in arcs if a.get('strona', 'gora') == 'gora']
        dn_arcs = [a for a in arcs if a.get('strona') == 'dol']
        title = p.get('tytul')
        top = 6 + (22 if title else 0) + {'brak': 0, 'obie_pl': 32}.get(bmode, 18)
        up_h = (22 + 14 * min(len(up_arcs), 5)) if up_arcs else 0
        y0 = top + up_h
        x0 = 8
        W = x0 * 2 + len(whites) * WW
        lab_h = 34 if mode in ('pl', 'obie') else (20 if mode != 'brak' else 4)
        dn_h = (22 + 14 * min(len(dn_arcs), 5)) if dn_arcs else 0
        H = y0 + WH + lab_h + dn_h + 6
        marks = {}
        for k in (p.get('klawisze') or []):
            try:
                marks[midi_of(k['nuta'])] = k
            except Exception as e:
                WARNINGS.append((gid, f'klawisz: {e}'))

        def wx(m):
            return x0 + whites.index(m) * WW

        def key_center(m):
            if m in whites:
                return wx(m) + WW / 2, y0 + WH - 30
            return wx(m - 1) + WW, y0 + BH - 18

        o = [svg_open(W, H, title or spec.get('tytul', ''), scroll_min(W))]
        if title:
            o.append(t(4, 17, title, 14, 'g-t g-t-b'))
        for m in whites:
            x = wx(m)
            mk = marks.get(m)
            if mk:
                css, name = norm_role(mk.get('rola', 'wyrozniony'), gid)
                used.add(name)
                o.append(f'<g class="{css}"><rect x="{x}" y="{y0}" width="{WW}" height="{WH}" rx="3" class="g-key-w"/>')
                o.append(f'<rect x="{x + 3}" y="{y0 + BH + 4}" width="{WW - 6}" height="{WH - BH - 8}" rx="3" class="g-box-r"/>')
                if mk.get('etykieta'):
                    o.append(t(x + WW / 2, y0 + WH - 13, mk['etykieta'], 12 if len(str(mk['etykieta'])) <= 3 else 10, 'g-dot-t', 'middle'))
                o.append('</g>')
            else:
                o.append(f'<rect x="{x}" y="{y0}" width="{WW}" height="{WH}" rx="3" class="g-key-w"/>')
            pc = m % 12
            if mode in ('nazwy', 'obie', 'pl'):
                o.append(t(x + WW / 2, y0 + WH + 16, WHITE_NAME[pc], 13, 'g-t g-t-b', 'middle'))
            if mode in ('pl', 'obie'):
                o.append(t(x + WW / 2, y0 + WH + 31, PL_NAMES[pc], 12, 'g-t-r g-t-sb r-tonika', 'middle'))
        for m in range(lo, hi + 1):
            if m % 12 in WHITE_PC or (m - 1) not in whites or (m + 1) not in whites:
                continue
            x = wx(m - 1) + WW - BW / 2
            mk = marks.get(m)
            dim = ' g-key-dim' if dim_black and not mk else ''
            if mk:
                css, name = norm_role(mk.get('rola', 'wyrozniony'), gid)
                used.add(name)
                o.append(f'<g class="{css}"><rect x="{fmt(x)}" y="{y0}" width="{BW}" height="{BH}" rx="2.5" class="g-box-r"/>')
                if mk.get('etykieta'):
                    lab = str(mk['etykieta'])
                    o.append(t(x + BW / 2, y0 + BH - 9, lab, 10 if len(lab) <= 2 else 8.5, 'g-dot-t', 'middle'))
                o.append('</g>')
            else:
                o.append(f'<rect x="{fmt(x)}" y="{y0}" width="{BW}" height="{BH}" rx="2.5" class="g-key-b{dim}"/>')
            pc = m % 12
            if bmode == 'obie_pl':
                o.append(t(x + BW / 2, top - 19, f'{EN_SHARP[pc]}/{EN_FLAT[pc]}', 11, 'g-t g-t-sb', 'middle'))
                o.append(t(x + BW / 2, top - 5, f'{PL_NAMES[pc]}/{PL_FLAT[pc]}', 11, 'g-t-r g-t-sb r-tonika', 'middle'))
            elif bmode != 'brak':
                lab = {'nazwy': EN_SHARP[pc], 'obie': f'{EN_SHARP[pc]}/{EN_FLAT[pc]}', 'pl': f'{PL_NAMES[pc]}/{PL_FLAT[pc]}'}.get(bmode, EN_SHARP[pc])
                o.append(t(x + BW / 2, top - 5, lab, 11, 'g-t-m g-t-sb', 'middle'))
        for group, sign, base in ((up_arcs, -1, y0 - 4), (dn_arcs, 1, y0 + WH + lab_h)):
            for i, a in enumerate(group):
                try:
                    ma, mb = midi_of(a['od']), midi_of(a['do'])
                except Exception as e:
                    WARNINGS.append((gid, f'łuk: {e}'))
                    continue
                css, _ = norm_role(a.get('rola', 'inne'), gid)
                xa = key_center(ma)[0]
                xb = key_center(mb)[0]
                hgt = 14 + 12 * (i % 5) if a.get('wysokosc') is None else float(a['wysokosc'])
                ya = base
                yc = base + sign * hgt * 1.6
                o.append(f'<g class="{css}"><path d="M{fmt(xa)} {fmt(ya)} Q{fmt((xa + xb) / 2)} {fmt(yc)} {fmt(xb)} {fmt(ya)}" class="g-line-r" stroke-width="2"/>')
                if a.get('etykieta'):
                    ym = base + sign * hgt * 0.8
                    lw = text_width(a['etykieta'], 11, True) + 8
                    o.append(f'<rect x="{fmt((xa + xb) / 2 - lw / 2)}" y="{fmt(ym - 9)}" width="{fmt(lw)}" height="16" rx="7" class="g-paper"/>')
                    o.append(t((xa + xb) / 2, ym + 3, a['etykieta'], 11, 'g-t-r g-t-b', 'middle'))
                o.append('</g>')
        o.append('</svg>')
        parts.append(''.join(o))
    body = parts[0] if len(parts) == 1 else '<div class="g-stack">' + ''.join(parts) + '</div>'
    legend = legend_html(used, d.get('legenda'), gid) if d.get('legenda', False) else ''
    return body + legend + subtitle_html(d)


# ==============================================================================
# 4. KOŁO
# ==============================================================================

def _wedge(cx, cy, r1, r2, a1, a2):
    def pt(r, a):
        return cx + r * math.sin(a), cy - r * math.cos(a)
    p1, p2, p3, p4 = pt(r2, a1), pt(r2, a2), pt(r1, a2), pt(r1, a1)
    large = 1 if (a2 - a1) > math.pi else 0
    return (f'M{fmt(p1[0])} {fmt(p1[1])} A{r2} {r2} 0 {large} 1 {fmt(p2[0])} {fmt(p2[1])} '
            f'L{fmt(p3[0])} {fmt(p3[1])} A{r1} {r1} 0 {large} 0 {fmt(p4[0])} {fmt(p4[1])} Z')


def _seg_item(it):
    return it if isinstance(it, dict) else {'etykieta': str(it)}


def render_circle(spec, d, gid):
    fields = [_seg_item(x) for x in (d.get('pola') or [])]
    inner = [_seg_item(x) for x in (d.get('wewnetrzne') or [])]
    N = len(fields)
    if N < 3:
        raise ValueError('koło wymaga co najmniej 3 pól')
    has_dirs = bool(d.get('kierunki'))
    M = 46 if has_dirs else 14
    R2 = 158
    R1 = 104 if inner else 92
    R0 = 60 if inner else 0
    cx = cy = R2 + M
    W = H = 2 * (R2 + M)
    used = set()
    o = [svg_open(W, H, spec.get('tytul', ''))]
    step = 2 * math.pi / N
    for ring, r_in, r_out, big in ((fields, R1, R2, True), (inner, R0 if R0 else 60, R1, False)):
        if not ring:
            continue
        for i, it in enumerate(ring):
            a1, a2 = (i - 0.5) * step, (i + 0.5) * step
            style = it.get('styl', 'jasny')
            role = it.get('rola')
            if role:
                css, name = norm_role(role, gid)
                used.add(name)
                fill_cls = 'g-box-soft'
                txt_cls = 'g-t-r g-t-b'
            elif style == 'ciemny':
                css, fill_cls, txt_cls = '', 'g-key-b', 'g-key-bt'
            elif style == 'pusty':
                css, fill_cls, txt_cls = '', 'g-box', 'g-t-m'
            else:
                css, fill_cls, txt_cls = '', 'g-box', 'g-t g-t-b'
            o.append(f'<g class="{css}">' if css else '<g>')
            o.append(f'<path d="{_wedge(cx, cy, r_in, r_out, a1, a2)}" class="{fill_cls}" stroke-width="1.2"/>')
            if it.get('obwodka'):
                o.append(f'<path d="{_wedge(cx, cy, r_in + 3, r_out - 3, a1 + 0.02, a2 - 0.02)}" class="g-line-r" stroke-width="3"/>')
            am = i * step
            rm = (r_in + r_out) / 2
            lx, ly = cx + rm * math.sin(am), cy - rm * math.cos(am)
            lab = clean(it.get('etykieta', ''))
            sub = clean(it.get('pod', ''))
            seg_w = 2 * rm * math.sin(step / 2) - 6
            sz = (17 if big else 13.5)
            while text_width(lab, sz, True) > seg_w and sz > 10:
                sz -= 0.5
            if sub:
                o.append(t(lx, ly - 1, lab, sz, txt_cls, 'middle'))
                ssz = 10.5
                while text_width(sub, ssz) > seg_w and ssz > 8.5:
                    ssz -= 0.5
                o.append(t(lx, ly + 13, sub, ssz, 'g-t-m' if not role else 'g-t-r', 'middle'))
            else:
                o.append(t(lx, ly + sz * 0.36, lab, sz, txt_cls, 'middle'))
            o.append('</g>')
    # środek
    center = clean(d.get('srodek', ''))
    if center:
        lines = center.split('\n')
        r_c = (R0 if R0 else R1) - 8
        for li, line in enumerate(lines):
            sz = 14 if li == 0 else 12
            while text_width(line, sz, True) > 2 * r_c - 10 and sz > 9:
                sz -= 0.5
            o.append(t(cx, cy - (len(lines) - 1) * 8 + li * 17 + 4, line, sz, 'g-t g-t-b' if li == 0 else 'g-t-m', 'middle'))
    # łuki wewnątrz koła
    r_arc = (R0 if R0 else R1) - 14
    for k, a in enumerate(d.get('strzalki') or []):
        try:
            i, j = int(a['od']), int(a['do'])
        except Exception:
            WARNINGS.append((gid, f'zła strzałka koła {a}'))
            continue
        css, name = norm_role(a.get('rola', 'wyrozniony'), gid)
        cw = a.get('kierunek', 'cw') == 'cw'
        ai, aj = i * step, j * step
        if cw and aj <= ai:
            aj += 2 * math.pi
        if not cw and aj >= ai:
            aj -= 2 * math.pi
        r = r_arc - 12 * k
        pts = []
        steps = 24
        for q in range(steps + 1):
            a_ = ai + (aj - ai) * q / steps
            pts.append((cx + r * math.sin(a_), cy - r * math.cos(a_)))
        path = 'M' + ' L'.join(f'{fmt(px)} {fmt(py)}' for px, py in pts)
        o.append(f'<g class="{css}"><path d="{path}" class="g-line-r" stroke-width="2.4"/>')
        o.append(arrow_head(pts[-3][0], pts[-3][1], pts[-1][0], pts[-1][1], 9, 'g-fill-ri'))
        if a.get('etykieta'):
            amid = (ai + aj) / 2
            rx_ = r - 18
            lx, ly = cx + rx_ * math.sin(amid), cy - rx_ * math.cos(amid)
            lw = text_width(a['etykieta'], 11, True) + 8
            o.append(f'<rect x="{fmt(lx - lw / 2)}" y="{fmt(ly - 9)}" width="{fmt(lw)}" height="17" rx="8" class="g-paper"/>')
            o.append(t(lx, ly + 3.5, a['etykieta'], 11, 'g-t-r g-t-b', 'middle'))
        o.append('</g>')
    # kierunki ruchu (na zewnątrz)
    dirs = d.get('kierunki') or {}
    for key, side in (('cw', 1), ('ccw', -1)):
        if not dirs.get(key):
            continue
        r = R2 + 14
        a_from, a_to = (0.35, 0.95) if key == 'cw' else (-0.35, -0.95)
        pts = [(cx + r * math.sin(a_from + (a_to - a_from) * q / 16), cy - r * math.cos(a_from + (a_to - a_from) * q / 16)) for q in range(17)]
        o.append('<path d="M' + ' L'.join(f'{fmt(px)} {fmt(py)}' for px, py in pts) + '" class="g-line-s" stroke-width="2"/>')
        o.append(arrow_head(pts[-3][0], pts[-3][1], pts[-1][0], pts[-1][1], 8, 'g-fill-muted'))
        if key == 'cw':
            o.append(t(W - 4, 16, dirs[key], 12, 'g-t-m g-t-b', 'end'))
        else:
            o.append(t(4, 16, dirs[key], 12, 'g-t-m g-t-b', 'start'))
    o.append('</svg>')
    legend = legend_html(used, d.get('legenda'), gid) if d.get('legenda', False) else ''
    return ''.join(o) + legend + subtitle_html(d)


# ==============================================================================
# 5. PIĘCIOLINIA
# ==============================================================================

SP = 10.0  # odstęp między liniami (jednostki viewBox)
DUR = {'1': 4.0, '1/2': 2.0, '1/4': 1.0, '1/8': 0.5, '1/16': 0.25}
SPACING = {'1': 46, '1/2': 38, '1/4': 32, '1/8': 26, '1/16': 22}
GLYPH = {'treble': '\U0001D11E', 'bass': '\U0001D122', '#': '♯', 'b': '♭', 'n': '♮',
         'x': '\U0001D12A', 'bb': '\U0001D12B', 'r4': '\U0001D13D', 'r8': '\U0001D13E', 'r16': '\U0001D13F'}
ACC_GLYPH = {'#': '#', '♯': '#', 'b': 'b', '♭': 'b', 'n': 'n', '♮': 'n', 'x': 'x', '##': 'x', 'bb': 'bb'}
SHARP_STEPS = [8, 5, 9, 6, 3, 7, 4]   # F5 C5 G5 D5 A4 E5 B4 (klucz wiolinowy)
FLAT_STEPS = [4, 7, 3, 6, 2, 5, 1]    # B4 E5 A4 D5 G4 C5 F4


def staff_step(name, clef):
    letter, _, octv = parse_note(name)
    diat = octv * 7 + LETTERS.index(letter)
    return diat - (4 * 7 + 2) if clef != 'basowy' else diat - (2 * 7 + 4)


def _note_acc(name):
    m = NOTE_RE.match(str(name))
    return m.group(2) if m and m.group(2) else ''


def render_staff_system(spec, sysd, gid, used):
    clef = sysd.get('klucz', 'wiolinowy')
    keysig = str(sysd.get('znaki', '') or '')
    meter = sysd.get('metrum')
    measures = sysd.get('takty') or []
    no_bars = sysd.get('bez_kresek', False)
    tab = sysd.get('tab', False)
    title = sysd.get('tytul')
    top_pad = 8 + (22 if title else 0)
    events_all = [e for m in measures for e in m]
    has_above = any(isinstance(e, dict) and e.get('nad') for e in events_all)
    # zakres wysokości
    hi_pt, lo_pt = 8, 0
    for e in events_all:
        if not isinstance(e, dict):
            continue
        sts = []
        for nm in (e.get('akord') or ([e['nuta']] if e.get('nuta') else [])):
            try:
                sts.append(staff_step(nm, clef))
            except Exception as ex:
                WARNINGS.append((gid, f'nuta: {ex}'))
        if not sts:
            continue
        stem = str(e.get('wartosc', '1/4')).rstrip('.') != '1'
        up = sum(sts) / len(sts) < 4
        hi_pt = max(hi_pt, max(sts) + 1 + (7 if stem and up else 0))
        lo_pt = min(lo_pt, min(sts) - 1 - (7 if stem and not up else 0))
    has_acc = bool(re.match(r'^\s*\d', keysig)) or any(isinstance(e, dict) and (e.get('znak') or any(_note_acc(n) for n in (e.get('akord') or ([e['nuta']] if e.get('nuta') else [])))) for e in events_all)
    above = max(2.6 * SP if has_acc else 1.6 * SP, (hi_pt - 8) * SP / 2 + 4) + (18 if has_above else 0)
    staff_top = top_pad + above
    bottom = staff_top + 4 * SP
    below = max(1.8 * SP, (0 - lo_pt) * SP / 2 + 4)
    has_labels = any(isinstance(e, dict) and (e.get('etykieta') or e.get('etykiety')) for e in events_all)
    lab_y = bottom + below + 13
    lab_w = [max(text_width(e.get('etykieta', ''), 12, True), text_width(e.get('etykieta2', ''), 10.5))
             for e in events_all if isinstance(e, dict)]
    ev_i = -1
    lab2 = any(isinstance(e, dict) and e.get('etykieta2') for e in events_all)
    y_after = lab_y + (16 if lab2 else 0) + (6 if has_labels else -10)
    tab_top = y_after + 14
    if tab:
        y_after = tab_top + 5 * 13 + 10
    cap_lines = wrap(sysd.get('podpis', ''), 420, 12) if sysd.get('podpis') else []
    H = y_after + len(cap_lines) * 15 + 8

    def y_of(step):
        return bottom - step * SP / 2

    body = []
    x = 10.0
    # klucz
    if clef in ('wiolinowy', 'wiolinowy8'):
        body.append(f'<text x="{fmt(x)}" y="{fmt(bottom)}" font-size="{fmt(4 * SP)}" class="g-t g-t-music">{GLYPH["treble"]}</text>')
        if clef == 'wiolinowy8':
            cls = 'g-t-r g-t-b' + (' r-tonika' if sysd.get('wyroznij_8') else '')
            body.append(t(x + 13, bottom + 2.6 * SP, '8', 11, cls, 'middle'))
        x += 3.3 * SP
    elif clef == 'basowy':
        body.append(f'<text x="{fmt(x)}" y="{fmt(bottom - 0.05 * SP)}" font-size="{fmt(4 * SP)}" class="g-t g-t-music">{GLYPH["bass"]}</text>')
        x += 3.6 * SP
    else:
        x += 0.6 * SP
    # znaki przykluczowe
    mk = re.match(r'^\s*(\d)\s*([#b♯♭])', keysig)
    if mk:
        cnt, kind = int(mk.group(1)), ('#' if mk.group(2) in '#♯' else 'b')
        pos = SHARP_STEPS if kind == '#' else FLAT_STEPS
        cls = 'g-t g-t-music' + (' g-t-r' if sysd.get('rola_znakow') else '')
        role_cls = norm_role(sysd['rola_znakow'], gid)[0] if sysd.get('rola_znakow') else ''
        for i in range(cnt):
            st = pos[i] - (2 if clef == 'basowy' else 0)
            body.append(f'<g class="{role_cls}"><text x="{fmt(x)}" y="{fmt(y_of(st) + 0.5 * SP)}" font-size="{fmt(4 * SP)}" class="{cls}">{GLYPH[kind]}</text></g>')
            if sysd.get('numeruj_znaki'):
                body.append(t(x + 5, bottom + 2.6 * SP, str(i + 1), 10, 'g-t-m g-t-b', 'middle'))
            x += 1.15 * SP
        x += 0.8 * SP
    # metrum
    if meter:
        a, b = str(meter).split('/')
        body.append(t(x + 8, staff_top + 2 * SP, a, 2.75 * SP, 'g-t g-t-b', 'middle'))
        body.append(t(x + 8, bottom, b, 2.75 * SP, 'g-t g-t-b', 'middle'))
        x += 2.6 * SP
    x += 1.2 * SP
    first_x = x
    beams = []  # grupy belek
    for mi, meas in enumerate(measures):
        beat_pos = 0.0
        group = []
        for e in meas:
            if not isinstance(e, dict):
                continue
            val = str(e.get('wartosc', e.get('pauza', '1/4') if e.get('pauza') else '1/4')).rstrip('.')
            dotted = str(e.get('wartosc', '')).endswith('.') or e.get('kropka')
            dur = DUR.get(val, 1.0) * (1.5 if dotted else 1)
            names = e.get('akord') or ([e['nuta']] if e.get('nuta') else [])
            acc_any = any(_note_acc(n) for n in names) or e.get('znak')
            if acc_any:
                x += 1.4 * SP
            css, name = norm_role(e.get('rola', 'neutral'), gid) if e.get('rola') else ('', None)
            if name:
                used.add(name)
            g_open = f'<g class="{css}">' if css else '<g>'
            body.append(g_open)
            if e.get('nad'):
                body.append(t(x, top_pad + 12, e['nad'], 12, 'g-t g-t-b', 'middle'))
            if e.get('pauza'):
                pv = str(e['pauza']).rstrip('.')
                if pv == '1':
                    body.append(f'<rect x="{fmt(x - 6)}" y="{fmt(y_of(6))}" width="12" height="{fmt(SP * 0.5)}" class="g-fill-ink"/>')
                elif pv == '1/2':
                    body.append(f'<rect x="{fmt(x - 6)}" y="{fmt(y_of(4) - SP * 0.5)}" width="12" height="{fmt(SP * 0.5)}" class="g-fill-ink"/>')
                else:
                    gl = {'1/4': 'r4', '1/8': 'r8', '1/16': 'r16'}.get(pv, 'r4')
                    body.append(f'<text x="{fmt(x - 4)}" y="{fmt(bottom)}" font-size="{fmt(4 * SP)}" class="g-t g-t-music">{GLYPH[gl]}</text>')
                group_flush = True
            else:
                group_flush = False
                st_list = []
                for nm in names:
                    try:
                        st = staff_step(nm, clef)
                    except Exception:
                        continue
                    st_list.append(st)
                    yy = y_of(st)
                    # linie dodane
                    if st <= -2:
                        for ls in range(-2, st - 1, -2):
                            body.append(f'<line x1="{fmt(x - 10)}" y1="{fmt(y_of(ls))}" x2="{fmt(x + 10)}" y2="{fmt(y_of(ls))}" class="g-staff"/>')
                    if st >= 10:
                        for ls in range(10, st + 1, 2):
                            body.append(f'<line x1="{fmt(x - 10)}" y1="{fmt(y_of(ls))}" x2="{fmt(x + 10)}" y2="{fmt(y_of(ls))}" class="g-staff"/>')
                    acc = ACC_GLYPH.get(e.get('znak') if len(names) == 1 and e.get('znak') else _note_acc(nm), '')
                    if acc:
                        body.append(f'<text x="{fmt(x - 1.75 * SP)}" y="{fmt(yy + 0.5 * SP)}" font-size="{fmt(4 * SP)}" class="g-t-music g-fill-ri">{GLYPH[acc]}</text>')
                    hollow = val in ('1', '1/2')
                    rx = 7.0 if val == '1' else 6.2
                    cls = 'g-head-o' if hollow else 'g-head'
                    rot = '' if val == '1' else f' transform="rotate(-20 {fmt(x)} {fmt(yy)})"'
                    body.append(f'<ellipse cx="{fmt(x)}" cy="{fmt(yy)}" rx="{rx}" ry="4.6"{rot} class="{cls}"/>')
                    if dotted:
                        dy = yy - SP / 2 if st % 2 == 0 else yy
                        body.append(f'<circle cx="{fmt(x + 11)}" cy="{fmt(dy)}" r="1.8" class="g-fill-ri"/>')
                if st_list and val != '1':
                    up = (sum(st_list) / len(st_list)) < 4
                    sx = x + 5.6 if up else x - 5.6
                    if up:
                        y1, y2 = y_of(min(st_list)), y_of(max(st_list)) - 3.5 * SP
                    else:
                        y1, y2 = y_of(max(st_list)), y_of(min(st_list)) + 3.5 * SP
                    stem = {'x': sx, 'y1': y1, 'y2': y2, 'up': up, 'val': val, 'beat': int(beat_pos), 'idx': len(body)}
                    if val in ('1/8', '1/16') and not e.get('bez_belki'):
                        group.append(stem)
                    else:
                        body.append(f'<line x1="{fmt(sx)}" y1="{fmt(y1)}" x2="{fmt(sx)}" y2="{fmt(y2)}" class="g-stem"/>')
                        if val in ('1/8', '1/16'):
                            for q in range(1 if val == '1/8' else 2):
                                fy = y2 + (q * 7 if up else -q * 7)
                                d_ = 1 if up else -1
                                body.append(f'<path d="M{fmt(sx)} {fmt(fy)} q8 {fmt(d_ * 8)} 7 {fmt(d_ * 20)} q-1 {fmt(-d_ * 8)} -7 {fmt(-d_ * 13)}" class="g-beam"/>')
            # podpisy
            if e.get('etykieta'):
                body.append(t(x, lab_y, e['etykieta'], 12, 'g-t g-t-b' if not css else 'g-t-r g-t-b', 'middle'))
            if e.get('etykieta2'):
                body.append(t(x, lab_y + 15, e['etykieta2'], 10.5, 'g-t-m', 'middle'))
            if tab and e.get('prog') is not None and e.get('struna'):
                s = norm_string(e['struna'])
                ty = tab_top + (s - 1) * 13
                fw = text_width(str(e['prog']), 12, True) + 4
                body.append(f'<rect x="{fmt(x - fw / 2)}" y="{fmt(ty - 7)}" width="{fmt(fw)}" height="14" class="g-paper"/>')
                body.append(t(x, ty + 4.5, str(e['prog']), 12, 'g-t g-t-b g-t-mono', 'middle'))
            body.append('</g>')
            # belki: zamknięcie grupy po uderzeniu
            new_beat = beat_pos + dur
            if group and (group_flush or int(new_beat + 1e-6) != int(beat_pos + 1e-6) or abs(new_beat - round(new_beat)) < 1e-6):
                beams.append(group)
                group = []
            beat_pos = new_beat
            spc = SPACING.get(val, 32) * (1.15 if dotted else 1)
            if no_bars and val == '1':
                spc = 40
            ev_i += 1
            if ev_i + 1 < len(lab_w) and (lab_w[ev_i] or lab_w[ev_i + 1]):
                spc = max(spc, (lab_w[ev_i] + lab_w[ev_i + 1]) / 2 + 12)
            spc = max(spc, float(sysd.get('odstep', 0)), float(e.get('szer', 0)))
            x += spc
        if group:
            beams.append(group)
            group = []
        if not no_bars or mi == len(measures) - 1:
            if not no_bars:
                last = mi == len(measures) - 1 and sysd.get('koniec', True)
                bx = x - 8
                body.append(f'<line x1="{fmt(bx)}" y1="{fmt(staff_top)}" x2="{fmt(bx)}" y2="{fmt(bottom)}" class="g-staff" stroke-width="1.3"/>')
                if last:
                    body.append(f'<rect x="{fmt(bx + 3)}" y="{fmt(staff_top)}" width="3.5" height="{fmt(4 * SP)}" class="g-fill-ink"/>')
                    x += 4
                x += 6
    # rysowanie belek
    for grp in beams:
        if len(grp) == 1:
            s = grp[0]
            body.append(f'<line x1="{fmt(s["x"])}" y1="{fmt(s["y1"])}" x2="{fmt(s["x"])}" y2="{fmt(s["y2"])}" class="g-stem"/>')
            d_ = 1 if s['up'] else -1
            for q in range(1 if s['val'] == '1/8' else 2):
                fy = s['y2'] + (q * 7 if s['up'] else -q * 7)
                body.append(f'<path d="M{fmt(s["x"])} {fmt(fy)} q8 {fmt(d_ * 8)} 7 {fmt(d_ * 20)} q-1 {fmt(-d_ * 8)} -7 {fmt(-d_ * 13)}" class="g-beam"/>')
            continue
        up = sum(1 for s in grp if s['up']) >= len(grp) / 2
        for s in grp:
            s['x'] = s['x'] if s['up'] == up else (s['x'] + (11.2 if up else -11.2))
        ys = [min(s['y2'], s['y1'] - 3.5 * SP) if up else max(s['y2'], s['y1'] + 3.5 * SP) for s in grp]
        yb = min(ys) if up else max(ys)
        xa, xb = grp[0]['x'], grp[-1]['x']
        for s in grp:
            body.append(f'<line x1="{fmt(s["x"])}" y1="{fmt(s["y1"])}" x2="{fmt(s["x"])}" y2="{fmt(yb)}" class="g-stem"/>')
        th = 4.5
        body.append(f'<rect x="{fmt(xa - 0.6)}" y="{fmt(yb if up else yb - th)}" width="{fmt(xb - xa + 1.2)}" height="{th}" class="g-beam"/>')
        if all(s['val'] == '1/16' for s in grp):
            y2b = yb + 7 if up else yb - 7 - th
            body.append(f'<rect x="{fmt(xa - 0.6)}" y="{fmt(y2b)}" width="{fmt(xb - xa + 1.2)}" height="{th}" class="g-beam"/>')
    W = max(x + 6, 200)
    head = [svg_open(W, H, title or spec.get('tytul', ''), scroll_min(W))]
    if title:
        head.append(t(4, 17, title, 14, 'g-t g-t-b'))
    hl = sysd.get('wyroznij_linie') or []
    hl_role = norm_role(sysd.get('rola_linii', 'tonika'), gid)[0]
    for ln in range(5):
        y = staff_top + ln * SP
        line_no = 5 - ln
        if line_no in hl:
            head.append(f'<g class="{hl_role}"><line x1="4" y1="{fmt(y)}" x2="{fmt(W - 4)}" y2="{fmt(y)}" class="g-staff g-staff-hl"/></g>')
        else:
            head.append(f'<line x1="4" y1="{fmt(y)}" x2="{fmt(W - 4)}" y2="{fmt(y)}" class="g-staff"/>')
    if sysd.get('numery_linii'):
        for ln in range(1, 6):
            head.append(t(W - 2, y_of(2 * (ln - 1)) + 4, str(ln), 10, 'g-t-m', 'end'))
    if tab:
        for s in range(6):
            yy = tab_top + s * 13
            head.append(f'<line x1="4" y1="{fmt(yy)}" x2="{fmt(W - 4)}" y2="{fmt(yy)}" class="g-line-s"/>')
        head.append(f'<rect x="9" y="{fmt(tab_top + 2)}" width="14" height="{fmt(5 * 13 - 4)}" class="g-paper"/>')
        for li, ch in enumerate('TAB'):
            head.append(t(16, tab_top + 18 + li * 18, ch, 13, 'g-t g-t-b', 'middle'))
    tail = []
    for li, line in enumerate(cap_lines):
        tail.append(t(W / 2, y_after + 8 + li * 15, line, 12, 'g-t-m', 'middle'))
    tail.append('</svg>')
    return ''.join(head) + ''.join(body) + ''.join(tail)


def render_staff(spec, d, gid):
    systems = d.get('systemy') or [d]
    used = set()
    parts = [render_staff_system(spec, s, gid, used) for s in systems]
    layout = d.get('uklad', 'pod')
    if len(parts) == 1:
        body = parts[0]
    elif layout == 'obok':
        body = '<div class="g-grid">' + ''.join(f'<div class="g-cell">{p}</div>' for p in parts) + '</div>'
    else:
        body = '<div class="g-stack">' + ''.join(parts) + '</div>'
    legend = legend_html(used, d.get('legenda'), gid) if d.get('legenda', False) else ''
    return body + legend + (subtitle_html(d) if d.get('systemy') else '')


# ==============================================================================
# 6. TABELA (HTML)
# ==============================================================================

def _inline(text):
    s = esc(text)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s, flags=re.S)
    s = re.sub(r'(?<![\w<])([\w♯♭#]+-[\w♯♭#]+)', r'<span class="g-nowrap">\1</span>', s)
    return s.replace('\n', '<br>')


def _cell(c, tag, col_role=None, gid=''):
    if isinstance(c, dict):
        txt = c.get('t', '')
        role = c.get('rola', col_role)
        mono = c.get('mono')
    else:
        txt, role, mono = c, col_role, False
    cls = []
    if role:
        cls.append('g-cell-r ' + norm_role(role, gid)[0])
    if mono:
        cls.append('g-cell-mono')
    attr = f' class="{" ".join(cls)}"' if cls else ''
    if tag == 'th' and cls == [] and False:
        pass
    span = ''
    if isinstance(c, dict) and c.get('kolumny'):
        span = f' colspan="{int(c["kolumny"])}"'
    return f'<{tag}{attr}{span}>{_inline(txt if txt is not None else "")}</{tag}>'


def render_table(spec, d, gid):
    tables = d.get('tabele') or ([d['tabela']] if d.get('tabela') else [])
    if not tables:
        raise ValueError('brak dane.tabela')
    out = []
    for tb in tables:
        cols = tb.get('kolumny') or []
        col_roles = tb.get('kolory_kolumn') or [None] * len(cols)
        row_head = tb.get('naglowek_wierszy', True)
        h = ['<div class="g-table-wrap"><table class="g-table g-html">']
        if tb.get('tytul'):
            h.append(f'<caption>{esc(tb["tytul"])}</caption>')
        if cols:
            h.append('<thead><tr>' + ''.join(_cell(c, 'th', col_roles[i] if i < len(col_roles) else None, gid) for i, c in enumerate(cols)) + '</tr></thead>')
        h.append('<tbody>')
        row_roles = tb.get('kolory_wierszy') or []
        for ri, row in enumerate(tb.get('wiersze') or []):
            rr = row_roles[ri] if ri < len(row_roles) else None
            cells = []
            for ci, c in enumerate(row):
                tag = 'th' if (row_head and ci == 0) else 'td'
                cr = rr if rr else (col_roles[ci] if tb.get('wypelnij_kolumny') and ci < len(col_roles) else None)
                cells.append(_cell(c, tag, cr, gid))
            h.append('<tr>' + ''.join(cells) + '</tr>')
        h.append('</tbody></table></div>')
        if tb.get('uwaga'):
            h.append(f'<p class="g-table-note">{_inline(tb["uwaga"])}</p>')
        out.append(''.join(h))
    return '<div class="g-stack">' + ''.join(out) + '</div>' + subtitle_html(d) if len(out) > 1 else out[0] + subtitle_html(d)


# ==============================================================================
# 7. PLIKI SVG (grafiki pojęciowe)
# ==============================================================================

def load_svg_file(gid, title):
    path = os.path.join(ASSETS_DIR, f'{gid}.svg')
    if not os.path.exists(path):
        return None
    with open(path, encoding='utf-8') as f:
        raw = f.read()
    raw = re.sub(r'<\?xml[^>]*\?>', '', raw)
    raw = re.sub(r'<!--.*?-->', '', raw, flags=re.S).strip()
    raw = clean(raw)
    m = re.match(r'<svg\b([^>]*)>', raw)
    if not m:
        WARNINGS.append((gid, 'plik SVG bez znacznika <svg>'))
        return None
    attrs = m.group(1)
    vb = re.search(r'viewBox="([\d.\s-]+)"', attrs)
    if not vb:
        WARNINGS.append((gid, 'plik SVG bez viewBox'))
        return None
    vbw = float(vb.group(1).split()[2])
    attrs = re.sub(r'\s(?:class|width|height|role|aria-label|style)="[^"]*"', '', attrs)
    disp = round(vbw * 1.2)
    new_open = f'<svg{attrs} class="g-svg" width="{disp}" role="img" aria-label="{esc(title)}">'
    return new_open + raw[m.end():]


# ==============================================================================
# Wejście: blok ```grafika -> HTML
# ==============================================================================

BADGES = {
    'diagram-gryfu': 'Diagram gryfu', 'diagram-akordu': 'Diagramy akordów', 'klawiatura': 'Klawiatura',
    'kolo': 'Koło', 'pieciolinia': 'Pięciolinia', 'tabela-graficzna': 'Tabela',
    'schemat': 'Schemat', 'infografika': 'Infografika', 'ilustracja': 'Ilustracja',
}
RENDERERS = {
    'diagram-gryfu': render_fretboard, 'diagram-akordu': render_chords, 'klawiatura': render_keyboard,
    'kolo': render_circle, 'pieciolinia': render_staff, 'tabela-graficzna': render_table,
}


def parse_spec(block_text):
    try:
        spec = yaml.safe_load(block_text)
        if isinstance(spec, dict):
            return spec
    except yaml.YAMLError as e:
        WARNINGS.append(('?', f'błąd YAML w bloku grafiki: {str(e).splitlines()[0]}'))
    spec = {}
    for key in ('id', 'typ', 'tytul', 'alt'):
        m = re.search(rf'^{key}:\s*(.+)$', block_text, re.M)
        if m:
            spec[key] = m.group(1).strip().strip('"')
    return spec


def render_inner(spec):
    """Zwraca (html_wnętrza, źródło) dla jednej specyfikacji."""
    gid = str(spec.get('id', 'grafika'))
    typ = str(spec.get('typ', '')).strip()
    title = spec.get('tytul', '') or ''
    svg_file = load_svg_file(gid, title)
    if svg_file:
        return svg_file + subtitle_html(spec.get('dane') or {}), 'plik'
    d = spec.get('dane')
    fn = RENDERERS.get(typ)
    if fn and isinstance(d, dict):
        try:
            return fn(spec, d, gid), 'dane'
        except Exception as e:
            WARNINGS.append((gid, f'renderer {typ}: {e}'))
    else:
        why = 'brak pliku assets/grafiki/' + gid + '.svg' if typ not in RENDERERS else 'brak pola dane'
        WARNINGS.append((gid, why))
    return '<div class="g-placeholder">Grafika w przygotowaniu</div>', 'brak'


def nowrap_html(text):
    """Escapuje tekst i nie pozwala łamać słów z dywizem (C-dur, a-moll)."""
    return re.sub(r'(\S+-\S+)', r'<span class="g-nowrap">\1</span>', esc(text))


def render_graphic_block(block_text, return_source=False):
    spec = parse_spec(block_text)
    gid = str(spec.get('id', 'grafika'))
    typ = str(spec.get('typ', '')).strip()
    title = spec.get('tytul', '') or ''
    alt = spec.get('alt', '') or ''
    inner, source = render_inner(spec)
    badge = BADGES.get(typ, 'Grafika')
    html = (f'<figure class="reader-graphic-card" id="{esc(gid)}" data-graphic-type="{esc(typ)}">'
            f'<div class="reader-graphic-header"><span class="reader-graphic-pill">{esc(badge)}</span>'
            f'<h4 class="reader-graphic-title">{nowrap_html(title)}</h4></div>'
            f'<div class="reader-graphic-canvas">{inner}</div>'
            + (f'<figcaption class="reader-graphic-caption">{nowrap_html(alt)}</figcaption>' if alt else '')
            + '</figure>')
    html = html.replace('\n\n', '\n')
    return (html, source) if return_source else html
