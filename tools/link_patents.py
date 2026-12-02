#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Gryfologika - Patentownik Linker
Injects cross-links to corresponding course lessons into all 24 patent cards in index.html.
Strictly adheres to Gate 19: zero en-dashes or em-dashes.
"""

import os
import re

INDEX_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'index.html')

PATENT_LESSONS = {
    1: ('11.16', 'Lekcja 11.16: Patenty gitarowe'),
    2: ('11.9', 'Lekcja 11.9: Pożyczki z ciemnej strony'),
    3: ('11.10', 'Lekcja 11.10: Bas, który schodzi'),
    4: ('11.16', 'Lekcja 11.16: Ozdobniki w chwycie'),
    5: ('9.5', 'Lekcja 9.5: Tryb dorycki'),
    6: ('11.12', 'Lekcja 11.12: Patenty modulacyjne'),
    7: ('11.16', 'Lekcja 11.16: Trójdźwięki na górnych strunach'),
    8: ('11.10', 'Lekcja 11.10: Bas, który stoi'),
    9: ('5.8', 'Lekcja 5.8: Forma piosenki i kontrast'),
    10: ('9.7', 'Lekcja 9.7: Tryb lidyjski'),
    11: ('6.3', 'Lekcja 6.3: Pomijanie składników'),
    12: ('11.16', 'Lekcja 11.16: Dwie gitary, dwa kapodastry'),
    13: ('11.16', 'Lekcja 11.16: Patenty gitarowe'),
    14: ('7.1', 'Lekcja 7.1: Harmonia w tonacji molowej'),
    15: ('11.16', 'Lekcja 11.16: Kształt nad pustymi strunami'),
    16: ('11.17', 'Lekcja 11.17: Rockowy pazur: bVII'),
    17: ('10.4', 'Lekcja 10.4: Pisanie progresji modalnych'),
    18: ('11.16', 'Lekcja 11.16: Dwudźwięki w akompaniamencie'),
    19: ('7.2', 'Lekcja 7.2: Dominanty wtrącone'),
    20: ('11.16', 'Lekcja 11.16: Kształt nad pustymi strunami'),
    21: ('1.6', 'Lekcja 1.6: Oktawy na gryfie'),
    22: ('11.9', 'Lekcja 11.9: Tercja pikardyjska'),
    23: ('11.6', 'Lekcja 11.6: Aranżacja, kapodaster i stroje'),
    24: ('11.20', 'Lekcja 11.20: Singer-songwriter i folk')
}

def clean_dashes(text):
    return text.replace('\u2013', '-').replace('\u2014', '-')

def main():
    with open(INDEX_PATH, 'r', encoding='utf-8') as f:
        html = f.read()

    # 1. Ensure #hero-user-progress exists in #hero
    if 'id="hero-user-progress"' not in html:
        hero_actions_target = '<div class="hero-actions">'
        progress_div = '<div id="hero-user-progress" style="display: none;"></div>\n              '
        html = html.replace(hero_actions_target, progress_div + hero_actions_target)

    # 2. Add lesson links to each patent card
    pattern = re.compile(
        r'(<article class="patent-card"[^>]*>.*?'
        r'<span class="patent-badge">Patent #(\d+)</span>.*?'
        r'(<div class="patent-songs-box">.*?</div>)\s*'
        r'(?:<div class="patent-actions-row">.*?</div>\s*)?'
        r'</div>\s*</article>)',
        re.DOTALL
    )

    def replace_patent(match):
        full_match = match.group(1)
        patent_num = int(match.group(2))
        songs_box = match.group(3)

        if patent_num in PATENT_LESSONS:
            lid, label = PATENT_LESSONS[patent_num]
            actions_html = f'''{songs_box}
                    <div class="patent-actions-row">
                      <a href="#lekcja-{lid}" class="patent-lesson-btn" data-lesson-id="{lid}">
                        <span>Otwórz pełną lekcję w kursie</span>
                        <span class="patent-lesson-badge">{label}</span>
                      </a>
                    </div>'''
            
            # Replace old songs_box (and any existing patent-actions-row) with updated block
            # Remove any existing actions-row first
            cleaned_body = re.sub(r'<div class="patent-actions-row">.*?</div>\s*', '', full_match, flags=re.DOTALL)
            return cleaned_body.replace(songs_box, actions_html)
        return full_match

    updated_html = pattern.sub(replace_patent, html)
    updated_html = clean_dashes(updated_html)

    with open(INDEX_PATH, 'w', encoding='utf-8') as f:
        f.write(updated_html)

    print(f"Patents successfully linked in {INDEX_PATH}")

if __name__ == '__main__':
    main()
