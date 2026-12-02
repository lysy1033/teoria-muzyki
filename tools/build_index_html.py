#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Assembles index.html with the new 5 syllabus tracks and updated navigation.
Enforces Hallmark Gate 19: strictly no en dashes or em dashes.
"""

import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(BASE_DIR, 'index.html')

with open(INDEX_PATH, 'r', encoding='utf-8') as f:
    old_html = f.read()

# Read the generated track HTMLs
with open(os.path.join(BASE_DIR, 'tools', 'track1.html'), 'r', encoding='utf-8') as f:
    track1_html = f.read()
with open(os.path.join(BASE_DIR, 'tools', 'track2.html'), 'r', encoding='utf-8') as f:
    track2_html = f.read()
with open(os.path.join(BASE_DIR, 'tools', 'track3.html'), 'r', encoding='utf-8') as f:
    track3_html = f.read()
with open(os.path.join(BASE_DIR, 'tools', 'track4.html'), 'r', encoding='utf-8') as f:
    track4_html = f.read()
with open(os.path.join(BASE_DIR, 'tools', 'track5.html'), 'r', encoding='utf-8') as f:
    track5_html = f.read()

def clean_dashes(text):
    return text.replace('\u2013', '-').replace('\u2014', '-')

# 1. New Desktop nav links
old_desktop_nav = '''        <ul id="main-nav-links" class="nav-links">
          <li><a href="#hero" class="nav-link">Start</a></li>
          <li><a href="#elementarz" class="nav-link">Elementarz</a></li>
          <li><a href="#teoria" class="nav-link">Teoria muzyki</a></li>
          <li><a href="#songwriting" class="nav-link">Songwriting</a></li>
          <li><a href="#narzedzia" class="nav-link">Narzędzia &amp; Gryf</a></li>
        </ul>'''

new_desktop_nav = '''        <ul id="main-nav-links" class="nav-links">
          <li><a href="#hero" class="nav-link">Start</a></li>
          <li><a href="#podstawy" class="nav-link">Podstawy</a></li>
          <li><a href="#teoria" class="nav-link">Teoria &amp; Gryf</a></li>
          <li><a href="#harmonia" class="nav-link">Harmonia</a></li>
          <li><a href="#songwriting" class="nav-link">Songwriting</a></li>
          <li><a href="#sciagi" class="nav-link">Ściągi</a></li>
          <li><a href="#narzedzia" class="nav-link">Gryf Lab</a></li>
        </ul>'''

# 2. New Mobile drawer links
old_mobile_nav = '''        <ul class="mobile-nav-links">
          <li>
            <a href="#hero" class="mobile-nav-link">
              <span class="mobile-nav-bullet">01</span>
              <span class="mobile-nav-text">Start (Strona główna)</span>
            </a>
          </li>
          <li>
            <a href="#elementarz" class="mobile-nav-link">
              <span class="mobile-nav-bullet">02</span>
              <span class="mobile-nav-text">Elementarz (Taby i dźwięki)</span>
            </a>
          </li>
          <li>
            <a href="#teoria" class="mobile-nav-link">
              <span class="mobile-nav-bullet">03</span>
              <span class="mobile-nav-text">Teoria muzyki (Gryf i harmonia)</span>
            </a>
          </li>
          <li>
            <a href="#songwriting" class="mobile-nav-link">
              <span class="mobile-nav-bullet">04</span>
              <span class="mobile-nav-text">Songwriting &amp; Kompozycja</span>
            </a>
          </li>
          <li>
            <a href="#narzedzia" class="mobile-nav-link">
              <span class="mobile-nav-bullet">05</span>
              <span class="mobile-nav-text">Narzędzia &amp; Gryf Lab</span>
            </a>
          </li>
        </ul>'''

new_mobile_nav = '''        <ul class="mobile-nav-links">
          <li>
            <a href="#hero" class="mobile-nav-link">
              <span class="mobile-nav-bullet">01</span>
              <span class="mobile-nav-text">Start (Strona główna)</span>
            </a>
          </li>
          <li>
            <a href="#podstawy" class="mobile-nav-link">
              <span class="mobile-nav-bullet">02</span>
              <span class="mobile-nav-text">Podstawy &amp; Warsztat</span>
            </a>
          </li>
          <li>
            <a href="#teoria" class="mobile-nav-link">
              <span class="mobile-nav-bullet">03</span>
              <span class="mobile-nav-text">Teoria &amp; Gryf (Moduły 1-5)</span>
            </a>
          </li>
          <li>
            <a href="#harmonia" class="mobile-nav-link">
              <span class="mobile-nav-bullet">04</span>
              <span class="mobile-nav-text">Harmonia &amp; Modalność (Moduły 6-9)</span>
            </a>
          </li>
          <li>
            <a href="#songwriting" class="mobile-nav-link">
              <span class="mobile-nav-bullet">05</span>
              <span class="mobile-nav-text">Songwriting &amp; Patenty (Moduł 10)</span>
            </a>
          </li>
          <li>
            <a href="#sciagi" class="mobile-nav-link">
              <span class="mobile-nav-bullet">06</span>
              <span class="mobile-nav-text">Ściągi &amp; Kompendium (Z1-Z8)</span>
            </a>
          </li>
          <li>
            <a href="#narzedzia" class="mobile-nav-link">
              <span class="mobile-nav-bullet">07</span>
              <span class="mobile-nav-text">Narzędzia &amp; Gryf Lab</span>
            </a>
          </li>
        </ul>'''

# 3. New Hub Cards on #hero
old_hub = '''          <div class="subpage-hub-block">
            <div class="subpage-hub-header">
              <h2 class="subpage-hub-title">Odkrywaj portal w dedykowanych działach</h2>
              <p class="subpage-hub-desc">Wybierz moduł lub narzędzie, aby natychmiast przejść do praktyki:</p>
            </div>
            <div class="subpage-hub-grid">
              <a href="#elementarz" class="subpage-hub-card">
                <h3 class="subpage-hub-name">01. Elementarz gitarzysty (2 moduły)</h3>
                <p class="subpage-hub-text">Nauka czytania tabulatur od zera oraz odnajdywanie 144 dźwięków na gryfie bez wkuwania na pamięć.</p>
                <span class="subpage-hub-arrow">Zacznij od zera →</span>
              </a>
              <a href="#teoria" class="subpage-hub-card">
                <h3 class="subpage-hub-name">02. Teoria muzyki na gryfie (7 modułów)</h3>
                <p class="subpage-hub-text">Interwały jako ładunek emocjonalny, budowa akordów, system CAGED, pentatonika i skale modalne.</p>
                <span class="subpage-hub-arrow">Odkryj teorię gryfu →</span>
              </a>
              <a href="#songwriting" class="subpage-hub-card">
                <h3 class="subpage-hub-name">03. Kurs songwritingu (4 moduły + patenty)</h3>
                <p class="subpage-hub-text">Architektura refrenu, budowanie napięcia, rejestry wokalu, kapodaster i 24 gotowe triki aranżacyjne.</p>
                <span class="subpage-hub-arrow">Pisz lepsze piosenki →</span>
              </a>
              <a href="#narzedzia" class="subpage-hub-card">
                <h3 class="subpage-hub-name">04. Narzędzia &amp; Gryf Lab</h3>
                <p class="subpage-hub-text">Interaktywny symulator gryfu, koło kwintowe, bezbłędny metronom, stroik i patentownik kompozytora.</p>
                <span class="subpage-hub-arrow">Uruchom narzędzia →</span>
              </a>
              <a href="#wsparcie" class="subpage-hub-card">
                <h3 class="subpage-hub-name">05. Postaw kostkę (5 zł)</h3>
                <p class="subpage-hub-text">Wesprzyj niezależny portal bez reklam i abonamentów przez szybki BLIK lub BuyCoffee.</p>
                <span class="subpage-hub-arrow">Wspieraj projekt →</span>
              </a>
            </div>
          </div>'''

new_hub = '''          <div class="subpage-hub-block">
            <div class="subpage-hub-header">
              <h2 class="subpage-hub-title">Kompletny program edukacyjny w 5 ścieżkach</h2>
              <p class="subpage-hub-desc">Wybierz etap nauki lub przejdź do narzędzi kompozytora:</p>
            </div>
            <div class="subpage-hub-grid">
              <a href="#podstawy" class="subpage-hub-card">
                <h3 class="subpage-hub-name">01. Podstawy &amp; Warsztat (5 modułów)</h3>
                <p class="subpage-hub-text">Od pierwszego kontaktu z instrumentem: czytanie tabulatur, diagramów akordów i anatomia gryfu.</p>
                <span class="subpage-hub-arrow">Zacznij od zera</span>
              </a>
              <a href="#teoria" class="subpage-hub-card">
                <h3 class="subpage-hub-name">02. Teoria &amp; Gryf (Moduły 1-5)</h3>
                <p class="subpage-hub-text">Dźwięki, rytm, interwały, budowa gam i akordów od trójdźwięków po rozszerzenia 9, 11 i 13.</p>
                <span class="subpage-hub-arrow">Fundamenty harmonii</span>
              </a>
              <a href="#harmonia" class="subpage-hub-card">
                <h3 class="subpage-hub-name">03. Harmonia &amp; Modalność (Moduły 6-9)</h3>
                <p class="subpage-hub-text">Detektyw tonacji, funkcje T-S-D, kadencje, 7 trybów na gryfie i harmonia modalna.</p>
                <span class="subpage-hub-arrow">Opanuj tonacje</span>
              </a>
              <a href="#songwriting" class="subpage-hub-card">
                <h3 class="subpage-hub-name">04. Songwriting &amp; Patenty (Moduł 10)</h3>
                <p class="subpage-hub-text">Architektura utworu, melodie, prozodia oraz 13 lekcji z ponad 50 patentami kompozytora.</p>
                <span class="subpage-hub-arrow">Twórz własne piosenki</span>
              </a>
              <a href="#sciagi" class="subpage-hub-card">
                <h3 class="subpage-hub-name">05. Kompendium &amp; Ściągi (Z1-Z8)</h3>
                <p class="subpage-hub-text">8 podręcznych ściąg: koło kwintowe, interwały, formuły akordów, tryby i słowniczek PL-EN.</p>
                <span class="subpage-hub-arrow">Zobacz ściągi</span>
              </a>
              <a href="#narzedzia" class="subpage-hub-card">
                <h3 class="subpage-hub-name">06. Narzędzia &amp; Gryf Lab</h3>
                <p class="subpage-hub-text">Interaktywny symulator gryfu, koło kwintowe, bezbłędny metronom, stroik i patentownik.</p>
                <span class="subpage-hub-arrow">Uruchom narzędzia</span>
              </a>
            </div>
          </div>'''

# 4. New Sections HTML to replace old sections between #hero and #narzedzia
new_sections_html = f'''
      <!-- Sekcja 1: Podstawy Gitarzysty & Warsztat Praktyka -->
      <section id="podstawy" class="syllabus-section page-view" data-page-title="Podstawy gitary: start od zera, taby i anatomia gryfu">
        <div class="container">
          <nav class="subpage-breadcrumb" aria-label="Nawigacja podstrony">
            <a href="#hero" class="subpage-breadcrumb-link">← Strona główna</a>
            <span class="subpage-breadcrumb-separator">/</span>
            <span class="subpage-breadcrumb-current">Ścieżka I: Podstawy &amp; Warsztat (5 modułów)</span>
          </nav>
          <div class="section-head-block">
            <h2>Ścieżka I: Podstawy &amp; Warsztat Praktyka</h2>
            <p class="lead">
              Fundamenty, bez których żaden muzyk nie ruszy dalej: anatomia instrumentu, bezbłędne czytanie tabulatur (hammer-on, pull-off, slide, bend), rozszyfrowywanie kratek akordowych oraz organizacja domowego warsztatu ćwiczeń.
            </p>
          </div>

          <div class="module-tree">
            {track1_html}
          </div>

          <div class="course-next-card">
            <div class="course-next-info">
              <h4>Gotowy na kolejny krok?</h4>
              <p>Opanowałeś czytanie zapisu i orientację na gryfie? Przejdź do Ścieżki II i dowiedz się, z czego zbudowane są dźwięki, interwały i akordy.</p>
            </div>
            <a href="#teoria" class="btn-secondary" style="padding: 10px 20px; font-weight: 700; text-decoration: none;">Przejdź do Ścieżki II: Teoria &amp; Gryf</a>
          </div>
        </div>
      </section>

      <!-- Sekcja 2: Teoria Muzyki & Gryf (Moduły 1-5) -->
      <section id="teoria" class="syllabus-section page-view" data-page-title="Teoria muzyki i gryf: dźwięki, rytm, interwały, skale i akordy">
        <div class="container">
          <nav class="subpage-breadcrumb" aria-label="Nawigacja podstrony">
            <a href="#hero" class="subpage-breadcrumb-link">← Strona główna</a>
            <span class="subpage-breadcrumb-separator">/</span>
            <span class="subpage-breadcrumb-current">Ścieżka II: Dźwięk, Gryf &amp; Harmonia (Moduły 1-5)</span>
          </nav>
          <div class="section-head-block">
            <h2>Ścieżka II: Dźwięk, Gryf &amp; Harmonia Podstawowa</h2>
            <p class="lead">
              Poznaj alfabet muzyki na gryfie: od fizyki fali dźwiękowej, przez puls i groove w czasie, odległości interwałowe pod palcami, aż po budowę gam i wszystkich typów akordów (trójdźwięki, barré, CAGED, septymy, sus i add9).
            </p>
          </div>

          <div class="module-tree">
            {track2_html}
          </div>

          <div class="course-next-card">
            <div class="course-next-info">
              <h4>Fundamenty opanowane? Czas na tonacje!</h4>
              <p>Wiesz już, jak zbudowany jest każdy akord. Przejdź do Ścieżki III, aby dowiedzieć się, dlaczego jedne akordy pasują do siebie, a inne tworzą napięcie.</p>
            </div>
            <a href="#harmonia" class="btn-secondary" style="padding: 10px 20px; font-weight: 700; text-decoration: none;">Przejdź do Ścieżki III: Harmonia &amp; Modalność</a>
          </div>
        </div>
      </section>

      <!-- Sekcja 3: Harmonia Funkcyjna & Modalność (Moduły 6-9) -->
      <section id="harmonia" class="syllabus-section page-view" data-page-title="Harmonia funkcyjna i modalna: mapa tonacji, detektyw tonacji i skale modalne">
        <div class="container">
          <nav class="subpage-breadcrumb" aria-label="Nawigacja podstrony">
            <a href="#hero" class="subpage-breadcrumb-link">← Strona główna</a>
            <span class="subpage-breadcrumb-separator">/</span>
            <span class="subpage-breadcrumb-current">Ścieżka III: Harmonia &amp; Modalność (Moduły 6-9)</span>
          </nav>
          <div class="section-head-block">
            <h2>Ścieżka III: Harmonia Funkcyjna, Melodia &amp; Modalność</h2>
            <p class="lead">
              Serce muzyki użytkowej: jak rozpoznać tonację z samych akordów (algorytm detektywa tonacji), kadencje i progresje napędzające przeboje, tworzenie melodii oraz 7 barw skal modalnych na gryfie.
            </p>
          </div>

          <div class="module-tree">
            {track3_html}
          </div>

          <div class="course-next-card">
            <div class="course-next-info">
              <h4>Czas napisać własny utwór!</h4>
              <p>Rozumiesz mechanikę harmonii funkcyjnej i modalnej. Przejdź do Ścieżki IV, by wykorzystać tę wiedzę w praktyce kompozytorskiej i songwriterskiej.</p>
            </div>
            <a href="#songwriting" class="btn-secondary" style="padding: 10px 20px; font-weight: 700; text-decoration: none;">Przejdź do Ścieżki IV: Songwriting &amp; Patenty</a>
          </div>
        </div>
      </section>

      <!-- Sekcja 4: Songwriting, Kompozycja & Patenty (Moduł 10) -->
      <section id="songwriting" class="syllabus-section page-view" data-page-title="Kurs songwritingu i kompozycji: forma piosenki, prozodia i 50+ patentów">
        <div class="container">
          <nav class="subpage-breadcrumb" aria-label="Nawigacja podstrony">
            <a href="#hero" class="subpage-breadcrumb-link">← Strona główna</a>
            <span class="subpage-breadcrumb-separator">/</span>
            <span class="subpage-breadcrumb-current">Ścieżka IV: Songwriting &amp; Patenty (Moduł 10)</span>
          </nav>
          <div class="section-head-block">
            <h2>Ścieżka IV: Songwriting, Kompozycja &amp; Patentownik</h2>
            <p class="lead">
              Zamień teorię w gotowe utwory: architektura zwrotki i refrenu, budowanie kontrastu, prozodia tekstu po polsku, reharmonizacja oraz 13 dedykowanych lekcji z katalogiem ponad 50 patentów kompozytorskich.
            </p>
          </div>

          <div class="module-tree">
            {track4_html}
          </div>

          <div class="course-next-card">
            <div class="course-next-info">
              <h4>Szukasz szybkiej ściągi w trakcie grania?</h4>
              <p>Skorzystaj z Kompendium Ściąg: interwały, koło kwintowe, formuły akordów i tryby modalne w podręcznym formacie tabeli.</p>
            </div>
            <a href="#sciagi" class="btn-secondary" style="padding: 10px 20px; font-weight: 700; text-decoration: none;">Przejdź do Kompendium Ściąg (Z1-Z8)</a>
          </div>
        </div>
      </section>

      <!-- Sekcja 5: Kompendium & Ściągi (Z1-Z8) -->
      <section id="sciagi" class="syllabus-section page-view" data-page-title="Kompendium i ściągi: interwały, koło kwintowe, formuły akordów i tryby">
        <div class="container">
          <nav class="subpage-breadcrumb" aria-label="Nawigacja podstrony">
            <a href="#hero" class="subpage-breadcrumb-link">← Strona główna</a>
            <span class="subpage-breadcrumb-separator">/</span>
            <span class="subpage-breadcrumb-current">Ścieżka V: Kompendium &amp; Ściągi (8 plansz)</span>
          </nav>
          <div class="section-head-block">
            <h2>Kompendium Wiedzy &amp; Podręczne Ściągi</h2>
            <p class="lead">
              Błyskawiczne źródło wiedzy pod ręką: 8 skondensowanych plansz referencyjnych, tabele wzorów, koło kwintowe, przepisy na nastroje oraz słowniczek pojęć PL-EN z bezpośrednimi linkami do lekcji.
            </p>
          </div>

          <div class="module-tree">
            {track5_html}
          </div>
        </div>
      </section>
'''

# Replace parts in index.html
html = old_html

# 1. Desktop Nav
html = html.replace(old_desktop_nav, new_desktop_nav)

# 2. Mobile Nav
html = html.replace(old_mobile_nav, new_mobile_nav)

# 3. Hub
html = html.replace(old_hub, new_hub)

# 4. Old Sections replacement
# Locate start of #elementarz and end of #songwriting
start_sec = html.find('<!-- Sekcja 1: Elementarz Gitarzysty (Start od zera) -->')
if start_sec == -1:
    start_sec = html.find('<section id="elementarz"')
end_sec = html.find('<!-- Sekcja Narzędzia Songwritera & Gryf Lab -->')
if end_sec == -1:
    end_sec = html.find('<section id="narzedzia"')

html = html[:start_sec] + new_sections_html + '\n      ' + html[end_sec:]

# 5. Footer links
old_footer_nav = '''          <a href="#hero" class="footer-nav-link">Start</a>
          <a href="#podstawy" class="footer-nav-link">Podstawy</a>
          <a href="#teoria" class="footer-nav-link">Teoria</a>
          <a href="#songwriting" class="footer-nav-link">Songwriting</a>
          <a href="#narzedzia" class="footer-nav-link">Narzędzia &amp; Gryf</a>
          <a href="#wsparcie" class="footer-nav-link">Wsparcie</a>'''

new_footer_nav = '''          <a href="#hero" class="footer-nav-link">Start</a>
          <a href="#podstawy" class="footer-nav-link">Podstawy</a>
          <a href="#teoria" class="footer-nav-link">Teoria &amp; Gryf</a>
          <a href="#harmonia" class="footer-nav-link">Harmonia</a>
          <a href="#songwriting" class="footer-nav-link">Songwriting</a>
          <a href="#sciagi" class="footer-nav-link">Ściągi</a>
          <a href="#narzedzia" class="footer-nav-link">Gryf Lab</a>
          <a href="#wsparcie" class="footer-nav-link">Wsparcie</a>'''

html = html.replace(old_footer_nav, new_footer_nav)

# 6. Scripts replacement
old_scripts = '''  <script src="js/audio.js"></script>
  <script src="js/fretboard.js"></script>
  <script src="js/modules-data.js"></script>
  <script src="js/reader.js"></script>
  <script src="js/tools.js"></script>
  <script src="js/app.js"></script>'''

new_scripts = '''  <script src="js/audio.js"></script>
  <script src="js/fretboard.js"></script>
  <script src="js/course-data.js"></script>
  <script src="js/reader.js"></script>
  <script src="js/tools.js"></script>
  <script src="js/app.js"></script>'''

html = html.replace(old_scripts, new_scripts)

# Sanitize dashes (Gate 19)
html = clean_dashes(html)

with open(INDEX_PATH, 'w', encoding='utf-8') as f:
    f.write(html)

print("index.html updated successfully!")
