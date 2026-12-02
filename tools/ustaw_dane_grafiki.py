#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Wstawia albo podmienia pole `dane:` w bloku ```grafika o podanym id.

  python3 tools/ustaw_dane_grafiki.py g-5-4-01 dane.yaml
  python3 tools/ustaw_dane_grafiki.py g-5-4-01 -          # YAML z stdin

Plik wejściowy zawiera samą zawartość pola (bez linii "dane:"), np.:
  akordy:
    - nazwa: "E"
      chwyt: "022100"

Skrypt sprawdza, że wynikowy blok jest poprawnym YAML-em, zanim zapisze lekcję.
"""
import glob
import os
import re
import sys

import yaml

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KURS = os.path.join(BASE, 'teoria-muzyki', 'kurs')
SKIP = {'README.md', 'przewodnik-stylu.md', 'RAPORT-REDAKCYJNY.md', 'mapa-kursu.md',
        'patenty-songwriterskie-spec.md', 'przebudowa-v2-mapa-tonacji.md',
        'przebudowa-v3-od-akordow.md', 'plan-przebudowy-v3.md'}


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    gid, src = sys.argv[1], sys.argv[2]
    payload = sys.stdin.read() if src == '-' else open(src, encoding='utf-8').read()
    payload = payload.strip('\n')
    parsed = yaml.safe_load(payload)
    if not isinstance(parsed, dict):
        print('BŁĄD: zawartość dane musi być słownikiem YAML')
        return 1
    indented = '\n'.join(('  ' + ln) if ln.strip() else '' for ln in payload.split('\n'))
    new_dane = 'dane:\n' + indented
    for p in glob.glob(os.path.join(KURS, '**', '*.md'), recursive=True):
        if os.path.basename(p) in SKIP:
            continue
        raw = open(p, encoding='utf-8').read()
        for m in re.finditer(r'```grafika\s*\n(.*?)\n```', raw, re.S):
            block = m.group(1)
            if not re.search(rf'^id:\s*"?{re.escape(gid)}"?\s*$', block, re.M):
                continue
            lines = block.split('\n')
            out, skipping = [], False
            for ln in lines:
                if re.match(r'^dane:\s*', ln):
                    skipping = True
                    continue
                if skipping and (ln.startswith(' ') or ln.strip() == ''):
                    continue
                skipping = False
                out.append(ln)
            alt_idx = next((i for i, ln in enumerate(out) if re.match(r'^alt:', ln)), len(out))
            out[alt_idx:alt_idx] = new_dane.split('\n')
            new_block = '\n'.join(out)
            spec = yaml.safe_load(new_block)
            if not isinstance(spec, dict) or spec.get('dane') != parsed:
                print('BŁĄD: blok po zmianie nie parsuje się poprawnie; nic nie zapisano')
                return 1
            raw = raw[:m.start(1)] + new_block + raw[m.end(1):]
            open(p, 'w', encoding='utf-8').write(raw)
            print(f'OK: {gid} w {os.path.relpath(p, BASE)}')
            return 0
    print(f'BŁĄD: nie znaleziono grafiki {gid}')
    return 1


if __name__ == '__main__':
    sys.exit(main())
