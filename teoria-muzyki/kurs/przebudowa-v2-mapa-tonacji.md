# Przebudowa v2: oś „Mapa tonacji”

> **Uwaga (przebudowa v3, 2026-11-30):** numeracja lekcji w tym dokumencie jest **historyczna (v2)**. Fakty kanoniczne (tabela mapy tonacji, algorytm detektywa, polityka pentatoniki, format laboratoriów) obowiązują dalej. Aktualną numerację podaje `narzedzia/mapa-v2-v3.yaml` (sekcja `odsylacze`), a zasięg ramki `[!mapa]` i spiralę detektywa w v3 — `kurs/przebudowa-v3-od-akordow.md` §8.

Dokument obowiązuje autorów i recenzentów przebudowy (moduły 4.6–4.7, 5.6, 6–9 oraz laboratoria). Uzupełnia `przewodnik-stylu.md` i `struktura-kursu.yaml`. Wersja v1 kursu leży w `archiwum/kurs-v1/` i jest **materiałem źródłowym**: dobre fragmenty (analogie, przykłady, ćwiczenia, grafiki) przenosimy, ale lekcje układamy na nowo wokół osi opisanej niżej.

---

## 1. Cel (wymaganie właściciela kursu)

Po kursie uczeń ma mieć w głowie **jedną, spójną mapę tonacji**, w której łączą się trzy warstwy:

1. **Funkcje dźwięków.** Każdy stopień tonacji ma rolę: stabilny albo ciążący, i ciąży w określonym kierunku. Ten sam dźwięk zmienia rolę zależnie od akordu pod nim: jest dźwiękiem akordowym, napięciem albo dźwiękiem unikanym.
2. **Funkcje akordów.** Akordy tonacji to te same dźwięki ułożone w tercje. Ich funkcje (T, S, D) **wynikają z dźwięków, które zawierają**.
3. **„Funkcje” trybów.** Nad każdym akordem tonacji „włącza się” tryb od jego prymy, zbudowany z tych samych dźwięków (akord–skala). Tryby to 7 perspektyw jednej tonacji, a nie 7 osobnych skal do wkucia. Drugie zastosowanie trybów to cały utwór w jednym trybie (harmonia modalna).

Do tego dochodzi umiejętność praktyczna: **rozpoznać tonację (i centrum) na podstawie samych akordów**, także gdy są w nich akordy spoza tonacji, i umieć odpowiedzieć: „co grać nad tym akordem i dlaczego”.

Uczeń ma swobodnie poruszać się po **dźwiękach tonacji, akordach tonacji i trybach**. Każde z tych pojęć ma przywoływać pozostałe.

## 2. Ramka wątku: `> [!mapa]`

Nowy typ ramki: **`> [!mapa] Mapa tonacji: <podtytuł>`**. W każdej lekcji od 4.6 i w całych modułach 6–9 (także w laboratoriach) jest **co najmniej jedna** taka ramka. Jej zadanie to jawnie połączyć temat lekcji z pozostałymi warstwami mapy (dźwięk ↔ akord ↔ tryb/skala ↔ gryf). Przykład:

> [!mapa] Mapa tonacji: dlaczego G7 „chce” do C
> Dźwięki: G7 zawiera B (7. stopień, ciąży do C) i F (4. stopień, ciąży do E). Akord: to dominanta (D). Tryb: nad G7 w C-dur leży G miksolidyjski, czyli te same 7 dźwięków widziane od G. Na gryfie: ta sama pozycja gamy C-dur, tylko celujesz w G, B, D i F.

## 3. Przykład przewodni

Główny przykład w modułach 6–9 to **C-dur / a-moll** (biała klawiatura, łatwe liczenie). Każda lekcja dodatkowo **przenosi** wnioski do co najmniej jednej tonacji gitarowej (G, D, A, E-dur albo e-, a-, d-moll).

## 4. Kanoniczna tabela: mapa tonacji C-dur (FAKTY OBOWIĄZUJĄCE)

| St. | Dźwięk | Funkcja dźwięku | Trójdźwięk | Czterodźwięk | Funkcja akordu | Tryb od prymy | Dźwięki akordu | Napięcia dostępne | Dźwięki unikane |
|---|---|---|---|---|---|---|---|---|---|
| 1 | C | stabilny, „dom” | C | Cmaj7 | T | C joński | C E G B | 9 (D), 13 (A) | 11 (F), bo leży półton nad tercją E |
| 2 | D | niestabilny, ciąży do 1 (lub 3) | Dm | Dm7 | S | D dorycki | D F A C | 9 (E), 11 (G) | 13 (B): formalnie dostępna, ale z F tworzy tryton i brzmi dominantowo; używać świadomie (to dźwięk charakterystyczny doryckiego) |
| 3 | E | stabilny (tercja toniki) | Em | Em7 | T (zastępcza, słabsza) | E frygijski | E G B D | 11 (A) | b9 (F), b13 (C) |
| 4 | F | ciąży półtonem w dół do 3 (E) | F | Fmaj7 | S | F lidyjski | F A C E | 9 (G), #11 (B), 13 (D) | brak |
| 5 | G | stabilny (kwinta toniki) | G | G7 | D | G miksolidyjski | G B D F | 9 (A), 13 (E) | 11 (C), bo leży półton nad tercją B (wyjątek: akord sus4) |
| 6 | A | niestabilny, ciąży do 5 | Am | Am7 | T (zastępcza) | A eolski | A C E G | 9 (B), 11 (D) | b13 (F) |
| 7 | B | dźwięk prowadzący, ciąży półtonem w górę do 1 | Bdim | Bm7b5 | D (zastępcza) | B lokrycki | B D F A | 11 (E), b13 (G) | b9 (C) |

Zasady wynikające z tabeli:
- **Stabilne** stopnie: 1, 3, 5. **Ciążące**: 7→1 (półton w górę), 4→3 (półton w dół), 6→5, 2→1 lub 3.
- **Tryton 4–7** (F–B) to „silnik” dominanty. Tylko akordy G7 i Bm7b5 zawierają oba te dźwięki.
- **Reguła dźwięku unikanego:** dźwięk skali leżący **półton nad dźwiękiem akordowym** (b9 względem niego) zwykle zgrzyta, gdy go przytrzymać. W przejściu (krótko, na słabej części taktu) jest w porządku.
- Akord–skala w tonacji: **dźwięki się nie zmieniają**, gdy zmieniają się akordy. Zmienia się to, które z nich są akordowe (cele), które są napięciami, a które trzeba omijać. Nazwa trybu mówi, **skąd akord patrzy na tonację**.
- **Odcisk palca tonacji durowej:** jedyna para akordów durowych odległych o cały ton to IV–V. Jedyny akord zmniejszony (m7b5) to vii. Jedyny akord dominantowy 7 to V7. W tonacji molowej równoległej te same akordy to VI–VII, iiø7 (ii°) i VII7 (np. G7 w a-moll) (a gdy jest durowe V/V7 ze skali harmonicznej, to ono jest sygnałem molu).

### Akordy spoza tonacji i ich skale (C-dur)

| Akord | Rola | Dokąd zmierza | Skala nad nim | Dźwięki skali |
|---|---|---|---|---|
| A7 | V7/ii | Dm | A frygijska dominanta (5. tryb d-moll harmonicznej) | A Bb C# D E F G |
| B7 | V7/iii | Em | B frygijska dominanta (5. tryb e-moll harmonicznej) | B C D# E F# G A |
| C7 | V7/IV | F | C miksolidyjski (gama F-dur) | C D E F G A Bb |
| D7 | V7/V | G | D miksolidyjski (gama G-dur) | D E F# G A B C |
| E7 | V7/vi | Am | E frygijska dominanta (5. tryb a-moll harmonicznej) | E F G# A B C D |

Reguła: **dominanta wtrącona do akordu durowego → miksolidyjski; do akordu molowego → frygijska dominanta.** Skala to tonacja „chwilowego domu” widziana od dominanty.

| Akord zapożyczony (z c-moll / C eolskiego) | Skala nad nim |
|---|---|
| Fm (iv) | F dorycki: F G Ab Bb C D Eb |
| Ab (bVI) | Ab lidyjski: Ab Bb C D Eb F G |
| Bb (bVII) | Bb miksolidyjski: Bb C D Eb F G Ab |
| Eb (bIII) | Eb joński: Eb F G Ab Bb C D |
| Dm7b5 (iiø) | D lokrycki: D Eb F G Ab Bb C |

Inne źródła zapożyczeń: z C lidyjskiego D (II) → D miksolidyjski; z C frygijskiego Db (bII) → Db lidyjski; z C miksolidyjskiego Bb (bVII) → Bb lidyjski. Reguła: **akord zapożyczony przynosi skalę trybu, z którego go pożyczono**, widzianą od jego prymy.

### Ten sam zestaw akordów, różne centra (moduł 9)

Akordy G, Am, C, D (wszystkie z gamy G-dur):
- centrum G (np. G–C–D–G) → **G-dur / G joński**,
- centrum A (np. vamp Am–D) → **A dorycki**,
- centrum D (np. D–C–G–D) → **D miksolidyjski**,
- centrum E (z Em: Em–C–D–Em) → **e-moll / E eolski**.

## 5. Algorytm „Detektyw tonacji” (kanoniczny, rozwijany spiralnie)

1. **Zbierz dźwięki** wszystkich akordów (rozpisz je).
2. **Szukaj odcisku palca:** para durowych akordów o cały ton (IV–V), akord zmniejszony (vii°), jedyny akord 7 (V7).
3. **Dopasuj tonację** (koło kwintowe, znaki): wybierz tę, w której mieści się najwięcej akordów. Akordy niepasujące odłóż na bok jako „podejrzane”.
4. **Znajdź centrum:** akord na początku i końcu fraz, kadencje (V–I, IV–I), najczęstszy, najdłużej trwający akord, bas i pedał. Centrum rozstrzyga między durem a molem równoległym, a w module 9 także między trybami.
5. **Wyjaśnij podejrzanych:** akord durowy lub 7, którego pryma leży kwintę nad następnym akordem → dominanta wtrącona. Durowe V w molu → skala harmoniczna. Akord z „bemolem” (iv, bVI, bVII, bIII) → zapożyczenie. Trwała zmiana zbioru dźwięków z nową kadencją → modulacja.
6. **Sprawdź uchem:** zanuć tonikę na końcu frazy.

Kolejne lekcje dokładają kroki: 6.7 (kroki 1–4, tylko akordy diatoniczne), 6.8 (V w molu), 6.9 (wtrącenia), 6.10 (modulacja), 6.12 (zapożyczenia), 6.13 (pełny algorytm), 9.3 (centrum modalne).

## 6. Pentatonika: polityka

Właściciel kursu nie chce pentatoniki jako głównego narzędzia, bo to tylko okrojona skala durowa lub molowa. Dlatego:
- Głównym systemem gryfu jest **pełna gama w pięciu pozycjach** (lekcja 4.6), a te same pozycje to od razu gama molowa równoległa (inny dom).
- Pentatonika ma jedną, uczciwą lekcję (4.7): **„szkielet gamy”**, czyli gama bez dwóch dźwięków (dur bez 4 i 7, mol bez 2 i b6). Wyjaśniamy, czemu jest popularna (brak półtonów, bezpieczeństwo, blues, riffy) i **czego jej brakuje**: dokładnie tych dźwięków ciążących, które dają kierunek i definiują tryby. Pentatonika jest widoczna **wewnątrz** pięciu pozycji gamy, więc nie uczymy osobnych kształtów.
- W modułach 5–10 nie budujemy metod na pentatonice. Tryby i improwizację opieramy na pozycjach pełnej gamy, dźwiękach akordowych i dźwiękach charakterystycznych. Wzmianka o pentatonice jest dozwolona tylko tam, gdzie jest faktycznie trafna (blues, riff), z jasnym „to okrojona skala X”.

## 7. Laboratoria (powtórki „nie dla przedszkolaka”)

Na końcu modułów 1–9 jest lekcja typu `laboratorium` (frontmatter `typ: laboratorium`, `wprowadza: []`). Zasady:
- **Bez przypominania definicji.** Uczeń dostaje problemy, a nie streszczenie.
- Struktura:
  1. `> [!cel]`: co sprawdzisz i po co (wymóg całego kursu),
  2. **Analiza**: prawdziwy utwór (akordy, tytuł; bez tekstów) albo melodia z domeny publicznej, albo nasz przykład,
  3. **Zadania problemowe** łączące bieżący moduł z wcześniejszymi, oznaczone poziomem ★ / ★★ / ★★★,
  4. **Wyzwanie na gryfie**,
  5. **Mini-kompozycja z ograniczeniami** (konkretny brief),
  6. **Test przekrojowy**: 8–12 pytań, co najmniej 30% z wcześniejszych modułów (przeplatanie), pytania „dlaczego…?” i „co się stanie, jeśli…?”, nie tylko „jak się nazywa…?”,
  7. `<details>`: **rozwiązania z uzasadnieniem** (nie same wyniki),
  8. **Podsumowanie** jako lista samooceny: „Jeśli nie umiesz X, wróć do lekcji Y”,
  9. **Co dalej?**.
- Laboratoria modułów 6–9 **muszą** zawierać zadania „detektyw tonacji” i ramkę `[!mapa]`.
- Co najmniej 2 bloki `grafika`.
- Ton: jak do dorosłego muzyka, z ambicją. Zadania ★★★ mają być naprawdę trudne.

## 8. Mapa numeracji v1 → v2

| v1 | v2 | Uwagi |
|---|---|---|
| 4.6 Pentatonika | 4.6 **Tonacja na całym gryfie: pięć pozycji gamy** | nowa treść |
| 4.7 Pięć pozycji pentatoniki i blues | 4.7 **Pentatonika i skala bluesowa: szkielet gamy** | skrócona, nowa narracja |
| – | 4.8 Laboratorium 4 | nowa |
| – | 1.8, 2.5, 3.5, 5.10 Laboratoria | nowe |
| 6.1, 6.2 | 6.1, 6.2 | przebudowa |
| – | 6.3 **Funkcje dźwięków: stopnie stabilne i ciążące** | nowa |
| 6.3 Funkcje harmoniczne | 6.4 | przebudowa: funkcje akordów z dźwięków |
| 6.4 Kadencje | 6.5 | |
| 6.5 Progresje | 6.6 | |
| – | 6.7 **Detektyw tonacji: tonacja z akordów** | nowa |
| 6.6 Harmonia w molu | 6.8 | |
| 6.7 Dominanty wtrącone | 6.9 | |
| 6.8 Modulacja | 6.10 | |
| 6.9 Prowadzenie głosów | 6.11 | |
| 6.10 Akordy zapożyczone | 6.12 | |
| 6.11 Analiza utworu | 6.13 | pełny algorytm |
| – | 6.14 Laboratorium 6 | nowa |
| 7.1–7.4 | 7.1–7.4 | przebudowa; 7.4 bez pentatoniki |
| – | 7.5 Laboratorium 7 | nowa |
| 8.1 Czym są tryby | 8.1 | |
| – | 8.2 **Tryb nad każdym akordem: akord–skala** | nowa |
| – | 8.3 **Napięcia i dźwięki unikane: co grać nad akordem** | nowa |
| 8.2 Tryby od jednego dźwięku | 8.4 | |
| 8.3 Dorycki | 8.5 | |
| 8.4 Miksolidyjski | 8.6 | |
| 8.5 Lidyjski | 8.7 | |
| 8.6 Frygijski | 8.8 | |
| 8.7 Lokrycki | 8.9 | |
| 8.8 Tryby na gryfie | 8.10 | bez metody „pentatonika +” |
| – | 8.11 Laboratorium 8 | nowa |
| 9.1, 9.2 | 9.1, 9.2 | |
| – | 9.3 **Detektyw tonacji II: tonacja czy tryb?** | nowa |
| 9.3 Pisanie progresji modalnych | 9.4 | |
| 9.4 Mieszanie trybów | 9.5 | + skale akordów zapożyczonych |
| 9.5 Tryby skal molowych (opcj.) | 9.6 **Skale nad akordami spoza tonacji** | już nie opcjonalna |
| – | 9.7 **Harmonizacja dowolnej skali** | uzupełnienie (sekcja 9) |
| – | 9.8 **Mapa tonacji: wielka synteza** | nowa |
| – | 9.9 Laboratorium 9 | nowa |

## 9. Uzupełnienie: lekcja 9.7 „Harmonizacja dowolnej skali: tryb spoza gamy durowej jako dom”

**Skąd się wzięło:** pytanie sprawdzające właściciela kursu: „Akordy Am – Bb – Am – C – Am, chcę egzotycznego stylu: jakie akordy, jaka skala, co mam do dyspozycji?”. Absolwent rozpoznawał A frygijski i proponował frygijską dominantę. Nie umiał jednak podać pełnej palety akordów trybu spoza gamy durowej, traktowanego jako dom, ani wyjaśnić flamencowego mieszania C i C#. Lekcja domyka tę lukę. Nie jest lekcją o skalach egzotycznych: skale bliskowschodnie, podwójnie harmoniczna i węgierska są **poza zakresem**, zgodnie z decyzją właściciela.

**Miejsce:** po 9.6. Dawna 9.7 (synteza) staje się 9.8, a laboratorium 9.8 staje się 9.9.

### Fakty kanoniczne (sprawdzone)

**a-moll harmoniczna** (A B C D E F G#):

| St. | Trójdźwięk | Czterodźwięk | Dźwięki czterodźwięku |
|---|---|---|---|
| i | Am | Am(maj7) | A C E G# |
| ii° | Bdim | Bø7 (Bm7b5) | B D F A |
| III+ | Caug | Cmaj7#5 | C E G# B |
| iv | Dm | Dm7 | D F A C |
| V | E | E7 | E G# B D |
| VI | F | Fmaj7 | F A C E |
| vii° | G#dim | G#dim7 | G# B D F |

**a-moll melodyczna, „jazzowa”, ta sama w górę i w dół** (A B C D E F# G#):

| St. | Trójdźwięk | Czterodźwięk | Dźwięki czterodźwięku |
|---|---|---|---|
| i | Am | Am(maj7) | A C E G# |
| ii | Bm | Bm7 | B D F# A |
| III+ | Caug | Cmaj7#5 | C E G# B |
| IV | D | D7 | D F# A C |
| V | E | E7 | E G# B D |
| vi° | F#dim | F#ø7 | F# A C E |
| vii° | G#dim | G#ø7 | G# B D F# |

**A frygijska dominanta jako dom** (5. tryb d-moll harmonicznej: A Bb C# D E F G):

| St. | Trójdźwięk | Czterodźwięk | Dźwięki czterodźwięku | Uwagi |
|---|---|---|---|---|
| I | A | A7 | A C# E G | dom; zarazem dominanta d-moll, czyli źródło napięcia |
| bII | Bb | Bbmaj7 | Bb D F A | akord charakterystyczny (b2); kadencja bII–I: Bb→A, D→C#, F→E, wszystkie głosy schodzą o półton |
| iii° | C#dim | C#dim7 | C# E G Bb | = A7(b9) bez prymy, zastępca toniki-dominanty |
| iv | Dm | Dm(maj7) | D F A C# | uwaga: mocne A7 → Dm przenosi centrum na D („zdrajca”) |
| v° | Edim | Eø7 | E G Bb D | |
| bVI+ | Faug | Fmaj7#5 | F A C# E | kolor rzadki, filmowy |
| bvii | Gm | Gm7 | G Bb D F | zawiera b2 (Bb) i b7; kadencja bvii–I |

Kadencje „domowe”: **bII–I** (najsilniejsza), **bvii–I**, **iv–I** (Dm → A: F→E, D→C#) oraz kadencja andaluzyjska **Dm – C – Bb – A**, w której C pochodzi z A frygijskiego (mieszanie).

**Mieszanie A frygijskiego i A frygijskiej dominanty** (mieszanie trybów jednoimiennych, lekcja 9.5): oba tryby różnią się jednym dźwiękiem (C vs C#). Praktyka flamenco: akord toniki jest durowy (C#), a pozostałe akordy i melodia nad nimi mogą używać C (akordy C, F, Am z A frygijskiego). Nad A: C#. Nad C, F i Bb: C. To nie błąd, tylko mieszanie trybów.

**Lidyjska dominanta jako dom** (D: 4. tryb a-moll melodycznej: D E F# G# A B C): I7 D7, II7 E7 (akord charakterystyczny, #4 = G#), iiiø7 F#ø7, #ivø7 G#ø7, v Am(maj7), vi Bm7, bVII+ Cmaj7#5. Vamp D7 – E7. Tylko krótko.

**„Jazzowy mol” (melodyczna jako dom):** Am(maj7) – D7 (i – IV7: jasna seksta doryckiego plus dźwięk prowadzący). Tylko krótko.

### Studium przypadku (obowiązkowe)

Wyjście: **Am – Bb – Am – C – Am**.
1. Detektyw: dźwięki A Bb C D E F G, gama macierzysta F-dur, centrum A → **A frygijski**, akord charakterystyczny bII (Bb), kadencja bII–i.
2. Egzotyka: Am → **A** albo **A7** → A frygijska dominanta, sekunda zwiększona Bb–C#.
3. Problem C: C nie należy do frygijskiej dominanty. Dwie poprawne drogi:
   - (a) wersja „czysta”: **A – Bb – A – Gm – A** albo z pedałem **A – Bb/A – A – Gm/A – A**;
   - (b) wersja „flamenco”: **A – Bb – A – C – Bb – A**, czyli mieszanie z A frygijskim (C nad C, C# tylko w akordzie A).
4. Kolory: A7(b9), C#dim7 jako przejście do A, Dm(maj7), Bbmaj7.
5. Brzmienie: burdon na pustej strunie A, prowadzenie głosów bII → I, nad A celować w A, C#, E i G, Bb jako napięcie b9, D i F tylko w przejściu (dźwięki unikane nad A), unikać mocnego A7 → Dm, kończyć na A, rytm 12/8 lub 6/8 z akcentami.
