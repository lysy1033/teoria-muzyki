#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURSE_JSON = os.path.join(BASE_DIR, 'teoria-muzyki', 'kurs', 'kurs.json')
DATA_JS = os.path.join(BASE_DIR, 'js', 'course-data.js')

with open(COURSE_JSON, 'r', encoding='utf-8') as f:
    kurs = json.load(f)

# Extract lessons map by executing build_course_data or reading kurs.json
# In build_course_data, we can just import or parse
import re

# Read lessons directly from files or kurs
lessons_map = {}
for m in kurs['moduly']:
    for l in m.get('lekcje', []):
        lessons_map[str(l['id'])] = {'id': str(l['id']), 'title': l['tytul']}

for p in kurs['kursy_poboczne']:
    for l in p.get('lekcje', []):
        lessons_map[str(l['id'])] = {'id': str(l['id']), 'title': l['tytul']}

def clean_dashes(text):
    if not text:
        return ""
    return text.replace('\u2013', '-').replace('\u2014', '-').replace('„', '"').replace('”', '"')

def format_lekcje_count(count):
    if count == 1:
        return "1 lekcja"
    rem100 = count % 100
    rem10 = count % 10
    if 11 <= rem100 <= 14:
        return f"{count} lekcji"
    if 2 <= rem10 <= 4:
        return f"{count} lekcje"
    return f"{count} lekcji"

def format_wszystkie_lekcje(count):
    if count == 1:
        return "Jedyna lekcja w module"
    rem100 = count % 100
    rem10 = count % 10
    if 11 <= rem100 <= 14:
        return f"Wszystkie {count} lekcji w module"
    if 2 <= rem10 <= 4:
        return f"Wszystkie {count} lekcje w module"
    return f"Wszystkie {count} lekcji w module"

def render_module_card(mod_id, num, title, desc, lessons_list, badge="Główny"):
    clean_title = clean_dashes(title)
    clean_desc = clean_dashes(desc)
    
    html = f'''
    <article class="module-row" data-stage="{mod_id}">
      <div class="module-top">
        <span class="module-number">{num}</span>
        <h3 class="module-headline">{clean_title}</h3>
        <div class="module-badge-group">
          <span class="badge" style="background-color: var(--color-accent); color: var(--color-accent-ink);">{format_lekcje_count(len(lessons_list))}</span>
          <span class="badge">{badge}</span>
        </div>
      </div>
      <p>{clean_desc}</p>
      <ul class="lessons-list">
    '''
    # Render lesson preview items
    for l in lessons_list[:6]:
        lid = l.get('id', '')
        ltitle = clean_dashes(l.get('title', ''))
        html += f'''
        <li class="lesson-item">
          <button type="button" class="lesson-link-btn" data-lesson-id="{lid}">
            <span class="lesson-index">{lid}</span>
            <span class="lesson-link-title">{ltitle}</span>
          </button>
        </li>
        '''
    if len(lessons_list) > 6:
        html += f'''
        <li class="lesson-item lesson-more-item">
          <button type="button" class="lesson-more-btn" data-module-id="{mod_id}">
            {format_wszystkie_lekcje(len(lessons_list))}
          </button>
        </li>
        '''
    html += f'''
      </ul>
      <div class="module-visual-summary">
        <span>Przejdź do nauki:</span>
        <button class="open-module-btn btn-secondary" data-module-id="{mod_id}" style="padding: 6px 16px; font-size: 0.88rem; cursor: pointer;">
          Otwórz moduł ({num})
        </button>
      </div>
    </article>
    '''
    return html

# 1. Track 1: Elementarz & Warsztat
# Moduł 0, Kursy A, B, C, E
def generate_track_1():
    out = []
    # Moduł 0
    m0 = next(m for m in kurs['moduly'] if m['numer'] == 0)
    m0_lessons = [lessons_map[str(l['id'])] for l in m0['lekcje'] if str(l['id']) in lessons_map]
    out.append(render_module_card("modul-0", "Moduł 0", m0['tytul'], m0['cel'], m0_lessons, "Fundamenty"))
    
    # Kurs A
    kA = next(p for p in kurs['kursy_poboczne'] if p['kod'] == 'A')
    kA_lessons = [lessons_map[str(l['id'])] for l in kA['lekcje'] if str(l['id']) in lessons_map]
    out.append(render_module_card("kurs-a", "Kurs A", kA['tytul'], "Opcjonalnie, jeśli nie czytasz tabów: zapis gitarowy od pierwszych kresek po techniki artykulacji.", kA_lessons, "Tabulatura"))

    # Kurs B
    kB = next(p for p in kurs['kursy_poboczne'] if p['kod'] == 'B')
    kB_lessons = [lessons_map[str(l['id'])] for l in kB['lekcje'] if str(l['id']) in lessons_map]
    out.append(render_module_card("kurs-b", "Kurs B", kB['tytul'], "Opcjonalnie: kratki akordowe, zapisy śpiewnikowe i rozpiski akordów.", kB_lessons, "Diagramy"))

    # Kurs C
    kC = next(p for p in kurs['kursy_poboczne'] if p['kod'] == 'C')
    kC_lessons = [lessons_map[str(l['id'])] for l in kC['lekcje'] if str(l['id']) in lessons_map]
    out.append(render_module_card("kurs-c", "Kurs C", kC['tytul'], "Nieobowiązkowy kurs czytania pięciolinii stworzony specjalnie pod specyfikę gryfu gitary.", kC_lessons, "Nuty"))

    # Kurs E
    kE = next(p for p in kurs['kursy_poboczne'] if p['kod'] == 'E')
    kE_lessons = [lessons_map[str(l['id'])] for l in kE['lekcje'] if str(l['id']) in lessons_map]
    out.append(render_module_card("kurs-e", "Kurs E", kE['tytul'], "Narzędzia pracy, organizacja sesji ćwiczeń, backing tracki i rejestracja pomysłów.", kE_lessons, "Warsztat"))

    return '\n'.join(out)

# 2. Track 2: Teoria Muzyki & Gryf
# Moduły 1, 2, 3, 4, 5
def generate_track_2():
    out = []
    for m_num in [1, 2, 3, 4, 5]:
        m = next(mod for mod in kurs['moduly'] if mod['numer'] == m_num)
        m_lessons = [lessons_map[str(l['id'])] for l in m['lekcje'] if str(l['id']) in lessons_map]
        out.append(render_module_card(f"modul-{m_num}", f"Moduł {m_num}", m['tytul'], m['cel'], m_lessons, "Teoria Gryfu"))
    return '\n'.join(out)

# 3. Track 3: Harmonia Funkcyjna & Modalność
# Moduły 6, 7, 8, 9, 10
def generate_track_3():
    out = []
    for m_num in [6, 7, 8, 9, 10]:
        m = next(mod for mod in kurs['moduly'] if mod['numer'] == m_num)
        m_lessons = [lessons_map[str(l['id'])] for l in m['lekcje'] if str(l['id']) in lessons_map]
        out.append(render_module_card(f"modul-{m_num}", f"Moduł {m_num}", m['tytul'], m['cel'], m_lessons, "Harmonia"))
    return '\n'.join(out)

# 4. Track 4: Songwriting & Patenty
# Moduł 11 + Kurs D
def generate_track_4():
    out = []
        # Moduł 11
    m11 = next(mod for mod in kurs['moduly'] if mod['numer'] == 11)
    m11_lessons = [lessons_map[str(l['id'])] for l in m11['lekcje'] if str(l['id']) in lessons_map]
    out.append(render_module_card("modul-11", "Moduł 11", m11['tytul'], m11['cel'], m11_lessons, "Kompozycja"))
    
    # Kurs D
    kD = next(p for p in kurs['kursy_poboczne'] if p['kod'] == 'D')
    kD_lessons = [lessons_map[str(l['id'])] for l in kD['lekcje'] if str(l['id']) in lessons_map]
    out.append(render_module_card("kurs-d", "Kurs D", kD['tytul'], "Trening słuchu muzycznego, rozpoznawanie interwałów, akordów i spisywanie utworów.", kD_lessons, "Słuch"))
    
    return '\n'.join(out)

# 5. Track 5: Kompendium & Ściągi (Z1-Z8)
def generate_track_5():
    out = []
    z_list = [
        ("Z1", "Ściąga: Interwały", "Wszystkie 13 interwałów, odległości w półtonach, nazwy i kształty pod palcami na gryfie."),
        ("Z2", "Ściąga: Koło kwintowe i znaki", "Wszystkie tonacje durowe i molowe, kolejność krzyżyków i bemoli oraz techniki zapamiętywania."),
        ("Z3", "Ściąga: Formuły akordów", "Formuły matematyczne i interwałowe od trójdźwięków po rozszerzenia 9, 11 i 13."),
        ("Z4", "Ściąga: Tryby modalne", "Wzory siedmiu skal modalnych, dźwięki charakterystyczne oraz akordy modalne."),
        ("Z5", "Ściąga: Progresje i nastroje", "Gotowe schematy harmoniczne wywołujące konkretne emocje: nostalgie, triumf, mrok i tajemniczość."),
        ("Z6", "Słowniczek pojęć PL-EN", "Alfabetyczny słownik pojęć muzycznych z odnośnikami do konkretnych lekcji kursu."),
        ("Z7", "Plakat: Wielka mapa tonacji", "Wielka synteza tonacji w jednym miejscu: dźwięki, stopnie, akordy i skale."),
        ("Z8", "Ściąga: Patenty songwriterskie", "Katalog 50+ patentów kompozytorskich posortowanych według części utworu i gatunku.")
    ]
    for zid, ztitle, zdesc in z_list:
        html = f'''
        <article class="module-row" data-stage="dodatki">
          <div class="module-top">
            <h3 class="module-headline">{zid}. {ztitle}</h3>
            <div class="module-badge-group">
              <span class="badge" style="background-color: var(--color-accent); color: var(--color-accent-ink);">Ściąga</span>
              <span class="badge">Kompendium</span>
            </div>
          </div>
          <p>{zdesc}</p>
          <div class="module-visual-summary">
            <span>Plansza referencyjna:</span>
            <button class="open-module-btn btn-secondary" data-lesson-id="{zid}" style="padding: 6px 16px; font-size: 0.88rem; cursor: pointer;">
              Otwórz ściągę ({zid})
            </button>
          </div>
        </article>
        '''
        out.append(html)
    return '\n'.join(out)

# Print stats
t1 = generate_track_1()
t2 = generate_track_2()
t3 = generate_track_3()
t4 = generate_track_4()
t5 = generate_track_5()

print("Generated tracks HTML successfully:")
print(f"Track 1 (Elementarz): {len(t1)} chars")
print(f"Track 2 (Teoria): {len(t2)} chars")
print(f"Track 3 (Harmonia): {len(t3)} chars")
print(f"Track 4 (Songwriting): {len(t4)} chars")
print(f"Track 5 (Ściągi): {len(t5)} chars")

with open(os.path.join(BASE_DIR, 'tools', 'track1.html'), 'w', encoding='utf-8') as f:
    f.write(t1)
with open(os.path.join(BASE_DIR, 'tools', 'track2.html'), 'w', encoding='utf-8') as f:
    f.write(t2)
with open(os.path.join(BASE_DIR, 'tools', 'track3.html'), 'w', encoding='utf-8') as f:
    f.write(t3)
with open(os.path.join(BASE_DIR, 'tools', 'track4.html'), 'w', encoding='utf-8') as f:
    f.write(t4)
with open(os.path.join(BASE_DIR, 'tools', 'track5.html'), 'w', encoding='utf-8') as f:
    f.write(t5)
