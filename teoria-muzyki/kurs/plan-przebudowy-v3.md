# Plan wykonania: przebudowa v3 „Od akordów, które grasz”

> **Dla wykonawców-agentów:** wymagana umiejętność: superpowers:subagent-driven-development (zalecana) albo superpowers:executing-plans. Kroki mają pola wyboru (`- [ ]`) do śledzenia postępu.

**Cel:** przebudować kurs v2 (100 lekcji) na v3 (99 lekcji) według `kurs/przebudowa-v3-od-akordow.md`: nowa kolejność modułów 0–8, projekt „piosenka z szuflady”, warsztat i patenty w laboratoriach, renumeracja całego kursu, podgląd HTML.

**Architektura:** najpierw narzędzia w Pythonie (mapa v2→v3, renumeracja, audyt, pliki pochodne), które mechanicznie przenoszą kurs na numerację v3 i potem pilnują ciągu sensu. Potem równoległe agenty piszą i adaptują treść: każdy dostaje swój zestaw lekcji i rejestr pojęć v3 jako kontrakt. Na końcu niezależna recenzja, audyt bez błędów i podgląd HTML.

**Technologia:** Python 3.9 (systemowy) + PyYAML 6 (jest w site-packages użytkownika; skrypty uruchamiać **bez** `-I`), `unittest` z biblioteki standardowej, Markdown z frontmatterem YAML, Workflow (agenty równoległe), w podglądzie marked i mermaid z CDN.

**Specyfikacja:** `kurs/przebudowa-v3-od-akordow.md` (nadrzędna), obok niej `kurs/przewodnik-stylu.md` i `kurs/przebudowa-v2-mapa-tonacji.md`. Wykonawca czyta wszystkie trzy.

## Ograniczenia globalne

- Odbiorca: zgodnie ze spec. §2 („zakładamy” / „nie zakładamy”). Teoria od zera, instruktaż gitarowy nie.
- Schemat pojęcia: intuicja lub analogia → definicja → przykład na gitarze → termin angielski. Zwracamy się na „ty”, akapity 2–4 zdania.
- Ciąg sensu: lekcja używa tylko pojęć z `wprowadza` lekcji wcześniejszych (kolejność v3) i własnych. O rzeczach późniejszych mówimy słowami potocznymi, z zapowiedzią „(więcej w lekcji X.Y)”.
- Notacja: międzynarodowa (C D E F G A B, `#`/`b` w tekście). Polski zapis H/B wyjaśnia lekcja **1.4** (v3). Pozostała terminologia według przewodnika §3.
- Utwory: tytuł, wykonawca i akordy. Bez cytowania tekstów. Fakty tylko z `research/02-przyklady-utworow.md` lub `research/03-zrodla-patentow.md`.
- Grafiki: bloki ` ```grafika ` (YAML: `id`, `typ`, `tytul`, `opis`, `dane`, `alt`) plus ASCII tam, gdzie to pomaga.
- W treści dla ucznia **żadnych wzmianek o AI**.
- Pełna polska ortografia z diakrytykami.
- Pentatonika tylko jako szkielet gamy (v2 §6).
- Laboratoria:
  - format v2 §7,
  - sekcja „Warsztat: piosenka z szuflady” (laboratoria 1.7–10.9),
  - sekcja „Patenty, których już możesz użyć” (laboratoria 2.10–8.4).
- Ramka `[!mapa]` w lekcjach 3.6–10.9, poza modułem 4.
- Liczebność modułów 0–11: 1, 7, 10, 9, 6, 9, 4, 7, 4, 11, 9, 22 (razem 99). Jeśli wykonawca wydzieli 0.2 „Twoja piosenka z szuflady” (spec. §4), moduł 0 ma 2 lekcje (razem 100).
- Długość lekcji: decyduje treść. Wzorzec v2 to 2000–3500 słów prozy, w laboratoriach 3500–6500.
- Gdy agenty pracują długo: zasilacz i otwarta klapa, w tle `caffeinate -dims` (bez tego laptop usypia i agenty przerywają pracę).

## Na co uważać w przeglądzie

1. **Odsyłacz do pojęcia, które zmieniło lekcję wprowadzającą.** Przykład: „dźwięk docelowy (lekcja 7.4)” po mechanicznej renumeracji wskaże 8.3, a powinien 5.6. Tak samo kolumna lekcji w Z6. Test: `test_pojecie_odsylacz_niezgodny` (zadanie 3), `test_z6_lekcja_pojecia` (zadanie 3).
2. **Zakres lub lista lekcji przestaje być ciągła.** Przykład: „lekcje 6.1–6.3” → 3.7, 3.8, 5.1. Oczekiwane: ostrzeżenie i ręczna poprawka, nie cicha zamiana końców. Test: `test_zakres_nieciagly_ostrzega` (zadanie 2).
3. **Wcześniejsza lekcja używa pojęcia z późniejszej bez zapowiedzi.** Przykład: „stopień skali” w 2.2, a gama jest dopiero w 3.1. Oczekiwane: ostrzeżenie audytu. Test: `test_pojecie_przed_wprowadzeniem` (zadanie 3).
4. **Laboratorium pyta o materiał, który jest teraz później.** Przykład: rytm w 3.9, a moduł rytmu jest czwarty. Oczekiwane: błąd odsyłacza naprzód albo uwaga recenzenta. Test: `test_odsylacz_naprzod_blad` (zadanie 3) i lista kontrolna recenzji (zadanie 10).
5. **Zapisany postęp ucznia w mapie trafia do złych lekcji po renumeracji.** Oczekiwane: nowy klucz `localStorage`, więc stary postęp się nie miesza. Test: `test_klucz_postepu_v3` (zadanie 4).

---

## Etap A: narzędzia i przeniesienie na numerację v3 (wykonuje sesja główna)

### Zadanie 1: Archiwum v2 i mapa v2→v3

**Pliki:**
- Utwórz: `archiwum/kurs-v2/` (kopia całego `kurs/`)
- Utwórz: `narzedzia/mapa-v2-v3.yaml`
- Utwórz: `narzedzia/testy/__init__.py`, `narzedzia/testy/test_mapa.py`

**Interfejsy:**
- Produkuje plik `narzedzia/mapa-v2-v3.yaml` o strukturze:
  ```yaml
  moduly:      # numer v3 -> folder i tytuł
    0: {folder: modul-00-start, tytul: "Start"}
  lekcje:      # kolejność v3
    - {v3: "0.1", slug: co-juz-umiesz, tytul: "...", baza: "0.1", zrodla: ["0.2", "10.1"], praca: P}
  odsylacze:   # każdy id v2 -> id v3, do przepisywania odsyłaczy
    "0.2": "0.1"
  ```
- Foldery v3:
  - `modul-00-start`
  - `modul-01-dzwieki-i-gryf`
  - `modul-02-akordy-od-srodka`
  - `modul-03-tonacja`
  - `modul-04-rytm`
  - `modul-05-pierwsza-piosenka`
  - `modul-06-akordy-na-gryfie`
  - `modul-07-poza-tonacje`
  - `modul-08-melodia`
  - `modul-09-tryby`
  - `modul-10-harmonia-modalna`
  - `modul-11-songwriting`
- `baza`, czyli plik v2 przenoszony w nowe miejsce (`null` = lekcja nowa), według spec. §4:
  - moduł 0–1: 0.1←0.1; 1.1←1.2; 1.2←1.3; 1.3←1.4; 1.4←1.5; 1.5←1.6; 1.6←1.7; 1.7←1.8,
  - moduł 2: 2.1←null; 2.2←5.1; 2.3←3.2; 2.4←3.3; 2.5←5.3; 2.6←5.4; 2.7←5.2; 2.8←5.7; 2.9←5.8; 2.10←3.5,
  - moduł 3: 3.1←4.1; 3.2←4.2; 3.3←4.3; 3.4←4.4; 3.5←4.5; 3.6←4.6; 3.7←6.1; 3.8←6.2; 3.9←4.8,
  - moduł 4: 4.1←2.1; 4.2←2.2; 4.3←2.3; 4.4←2.4; 4.5←null; 4.6←2.5,
  - moduł 5: 5.1←6.3 … 5.5←6.7; 5.6←7.1; 5.7←7.2; 5.8←10.2; 5.9←null,
  - moduł 6: 6.1←5.5; 6.2←5.6; 6.3←5.9; 6.4←5.10,
  - moduł 7: 7.1←6.8 … 7.7←6.14,
  - moduł 8: 8.1←4.7; 8.2←7.3; 8.3←7.4; 8.4←7.5,
  - moduły 9–11: 9.n←8.n; 10.n←9.n; 11.1←10.1; 11.(n−1)←10.n dla n ≥ 3.
- Pliki v2 niebędące bazą (0.2, 1.1, 3.1, 3.4) wypadają z `kurs/` i zostają w archiwum.
- `odsylacze` (dokąd prowadzi stary numer):
  - jak `baza` oraz 0.2→0.1, 1.1→1.1, 3.1→2.1, 3.4→2.7,
  - 2.3→4.3, 2.4→4.4, 4.7→8.1, 5.10→6.4, 6.14→7.7, 10.1→11.1, 10.2→5.8.
- `slug`:
  - lekcje typu A zachowują slug v2,
  - pozostałe: slug z tytułu roboczego (małe litery, bez polskich znaków, łączniki, najwyżej 6 słów),
  - laboratoria: `laboratorium-N`, a 5.9: `laboratorium-5-pierwsza-piosenka`.

- [ ] **Krok 1:** `cp -R kurs archiwum/kurs-v2`, potem `diff -rq kurs archiwum/kurs-v2` → brak różnic.
- [ ] **Krok 2: napisz test** `narzedzia/testy/test_mapa.py`:
  - `test_kazdy_id_v2_ma_odsylacz`: zbiór kluczy `odsylacze` = 100 identyfikatorów lekcji z `archiwum/kurs-v2/struktura-kursu.yaml`,
  - `test_cele_odsylaczy_istnieja`: każda wartość w `odsylacze` jest jakimś `v3`,
  - `test_licznosc_modulow`: liczby lekcji v3 w modułach 0–11 = `[1,7,10,9,6,9,4,7,4,11,9,22]`,
  - `test_baza_unikalna`: żadne `baza` się nie powtarza,
  - `test_praca_dozwolona`: `praca` ∈ {N, P, S, A, L, L/N}.
- [ ] **Krok 3:** `python3 -m unittest narzedzia.testy.test_mapa -v` → FAIL (brak pliku mapy).
- [ ] **Krok 4:** napisz `narzedzia/mapa-v2-v3.yaml`. Tytuły robocze, `zrodla` i `praca` przepisz z tabel spec. §4.
- [ ] **Krok 5:** `python3 -m unittest narzedzia.testy.test_mapa -v` → PASS.

### Zadanie 2: Skrypt renumeracji

**Pliki:**
- Utwórz: `narzedzia/renumeruj_v3.py`
- Utwórz: `narzedzia/testy/test_renumeracja.py`

**Interfejsy:**
- Korzysta z: `narzedzia/mapa-v2-v3.yaml` (zadanie 1).
- Produkuje:
  - `wczytaj_mape(sciezka: str) -> dict`
  - `przepisz_odsylacze(tekst: str, odsylacze: dict[str, str]) -> tuple[str, list[str]]`: zwraca nowy tekst i listę ostrzeżeń.
  - `przepisz_frontmatter(fm: dict, lekcja: dict, kolejnosc: list[str], odsylacze: dict) -> dict`
  - `zastosuj(root: str, mapa: dict, wykonaj: bool) -> list[str]`: zwraca raport; przy `wykonaj=False` niczego nie zapisuje.
  - CLI: `python3 narzedzia/renumeruj_v3.py` (podgląd) lub `--wykonaj`.

**Reguły (algorytm, którego testy nie wymuszają w pełni):**
- Przepisywane są **wszystkie** tokeny `\b\d{1,2}\.\d{1,2}\b`, które są kluczami `odsylacze`, poza blokami ` ``` ` i adresami URL. Uzasadnienie: polski tekst ma przecinek dziesiętny, więc „X.Y” to prawie zawsze numer lekcji.
- Do raportu „do przejrzenia” trafia każdy token, który nie stoi po „lekcj…”, „(”, „|” ani po przyimku (w, we, do, z, ze, od, po).
- Przepisywanie jest **dwufazowe**: najpierw `⟦v2:X.Y⟧`, potem numer v3, żeby uniknąć kolizji łańcuchowych (5.1→2.2 i 2.2→4.2).
- Zakres `A–B` lub `A-B`: gdy po zamianie końce nie są kolejnymi lekcjami tego samego modułu v3 albo zakres był nieciągły, zostaje oryginał i pojawia się ostrzeżenie `ZAKRES`.
- Każde „moduł/modułu/module/modułach N” trafia do ostrzeżeń `MODUL` (bez zmian; ręczny przegląd).
- Frontmatter:
  - `id`, `modul`, `modul_tytul` z mapy,
  - `wymaga` przez `odsylacze`, bez duplikatów i bez własnego id,
  - `poprzednia`/`nastepna` z kolejności v3,
  - pliki: `kurs/lekcje/<folder>/<X-Y>-<slug>.md`.
- Zakres plików: `kurs/lekcje`, `kurs/poboczne`, `kurs/dodatki`, `kurs/patenty-songwriterskie-spec.md`.
- Lekcje nowe (`baza: null`) dostają szkielet: frontmatter i nagłówek `# Tytuł` z komentarzem `<!-- DO NAPISANIA: przebudowa v3 -->`.

- [ ] **Krok 1: napisz testy** w `test_renumeracja.py`:
  - `test_prosty`: `"(lekcja 5.1)"` → `"(lekcja 2.2)"`,
  - `test_kolizja_lancuchowa`: `"5.1 i 2.2"` → `"2.2 i 4.2"`,
  - `test_nawias`: `"(6.9)"` → `"(7.2)"`,
  - `test_zakres_ciagly`: `"lekcje 4.1–4.6"` → `"lekcje 3.1–3.6"`,
  - `test_zakres_nieciagly_ostrzega`: `"lekcje 6.1–6.3"` zostaje bez zmian, a ostrzeżenia zawierają `"ZAKRES"`,
  - `test_blok_kodu_nietkniety`: tekst ` ```tab\n5.1\n``` ` się nie zmienia,
  - `test_modul_ostrzega`: `"w module 6"` daje ostrzeżenie `"MODUL"`,
  - `test_frontmatter`: v2 5.1 → `id "2.2"`, `modul 2`, `poprzednia "2.1"`, `nastepna "2.3"`, `wymaga` bez numerów v2,
  - `test_dry_run_nic_nie_zapisuje`: `zastosuj(tmp, mapa, wykonaj=False)` na kopii w `tempfile.TemporaryDirectory()` nie zmienia sumy kontrolnej plików.
- [ ] **Krok 2:** `python3 -m unittest narzedzia.testy.test_renumeracja -v` → FAIL.
- [ ] **Krok 3:** zaimplementuj `narzedzia/renumeruj_v3.py`.
- [ ] **Krok 4:** testy → PASS.

### Zadanie 3: Audyt v3

**Pliki:**
- Utwórz: `narzedzia/audyt_v3.py`
- Utwórz: `narzedzia/testy/test_audyt.py`
- Utwórz: `narzedzia/testy/dane/mini-kurs/` (fikstura: mały YAML i 4–5 lekcji)

**Interfejsy:**
- Produkuje:
  - `audytuj(root: str, lekcje: set[str] | None = None) -> list[Problem]`, gdzie `Problem = namedtuple("Problem", "poziom kod plik linia opis")`, `poziom` ∈ {`BLAD`, `UWAGA`},
  - CLI: `python3 narzedzia/audyt_v3.py [--lekcje 2.1-2.5,3.1]`. Zakres „A-B” obejmuje wszystkie lekcje między A i B włącznie w kolejności YAML, także przez granice modułów (np. `0.1-8.3`). Wypisuje problemy pogrupowane po plikach. Kod wyjścia 1, gdy jest choć jeden `BLAD`.
- Sprawdzenia (kod → poziom):
  - `STRUKTURA` (BLAD): każda lekcja YAML ma plik w folderze swojego modułu; zgadzają się `id`, `typ`, `wprowadza` i `wymaga`.
  - `NAWIGACJA` (BLAD): `poprzednia` i `nastepna` zgodne z kolejnością YAML.
  - `WYMAGA` (BLAD): `wymaga` wskazuje tylko lekcje wcześniejsze lub kody kursów pobocznych.
  - `ODSYLACZ_NAPRZOD` (BLAD): numer późniejszej lekcji w treści, chyba że w 80 znakach przed nim stoi jedno ze słów: więcej, dokładniej, szerzej, wrócimy, poznasz, zajmiemy, fachowo, zapowiedź, w dalszej, później, nazwiemy, omówimy, przyjrzymy, nauczysz.
  - `POJECIE_DUBEL` (BLAD): pojęcie w `wprowadza` więcej niż jednej lekcji.
  - `POJECIE_ODSYLACZ` (UWAGA): wzorzec „<pojęcie z rejestru> (lekcja X.Y)” lub „<pojęcie> (X.Y)”, gdzie X.Y ≠ lekcja, która to pojęcie wprowadza.
  - `POJECIE_PRZED` (UWAGA): pojęcie wprowadzane w lekcji późniejszej pojawia się w treści wcześniejszej lekcji poza kontekstem zapowiedzi. Tylko pojęcia z modułów 1–8 dłuższe niż 5 znaków, z listą wykluczeń (akord, dźwięk, tonika, gama, skala, rytm, melodia, harmonia, interwał).
  - `SEKCJE` (BLAD):
    - lekcja: `> [!cel]`, „## Ćwiczenia”, „## Podsumowanie”, „## Sprawdź się”, „## Nowe pojęcia”, „## Co dalej?”, a od 1.2 także „## Krótkie przypomnienie”,
    - laboratorium: `> [!cel]`, „## Analiza…”, „## Zadania problemowe”, „## Wyzwanie na gryfie”, „## Mini-kompozycja…”, „## Test przekrojowy”, „## Podsumowanie…”, „## Co dalej?” oraz co najmniej 2 bloki `grafika`.
  - `LAB_V3` (BLAD): „## Warsztat: piosenka z szuflady” w laboratoriach 1.7–10.9; „## Patenty, których już możesz użyć” w laboratoriach 2.10–8.4.
  - `MAPA_RAMKA` (BLAD): brak `> [!mapa]` w lekcji 3.6–10.9 spoza modułu 4.
  - `PENTATONIKA` (UWAGA): „pentatonik” przed 8.1 poza kontekstem zapowiedzi.
  - `AI` (BLAD): w lekcjach i dodatkach słowa „sztuczna inteligencja”, „AI”, „Claude”, „model językowy”, „ChatGPT”.
  - `LINK_MD` (BLAD): link `](…​.md)` do nieistniejącego pliku.
  - `SZKIELET` (BLAD): komentarz `<!-- DO NAPISANIA` w pliku.
  - `Z6` (UWAGA): wiersz Z6, którego termin PL pasuje do pojęcia z rejestru, a numer lekcji ≠ lekcja wprowadzająca.

- [ ] **Krok 1: napisz testy** na fiksturze `mini-kurs`. Każdy test buduje przypadek, a potem sprawdza, że `kod` jest (albo go nie ma) w wyniku `audytuj`:
  - `test_odsylacz_naprzod_blad`: lekcja 2.2 z „(lekcja 3.1)” → jest `ODSYLACZ_NAPRZOD`,
  - `test_zapowiedz_dozwolona`: „(więcej w lekcji 3.1)” → brak problemu,
  - `test_pojecie_odsylacz_niezgodny`: „dźwięk docelowy (lekcja 8.3)”, gdy wprowadza go 5.6 → `POJECIE_ODSYLACZ`,
  - `test_pojecie_przed_wprowadzeniem`: „stopień skali” w 2.2, gdy wprowadza 3.1 → `POJECIE_PRZED`,
  - `test_lab_bez_warsztatu`: `typ: laboratorium` o id 3.9 bez sekcji warsztatu → `LAB_V3`,
  - `test_brak_ramki_mapa`: lekcja 3.6 bez `[!mapa]` → `MAPA_RAMKA`, a lekcja 4.2 bez ramki → brak problemu,
  - `test_ai`: słowo „ChatGPT” w lekcji → `AI`,
  - `test_z6_lekcja_pojecia`: wiersz `| dźwięk docelowy | target note | 8.3 |` → `Z6`,
  - `test_szkielet`: komentarz `<!-- DO NAPISANIA` → `SZKIELET`,
  - `test_kod_wyjscia`: CLI zwraca 1 przy BLAD i 0 przy samych UWAGA.
- [ ] **Krok 2:** testy → FAIL.
- [ ] **Krok 3:** zaimplementuj `narzedzia/audyt_v3.py`.
- [ ] **Krok 4:** testy → PASS.

### Zadanie 4: Pliki pochodne (kurs.json, drzewo, mapa ucznia)

**Pliki:**
- Utwórz: `narzedzia/generuj_pochodne.py`
- Utwórz: `narzedzia/testy/test_pochodne.py`
- Utwórz fikstury: `narzedzia/testy/dane/v2-struktura.yaml`, `v2-kurs.json`, `v2-drzewo.txt` (kopie z `archiwum/kurs-v2/`; drzewo = blok ` ```text ` z sekcji „## Drzewo kursu” w `mapa-kursu.md`)
- Zmień: `narzedzia/mapa-ucznia.szablon.html:285-286`

**Interfejsy:**
- Produkuje:
  - `generuj_kurs_json(dane: dict) -> str`: `json.dumps(dane, ensure_ascii=False, indent=2)` + `"\n"`,
  - `generuj_drzewo(dane: dict) -> str`,
  - `wstaw_drzewo(mapa_md: str, drzewo: str) -> str`: podmienia tylko blok ` ```text ` pod „## Drzewo kursu”,
  - CLI `python3 narzedzia/generuj_pochodne.py`: zapisuje `kurs/kurs.json`, drzewo w `kurs/mapa-kursu.md` i uruchamia `narzedzia/generuj-mape-ucznia.py`.
- Szablon mapy:
  - `const AXIS_MODULES = [3, 5, 7, 8, 9, 10];`
  - `const STORE_KEY = 'mapa-kursu-teoria-v3';`

- [ ] **Krok 1: napisz testy**:
  - `test_kurs_json_golden`: `generuj_kurs_json(yaml(v2-struktura))` == zawartość `v2-kurs.json`,
  - `test_drzewo_golden`: `generuj_drzewo(yaml(v2-struktura))` == `v2-drzewo.txt` (wcięcia, `◆` przy laboratoriach i kolumna `➜` muszą się zgadzać),
  - `test_wstaw_drzewo_nie_rusza_mermaid`: blok ` ```mermaid ` bez zmian,
  - `test_klucz_postepu_v3`: szablon zawiera `'mapa-kursu-teoria-v3'` i `AXIS_MODULES = [3, 5, 7, 8, 9, 10]`.
- [ ] **Krok 2:** testy → FAIL.
- [ ] **Krok 3:** zaimplementuj i zmień szablon.
- [ ] **Krok 4:** testy → PASS.

### Zadanie 5: Rejestr v3 w `struktura-kursu.yaml`

**Pliki:**
- Zmień: `kurs/struktura-kursu.yaml`
- Utwórz: `narzedzia/testy/test_struktura_v3.py`

**Interfejsy:**
- Korzysta z: mapy (zadanie 1) i audytu (zadanie 3).
- Produkuje: **kontrakt dla wszystkich agentów treści.** Rejestr `wprowadza` i `wymaga` v3 rozstrzyga, jakich pojęć wolno użyć w danej lekcji.

Zawartość pliku:
- `kurs`: `grupa_docelowa` i `podtytul` dosłownie ze spec. §2.
- `moduly`: 0–11, tytuły i cele według spec. §4.
- Lekcje: `id`, `slug`, `tytul` z mapy; `zakres` (lekcje A: z v2; N/P/S: napisane od nowa według kolumny „Uwagi” spec. §4); `wprowadza`, `wymaga`, `poboczne`, `typ`.
- Przeniesienia pojęć według spec. §4 i §5:
  - `interwał`, nazwy ogólne pryma…oktawa, `kwinta czysta`, `power chord` → 2.1,
  - `tercja wielka`, `tercja mała` → 2.2,
  - `songwriting`, `punkt wyjścia (zalążek piosenki)`, `notatnik pomysłów` → 0.1, oraz konwencje z v2 0.2,
  - `kapodaster` → 3.4,
  - `rytm harmoniczny` → 4.5,
  - `dźwięk docelowy` → 5.6,
  - `transpozycja` → 3.2,
  - pojęcia v2 1.1 (częstotliwość, głośność, barwa, czas trwania): zostają w 1.1, jeśli `grep` znajdzie ich użycie w lekcjach ≥ 1.2, a jeśli nie, wypadają,
  - `strojenie relatywne` wypada,
  - 11.1: `wprowadza: []`.
- `kursy_poboczne`:
  - A1 i B1: `wymaga: ["0.1"]`, `opcjonalna: true`,
  - B2: z `zakres` i `wprowadza` znika Nashville (przechodzi do 3.7),
  - C, D, E: `wymaga` przez `odsylacze`; D2 po 2.4, D3 po 2.10, D4 po 5.5, D6 po 9.x,
  - E1 i E3 polecane w 0.1 (`poboczne` lekcji 0.1).

- [ ] **Krok 1: napisz testy**:
  - `test_licznosc`: liczebność modułów = `[1,7,10,9,6,9,4,7,4,11,9,22]` (albo z 0.2, gdy wydzielona),
  - `test_przeniesione_pojecia`: słownik `{"dźwięk docelowy": "5.6", "kapodaster": "3.4", "rytm harmoniczny": "4.5", "songwriting": "0.1", "notatnik pomysłów": "0.1", "power chord": "2.1", "transpozycja": "3.2"}` zgodny z rejestrem,
  - `test_brak_strojenia`: „strojenie relatywne” nie ma w żadnym `wprowadza`,
  - `test_odbiorca`: `grupa_docelowa` dosłownie jak w spec. §2,
  - `test_audyt_yaml`: `audytuj` nie zgłasza `WYMAGA` ani `POJECIE_DUBEL`.
- [ ] **Krok 2:** testy → FAIL.
- [ ] **Krok 3:** przepisz YAML.
- [ ] **Krok 4:** testy → PASS. `python3 narzedzia/generuj_pochodne.py` kończy się bez błędu.

### Zadanie 6: Zastosowanie renumeracji i audyt bazowy

**Pliki:** cały `kurs/` (przenoszenie, frontmatter, odsyłacze).

- [ ] **Krok 1:** `python3 narzedzia/renumeruj_v3.py > "$SCRATCHPAD/renumeracja-podglad.txt"` (`$SCRATCHPAD` = katalog tymczasowy sesji). Przejrzyj ostrzeżenia `ZAKRES` i `MODUL` oraz listę „do przejrzenia”. Fałszywe trafienia (np. numer wersji programu) dopisz do wyjątków skryptu i dodaj test.
- [ ] **Krok 2:** `python3 narzedzia/renumeruj_v3.py --wykonaj`, potem `python3 narzedzia/generuj_pochodne.py`.
- [ ] **Krok 3:** `find kurs/lekcje -name "*.md" | wc -l` → 99 (laboratorium 5.9 i lekcje 2.1, 4.5 jako szkielety). Foldery v2 są puste i usunięte.
- [ ] **Krok 4:** `python3 narzedzia/audyt_v3.py > kurs/audyt-v3-bazowy.txt`. Oczekiwane: błędy `SZKIELET` (2.1, 4.5, 5.9), `ODSYLACZ_NAPRZOD` i `MAPA_RAMKA` w lekcjach P/S/A modułów 1–8, `LAB_V3` we wszystkich laboratoriach. Plik raportu jest wejściem dla agentów etapu B (każdy dostaje swój fragment). Ostrzeżenia `ZAKRES` i `MODUL` dołącz do tego pliku.
- [ ] **Krok 5 (punkt kontrolny):** `python3 -m unittest discover -s narzedzia/testy -v` → wszystkie PASS.

---

## Etap B: treść lekcji (Workflow 1, 9 agentów równolegle)

### Zadanie 7: Pisanie i adaptacja lekcji (bez laboratoriów)

**Wspólny brief każdego agenta.** Przeczytaj:
- spec. v3,
- przewodnik stylu,
- dokument v2 (§2–6),
- `kurs/struktura-kursu.yaml` (rejestr v3 = kontrakt),
- swój fragment `kurs/audyt-v3-bazowy.txt`.

Źródła v2 są w `archiwum/kurs-v2/` (pole `zrodla` w mapie).

Pracuj **tylko** na swoich plikach. Lekcje A: popraw problemy z audytu, „jak wiesz…”, przykłady pod nowego odbiorcę i ramki `[!mapa]` według spec. §8. Lekcje P/S/N: napisz według kolumny „Uwagi” spec. §4 i `zakres` z YAML. Zachowaj sekcje szablonu lekcji.

Zakończ, gdy `python3 narzedzia/audyt_v3.py --lekcje <twoje>` nie zgłasza żadnego `BLAD`, a każdą `UWAGA` sprawdziłeś (popraw ją albo uzasadnij w raporcie). Zwróć raport:
- co zmienione,
- jakie pojęcia użyte potocznie z zapowiedzią,
- jakie uwagi zostawione i dlaczego.

| Agent | Lekcje | Model |
|---|---|---|
| W1 | 0.1, 1.1–1.6 | Opus |
| W2 | 2.1–2.5 | Opus |
| W3 | 2.6–2.9 | Opus |
| W4 | 3.1–3.8 | Opus |
| W5 | 4.1–4.5 | Opus |
| W6 | 5.1–5.8 | Opus |
| W7 | 6.1–6.3, 7.1–7.6, 8.1–8.3 (same A) | Fable (zgodnie z wcześniejszym ustaleniem, że część pracy idzie na Fable) |
| W8 | moduły 9–11: 11.1 (P), 11.2, 11.3 i 11.6 (skróty ze spec. §4), poprawki z audytu w pozostałych lekcjach 9.x–11.x (bez laboratoriów) | Opus |
| W9 | `kurs/poboczne/**` (B2 bez Nashville, E2 skrócona, odsyłacze A–E), `kurs/dodatki/Z1–Z8` (odsyłacze, Z6 według rejestru, w Z8 „dostępny od lekcji X” wyliczone z pojęć patentu) | Fable |

- [ ] **Krok 1:** uruchom w tle `caffeinate -dims` i Workflow 1 (9 agentów, kroki według briefu).
- [ ] **Krok 2:** po zakończeniu `python3 narzedzia/audyt_v3.py --lekcje 0.1-8.3` → brak `BLAD` poza laboratoriami i `SZKIELET` 5.9.
- [ ] **Krok 3:** `python3 narzedzia/generuj_pochodne.py`, potem testy → PASS.

## Etap C: recenzja lekcji i laboratoria (Workflow 2: 4 recenzentów, Workflow 3: 8 agentów)

### Zadanie 8: Recenzja lekcji etapu B

Czterech świeżych recenzentów (Opus), każdy czyta swój zakres **po kolei, jak uczeń**:
- R1: 0.1–2.9,
- R2: 3.1–4.5,
- R3: 5.1–5.8 oraz 11.1 i 11.3,
- R4: 6.1–8.3 i próbka z poboczne/dodatki.

Lista kontrolna:
- anty-cele ze spec. §3,
- ciąg sensu (pojęcie bez wprowadzenia, zapowiedź zamiast odsyłacza wstecz),
- nowy odbiorca (bez instruktażu chwytów, ćwiczenia z barré i pozycji dozwolone),
- zgodność faktów z tabelą kanoniczną v2 §4,
- ramki `[!mapa]` prawdziwie łączą warstwy,
- przeniesione pojęcia mają odsyłacz do nowej lekcji (np. dźwięk docelowy → 5.6).

Recenzent **sam poprawia** usterki i zwraca listę zmian oraz spraw spornych.

- [ ] **Krok 1:** Workflow 2 (4 agentów).
- [ ] **Krok 2:** sprawy sporne rozstrzygam w sesji głównej. Jeśli któraś zmienia zakres kursu, pytam właściciela.
- [ ] **Krok 3:** audyt → brak `BLAD` w lekcjach 0.1–8.3.

### Zadanie 9: Laboratoria

Brief jak w zadaniu 7, a dodatkowo:
- format v2 §7,
- warsztat (tabela spec. §6),
- patenty (spec. §7: wybór z `kurs/patenty-songwriterskie-spec.md`, tylko z pojęciami wprowadzonymi do danego modułu, skrót + „pełna karta: lekcja 11.x”),
- test przekrojowy: ≥30% pytań z **wcześniejszych modułów v3**,
- przy zadaniach słuchowych polecenie odpowiedniej lekcji kursu D (spec. §5: D polecamy mocniej).

| Agent | Zakres | Model |
|---|---|---|
| L1 | 1.7, 2.10 | Opus |
| L2 | 3.9 (detektyw kroki 1–3, bez pentatoniki), 4.6 | Opus |
| L3 | 5.9: laboratorium i projekt pierwszej piosenki (wymagania minimalne ze spec. §6 jako lista kontrolna dla ucznia, detektyw na własnej piosence, `[!mapa]`) | Opus |
| L4 | 6.4, 7.7 | Opus |
| L5 | 8.4; sekcje „Warsztat” w 9.11, 10.9, 11.21; w 11.22 nawiązanie do piosenki z 5.9 („druga, ambitniejsza piosenka”) | Opus |

Potem trzej recenzenci (Opus) z listą kontrolną zadania 8 i formatu v2 §7, którzy sami poprawiają usterki:
- RL1: L1 + L2,
- RL2: L3 + L4,
- RL3: L5.

- [ ] **Krok 1:** Workflow 3: pipeline, w którym każda para laboratoriów trafia do recenzenta zaraz po napisaniu.
- [ ] **Krok 2:** audyt całego kursu → brak `BLAD`. Każda `UWAGA` ma wyjaśnienie w raportach agentów.

## Etap D: dokumenty (sesja główna)

### Zadanie 10: Dokumenty projektu

**Pliki:**
- `kurs/przewodnik-stylu.md`:
  - §1 odbiorca ze spec. §2,
  - nagłówek wskazujący spec. v3 jako nadrzędną,
  - §2 przykład numeracji 0.1 … 11.22,
  - §3 „lekcja 1.5” → 1.4,
  - „Słowo tryb”: moduły 1–8 i od 9.1,
  - ścieżki plików w §5,
- `kurs/przebudowa-v2-mapa-tonacji.md`: notka na górze, że numeracja jest historyczna (v2), z odsyłaczem do `narzedzia/mapa-v2-v3.yaml` i spec. v3 §8,
- `kurs/mapa-kursu.md`:
  - wstęp,
  - diagram mermaid (12 modułów; A i B jako opcjonalne do M0; C do M3; D do M2, M5 i M9; E do M0 i M11),
  - kamienie milowe ze spec. §9,
  - drzewo z generatora,
- `README.md`: odbiorca, struktura katalogów (nowe narzędzia, `archiwum/kurs-v2/`, `podglad/` jako generowany), założenia dydaktyczne,
- `kurs/RAPORT-REDAKCYJNY.md`: sekcja „Przebudowa v3” (co zrobiono, uwagi z audytu, co zweryfikować),
- usuń `kurs/audyt-v3-bazowy.txt` po wpisaniu wniosków do raportu.

- [ ] **Krok 1:** przeredaguj dokumenty.
- [ ] **Krok 2:** `python3 narzedzia/generuj_pochodne.py`; `grep -n "1\.5\|moduły 1–7\|8\.1" kurs/przewodnik-stylu.md` → brak nieaktualnych odwołań.
- [ ] **Krok 3:** `python3 -m unittest discover -s narzedzia/testy -v` → PASS. `python3 narzedzia/audyt_v3.py` → kod 0.

## Etap E: podgląd HTML (sesja główna)

### Zadanie 11: Generator podglądu

**Pliki:**
- Utwórz: `narzedzia/generuj_podglad.py`
- Utwórz: `narzedzia/testy/test_podglad.py`
- Wynik: `podglad/` (generowany, nie edytować ręcznie)

**Interfejsy:**
- Produkuje:
  - `zbierz_strony(kurs_dir: str) -> list[dict]`: pola `id`, `tytul`, `md`, `html`, `poprzednia`, `nastepna`; lekcje, kursy poboczne i dodatki,
  - `przepisz_linki_md(tekst: str) -> str`: `](x.md)` → `](x.html)`, `](x.md#k)` → `](x.html#k)`,
  - `renderuj_strone(strona: dict, tresc_md: str, indeks: dict) -> str`,
  - `kopiuj_mape(mapa_html: str) -> str`: w `DATA` pola `"plik"` kończą się `.html`,
  - CLI: `python3 narzedzia/generuj_podglad.py` → `podglad/index.html` (mapa) i `podglad/<ta sama ścieżka względna co w kurs/>.html`.
- Strona lekcji:
  - źródło Markdown bez frontmattera osadzone jako JSON w `<script>` (`</` → `<\/`),
  - renderowanie po stronie przeglądarki: `https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js` i `https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js`,
  - po renderowaniu blockquote zaczynające się od `[!typ]` dostają klasę `callout callout-typ` i nagłówek z resztą pierwszej linii,
  - kolory ramek: cel, analogia, pojecie, gitara, uwaga, ciekawostka, mapa, patent,
  - bloki `grafika` i `audio` → ramka „Grafika do przygotowania: <tytul>” / „Przykład dźwiękowy” z treścią w `<details>`,
  - `tab` i `text` → `<pre>` o stałej szerokości,
  - `mermaid` → diagram,
  - nawigacja góra i dół: ← poprzednia · mapa kursu · następna →,
  - motyw jasny i ciemny (`prefers-color-scheme`), szerokość tekstu ok. 72ch, czytelne na telefonie.

- [ ] **Krok 1: napisz testy**:
  - `test_linki_md`: `"[x](../a/b.md#k)"` → `"[x](../a/b.html#k)"`,
  - `test_escape_script`: treść z `</script>` daje stronę, w której ciąg `</script>` występuje tylko jako znacznik zamykający,
  - `test_nawigacja`: strona 2.2 ma linki do `2-1-…html` i `2-3-…html` (fikstura `mini-kurs`),
  - `test_mapa_linkuje_html`: `kopiuj_mape` → żadne `"plik"` nie kończy się `.md`.
- [ ] **Krok 2:** testy → FAIL. **Krok 3:** zaimplementuj. **Krok 4:** testy → PASS.
- [ ] **Krok 5:** `python3 narzedzia/generuj_podglad.py`, potem `open podglad/index.html`. Przez Playwright otwórz mapę, kliknij „Otwórz lekcję” przy 2.2 i 5.9 i zrób zrzuty. Oczekiwane: kolorowe ramki, tabulatura monospace, miejsca na grafiki, działająca nawigacja, brak surowego Markdown.

## Etap F: zamknięcie

### Zadanie 12: Recenzja końcowa i odbiór

- [ ] **Krok 1:** `python3 -m unittest discover -s narzedzia/testy -v` → PASS. `python3 narzedzia/audyt_v3.py` → kod 0. `diff` liczby plików `kurs/lekcje` = liczba lekcji YAML.
- [ ] **Krok 2:** jeden świeży recenzent (Opus) czyta spec. v3 i sprawdza pokrycie: każda pozycja sekcji 4–9 spec. ma odpowiednik w kursie. Zwraca braki, które uzupełniam.
- [ ] **Krok 3:** aktualizacja pamięci projektu (stan: v3 gotowa, jak wznowić) i raport dla właściciela: liczby, co zmienione, otwarte sprawy z `RAPORT-REDAKCYJNY.md`, ścieżka do podglądu.
