# Grafiki kursu: system, schematy danych, zasady rysowania

Każdy blok ` ```grafika ` w lekcji (`teoria-muzyki/kurs/**`) jest zamieniany na HTML przez `tools/grafiki.py`, wywoływany z `tools/build_course_data.py`. Kolejność źródeł:

1. **Plik `assets/grafiki/<id>.svg`.** Jeśli istnieje, zawsze wygrywa. Tak powstają grafiki pojęciowe (`schemat`, `infografika`, `ilustracja`) i wszystko, czego nie da się opisać danymi.
2. **Renderer danych wybrany po `typ`.** Działa dla `diagram-gryfu`, `diagram-akordu`, `klawiatura`, `kolo`, `pieciolinia` i `tabela-graficzna`, zasilany polem `dane` (schematy niżej).
3. **Karta „Grafika w przygotowaniu”** z ostrzeżeniem w buildzie. W gotowym kursie nie może jej być.

Nic nie jest zgadywane z tytułu ani z opisu. Pod grafiką wyświetla się `alt` (tekst dla ucznia), a nagłówek karty to `tytul`. `opis` jest briefem dla rysującego: uczeń go nie widzi.

## Narzędzia

```bash
python3 tools/sprawdz_grafiki.py                          # wszystkie: źródła, ostrzeżenia, reguły plików SVG
python3 tools/sprawdz_grafiki.py --lekcje 5.1,5.2 --render  # + pomiary w przeglądarce
python3 tools/sprawdz_grafiki.py --id g-5-4-01 --zrzuty /tmp/zrzuty   # + PNG: -jasny, -ciemny, -telefon
python3 tools/ustaw_dane_grafiki.py g-5-4-01 plik.yaml    # wstawia/podmienia pole dane (waliduje YAML)
python3 tools/build_course_data.py                        # przebudowa js/course-data.js
```

## Zasady wspólne

- **Wierność.** Rysujesz dokładnie to, co zamawia `opis`, w ciągu sensu lekcji. Nie dodajesz pojęć spoza lekcji. Fakty muzyczne sprawdzasz: nazwy dźwięków, progi, interwały, stopnie.
- **Bez śmieci.** Nie powtarzasz tytułu w grafice i nie wpisujesz długich zdań; grafika pokazuje strukturę, a zdania są w lekcji. Zakazane: emoji, napisy WERSALIKAMI, ozdobne tła, karty w kartach, stopki typu „szczegóły w treści lekcji”.
- **Kolory ról** (przewodnik stylu) wyłącznie wtedy, gdy kolor oznacza rolę dźwięku:

  | Rola | Klasa | Rola | Klasa |
  |---|---|---|---|
  | tonika / pryma | `r-tonika` | dźwięk charakterystyczny | `r-charakterystyczny` |
  | tercja | `r-tercja` | dźwięk prowadzący | `r-prowadzacy` |
  | kwinta | `r-kwinta` | dodany (2, 4, 6, 9, 11, 13, sus) | `r-dodany` |
  | septyma | `r-septyma` | nieakordowy / burdon / inne | `r-nieakordowy` / `r-burdon` / `r-inne` |
  | wyróżnienie bez znaczenia harmonicznego | `r-wyrozniony` | neutralne tło | `r-neutral` |

  Kolor oznaczający coś innego (tryby, piętra, pary, akordy w rytmie, kategorie) bierzesz z palety kategorii `k-1` … `k-8`: 1 niebieski, 2 fuksja, 3 bursztyn, 4 morski, 5 indygo, 6 malinowy, 7 limonka, 8 szary.
- **Stałe znaczenia kolorów kategorii** (w obrębie jednej dziedziny kolor znaczy zawsze to samo; dziedziny się nie mieszają w jednej grafice, a każdy kolor ma etykietę lub legendę):

  | Dziedzina | Przypisanie |
  |---|---|
  | Funkcje harmoniczne | T (tonika) `k-7` limonka, S (subdominanta) `k-2` fuksja, D (dominanta) `k-3` bursztyn. Celowo żaden nie przypomina toniki (czerwień), tercji (niebieski), kwinty (zieleń) ani septymy (fiolet). Stopnie „stabilne 1, 3, 5” mają kolor T, stopień 4 kolor S, stopień 7 kolor D. |
  | Części piosenki | zwrotka `k-1`, refren `k-6`, przedrefren `k-7`, bridge/solo `k-3`, intro/outro/breakdown `k-8`, tag `k-2` |
  | Rodziny trybów | durowe (lidyjski, joński, miksolidyjski) `k-3`, molowe (dorycki, eolski, frygijski) `k-5`, lokrycki `k-8` (stoi osobno, poza podziałem na durowe i molowe: na jego tonice akord zmniejszony; lekcje 9.4 i 9.9; etykieta np. „lokrycki”, „osobno”, „zmniejszony”) |
  | Pozycje gamy 1–5 | pozycja 1 `k-6`, 2 `k-2`, 3 `k-3`, 4 `k-7`, 5 `k-1` |
  | Akcent rytmiczny | `k-6` |
  | Jakość interwałów | czyste (1cz, 4cz, 5cz, 8cz) `k-7` pełny, wielkie (2W, 3W, 6W, 7W) `k-1` pełny (`g-box-r`, `g-fill-r`, `g-dot`), małe (2m, 3m, 6m, 7m) `k-1` jasny (`g-box-soft` z obwódką, łącznik `g-dash`), tryton (4zw, 5zmn) `k-3`. Wzór: `g-2-3-01`, `g-2-4-01`, `g-11-16-03`. Konsonans i dysonans to osobna dziedzina (`g-2-7-03`, `g-2-10-02`) |
- **Język.** Polski z pełnymi znakami, notacja międzynarodowa (B, Bb, C#), w grafikach dozwolone ♯ ♭. Bez półpauz i pauz (–, —): używaj „-”, „:” albo przecinka.
- **Specyfikacji nie przepisujesz**: `opis`, `tytul` i `alt` zostają, chyba że są merytorycznie błędne (wtedy popraw minimalnie i zgłoś).

## Pole `dane` dla typów ustrukturyzowanych

Wartości ról: nazwy z tabeli wyżej, stopnie („1”, „b3”, „5”, „b7”, „9”…, zamieniane na role) albo kategorie `k1`–`k8`. Każdy typ przyjmuje też `podpis` (krótki tekst pod grafiką, gdy specyfikacja go wymaga; wyświetla się także pod grafiką z pliku SVG, więc nie dubluj go w pliku) i `legenda`. Walidator zgłasza klucze spoza schematu, gdy grafika rysuje się z danych. Legenda jest tworzona automatycznie z użytych ról; podajesz `legenda: [{rola: k1, tekst: "..."}]`, gdy kolory mają własne znaczenie, albo `legenda: false`.

### `diagram-gryfu`

```yaml
dane:
  progi: [0, 12]            # zakres; 0 = z siodełkiem i kolumną pustych strun
  struny: [5]               # opcjonalnie: aktywne struny, reszta wyszarzona
  wyciszone: [6]            # opcjonalnie: × przy siodełku
  pokaz: etykieta           # co w kropce: etykieta | stopien | palec
  dzwieki:
    - {struna: 5, prog: 3, etykieta: "C", rola: tonika, stopien: "1", palec: 2}
    - {struna: 4, prog: 2, etykieta: "E", rola: tercja, obwodka: true}
    - {struna: 3, prog: 0, etykieta: "G", rola: struna-pusta}
    - {struna: 2, prog: 1, etykieta: "C", rola: usuniety}      # pusty, przerywany okrąg
  tlo: [{struna: 1, prog: 5}]          # blade kropki w tle (bez podpisów)
  zakresy: [{od: 5, do: 8, etykieta: "pozycja V", kategoria: k1}]   # podświetlony pas progów
  podpisy: [{prog: 5, tekst: "V poz."}]                             # tekst nad gryfem
  strzalki: [{od: [5, 3], do: [4, 2], etykieta: "3W", rola: tercja}]  # [struna, próg]
  panele:                   # kilka gryfów jeden pod drugim (te same lub własne dzwieki)
    - {tytul: "Dom: C (C-dur)", tonika: "C", rola_pozostalych: inne, stopnie: {C: "1", D: "2"}}
    - {tytul: "Dom: A (a-moll)", tonika: "A", dzwieki: [...]}
```

- `etykieta` ma najwyżej 3–4 znaki (nazwa dźwięku). Drugą informację (stopień, interwał) dajesz w `stopien`, wyświetlanym pod kropką.
- Struny: 1–6 albo litery `e B G D A E`.
- Gdy specyfikacja zamawia kilka małych gryfów obok siebie, użyj `panele` (renderer układa je pionowo, co jest lepsze na telefonie).
- Przykłady (z danych): `g-5-6-01`, `g-6-2-02`, `g-11-7-02`.

### `diagram-akordu`

```yaml
dane:
  separator: "→"            # opcjonalnie: znak między diagramami (np. prowadzenie głosów)
  etykiety: stopnie         # stopnie | palce | dzwieki (co w kropkach)
  akordy:
    - nazwa: "Am"
      opis: "kształt Am (mol)"            # krótki podtytuł pod nazwą
      chwyt: [x, 0, 2, 2, 1, 0]          # od struny 6 do 1; x = wyciszona, 0 = pusta (albo "x02210")
      role: [x, "1", "5", "1", "b3", "5"]
      palce: [x, 0, 2, 3, 1, 0]           # opcjonalnie
      dzwieki: [x, A, E, A, C, E]          # opcjonalnie: rząd nazw pod diagramem
      barre: {prog: 1, od: 6, do: 1}       # opcjonalnie
      prog_startowy: 5                    # opcjonalnie (domyślnie automatycznie)
      liczba_progow: 5                    # opcjonalnie (wyrównanie wysokości diagramów; też globalnie w dane)
      bez_siodelka: true                  # kształt ruchomy (bez siodełka)
      etykieta_progu: "n"                 # zamiast numeru progu
      podpis: "krótki tekst pod diagramem"
```

Przykład: `g-5-4-01`.

### `klawiatura`

```yaml
dane:
  od: C4
  do: C5
  podpisy: nazwy            # białe: nazwy | obie (międzynarodowa + polska) | brak
  podpisy_czarnych: brak    # brak | nazwy | obie | pl | obie_pl
  wyszarz_czarne: false
  klawisze: [{nuta: C4, rola: tonika, etykieta: "1"}, {nuta: "G#4", rola: charakterystyczny}]
  luki: [{od: E4, do: F4, etykieta: "P", rola: tonika, strona: gora}]   # strona: gora | dol
  panele: [{tytul: "a-moll harmoniczna", od: A3, do: A4, klawisze: [...]}]   # kilka klawiatur
```

W kursie v3 klawiatury są plikami SVG, np. `g-1-4-01`, `g-7-1-02`.

### `kolo`

```yaml
dane:
  pola: [C, {etykieta: "C♯/D♭", styl: ciemny}, {etykieta: E, rola: tercja, pod: "4", obwodka: true}]
        # od godziny 12 zgodnie z ruchem wskazówek; styl: jasny | ciemny | pusty
  wewnetrzne: [Am, Em, ...] # opcjonalny pierścień wewnętrzny (tyle samo pól)
  srodek: "12 dźwięków\n= oktawa"
  strzalki: [{od: 0, do: 4, etykieta: "4 półtony", rola: tercja, kierunek: cw}]   # indeksy pól
  kierunki: {cw: "w górę", ccw: "w dół"}
```

W kursie v3 koła są plikami SVG, np. `g-3-4-01`, `g-5-4-01`. Wycinek koła albo koło „rozprostowane w pas” rysujesz jako plik SVG.

### `pieciolinia`

```yaml
dane:
  uklad: pod                # kilka systemów: pod (jeden pod drugim) | obok
  systemy:
    - tytul: "..."          # opcjonalnie
      klucz: wiolinowy      # wiolinowy | wiolinowy8 (gitara) | basowy | brak
      wyroznij_8: true      # czerwona ósemka przy kluczu gitarowym
      znaki: "2#"           # znaki przykluczowe: "3b", "1#"…
      rola_znakow: k1       # kolor znaków przykluczowych (opcjonalnie)
      numeruj_znaki: true   # numery 1-7 pod znakami
      metrum: "4/4"
      bez_kresek: true      # ciąg nut bez kresek taktowych (np. skala, zestaw nut)
      wyroznij_linie: [2]   # podświetlone linie (1 = dolna); kolor: rola_linii
      numery_linii: true
      odstep: 50            # minimalny odstęp między zdarzeniami
      koniec: true          # kreska końcowa w ostatnim takcie
      tab: true             # tabulatura pod spodem (zdarzenia z polami struna/prog)
      podpis: "..."
      takty:
        - - {nuta: E4, wartosc: "1/4", etykieta: "E", etykieta2: "6. str.", rola: tonika, nad: "Am"}
          - {nuta: "F#4", wartosc: "1/8"}            # znak chromatyczny z nazwy; kasownik: znak: n
          - {akord: [C4, E4, G4], wartosc: "1"}      # współbrzmienie
          - {pauza: "1/4"}
          - {nuta: G4, wartosc: "1/4.", struna: 3, prog: 0}   # kropka = wartość z kropką
```

Wartości: `"1"`, `"1/2"`, `"1/4"`, `"1/8"`, `"1/16"` (z kropką: `"1/4."`). Ósemki i szesnastki w obrębie jednej ćwierćnuty łączą się belką automatycznie; `bez_belki: true` wyłącza belkę. Nuta zapisana jest wysokością zapisu (gitara: klucz `wiolinowy8`, zapis oktawę wyżej niż brzmienie). W kursie v3 pięciolinie są plikami SVG, np. `g-C1-01`, `g-C3-02`. Anatomię nuty, opisy strzałkami i schematy rytmiczne bez pięciolinii rysujesz jako pliki SVG.

### `tabela-graficzna` (HTML, nie SVG)

```yaml
dane:
  tabela:
    tytul: "..."            # opcjonalnie
    kolumny: ["dźwięk", "jako pryma", "jako tercja"]
    kolory_kolumn: [null, tonika, tercja]   # kolor nagłówków
    wypelnij_kolumny: true                  # jasny odcień koloru w całej kolumnie
    kolory_wierszy: [null, k1, null]        # opcjonalnie
    naglowek_wierszy: true                  # pierwsza kolumna jako nagłówek wiersza
    wiersze:
      - ["C", "C (I)", {t: "Am (vi)", rola: tercja}]
    uwaga: "Podpis pod tabelą"
  # albo kilka tabel: tabele: [{...}, {...}]
```

Komórka: tekst (`**pogrubienie**`, `\n` = nowa linia) albo `{t: tekst, rola: …, mono: true, kolumny: 2}`. Przykłady (z danych): `g-3-7-02`, `g-A2-01`. Jeśli „tabela” w specyfikacji jest w istocie diagramem (paski, karty, siatka rytmu), rysujesz plik SVG.

## Pliki SVG (`assets/grafiki/<id>.svg`)

Wzorce: `g-4-1-01` (oś pulsu), `g-4-5-01` (rytm harmoniczny).

**Technika:**
- Główny `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 W H">` bez `width`, `height`, `class`, `style`: builder dodaje je sam (wyświetla w skali 1,2).
- **Szerokość `W` od 360 do 440.** Przy 440 font 12 daje na telefonie ok. 8,6 px, czyli dolną granicę. Wysokość jest dowolna: układ pionowy, mobile-first.
- **Zero kolorów i fontów w atrybutach.** Tylko klasy z `css/style.css` (sekcja „GRAFIKI KURSU”). Nie ma tła całej grafiki: karta ma tło strony.
- Każdy `<text>` ma `font-size`: **minimum 12**, treść 13–15, etykiety główne 14–16, wyróżnienia do 18. Na telefonie grafika skaluje się do ~0,74.
- `id` (jeśli potrzebne) zaczynają się od id grafiki. Dozwolone elementy: `g path rect circle ellipse line polyline polygon text tspan defs use title desc clipPath symbol`. Bez `<image>`, `<style>`, `<script>`, `<foreignObject>`, markerów i filtrów: groty strzałek rysuj jako `<polygon>`.

**Klasy:**

| Cel | Klasy |
|---|---|
| tekst | `g-t` (zwykły), `g-t-m` (przygaszony), `g-t-b` / `g-t-sb` (pogrubienie), `g-t-mono`, `g-t-music` (Noto Music: 𝄞 ♩ ♪ 𝄽), `g-t-i` |
| tekst w kolorze roli/kategorii | `g-t-r` w grupie `<g class="r-…">` / `k-…`; biały tekst na wypełnieniu: `g-t-on` |
| linie | `g-line` (jasna), `g-line-s` (mocniejsza), `g-line-ink` (atrament), `g-line-r` (kolor roli), `g-line-accent`, `g-dash` (przerywana) |
| prostokąty / kształty | `g-box` (powierzchnia + obrys), `g-box-2` (ciemniejsza), `g-box-r` (pełny kolor roli), `g-box-soft` (jasny odcień roli + obrys w kolorze roli), `g-box-soft-n` (bez obrysu), `g-box-line-r` (powierzchnia + obrys roli), `g-paper` (tło strony, np. pod etykietą na linii) |
| wypełnienia | `g-fill-ink`, `g-fill-muted`, `g-fill-r`, `g-fill-ri`, `g-fill-line`, `g-fill-accent`, `g-none` |
| dźwięk-kropka | `g-dot` (kolor roli) + `g-dot-t` (tekst), `g-dot-ring` (pierścień toniki), `g-dot-hollow`, `g-dot-removed` |
| gryf / klawisze / nuty | `g-wood g-fret g-string g-nut g-inlay`, `g-key-w g-key-b g-key-t g-key-bt`, `g-staff g-head g-head-o g-stem g-beam` |

Kolor roli działa przez grupę: `<g class="r-tonika"><circle class="g-dot" .../><text class="g-dot-t" ...>C</text></g>`.

**Kompozycja:** jedna myśl na grafikę. Wyraźna hierarchia: najważniejsze elementy duże i kolorowe, reszta szara. Wyrównania do siatki, równe odstępy, minimum 8 jednostek marginesu przy krawędziach. Etykiety krótkie (do ~6 słów). Ikony (twarz, dłoń, stopa, telefon, słuchawki…) proste, liniowe (`g-line-ink`, grubość 1,8–2), bez wypełnionych płaszczyzn, a jeśli ich nie potrzeba, pomiń je. Do generowania współrzędnych możesz użyć skryptu w Pythonie z funkcjami `t()`, `arrow_head()`, `wrap()`, `text_width()` z `tools/grafiki.py`; w projekcie zostaje tylko wynikowy plik SVG.

**Kontrola:** po każdej grafice uruchom `sprawdz_grafiki.py --id <id> --render --zrzuty <katalog>` i obejrzyj trzy zrzuty. Grafika jest gotowa, gdy walidator nie zgłasza problemów, a na zrzutach nic nie nachodzi, nie jest ucięte i jest czytelne w obu motywach.
