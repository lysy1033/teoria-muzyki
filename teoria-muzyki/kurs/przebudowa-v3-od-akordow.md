# Przebudowa v3: „Od akordów, które grasz”

Status: **projekt do zatwierdzenia** (2026-11-30). Po zatwierdzeniu ten dokument jest nadrzędny wobec `przewodnik-stylu.md` i `przebudowa-v2-mapa-tonacji.md` wszędzie tam, gdzie się z nimi różni. Fakty kanoniczne v2 (tabela mapy tonacji C-dur, algorytm detektywa, polityka pentatoniki, format laboratoriów) **obowiązują dalej**. Zmienia się kolejność, punkt wyjścia i numeracja.

---

## 1. Dlaczego (intencja właściciela kursu)

Zmieniło się założenie o odbiorcy. Kurs **nie jest dla zupełnie zielonych gitarzystów**. Jest dla kogoś, kto:

- gra: zna podstawowe akordy, gra piosenki i to mu wychodzi,
- **kompletnie nie rozumie teorii**,
- **niczego nie potrafi skomponować celowo**, a jeśli coś mu wyjdzie, to przypadkiem.

Konsekwencje dla kursu v2:

1. Część materiału uczy gry na gitarze (budowa gitary, strojenie), a nie teorii. To zbędne.
2. Komponowanie zaczyna się dopiero w module 10, czyli po ok. 95 lekcjach i ok. 275 tys. słów teorii. W modułach 1–9 zadania „napisz własne…” są rzadkie. Dla kogoś, kto przyszedł pisać piosenki, to największy problem.
3. Teoria nadal startuje od zera. Gitarzysta zna jednak chwyty, więc **punktem wyjścia teorii mogą być akordy, które już gra**, a nie abstrakcyjny dźwięk.

Właściciel wybrał wariant głęboki: **przebudowę kolejności modułów 1–8** (szczegóły w sekcji 4).

## 2. Odbiorca (nowy tekst do przewodnika stylu §1, YAML i README)

**Zakładamy**, że uczeń:
- płynnie gra akordy otwarte (C, A, G, E, D, Am, Em, Dm, typowe septymowe i sus),
- gra barré F i Bm, choć z wysiłkiem,
- gra power chordy,
- bije rytm na wyczucie,
- umie nastroić gitarę.

**Nie zakładamy**, że uczeń:
- umie czytać tabulaturę lub diagramy akordowe (kursy A i B1 zostają jako **opcjonalne** kursy poboczne),
- zna nazwy dźwięków na gryfie,
- czyta nuty,
- zna jakąkolwiek teorię.

Nowe brzmienie pól:
- `grupa_docelowa`: „Gitarzyści, którzy już grają (akordy, piosenki), ale nie rozumieją teorii i nie potrafią komponować celowo”.
- `podtytul`: „Od akordów, które już grasz, do piosenek, które piszesz świadomie”.

Ton i schemat wprowadzania pojęć (intuicja → definicja → przykład na gitarze → termin angielski) **bez zmian**. Teorii nie skracamy pod hasłem „przecież to grasz”. Skracamy tylko instruktaż gitarowy. W ćwiczeniach można wymagać barré, przesuwania kształtów i gry w pozycjach.

## 3. Cele, nie-cele, anty-cele

**Cele**
- Nowa kolejność modułów 0–8 (sekcja 4) z zachowanym ciągiem sensu.
- Pierwsza świadomie napisana piosenka w lekcji **5.9**, czyli 42. lekcji ścieżki głównej (teraz ok. 95.).
- Projekt przewodni „piosenka z szuflady” prowadzony przez cały kurs (sekcja 6).
- Warsztat kompozytorski i krótkie patenty w każdym laboratorium (sekcje 6–7).
- Oś „mapa tonacji” zachowana, tylko rozłożona na nowe moduły (sekcja 8).

**Nie-cele**
- Zmiana treści merytorycznej modułów tryby / harmonia modalna / songwriting (v2: 8–10, v3: 9–11). Wyjątki: renumeracja, warsztat w laboratoriach, przeniesienia z sekcji 5 oraz przeramowanie 11.1 i skrócenie 11.3 (sekcja 4, moduły 9–11).
- Zmiana terminologii (przewodnik §3) i polityki pentatoniki.
- Nowe kursy poboczne, grafiki, audio.

**Anty-cele** (porażka, nawet jeśli technicznie wszystko się zgadza)
- Kurs uczy chwytania akordów albo budowy gitary.
- Teoria podana „na skróty”, bo „gracz i tak to zna”.
- Materiał v2 znika bez śladu. Wszystko, co wypada, ma wpis w sekcji 5.
- Odsyłacz „jak w lekcji X” wskazuje lekcję, która w nowej kolejności jest **później**.
- Pierwsza piosenka jest formalnością, a nie pełnym projektem.
- Laboratoria są łatwiejsze niż w v2.

## 4. Nowa struktura modułów 0–8

**Rodzaje pracy:**
- **N**: nowa lekcja.
- **P**: przerobiona. Nowy punkt wyjścia (akordy i piosenki ucznia), treść v2 jako materiał.
- **S**: scalona z kilku lekcji v2.
- **A**: adaptacja. Treść zostaje, poprawiamy odsyłacze, „jak wiesz…”, przykłady, ramki `[!mapa]` i założenia o poziomie gry.
- **L**: laboratorium do przepisania. Nowy zakres „wcześniejszych modułów” w teście przekrojowym, nowe zadania, warsztat, patenty.

### Moduł 0. Start

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 0.1 | Co już umiesz, czego ci brakuje | 0.1, 0.2, rdzeń 10.1, polecenie E3 | P | Nowy odbiorca. Autodiagnoza: lista „zakładamy”, przy brakach odesłanie do A, B1, E1. Start projektu „piosenka z szuflady” (sekcja 6). Z v2 10.1 przechodzą „Sześć drzwi do tej samej piosenki” i „Notatnik pomysłów” (z nagrywaniem telefonem). Mapa 12 modułów (0–11). Ramka „Konwencje kursu” zastępuje 0.2: numeracja strun i palców, próg, struna pusta, siodełko, pozycja na gryfie. `wprowadza`: pojęcia z v2 0.1 i 0.2 oraz **songwriting, punkt wyjścia (zalążek piosenki), notatnik pomysłów** (przeniesione z v2 10.1). Jeśli lekcja robi się za długa, wykonawca może wydzielić 0.2 „Twoja piosenka z szuflady” (wtedy liczba lekcji rośnie o 1). |

### Moduł 1. Dźwięki i gryf

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 1.1 | Alfabet muzyczny i oktawa | 1.2 + skrót 1.1 | S | Z 1.1 zostaje wysokość dźwięku i „krótsza struna = wyższy dźwięk”, alikwoty jako ciekawostka przy flażolecie. Pojęcia częstotliwość, głośność, barwa, czas trwania: przed usunięciem z rejestru sprawdzić `grep`, czy są używane później. Jeśli tak, zostają jako krótki akapit. |
| 1.2 | Półton i cały ton | 1.3 | A | |
| 1.3 | Krzyżyki, bemole i 12 dźwięków | 1.4 | A | |
| 1.4 | Polski zapis: H, B, cis i es | 1.5 | A | |
| 1.5 | Struny E i A: nazwij swój akord barré | 1.6 | P | Punkt wyjścia: pryma na strunie 6. lub 5. nadaje nazwę chwytowi barré lub power chordowi, który uczeń zna. „Barré” i „power chord” na razie potocznie, z odsyłaczem do 2.6 i 2.1. |
| 1.6 | Oktawy na gryfie | 1.7 bez strojenia | A | Strojenie relatywne wypada z rejestru (krótka wzmianka w E2). |
| 1.7 | Laboratorium 1 | 1.8 | L | |

### Moduł 2. Akordy, które znasz, od środka

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 2.1 | Power chord: kwinta, pierwszy interwał | fragmenty 3.1, power chord z 5.4 | N | `wprowadza`: interwał, interwał melodyczny i harmoniczny, nazwy ogólne pryma…oktawa (liczenie liter), kwinta czysta, power chord. |
| 2.2 | E kontra Em: tercja wielka i mała, trójdźwięk | 5.1 + reszta 3.1 | P | **Trójdźwięk budujemy z interwałów (tercja na tercji), nie ze stopni gamy**, bo gama pojawia się dopiero w 3.1. `wprowadza` jak v2 5.1 + tercja wielka i mała. |
| 2.3 | Interwały: pełna lista i jakości | 3.2 | A | Przykłady z akordów ucznia. Sus2/sus4 jako zapowiedź sekundy i kwarty. |
| 2.4 | Interwały na gryfie: kształty pod palcami | 3.3 | A | |
| 2.5 | Twoje akordy otwarte od środka | 5.3 | P | Start od chwytów, które uczeń zna. Voicing, dublowanie. |
| 2.6 | Barré: jeden chwyt, dwanaście akordów | 5.4 | P | Kształty E i A przesuwane po gryfie. Transpozycja potocznie („fachowo: lekcja 3.2”). |
| 2.7 | Zmniejszony, zwiększony, tryton; konsonans i dysonans | 5.2 + 3.4 | S | Interwały złożone (nona…) zostają tutaj, bo add9 w 2.9. Odwołania v2 3.4 do rytmu (2.x) przepisać. |
| 2.8 | Akordy septymowe: czterodźwięki | 5.7 | A | Start od E7, A7, D7, G7, Am7, Em7, Dm7, Cmaj7. |
| 2.9 | Akordy sus, add i sekstowe | 5.8 | A | Start od Dsus4, Asus2, Cadd9. |
| 2.10 | Laboratorium 2 | 3.5 + części 5.10 (trójdźwięki, septymy, sus) | L | |

W modułach 1–2 nie ma ramki `[!mapa]`. Istniejące ramki w lekcjach z v2 5.x usunąć albo przerobić na `[!gitara]` bez pojęć z modułu 3.

### Moduł 3. Tonacja: dlaczego te akordy do siebie pasują

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 3.1 | Od piosenki do siedmiu dźwięków: gama durowa | 4.1 + nowy wstęp | P | Start: zbierz dźwięki akordów G, C, D, Em → 7 dźwięków → ułóż od G → wzór C–C–P–C–C–C–P. To intuicyjny krok 1 detektywa. `wprowadza` jak v2 4.1. Pytanie modułu pada tu, pełna odpowiedź w 3.7. |
| 3.2 | Gama durowa na gryfie i transpozycja | 4.2 | A | |
| 3.3 | Tonacja i znaki przykluczowe | 4.3 | A | |
| 3.4 | Koło kwintowe i kapodaster | 4.4 + kapodaster z 10.7 | S | Kapodaster jako narzędzie transpozycji (np. tonacja pod głos). Pojęcie „kapodaster” przechodzi tutaj, a 11.6 (v2 10.7) zachowuje część aranżacyjną z odsyłaczem do 3.4. |
| 3.5 | Skala molowa naturalna, tonacje równoległe i jednoimienne | 4.5 | A | Przykłady Am–F–C–G, Em–C–G–D. |
| 3.6 | Tonacja na całym gryfie: pięć pozycji gamy | 4.6 | A | **Od tej lekcji obowiązuje ramka `[!mapa]`** (sekcja 8). |
| 3.7 | Akordy w tonacji, cyfry rzymskie i system Nashville | 6.1 + Nashville z B2 | S | Odpowiedź na pytanie modułu. Odsyłacz v2 do 5.5 (przewroty) zamienić na zapowiedź 6.1. |
| 3.8 | Akordy septymowe w tonacji: odcisk palca tonacji | 6.2 | A | |
| 3.9 | Laboratorium 3 | 4.8 | L | Detektyw kroki 1–3 (bez ustalania centrum). Zadania z pentatoniką wypadają (pentatonika jest w 8.1). |

### Moduł 4. Rytm i groove: to, co grasz na wyczucie

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 4.1 | Puls, tempo i metrum | 2.1 | A | Przykłady z bicia ucznia. |
| 4.2 | Wartości rytmiczne, kropka i łuk | 2.2 + część 2.3 | S | |
| 4.3 | Triola, swing, shuffle i metrum 6/8 | część 2.3 + część 2.4 | S | Ramka o polskim i angielskim rozumieniu metrum prostego i złożonego zostaje. |
| 4.4 | Synkopa, groove i wzorce bicia | reszta 2.4 | P | Rozpisać wzorce bicia, które uczeń już gra. |
| 4.5 | Rytm harmoniczny | sekcja z 10.3 | N | Pojęcie przechodzi z 11.2 (v2 10.3), tam zostaje odsyłacz. Ramka `[!mapa]` opcjonalna. |
| 4.6 | Laboratorium 4 | 2.5 | L | |

### Moduł 5. Pierwsza świadoma piosenka

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 5.1 | Funkcje dźwięków: stopnie stabilne i ciążące | 6.3 | A | Wzmianki o pentatonice → zapowiedź 8.1. |
| 5.2 | Funkcje akordów: tonika, subdominanta, dominanta | 6.4 | A | |
| 5.3 | Kadencje | 6.5 | A | |
| 5.4 | Progresje, które napisały tysiące piosenek | 6.6 | A | Wzmianki o pentatonice → zapowiedź 8.1. |
| 5.5 | Detektyw tonacji: tonacja i centrum z akordów | 6.7 | A | Kroki 1–4. |
| 5.6 | Dźwięki akordowe, nieakordowe i docelowe | 7.1 + pojęcie z 7.4 | S | Pojęcie **dźwięk docelowy** przechodzi tutaj z v2 7.4: dźwięk akordowy, do którego melodia zmierza na mocnej części taktu. 8.3 (v2 7.4) zachowuje „granie zmian” i używa tego pojęcia z przypomnieniem. Odsyłacz do rozszerzeń → „(więcej w 6.3)”. |
| 5.7 | Motyw, fraza i melodia do gotowych akordów | 7.2 + „Droga pierwsza” z 10.4 | S | Sekcja v2 10.4 „Droga pierwsza: melodia do gotowych akordów” przechodzi tutaj jako metoda dla projektu 5.9. Odsyłacz do v2 6.8 → zapowiedź 7.1. |
| 5.8 | Forma piosenki i kontrast | 10.2 | A | Odsyłacze v2: 10.1 → 0.1 lub 11.1, 7.3 → zapowiedź 8.2, 6.10 → zapowiedź 7.3. |
| 5.9 | Laboratorium 5 i projekt: pierwsza piosenka | N + części 6.14 | L/N | Wymagania w sekcji 6. Zawiera detektywa (na własnej piosence) i ramkę `[!mapa]`. |

### Moduł 6. Akordy na całym gryfie

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 6.1 | Przewroty i akordy z basem | 5.5 | A | |
| 6.2 | System CAGED: jeden akord, pięć miejsc | 5.6 | A | Stoi po 3.6 (pięć pozycji), więc odsyłacze v2 do 4.6 działają po renumeracji. |
| 6.3 | Rozszerzenia 9, 11, 13 i czytanie dowolnego symbolu | 5.9 | A | |
| 6.4 | Laboratorium 6 | części 5.10 (przewroty, CAGED, rozszerzenia) | L | |

### Moduł 7. Poza tonację

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 7.1 | Harmonia w tonacji molowej i skala harmoniczna | 6.8 | A | |
| 7.2 | Dominanty wtrącone | 6.9 | A | |
| 7.3 | Modulacja | 6.10 | A | |
| 7.4 | Prowadzenie głosów | 6.11 | A | |
| 7.5 | Akordy zapożyczone | 6.12 | A | |
| 7.6 | Analiza harmoniczna: pełny algorytm detektywa | 6.13 | A | |
| 7.7 | Laboratorium 7 | 6.14 | L | |

### Moduł 8. Melodia i improwizacja

| v3 | Tytuł roboczy | Źródło v2 | Praca | Uwagi |
|---|---|---|---|---|
| 8.1 | Pentatonika i skala bluesowa: szkielet gamy | 4.7 | A | Polityka pentatoniki z v2 §6 bez zmian. |
| 8.2 | Kontur, kulminacja i pytanie–odpowiedź | 7.3 | A | |
| 8.3 | Improwizacja nad akordami | 7.4 | A | |
| 8.4 | Laboratorium 8 | 7.5 | L | |

### Moduły 9–11: przenumerowanie

| v3 | v2 | Reguła |
|---|---|---|
| 9. Tryby | 8 | 8.n → 9.n (9.1–9.11) |
| 10. Harmonia modalna i wielka synteza | 9 | 9.n → 10.n (10.1–10.9) |
| 11. Songwriting i kompozycja | 10 | 10.1 → 11.1; 10.n → 11.(n−1) dla n ≥ 3 (10.2 przeszła do 5.8). Projekt końcowy: 11.22. |

Praca w modułach 9–11:
- renumeracja i poprawa odsyłaczy,
- **11.1 (v2 10.1) przeramowana (P):** v2 była pisana jako pierwszy kontakt z komponowaniem („W tym module zaczynamy…”). W v3 uczeń przychodzi po piosence z 5.9 i siedmiu warsztatach. Nowy tytuł roboczy: „Warsztat kompozytora: od pierwszej piosenki do własnej metody”. Zostają: „Teoria to przybornik”, „Ucz się od mistrzów”, nawyk i cele liczone w sztukach. „Sześć drzwi” i „Notatnik pomysłów” są tylko przypominane, z odsyłaczem do 0.1, bez ponownych definicji. `wprowadza: []`,
- **11.3 (v2 10.4) skrócona:** sekcja „Droga pierwsza” zamieniona na krótkie przypomnienie z odsyłaczem do 5.7. Hook, rejestr, kontrast rytmiczny i „Droga druga: akordy do gotowej melodii” zostają,
- sekcja warsztatowa w laboratoriach 9.11, 10.9 i 11.21 (v2 10.22),
- w 11.2 (v2 10.3) definicja rytmu harmonicznego zamieniona na odsyłacz do 4.5,
- w 11.6 (v2 10.7) część o kapodasterze jako transpozycji skrócona do odsyłacza do 3.4.

Projekt końcowy 11.22 staje się **drugą, ambitniejszą** piosenką plus utworem modalnym i nawiązuje do pierwszej z 5.9.

**Liczba lekcji głównych:** 1 + 7 + 10 + 9 + 6 + 9 + 4 + 7 + 4 + 11 + 9 + 22 = **99** (v2: 100).

### Korekty względem szkieletu zaakceptowanego w rozmowie

Test odsyłaczy (skrypt sprawdzający, czy odsyłacz po renumeracji nie wskaże lekcji późniejszej) wykazał konflikty. Dlatego, w porównaniu ze szkieletem pokazanym właścicielowi:

1. **Akordy septymowe (v2 5.7) oraz sus/add/sekstowe (5.8) przechodzą do modułu 2**, a septymowe w tonacji (6.2) do modułu 3. Lekcje o funkcjach, kadencjach i progresjach (6.3–6.6) opierają się na G7 i trytonie B–F. Gitarzysta i tak zna chwyty E7, A7, D7, G7, Dsus4 i Cadd9.
2. **Pięć pozycji gamy (v2 4.6) zostaje w module 3 (3.6), a nie w 8.** W v2 ok. 17 lekcji modułów 5–7 odwołuje się do niej w ramkach `[!mapa]` (oś na gryfie). Dzięki temu CAGED zostaje w module 6.
3. **Detektyw tonacji (v2 6.7) przechodzi z modułu 3 do 5 (5.5)**, bo korzysta z kadencji i progresji. W 3.1 jest tylko wersja intuicyjna.
4. **Prowadzenie głosów zostaje po modulacji (7.4)**, jak w v2.
5. **Kolejność w module 3 odpowiada v2 4.1–4.6**, bo każda z tych lekcji odwołuje się do poprzedniej.
6. **W module 5 melodia (5.6–5.7) stoi przed formą (5.8)**, bo forma odwołuje się do motywu.
7. **Moduł 8 nazywa się „Melodia i improwizacja”**: pięć pozycji z niego wyszło.

Po korektach zostają drobne konflikty (lista w sekcji 10). Wszystkie leżą w lekcjach typu P, S lub L, które i tak będą przepisywane.

## 5. Co wypada lub wychodzi ze ścieżki głównej

| Element v2 | Los w v3 |
|---|---|
| 0.2 Twoja gitara: mapa terenu | Ramka „Konwencje kursu” w 0.1 |
| 1.1 Czym jest dźwięk? | Skrót w 1.1 (sekcja 4) |
| Strojenie relatywne (1.7) | Usunięte z rejestru, wzmianka w E2 |
| Kurs A (A1–A3) | **Zostaje bez zmian treści** jako opcjonalny, polecany w autodiagnozie 0.1 |
| B1 Diagram akordowy | Zostaje jako opcjonalny, jak A |
| B2: system Nashville | Do 3.7. Reszta B2 (śpiewniki, rozpiski akordów) zostaje w B jako opcjonalna |
| E2 Narzędzia | Część o stroiku skrócona do akapitu. Metronom (pojęcie z 4.1), looper, backing tracki i burdon zostają |
| E3 Nagrywanie pomysłów | Polecany już w 0.1 (projekt „piosenka z szuflady”) |
| 10.1: „Sześć drzwi”, notatnik pomysłów i ich pojęcia | Do 0.1. 11.1 przeramowana (sekcja 4) |
| 10.2 Forma piosenki | Do 5.8 |
| 10.4: „Droga pierwsza: melodia do gotowych akordów” | Do 5.7 |
| Pojęcie „dźwięk docelowy” (7.4) | Do 5.6 |
| Rytm harmoniczny (10.3) | Do 4.5 |
| Kapodaster jako transpozycja (10.7) | Do 3.4 |

Kursy C (nuty) i D (słuch) zostają. Zmieniają się tylko pola `wymaga` (np. D2 po 2.4, D3 po 2.10, D4 po 5.5, D6 po modułach 9.x). Kurs D polecamy mocniej, w 0.1 i w laboratoriach, bo słuch to podstawa komponowania.

## 6. Projekt „piosenka z szuflady”

**Idea:** gitarzysta, który gra, prawie zawsze ma riffy, progresje albo fragmenty melodii, których nie umie dokończyć. Kurs prowadzi ten materiał przez wszystkie moduły.

**Start (0.1)**
- Uczeń nagrywa 1–3 swoje pomysły, z poleceniem E3. Mogą to być riff, progresja, fragment melodii lub tekstu.
- Zakłada **kartę piosenki**: tonacja, akordy, cyfry, forma, notatki. Uzupełnia ją z każdym modułem.
- Jeśli nie ma żadnego pomysłu, dostaje brief startowy: progresja z 4 akordów otwartych i jedno ograniczenie.

**W laboratoriach:** każde laboratorium od 1.7 do 10.9 dostaje sekcję **„Warsztat: piosenka z szuflady”**. Stoi po punkcie 5 formatu v2 („Mini-kompozycja z ograniczeniami”), który zostaje. Warsztat stosuje narzędzie modułu do projektu ucznia:

| Lab | Warsztat (kierunek) |
|---|---|
| 1.7 | Nazwij dźwięki i prymy akordów swojego pomysłu, przenieś riff w inne miejsce gryfu lub oktawę |
| 2.10 | Rozłóż swoje akordy na składniki. Podmień jeden akord na septymowy, sus lub add i opisz zmianę. Riff na jednym interwale |
| 3.9 | Ustal tonację, zapisz akordy cyframi i w systemie Nashville. Przetransponuj do tonacji pod swój głos (chwyty kontra kapodaster). Znajdź „odcisk palca” |
| 4.6 | Trzy wersje rytmiczne progresji. Zmiana rytmu harmonicznego w refrenie. Wersja w 6/8 |
| 5.9 | **Projekt: pierwsza piosenka** (niżej) |
| 6.4 | Przewroty i linia basu w swojej piosence, rozszerzenia, aranżacja w innej pozycji CAGED |
| 7.7 | Dominanta wtrącona, pożyczka, modulacja w ostatnim refrenie. Pełna analiza własnej piosenki detektywem |
| 8.4 | Intro lub solo melodyczne nad własną progresją. Poprawa melodii: kontur, kulminacja |
| 9.11, 10.9 | Wersja modalna fragmentu albo mostek w innym trybie |

**Projekt 5.9: pierwsza piosenka.** Wymagania minimalne:
- forma co najmniej zwrotka–refren, z kontrastem funkcyjnym (np. zwrotka krąży wokół T, refren otwiera S),
- świadome kadencje na końcach fraz,
- świadomy rytm harmoniczny,
- melodia (śpiewana albo grana) oparta na dźwiękach docelowych (5.6) i motywie, napisana metodą „melodia do gotowych akordów” (5.7); **tekst opcjonalny** (prozodia zostaje w 11.4),
- nagranie,
- krótkie pisemne uzasadnienie decyzji: tonacja, cyfry, funkcje, forma,
- detektyw na własnej piosence i ramka `[!mapa]`,
- pozostałe elementy formatu laboratorium v2 §7 (test przekrojowy, rozwiązania, samoocena).

## 7. Patenty wcześniej

- W laboratoriach od 2.10 do 8.4 jest sekcja **„Patenty, których już możesz użyć”**: 2–3 krótkie patenty.
- Wybór z `patenty-songwriterskie-spec.md`. Warunek: patent korzysta wyłącznie z pojęć wprowadzonych do danego modułu.
- Format skrócony: nazwa, jedno zdanie teorii, przykład, odsyłacz „pełna karta: lekcja 11.x”.
- Pełne karty zostają w module 11.
- Z8 (ściąga patentów): każdy patent dostaje informację „dostępny od lekcji X”, wyliczoną z pojęć, których wymaga.

## 8. Oś „mapa tonacji” w v3

- Ramka `[!mapa]` jest obowiązkowa w **każdej lekcji od 3.6 do 10.9**, z wyjątkiem modułu 4 (rytm), gdzie jest opcjonalna. Moduły 1–2 jej nie mają. Moduł 11 (songwriting) nie ma wymogu, tak jak moduł 10 w v2; istniejące ramki zostają.
- Detektyw tonacji rozwija się spiralnie, zamiast podziału z v2 §5:
  - 3.1: krok 1, intuicyjnie,
  - 3.8: krok 2 (odcisk palca),
  - 3.9: kroki 1–3,
  - 5.5: kroki 1–4,
  - 7.1: V w molu,
  - 7.2: wtrącenia,
  - 7.3: modulacja,
  - 7.5: zapożyczenia,
  - 7.6: pełny algorytm,
  - 10.3: centrum modalne.
- Laboratoria z obowiązkowym detektywem i `[!mapa]`: 5.9, 7.7, 8.4, 9.11, 10.9 (odpowiedniki v2 6.14–9.9). W 3.9 detektyw w wersji kroków 1–3.
- Przewodnik §3 („Słowo tryb”): zakres „moduły 1–7 / od 8.1” zmienia się na „moduły 1–8 / od 9.1”.

## 9. Zmiany w plikach poza lekcjami

- `struktura-kursu.yaml`: odbiorca, podtytuł, moduły, lekcje, `wprowadza`, `wymaga`, `poboczne`, kursy poboczne.
- `kurs.json`: regeneracja.
- `mapa-kursu.md`: drzewo, diagram mermaid, **kamienie milowe** (projekt niżej).
- `README.md`: założenia dydaktyczne, opis odbiorcy.
- `przewodnik-stylu.md` §1 (odbiorca), §2 (przykład numeracji), §3 („Słowo tryb”) i nagłówek, który wskaże ten dokument jako nadrzędny.
- `przebudowa-v2-mapa-tonacji.md`: notka na górze, że numeracja jest historyczna (v2) i obowiązuje mapa v2→v3.
- `patenty-songwriterskie-spec.md`, dodatki Z1–Z8 (szczególnie Z6 – słowniczek z numerami lekcji), kursy poboczne: odsyłacze.
- `narzedzia/mapa-ucznia.szablon.html`: `AXIS_MODULES = [6, 7, 8, 9]` → moduły osi v3 (3, 5, 7, 8, 9, 10). Potem regeneracja `mapa-ucznia.html`.
- `RAPORT-REDAKCYJNY.md`: sekcja o v3.
- **Podgląd HTML (życzenie właściciela).** Dziś „Otwórz lekcję” w mapie ucznia otwiera surowy plik `.md`. Nowe narzędzie `narzedzia/generuj-podglad.py` (bez zależności spoza biblioteki standardowej) tworzy katalog `podglad/`, w którym są:
  - kopia mapy ucznia linkująca do stron HTML,
  - strona HTML dla każdej lekcji, kursu pobocznego i dodatku.

  Każda strona renderuje:
  - ramki `[!typ]` jako kolorowe callouty,
  - bloki `tab` i `text` czcionką o stałej szerokości,
  - bloki `grafika` i `audio` jako opisane miejsca na materiał,
  - diagramy `mermaid`,
  - `<details>` z odpowiedziami,
  - nawigację poprzednia/następna/mapa.

  Linki `.md` w treści wskazują strony `.html`. Pliki źródłowe kursu się nie zmieniają. Podgląd generujemy na końcu przebudowy z wersji v3.

**Kamienie milowe v3 (projekt)**

| Po module | Uczeń potrafi |
|---|---|
| 1 | nazwać każdy dźwięk na strunach E i A i nazwać każdy swój akord barré po prymie |
| 2 | rozłożyć każdy znany chwyt na składniki i interwały, przesuwać kształty barré, czytać symbole 7, sus, add, 6 |
| 3 | wyjaśnić, dlaczego akordy piosenki do siebie pasują, ustalić tonację, zapisać ją cyframi i Nashville, przetransponować (także kapodasterem), grać tonację w pięciu pozycjach |
| 4 | nazwać i świadomie zmieniać rytm, groove i rytm harmoniczny własnej progresji |
| 5 | **napisać pierwszą piosenkę świadomie**: funkcje, kadencje, forma, melodia z dźwiękami docelowymi |
| 6 | grać i aranżować akordy na całym gryfie (przewroty, CAGED, rozszerzenia) |
| 7 | wyjść poza tonację: wtrącenia, zapożyczenia, modulacje, pełna analiza utworu |
| 8 | budować melodie i improwizować pod zmiany akordów |
| 9–11 | jak kamienie milowe v2 dla modułów 8–10 |

## 10. Renumeracja i kontrola jakości

- **Archiwum:** przed jakąkolwiek zmianą skopiować bieżący kurs do `archiwum/kurs-v2/` (jak v1).
- **Mapa v2→v3:** kompletna, maszynowo czytelna. Tabele z sekcji 4 jako plik danych, np. `narzedzia/mapa-v2-v3.yaml`.
- **Renumeracja dwufazowa** (najpierw tymczasowe znaczniki, potem nowe numery), żeby uniknąć kolizji (np. v2 5.1 → 2.2 przy v2 2.2 → 4.2). Zakres:
  - frontmatter: `id`, `modul`, `wymaga`, `poprzednia`, `nastepna`, `poboczne`,
  - nazwy plików i folderów `modul-NN-slug`,
  - odsyłacze w treści: „lekcja X.Y”, „(X.Y)”, zakresy „6.3–6.6”. W modułach v2 8–10, dodatkach i kursach pobocznych jest ich ok. 1760.
- **Odsyłacze do modułów** („w module 6”, ok. 130 wystąpień) wymagają **ręcznego przeglądu**, bo treść modułów v2 rozchodzi się po kilku modułach v3.
- **Znane konflikty po korektach** (lekcja v3 ← lekcja v2: odsyłacze, które wskażą naprzód). Lista **nie jest wyczerpująca**: recenzja znalazła kilka kolejnych przypadków. Obowiązuje audyt skryptem po renumeracji, a nie ta lista.
  - 2.2 ← 5.1: 4.1, 4.5, 4.6, 4.7, 3.2 (lekcja przepisywana od zera, P),
  - 2.5 ← 5.3: 5.2,
  - 2.6 ← 5.4: 4.2, 4.5, 4.6, 3.4,
  - 2.7 ← 3.4/5.2: 2.1, 2.2, 2.4, 4.1,
  - 2.8 ← 5.7 i 2.9 ← 5.8: 4.6, 5.5 (ramki `[!mapa]` do usunięcia),
  - 3.7 ← 6.1: 5.5,
  - 3.9 ← 4.8: 4.7, 2.1, 2.4,
  - 5.1 ← 6.3 i 5.4 ← 6.6: 4.7,
  - 5.6 ← 7.1: 5.9,
  - 5.7 ← 7.2: 6.8,
  - 5.8 ← 10.2: 10.1, 7.3, 6.10,
  - 6.4 ← 5.10: 4.7.
- **Audyt końcowy** (rozszerzenie audytu v2):
  - zero odsyłaczy wstecznych do lekcji późniejszych; dozwolone tylko zapowiedzi „(więcej w lekcji X.Y)”,
  - każde pojęcie użyte dopiero po lekcji, która je wprowadza (rejestr `wprowadza`),
  - komplet sekcji w lekcjach i laboratoriach (z warsztatem i patentami),
  - ramka `[!mapa]` w lekcjach 3.6–10.9 (bez modułu 4),
  - `poprzednia`/`nastepna` zgodne z YAML,
  - pentatonika tylko jako szkielet.
- Obowiązują dotychczasowe ustalenia: notacja B/Bb, grafiki jako specyfikacje (bloki `grafika`) plus ASCII, w treści dla ucznia bez wzmianek o AI, przykłady utworów z `research/02-przyklady-utworow.md` lub `research/03-zrodla-patentow.md`.

## 11. Rozważone podejścia

1. **Odchudzenie + warsztat (kolejność v2 bez zmian).** Usunięcie podstaw gitarowych, warsztat kompozytorski w każdym laboratorium, część songwritingu wcześniej.
   - Zalety: mały koszt i ryzyko, ciąg sensu prawie nietknięty.
   - Wady: teoria nadal startuje od abstrakcji, a nie od akordów ucznia; pierwsza piosenka później.
   - **Odrzucone przez właściciela.**
2. **Przebudowa „od akordów, które grasz” (ten dokument).** Interwały wyprowadzone z akordów, tonacja z pytania „dlaczego te akordy pasują”, pierwsza piosenka po module 5.
   - Zalety: punkt wyjścia zgodny z doświadczeniem ucznia, komponowanie od początku.
   - Wady: przepisanie lub adaptacja modułów 1–8 i renumeracja całego kursu.
   - **Wybrane przez właściciela.**

## 12. Pozostawione wykonawcy

- Ostateczne brzmienie tytułów (w tabelach są robocze) i slugów.
- Dokładny podział `wprowadza` w lekcjach scalonych, przy warunkach z sekcji 4 (np. trójdźwięk z interwałów w 2.2, kapodaster w 3.4, rytm harmoniczny w 4.5).
- Wybór konkretnych patentów do laboratoriów (sekcja 7) i przykładów utworów.
- Długość lekcji. Bez sztywnego limitu, zasada „treść decyduje”.
- Kolejność prac i podział na etapy.
