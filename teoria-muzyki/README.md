# Teoria muzyki i komponowanie dla gitarzystów: materiały kursu

Kompletne treści kursu online (po polsku) dla gitarzystów, którzy już grają akordy i piosenki, ale nie rozumieją teorii i nie potrafią komponować celowo. Kurs zaczyna od akordów, które uczeń już gra, i prowadzi do świadomego komponowania z użyciem harmonii funkcyjnej i modalnej (wersja v3, przebudowa „Od akordów, które grasz”).

## Dla kogo jest kurs

**Zakładamy**, że uczeń płynnie gra akordy otwarte (C, A, G, E, D, Am, Em, Dm, typowe septymowe i sus), gra barré F i Bm (choć z wysiłkiem) i power chordy, bije rytm na wyczucie i umie nastroić gitarę.

**Nie zakładamy**, że czyta tabulaturę lub diagramy akordowe (kursy poboczne A i B są opcjonalne), zna nazwy dźwięków na gryfie, czyta nuty (kurs C to rozszerzenie) ani zna jakąkolwiek teorię.

Teorię wykładamy od zera, ale nie uczymy gry na gitarze: punktem wyjścia są akordy i piosenki, które uczeń już gra.

## Struktura katalogów

```text
teoria-muzyki/
├── README.md                     ← ten plik
├── research/                     ← materiały źródłowe z researchu
│   ├── 01-pedagogika-i-terminologia.md
│   ├── 02-przyklady-utworow.md
│   └── 03-zrodla-patentow.md       ← źródła przykładów z lekcji patentowych
├── narzedzia/                    ← skrypty: pliki pochodne, audyt, renumeracja v2→v3, synchronizacja ze stroną (opis niżej)
├── archiwum/kurs-v1/             ← wersja 1 kursu (przed przebudową v2)
├── archiwum/kurs-v2/             ← wersja 2 kursu (przed przebudową v3)
├── archiwum/strona-offline-i-generator-grafik-2026-12-01/ ← porzucona osobna strona i stary generator grafik
└── kurs/
    ├── struktura-kursu.yaml      ← ŹRÓDŁO PRAWDY: moduły, lekcje, rejestr pojęć, zależności
    ├── kurs.json                 ← to samo w JSON (generowane, dla strony web)
    ├── mapa-kursu.md             ← drzewo kursu + diagram mermaid + kamienie milowe
    ├── (mapa-ucznia.html)        ← mapa ucznia na razie wyłączona; szablony w narzedzia/ (gryf, schemat blokowy)
    ├── przewodnik-stylu.md       ← zasady pisania, terminologia, szablon lekcji
    ├── przebudowa-v3-od-akordow.md ← NADRZĘDNY: odbiorca, kolejność modułów v3, projekt „piosenka z szuflady”
    ├── plan-przebudowy-v3.md     ← plan wykonania przebudowy v3
    ├── przebudowa-v2-mapa-tonacji.md ← oś mapy tonacji: tabela kanoniczna, detektyw, laboratoria (numeracja historyczna v2)
    ├── patenty-songwriterskie-spec.md ← karta patentu i lista patentów (11.9–11.21)
    ├── RAPORT-REDAKCYJNY.md      ← co sprawdzono, co zweryfikować przed publikacją, propozycje
    ├── lekcje/modul-NN-slug/     ← lekcje ścieżki głównej (0.1 – 11.22, 100 lekcji)
    ├── audio/                    ← (do utworzenia) nagrania <id>.mp3 dla bloków ```audio
    ├── poboczne/X-slug/          ← kursy poboczne A–E
    └── dodatki/                  ← ściągi Z1–Z5, słowniczek Z6, mapa tonacji Z7, patenty Z8
```

## Strona WWW i grafiki

Strona kursu to **Gryfologika** (osobny projekt na Dysku Google, `Strony www/Teoria dla gitarzystów`), opublikowana na https://lysy1033.github.io/teoria-muzyki/. Ten projekt jest źródłem treści: lekcje zmieniasz tutaj i przenosisz je skryptem `narzedzia/synchronizuj_strone.py`. Grafiki SVG żyją tylko na stronie (`assets/grafiki/<id>.svg`), w jej stylu; zasady i schematy pola `dane` są w `tools/GRAFIKI.md` strony, a kontrolę robi `tools/sprawdz_grafiki.py`. Publikację na GitHubie opisuje sekcja „Publikacja” w `CLAUDE.md` strony.

## Format plików pod stronę WWW

Każda lekcja to Markdown z frontmatterem YAML (`id`, `slug`, `tytul`, `modul`, `wymaga`, `wprowadza`, `poprzednia`, `nastepna`…). Pliki działają bez zmian w generatorach stron statycznych (Astro, Next.js + MDX, Docusaurus, Eleventy, Hugo).

Elementy do przetworzenia przez stronę:

| Element | Składnia | Jak renderować |
|---|---|---|
| Ramki | `> [!cel]`, `> [!analogia]`, `> [!pojecie]`, `> [!gitara]`, `> [!uwaga]`, `> [!ciekawostka]`, `> [!mapa]`, `> [!patent]` | callouty (np. plugin `remark-callouts` / `rehype-callouts`) |
| Grafiki | blok kodu ` ```grafika ` z YAML (`id`, `typ`, `tytul`, `opis`, `dane`, `alt`) | specyfikacja dla grafika lub generatora SVG (gryf, diagram akordu, pięciolinia); `id` = nazwa pliku grafiki |
| Tabulatury | blok ` ```tab ` | czcionka monospace lub renderer tabulatur (np. alphaTab, VexFlow) |
| Audio | blok ` ```audio ` | miejsce na przykład dźwiękowy do nagrania |
| Odpowiedzi | `<details><summary>` | rozwijana sekcja |
| Mapa | blok ` ```mermaid ` | Mermaid.js |

Kolory ról dźwięków w grafikach (stałe w całym kursie): tonika lub pryma = czerwony, tercja = niebieski, kwinta = zielony, septyma = fioletowy, dźwięk charakterystyczny = pomarańczowy.

## Założenia dydaktyczne

- Uczeń na starcie gra akordy i piosenki, ale nic nie wie o teorii; nie uczymy gry na gitarze, tylko teorii i komponowania.
- Komponowanie od pierwszego modułu: projekt „piosenka z szuflady” w każdym laboratorium, pierwsza świadoma piosenka w lekcji 5.9.
- **Ciąg sensu**: żadne pojęcie nie pojawia się przed lekcją, która je wprowadza (rejestr w `struktura-kursu.yaml`).
- Każda lekcja zaczyna się od celów i odpowiedzi na pytanie „po co?”, a kończy podsumowaniem, quizem i tabelą nowych pojęć (PL–EN).
- Notacja międzynarodowa (B, Bb), a polski zapis (H, B, cis, es) jest wyjaśniony w lekcji 1.4.
- Wiele analogii z życia, wszystko praktycznie na gitarze.

## Narzędzia (katalog `narzedzia/`)

Uruchamiaj systemowym `python3` (bez flagi `-I`, bo potrzebny jest PyYAML z katalogu użytkownika).

| Polecenie | Co robi |
|---|---|
| `python3 narzedzia/generuj_pochodne.py` | po każdej zmianie `struktura-kursu.yaml`: `kurs.json` i drzewo w `mapa-kursu.md` (graficzna mapa ucznia wyłączona; szablony w `narzedzia/` zostają) |
| `python3 narzedzia/renumeruj_v3.py --synchronizuj` | ustawia frontmatter lekcji (`wprowadza`, `wymaga`, `poboczne`, tytuł) według `struktura-kursu.yaml` |
| `python3 narzedzia/audyt_v3.py [--lekcje 2.1-2.5]` | audyt: struktura, nawigacja, ciąg sensu (odsyłacze i pojęcia), sekcje, laboratoria, ramki `[!mapa]`, linki; kod 1 przy błędach |
| `python3 narzedzia/synchronizuj_strone.py [--wymus] [--bez-budowania]` | kopiuje `kurs/`, `research/` i `README.md` na stronę Gryfologika (`<strona>/teoria-muzyki/`), buduje ją i sprawdza grafiki; przerywa, jeśli ktoś zmienił treść bezpośrednio na stronie |
| `python3 narzedzia/scal_strone.py --strona … --wyjscie …` | jednorazowe scalenie poprawek zrobionych na stronie z v3 (użyte 2026-12-01) |
| `python3 narzedzia/renumeruj_grafiki.py [--wykonaj]` | nadaje identyfikatory grafik zgodne z numerem lekcji (`g-X-Y-NN`) i przepina odwołania |
| `python3 -m unittest discover -s narzedzia/testy -t .` | testy narzędzi |

`narzedzia/mapa-v2-v3.yaml` to mapa numeracji v2 → v3 (historia przebudowy), a `narzedzia/postep-v3.md` to dziennik jej wykonania.
