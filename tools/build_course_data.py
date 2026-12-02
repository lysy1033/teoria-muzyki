#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Gryfologika - Course Data Builder
Converts Markdown lesson files from teoria-muzyki/ into structured JS (js/course-data.js).
Generates native SVG diagrams for all graphic specs and sound triggers for audio specs.
Enforces Hallmark Gate 19: strictly no en dashes or em dashes.
"""

import os
import glob
import re
import json
import math
import sys

import yaml

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from grafiki import render_graphic_block, WARNINGS as GRAPHIC_WARNINGS  # noqa: E402

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE_DIR = os.path.join(BASE_DIR, 'teoria-muzyki', 'kurs')
OUTPUT_FILE = os.path.join(BASE_DIR, 'js', 'course-data.js')

# Gate 19 Dash Sanitizer
def clean_dashes(text):
    if not text:
        return ""
    # Replace en-dash (U+2013) and em-dash (U+2014) with ASCII hyphen or arrows
    text = text.replace('\u2013', '-')
    text = text.replace('\u2014', '-')
    return text

def _clean_values(value):
    if isinstance(value, str):
        return clean_dashes(value)
    if isinstance(value, list):
        return [_clean_values(v) for v in value]
    if isinstance(value, dict):
        return {k: _clean_values(v) for k, v in value.items()}
    return value


def parse_frontmatter(content):
    """Frontmatter lekcji przez PyYAML. BaseLoader zostawia wartości jako tekst,
    więc identyfikatory typu 5.10 nie zamieniają się w liczbę 5.1."""
    match = re.match(r'^---\s*\n(.*?)\n---\s*\n', content, re.DOTALL)
    if not match:
        return {}, content
    try:
        fm = yaml.load(match.group(1), Loader=yaml.BaseLoader) or {}
    except yaml.YAMLError as e:
        print(f"UWAGA: błąd YAML we frontmatterze: {str(e).splitlines()[0]}")
        fm = {}
    fm = _clean_values(fm)
    for key in ('czas_min', 'modul'):
        if isinstance(fm.get(key), str) and fm[key].isdigit():
            fm[key] = int(fm[key])
    for key, value in list(fm.items()):
        if isinstance(value, str) and value.lower() in ('true', 'false'):
            fm[key] = value.lower() == 'true'
        elif isinstance(value, str) and value.lower() in ('null', '~'):
            fm[key] = None
    return fm, content[match.end():]


def render_audio_block(block_text):
    """Parses an ```audio block and returns interactive sound control HTML."""
    id_m = re.search(r'id:\s*([^\n]+)', block_text)
    aid = clean_dashes(id_m.group(1).strip() if id_m else "audio")
    
    opis = ""
    opis_m = re.search(r'opis:\s*["\']?([^"\'\n]+)["\']?', block_text)
    if opis_m:
        opis = clean_dashes(opis_m.group(1).strip())
    else:
        opis_multiline = re.search(r'opis:\s*>?\s*\n(.*?)(?=\n[a-z_]+:|\Z)', block_text, re.DOTALL)
        if opis_multiline:
            opis = clean_dashes(re.sub(r'\s+', ' ', opis_multiline.group(1)).strip())

    # Detect musical cues for Web Audio synthesis
    cue_type = 'sample'
    if 'panie janie' in opis.lower():
        cue_type = 'panie-janie'
    elif 'pusta struna' in opis.lower():
        cue_type = 'open-strings'
    elif 'interwał' in opis.lower():
        cue_type = 'interval'
    elif 'akord' in opis.lower():
        cue_type = 'chord'
    elif 'dur' in opis.lower() and 'moll' in opis.lower():
        cue_type = 'major-minor'
    elif 'progresj' in opis.lower() or 'ii-v-i' in opis.lower() or 'i-iv-v' in opis.lower():
        cue_type = 'progression'

    html = f'''
    <div class="reader-audio-card" data-audio-id="{aid}" data-cue-type="{cue_type}">
      <div class="reader-audio-header">
        <button type="button" class="reader-audio-play-btn" data-audio-id="{aid}" data-cue="{cue_type}" aria-label="Odtwórz przykład dźwiękowy: {aid}">
          <span class="audio-btn-icon">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M4 2.5v11l9-5.5L4 2.5z"/>
            </svg>
          </span>
          <span class="audio-btn-label">Posłuchaj przykładu</span>
        </button>
        <span class="reader-audio-id-badge">Audio {aid}</span>
      </div>
      <p class="reader-audio-caption">{opis}</p>
    </div>
    '''
    return html

# ==============================================================================
# Konwersja Markdown -> HTML (parser blokowy, rekurencyjny)
# Ramki ([!typ]) i rozwiązania (<details>) renderują wnętrze tą samą logiką
# co reszta lekcji: listy (także zagnieżdżone), tabele, akapity, grafiki.
# ==============================================================================

# Ramki: etykieta i klasa (kolor). Bez ikon-emoji: zasady designu strony ich zakazują.
CALLOUT_MAP = {
    'cel': ('Cel lekcji', 'callout-cel', ''),
    'analogia': ('Kluczowa analogia', 'callout-analogia', ''),
    'pojecie': ('Nowe pojęcie', 'callout-pojecie', ''),
    'gitara': ('Na gitarze', 'callout-gitara', ''),
    'uwaga': ('Uwaga na błąd', 'callout-uwaga', ''),
    'ciekawostka': ('Warto wiedzieć', 'callout-ciekawostka', ''),
    'mapa': ('Mapa tonacji', 'callout-mapa', ''),
    'patent': ('Patent songwritera', 'callout-patent', ''),
}

# plik lekcji (nazwa) -> trasa w czytniku; wypełniane w main()
LINK_MAP = {}
LINK_WARNINGS = []

TOKEN_RE = re.compile(r'^<!--(?:GRAFIKA|HTML):\d+-->$')
LIST_RE = re.compile(r'^(\s*)([-*]|\d+\.)\s+(.*)$')
HEAD_RE = re.compile(r'^(#{1,4})\s+(.*)$')


def esc_html(text):
    return text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def resolve_link(target):
    """Link do pliku .md -> trasa czytnika (#lekcja-X.Y / #dodatek-Zn)."""
    if target.startswith(('http://', 'https://', 'mailto:', '#')):
        return target
    path = target.split('#')[0]
    if not path.endswith('.md'):
        return target
    route = LINK_MAP.get(os.path.basename(path))
    if not route:
        LINK_WARNINGS.append(target)
    return route


def inline(text):
    """Formatowanie w linii: kod, pogrubienie, kursywa, linki."""
    codes = []

    def keep_code(m):
        codes.append(f'<code class="reader-inline-code">{esc_html(m.group(1))}</code>')
        return f'\x00{len(codes) - 1}\x00'
    text = re.sub(r'`([^`]+)`', keep_code, text)
    text = re.sub(r'<(\d)', r'&lt;\1', text)  # np. flażolet <12> poza kodem

    def link(m):
        href = resolve_link(m.group(2).strip())
        if href is None:
            return m.group(1)
        return f'<a href="{href}" class="reader-link">{m.group(1)}</a>'
    text = re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', link, text)
    text = re.sub(r'\*\*([^*]+?)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'(?<![\w*])\*([^*\n]+?)\*(?![\w*])', r'<em>\1</em>', text)
    return re.sub('\x00(\\d+)\x00', lambda m: codes[int(m.group(1))], text)


def render_list(lines):
    """Lista (z zagnieżdżeniem po wcięciu) -> HTML."""
    items = []  # [indent, ordered, number, text]
    for ln in lines:
        m = LIST_RE.match(ln)
        if m:
            items.append([len(m.group(1).expandtabs(4)), m.group(2)[-1] == '.', m.group(2).rstrip('.'), m.group(3).strip()])
        elif items:
            items[-1][3] += ' ' + ln.strip()

    def build(i, level_indent):
        ordered = items[i][1]
        tag, cls, li_cls = ('ol', 'reader-ol', 'reader-ol-item') if ordered else ('ul', 'reader-ul', 'reader-ul-item')
        html = [f'<{tag} class="{cls}">']
        while i < len(items) and items[i][0] >= level_indent:
            ind, ordd, num, txt = items[i]
            if ind > level_indent:
                sub, i = build(i, ind)
                html[-1] = html[-1][:-5] + sub + '</li>'
                continue
            if ordd != ordered:
                break
            prefix = f'<strong>{num}.</strong> ' if ordd else ''
            html.append(f'<li class="{li_cls}">{prefix}{inline(txt)}</li>')
            i += 1
        html.append(f'</{tag}>')
        return ''.join(html), i

    out, i = [], 0
    while i < len(items):
        h, i = build(i, items[i][0])
        out.append(h)
    return '\n'.join(out)


def split_row(row):
    row = row.strip().replace('\\|', '\x01')
    if row.startswith('|'):
        row = row[1:]
    if row.endswith('|'):
        row = row[:-1]
    return [c.strip().replace('\x01', '|') for c in row.split('|')]


def render_table(lines):
    head = split_row(lines[0])
    body = [split_row(l) for l in lines[1:] if not re.match(r'^\s*\|?\s*:?-{2,}', l)]
    h = ['<div class="reader-table-wrapper"><table class="reader-table"><thead><tr>']
    h += [f'<th>{inline(c)}</th>' for c in head]
    h.append('</tr></thead><tbody>')
    for r in body:
        h.append('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>')
    h.append('</tbody></table></div>')
    return ''.join(h)


def render_blocks(text):
    lines = text.split('\n')
    out, i, n = [], 0, len(lines)

    def is_block_start(ln):
        s = ln.strip()
        return (not s or TOKEN_RE.match(s) or s.startswith(('>', '|', '<details', '<!--')) or HEAD_RE.match(s)
                or LIST_RE.match(ln) or re.match(r'^-{3,}$', s))

    while i < n:
        ln = lines[i]
        s = ln.strip()
        if not s:
            i += 1
            continue
        if TOKEN_RE.match(s):
            out.append(s)
            i += 1
            continue
        if s.startswith('<!--'):
            j = i
            while j < n and '-->' not in lines[j]:
                j += 1
            out.append('\n'.join(lines[i:j + 1]))
            i = j + 1
            continue
        if s.startswith('>'):
            block = []
            while i < n and lines[i].strip().startswith('>'):
                block.append(re.sub(r'^\s*>\s?', '', lines[i]))
                i += 1
            m = re.match(r'^\[!([a-zA-Z]+)\]\s*(.*)$', block[0].strip())
            if m:
                label, css, icon = CALLOUT_MAP.get(m.group(1).lower(), ('Ważna uwaga', 'callout-uwaga', ''))
                extra = m.group(2).strip()
                title = f'{label}: {inline(extra)}' if extra else label
                body = render_blocks('\n'.join(block[1:]))
                out.append(f'<div class="reader-callout {css}"><div class="callout-header">'
                           f'<strong class="callout-title">{title}</strong></div>'
                           f'<div class="callout-body">{body}</div></div>')
            else:
                out.append(f'<blockquote class="reader-quote">{render_blocks(chr(10).join(block))}</blockquote>')
            continue
        if s.startswith('<details'):
            j, depth = i, 0
            while j < n:
                depth += lines[j].count('<details') - lines[j].count('</details>')
                if depth <= 0:
                    break
                j += 1
            chunk = '\n'.join(lines[i:j + 1])
            m = re.match(r'\s*<details[^>]*>\s*<summary>(.*?)</summary>(.*)</details>\s*$', chunk, re.S)
            if m:
                out.append(f'<details class="reader-details"><summary class="reader-summary">{inline(m.group(1).strip())}</summary>'
                           f'<div class="reader-details-content">{render_blocks(m.group(2))}</div></details>')
            else:
                out.append(chunk)
            i = j + 1
            continue
        mh = HEAD_RE.match(s)
        if mh:
            lvl, txt = len(mh.group(1)), mh.group(2).strip()
            if lvl == 1:
                out.append(f'<!-- {txt} -->')
            else:
                tag = 'h2' if lvl == 2 else 'h3'
                out.append(f'<{tag} class="reader-{tag}">{inline(txt)}</{tag}>')
            i += 1
            continue
        if re.match(r'^-{3,}$', s):
            out.append('<hr class="reader-hr">')
            i += 1
            continue
        if s.startswith('|'):
            block = []
            while i < n and lines[i].strip().startswith('|'):
                block.append(lines[i])
                i += 1
            out.append(render_table(block))
            continue
        if LIST_RE.match(ln):
            block = []
            while i < n:
                cur = lines[i]
                if not cur.strip():
                    # pusta linia: lista trwa, jeśli dalej jest element albo wcięta kontynuacja
                    k = i + 1
                    while k < n and not lines[k].strip():
                        k += 1
                    if k < n and (LIST_RE.match(lines[k]) or lines[k].startswith(('  ', '\t'))):
                        i = k
                        continue
                    break
                if LIST_RE.match(cur) or (cur.startswith(('  ', '\t')) and not TOKEN_RE.match(cur.strip())) or not is_block_start(cur):
                    block.append(cur)
                    i += 1
                    continue
                break
            out.append(render_list(block))
            continue
        if s.startswith('<'):
            block = []
            while i < n and lines[i].strip():
                block.append(lines[i])
                i += 1
            out.append('\n'.join(block))
            continue
        block = []
        while i < n and lines[i].strip() and not (block and is_block_start(lines[i])):
            block.append(lines[i].strip())
            i += 1
        out.append(f'<p class="reader-prose-p">{inline(chr(10).join(block))}</p>')
    return '\n\n'.join(out)


def convert_markdown_to_html(md_body):
    """Markdown lekcji -> HTML czytnika."""
    # 1. Grafiki renderujemy z surowego tekstu (YAML), a w treść wstawiamy znacznik.
    rendered = []

    def keep(html):
        rendered.append(html)
        return f'\n\n<!--HTML:{len(rendered) - 1}-->\n\n'
    md = re.sub(r'```grafika\s*\n(.*?)\n```', lambda m: keep(render_graphic_block(m.group(1))), md_body, flags=re.DOTALL)
    md = clean_dashes(md)
    # 2. Pozostałe bloki kodu (zawartość escapowana: np. flażolet <12> w tabulaturze).
    md = re.sub(r'```audio\s*\n(.*?)\n```', lambda m: keep(render_audio_block(m.group(1))), md, flags=re.DOTALL)
    md = re.sub(r'```tab\s*\n(.*?)\n```', lambda m: keep(f'<div class="reader-tab-card"><pre class="reader-tab-pre"><code>{esc_html(m.group(1).strip())}</code></pre></div>'), md, flags=re.DOTALL)
    md = re.sub(r'```([a-zA-Z0-9_\-]+)?\s*\n(.*?)\n```', lambda m: keep(f'<div class="reader-code-card"><pre><code>{esc_html(m.group(2).strip())}</code></pre></div>'), md, flags=re.DOTALL)
    # 3. Bloki (rekurencyjnie: ramki i rozwiązania tą samą logiką).
    html = render_blocks(md)
    # 4. Podmiana znaczników (grafiki mogą być wewnątrz ramek i rozwiązań).
    for _ in range(2):
        html = re.sub(r'<!--HTML:(\d+)-->', lambda m: rendered[int(m.group(1))], html)
    return html


def main():
    print("Building Gryfologika Course Data...")
    
    # 1. Read kurs.json
    kurs_json_path = os.path.join(SOURCE_DIR, 'kurs.json')
    with open(kurs_json_path, 'r', encoding='utf-8') as fp:
        kurs_manifest = json.load(fp)
        
    all_lessons = {}
    
    # Find all lesson markdown files
    lesson_files = sorted(glob.glob(os.path.join(SOURCE_DIR, '**', '*.md'), recursive=True))
    print(f"Found {len(lesson_files)} markdown files in total.")
    
    # Mapa plików lekcji -> trasa czytnika (linki [tekst](plik.md) w treści)
    for file_path in lesson_files:
        with open(file_path, 'r', encoding='utf-8') as fp:
            fm_link, _ = parse_frontmatter(fp.read())
        lid_link = str(fm_link.get('id') or os.path.basename(file_path).split('-')[0]).strip()
        LINK_MAP[os.path.basename(file_path)] = f'#dodatek-{lid_link}' if lid_link.startswith('Z') else f'#lekcja-{lid_link}'

    processed_count = 0
    for file_path in lesson_files:
        filename = os.path.basename(file_path)
        # Skip editorial docs that are not student lessons or cheat sheets
        if filename in ['README.md', 'przewodnik-stylu.md', 'RAPORT-REDAKCYJNY.md', 'mapa-kursu.md', 'patenty-songwriterskie-spec.md', 'przebudowa-v2-mapa-tonacji.md', 'przebudowa-v3-od-akordow.md', 'plan-przebudowy-v3.md']:
            continue
            
        with open(file_path, 'r', encoding='utf-8') as fp:
            raw_content = fp.read()
            
        fm, body = parse_frontmatter(raw_content)
        
        # ID detection
        lid = fm.get('id')
        if not lid:
            # Fallback id from filename: e.g. Z1-sciaga-interwaly.md -> Z1
            lid = filename.split('-')[0]
        lid = str(lid).strip()
        
        title = clean_dashes(fm.get('tytul', filename))
        slug = fm.get('slug', filename.replace('.md', ''))
        module_num = fm.get('modul', 'dodatki')
        module_title = clean_dashes(fm.get('modul_tytul', 'Dodatki i Ściągi'))
        duration = fm.get('czas_min', 15)
        requires = fm.get('wymaga', [])
        introduces = fm.get('wprowadza', [])
        
        # Convert markdown body to HTML
        html_content = convert_markdown_to_html(body)
        
        # Extract subheadings for TOC
        subheadings = []
        for h_match in re.finditer(r'<h2 class="reader-h2">([^<]+)</h2>', html_content):
            subheadings.append(h_match.group(1).strip())
            
        all_lessons[lid] = {
            'id': lid,
            'slug': slug,
            'title': title,
            'module': str(module_num),
            'moduleTitle': module_title,
            'duration': f"{duration} min" if isinstance(duration, int) else str(duration),
            'requires': requires,
            'introduces': introduces,
            'subheadings': subheadings[:8], # top subheadings for TOC
            'html': html_content
        }
        processed_count += 1

    print(f"Processed {processed_count} lessons/appendices successfully.")
    
    # Structure manifest for frontend
    manifest_clean = {
        'info': {
            'title': "Gryfologika - Teoria Muzyki dla Gitarzystów",
            'subtitle': "Od pierwszego dźwięku do własnych piosenek",
            'totalLessons': processed_count
        },
        'tracks': [
            {
                'id': 'podstawy',
                'title': 'Ścieżka I: Podstawy & Warsztat',
                'description': 'Co już umiesz, czego ci brakuje i twoja piosenka z szuflady. Obok opcjonalne kursy: tabulatura, diagramy akordów, nuty i warsztat ćwiczeń.',
                'modules': ['0', 'A', 'B', 'C', 'E']
            },
            {
                'id': 'fundamenty',
                'title': 'Ścieżka II: Od akordów, które grasz, do pierwszej piosenki',
                'description': 'Dźwięki na gryfie, akordy od środka, tonacja, rytm i groove, a na koniec pierwsza świadomie napisana piosenka.',
                'modules': ['1', '2', '3', '4', '5']
            },
            {
                'id': 'harmonia',
                'title': 'Ścieżka III: Gryf, Harmonia, Melodia & Modalność',
                'description': 'Akordy na całym gryfie, harmonia poza tonacją, melodia i improwizacja, tryby i harmonia modalna.',
                'modules': ['6', '7', '8', '9', '10']
            },
            {
                'id': 'songwriting',
                'title': 'Ścieżka IV: Songwriting, Kompozycja & Patenty',
                'description': 'Warsztat kompozytora, harmonia dla emocji, prozodia, aranżacja oraz ponad 50 patentów kompozytorskich.',
                'modules': ['11', 'D']
            },
            {
                'id': 'sciagi',
                'title': 'Kompendium & Ściągi',
                'description': 'Błyskawiczne tablice referencyjne: interwały, koło kwintowe, formuły akordów, tryby, progresje i słowniczek.',
                'modules': ['dodatki']
            }
        ],
        'modules': []
    }
    
    # Populate modules list from kurs.json
    for m in kurs_manifest.get('moduly', []):
        m_num = str(m.get('numer'))
        m_title = clean_dashes(m.get('tytul'))
        m_desc = clean_dashes(m.get('cel', ''))
        lessons_list = []
        for l in m.get('lekcje', []):
            lid = str(l.get('id'))
            if lid in all_lessons:
                lessons_list.append({
                    'id': lid,
                    'title': all_lessons[lid]['title'],
                    'slug': all_lessons[lid]['slug'],
                    'duration': all_lessons[lid]['duration']
                })
        manifest_clean['modules'].append({
            'id': f"modul-{m_num}",
            'num': m_num,
            'title': m_title,
            'description': m_desc,
            'lessons': lessons_list
        })
        
    # Add side courses (A-E)
    for p in kurs_manifest.get('kursy_poboczne', []):
        p_code = str(p.get('kod'))
        p_title = clean_dashes(p.get('tytul'))
        lessons_list = []
        for l in p.get('lekcje', []):
            lid = str(l.get('id'))
            if lid in all_lessons:
                lessons_list.append({
                    'id': lid,
                    'title': all_lessons[lid]['title'],
                    'slug': all_lessons[lid]['slug'],
                    'duration': all_lessons[lid]['duration']
                })
        manifest_clean['modules'].append({
            'id': f"kurs-{p_code.lower()}",
            'num': p_code,
            'title': f"Kurs {p_code}: {p_title}",
            'description': f"Praktyczny kurs poboczny: {p_title}",
            'lessons': lessons_list
        })

    # Add appendices (Z1-Z8)
    appendices_list = []
    for z_id in ['Z1', 'Z2', 'Z3', 'Z4', 'Z5', 'Z6', 'Z7', 'Z8']:
        if z_id in all_lessons:
            appendices_list.append({
                'id': z_id,
                'title': all_lessons[z_id]['title'],
                'slug': all_lessons[z_id]['slug'],
                'duration': all_lessons[z_id]['duration']
            })
    manifest_clean['modules'].append({
        'id': "dodatki",
        'num': "Z",
        'title': "Ściągi i kompendium wiedzy",
        'description': "Zestaw podręcznych plansz, ściąg i słowniczka pojęć muzycznych.",
        'lessons': appendices_list
    })

    # Treść lekcji ładowana na żądanie: każda lekcja w osobnym pliku js/lekcje/<id>.js
    # (wczytywanym znacznikiem <script>, więc działa też z file://), a course-data.js
    # zawiera tylko manifest i metadane.
    lessons_dir = os.path.join(os.path.dirname(OUTPUT_FILE), 'lekcje')
    os.makedirs(lessons_dir, exist_ok=True)
    for old_file in glob.glob(os.path.join(lessons_dir, '*.js')):
        os.remove(old_file)
    lessons_meta = {}
    for lid_out, lesson in all_lessons.items():
        safe = re.sub(r'[^A-Za-z0-9.-]', '_', lid_out)
        rel = f'js/lekcje/lekcja-{safe}.js'
        with open(os.path.join(lessons_dir, f'lekcja-{safe}.js'), 'w', encoding='utf-8') as lf:
            lf.write('window.GRYF_LESSON_HTML = window.GRYF_LESSON_HTML || {};\n'
                     f'window.GRYF_LESSON_HTML[{json.dumps(lid_out)}] = {json.dumps(lesson["html"], ensure_ascii=False)};\n')
        meta = {k: v for k, v in lesson.items() if k != 'html'}
        meta['file'] = rel
        lessons_meta[lid_out] = meta

    js_content = f"""// Gryfologika: manifest kursu i metadane lekcji (treść: js/lekcje/*.js, ładowana na żądanie)
// Plik generowany przez tools/build_course_data.py - nie edytuj ręcznie.

window.GRYF_COURSE = {{
  manifest: {json.dumps(manifest_clean, ensure_ascii=False, indent=2)},
  lessons: {json.dumps(lessons_meta, ensure_ascii=False, indent=2)}
}};
"""
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as out_fp:
        out_fp.write(js_content)
    total_kb = sum(os.path.getsize(f) for f in glob.glob(os.path.join(lessons_dir, '*.js'))) / 1024
    print(f"Lekcje: {len(lessons_meta)} plików w js/lekcje/ ({total_kb:.0f} KB razem).")

    print(f"Saved {OUTPUT_FILE} ({os.path.getsize(OUTPUT_FILE) / 1024:.1f} KB).")
    if LINK_WARNINGS:
        print(f"UWAGA: {len(LINK_WARNINGS)} linków do plików .md bez lekcji docelowej: {sorted(set(LINK_WARNINGS))[:10]}")
    if GRAPHIC_WARNINGS:
        print(f"UWAGA: {len(GRAPHIC_WARNINGS)} ostrzeżeń grafik (szczegóły: python3 tools/sprawdz_grafiki.py)")
        for gid, msg in GRAPHIC_WARNINGS[:15]:
            print(f"  - {gid}: {msg}")
    print("Done!")

if __name__ == '__main__':
    main()
