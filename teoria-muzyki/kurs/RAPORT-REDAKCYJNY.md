# Raport redakcyjny: stan materiału i otwarte sprawy

## Przebudowa v3 „Od akordów, które grasz” (stan na 2026-12-01)

Zmiana odbiorcy: kurs jest dla gitarzystów, którzy już grają akordy i piosenki, ale nie rozumieją teorii i nie potrafią komponować celowo. Specyfikacja: `kurs/przebudowa-v3-od-akordow.md`, plan: `kurs/plan-przebudowy-v3.md`, dziennik wykonania z wszystkimi decyzjami: `narzedzia/postep-v3.md`. Wersja v2 jest zachowana w `archiwum/kurs-v2/`.

| Część | v3 |
|---|---|
| Lekcje ścieżki głównej (moduły 0–11) | 99, w tym 11 laboratoriów (5.9 = laboratorium i projekt pierwszej piosenki) |
| Pierwsza świadomie napisana piosenka | lekcja 5.9 (42. lekcja; w v2 komponowanie zaczynało się ok. 95. lekcji) |
| Kursy poboczne A–E | 19 lekcji (A i B opcjonalne; Nashville z B2 przeniesiony do 3.7, plik B2 przemianowany na `B2-spiewniki-i-rozpiski-akordow.md`) |
| Dodatki | Z1–Z8 (Z6 zgodny z rejestrem v3, Z8 z kolumną „Dostępny od”) |
| Objętość | ok. 457 tys. słów w lekcjach głównych, ok. 543 tys. razem z kursami pobocznymi i dodatkami |

**Co zrobiono:**
- nowa kolejność modułów 0–8 (akordy → tonacja → rytm → pierwsza piosenka → gryf → poza tonację → melodia),
- przenumerowanie całego kursu skryptem (odsyłacze, linki, frontmatter),
- nowe lekcje 2.1, 4.5 i 5.9 oraz przerobione lekcje 0.1, 1.5, 2.2, 2.5, 2.6, 3.1, 4.4 i 11.1,
- scalenia lekcji opisane w specyfikacji §4,
- projekt „piosenka z szuflady” (start w 0.1, karta piosenki),
- sekcje „Warsztat: piosenka z szuflady” w laboratoriach 1.7–11.21,
- sekcje „Patenty, których już możesz użyć” w laboratoriach 2.10–8.4,
- recenzja wszystkich lekcji modułów 0–8 przez czterech niezależnych recenzentów i laboratoriów przez trzech,
- podgląd: strona Gryfologika (treść przenosi `python3 narzedzia/synchronizuj_strone.py`).

**Kontrola jakości:**
- `python3 narzedzia/audyt_v3.py` daje 0 błędów i 0 uwag. Audyt sprawdza strukturę YAML ↔ pliki, nawigację, `wymaga`, odsyłacze naprzód, duplikaty pojęć, odsyłacze do pojęć przeniesionych, użycie pojęć przed wprowadzeniem, sekcje lekcji i laboratoriów, ramki `[!mapa]` 3.6–10.9, wzmianki o AI, linki i Z6.
- Testy narzędzi: `python3 -m unittest discover -s narzedzia/testy -t .`.

### Decyzje do podjęcia przez właściciela (v3)

1. **Długość niektórych lekcji:**
   Liczby według `wc -w`, łącznie z blokami grafik i tabulatur:
   - 0.1 ma 6175 słów; spec. §4 pozwala wydzielić 0.2 „Twoja piosenka z szuflady”,
   - 5.9 ma 12 251 słów; kandydat do wydzielenia to „Projekt wzorcowy: Ostatni tramwaj” jako dodatek,
   - 3.9 ma 10 212, 11.21 – 9301, 6.4 – 8312, 2.10 – 8279, a 8.4 – 8166 słów.

   Spec. §12 mówi „treść decyduje”, więc nic nie skracano.
2. **Weryfikacja z nagraniem** przykładów z listy niżej (tego nie da się zrobić bez słuchu i nagrań).

### Załatwione po odbiorze (2026-12-01)

- **Identyfikatory grafik i nagrań** przenumerowane do numerów lekcji v3 (`g-X-Y-NN`). Narzędzie: `narzedzia/renumeruj_grafiki.py`, mapa zmian: `narzedzia/raporty-v3/mapa-id-grafik.tsv`.
- **Schemat specyfikacji grafik:** dawniej `narzedzia/schemat-grafik.md` (archiwum), od 2026-12-01 `tools/GRAFIKI.md` strony Gryfologika. 13 bloków ujednolicono (pięciolinie kursu C, diagramy akordów, role spoza słownika).
- **Z8:** nota, że nazwa patentu (pedał, vamp, ostinato) może być pojęciem z późniejszej lekcji, a przepis jest zrozumiały od lekcji w kolumnie „Dostępny od”.
- **„Turnaround”:** sprawdzone, 5.4 i 11.11 są spójne (11.11 wprost nawiązuje do 5.4).
- **„Linia basu”:** zakres 6.4 nie używa już pojęcia z 7.4.
- **Uzupełnienia w lekcjach:**
  - 6.1: III przewrót czterodźwięku i zapis basu w cyfrach (Nashville 5/7),
  - 7.2: ramka o b9 jako kolorze skali chwilowego domu,
  - 6.2 i 6.4: ramki mapy z etykietą „Skala nad akordem (więcej w lekcji 9.2)”.
- **Audyt zaostrzony:**
  - sprawdza też pojęcia 4–5-literowe (riff, hook, vamp, swing, CAGED),
  - „dalej” i „potem” nie liczą się już jako zapowiedź,
  - liczy się pierwsze użycie pojęcia w lekcji.

  Słowa potoczne dla odbiorcy (zwrotka, refren, intro, outro, barré) są wyłączone. Siedem poprawek w lekcjach, audyt czysty.
- **Pole `poziom` w module 11:** sprawdzone, odzwierciedla trudność (patenty tekstowe i melodyczne: średni, harmoniczne i gatunkowe: zaawansowany).

- **Fakty sprawdzone ze źródłami (agent z wyszukiwarką, ≥2 niezależne źródła):**
  - potwierdzone: „Yesterday” (A7 → Dm, a G → Bb), „The Thrill Is Gone”, „So What”, „Baśka”, rytm „Wlazł kotek”, „Ciągle pada”, „Hit the Road Jack” (as-moll), „Runaway” (zwrotka),
  - „Pokolenie”: nagranie prawdopodobnie pół tonu wyżej, dopisek w 3.5,
  - wpisy w `research/02` (sekcja „Uzupełnienie v3”).
- **Prawdziwe przykłady dopisane do kart patentów** (źródła w komentarzach i w `research/03`, sekcja „Uzupełnienie v3”):
  - 11.9: „Pinball Wizard”,
  - 11.10: „She's Gone”, „The Long and Winding Road”,
  - 11.12: „Yesterday”,
  - 11.15: „Nim wstanie dzień”,
  - 11.16: „Substitute”,
  - 11.17: „My Heart Will Go On”,
  - 11.19: „Feel Like Makin' Love” (pewność średnia, z zastrzeżeniem).

  Bez pewnego przykładu zostaje „bas po schodach do refrenu” (11.10).

### Etap „wszystko poza nagraniami” (2026-12-01)

- **Lekcja 0.1 podzielona:** 0.1 „Co już umiesz, czego ci brakuje” (4240 słów) i 0.2 „Twoja piosenka z szuflady” (3219 słów). Kurs ma 100 lekcji. 5.9 zostaje w całości (zgodnie z zaleceniem recenzentów).
- **Grafiki:** wszystkie 340 specyfikacji mają gotowy plik `kurs/grafiki/<id>.svg`. Większość narysowano ręcznie (z kontrolą wzrokową i muzyczną), resztę z generatora `narzedzia/rysuj_grafiki.py`. Błędy znalezione w opisach poprawiono w grafikach i w specyfikacjach. **Nieaktualne od 2026-12-02:** te SVG (archiwum/grafiki-v3-wlasne-2026-12-01/) zastąpiono grafikami w stylu strony Gryfologika; każdą z 340 oceniono na zrzutach (jasny, ciemny, telefon), słabe przerysowano, a recenzent sprawdził wszystkie (walidator strony: 0 problemów, 0 kart zastępczych).
- **Strona:** (nieaktualne) osobna strona `strona/` trafiła do archiwum; kurs v3 jest na stronie Gryfologika i na https://lysy1033.github.io/teoria-muzyki/ (2026-12-02).
- **Weryfikacja źródeł:** 54 pozycje: 29 potwierdzonych, 19 nieprecyzyjnych, 2 nie do potwierdzenia. 22 poprawki wprowadzono w lekcjach. Karta „bas po schodach do refrenu” ma przykład „Livin' la Vida Loca” (Music Theory Online).
- **Nagrania audio odłożone** do powrotu właściciela. Bloki ```audio to lista nagrań. Pliki `kurs/audio/<id>.mp3` strona podepnie sama po ponownym wygenerowaniu.
- **Do decyzji właściciela: rodzaj gramatyczny.** Kurs zwraca się do ucznia formami męskimi: 451 form typu „poznałeś”, żadnej żeńskiej. Jeśli kurs ma być neutralny, trzeba przeredagować te miejsca, np. na czas teraźniejszy („znasz z lekcji…”) albo formy bezosobowe.

### Do weryfikacji przez człowieka (v3)

- Fakty spoza `research/`, uznane przez recenzentów za poprawne, ale bez źródła w plikach researchu:
  - „Yesterday” (A7 → Dm jako V7/vi) w 7.2,
  - „The Thrill Is Gone” jako dialog głosu i gitary w 8.2,
  - „So What” na akordach kwartowych w 10.4.
- Akordy „Baśki” (Wilki) w 5.9 (średnia pewność w research/02; w tekście jest zastrzeżenie).
- Rytm 3. taktu „Wlazł kotek na płotek” w 4.6.
- „Ciągle pada” (3.1) i „Pokolenie” (3.5): średnia pewność, z zastrzeżeniem „w popularnych rozpiskach”.
- „Wonderwall” i „Here Comes the Sun”: akordy brzmiące wyliczone z kapodastra (research/03).
- Rozpiska rytmiczna „Cichej nocy” w 3.9, 4.6 i 5.9 musi być spójna przy każdej zmianie.

---

## Wersja 2 (stan na 2026-11-13, numeracja historyczna v2)

Stan na 2026-11-13, wersja 2 (oś „mapy tonacji”, laboratoria, uzupełnienie 9.7, patenty songwriterskie). Wersja 1 jest zachowana w `archiwum/kurs-v1/`.

## Zawartość

| Część | Liczba |
|---|---|
| Lekcje ścieżki głównej (moduły 0–10) | 100, w tym 10 laboratoriów |
| Lekcje kursów pobocznych A–E | 19 |
| Dodatki (ściągi Z1–Z5, słowniczek Z6, mapa tonacji Z7, patenty Z8) | 8 |
| Karty patentów songwriterskich (10.10–10.21) | 108 |
| Objętość (Markdown z tabulaturami i specyfikacjami grafik) | ok. 480 tys. słów |

Najważniejsze zmiany w v2:
- **Oś „mapy tonacji”** w modułach 6–9: funkcje dźwięków → funkcje akordów → tryb nad każdym akordem (napięcia, dźwięki unikane) → skale nad akordami spoza tonacji → synteza (9.8). Do tego spiralny „detektyw tonacji” (6.7 → 6.13 → 9.3).
- **Pełna gama w pięciu pozycjach** zamiast pentatoniki (4.6). Pentatonika zostaje tylko jako „szkielet gamy” (4.7).
- **Laboratoria** (powtórki problemowe) na końcu modułów 1–10.
- **Lekcja 9.7:** harmonizacja dowolnej skali i frygijska dominanta jako dom, ze studium przypadku Am – Bb – Am – C – Am.
- **Patenty songwriterskie 10.10–10.22** w czterech grupach gatunków. Projekt końcowy przeniesiony na 10.23.

## Co zostało sprawdzone

- Każdą grupę lekcji po napisaniu przejrzał osobny recenzent merytoryczny. Przeliczył półtony, akordy, tabulatury i progi, sprawdził zgodność z tabelą kanoniczną, ciąg pojęć i szablon. Moduły 6–7 i 8–9 dostały dodatkowo przegląd przekrojowy.
- Audyt automatyczny wszystkich 119 lekcji objął:
  - komplet sekcji;
  - co najmniej 2 grafiki w każdej lekcji;
  - ramki `[!mapa]` w modułach 4.6–9;
  - zgodność `wprowadza`/`wymaga` z YAML;
  - łańcuch `poprzednia`/`nastepna`;
  - poprawność odsyłaczy „lekcja X.Y”;
  - brak metod pentatonicznych i wzmianek o AI.

  Linki w dodatkach prowadzą do istniejących plików.
- Test kolejności pojęć: nowe pojęcia v2 nie pojawiają się przed swoją lekcją bez objaśnienia lub odsyłacza.

## Do weryfikacji przez człowieka (przed publikacją)

### Przykłady utworów do sprawdzenia z nagraniem
Wszystkie są opisane w tekście ostrożnie, ale opierają się na jednym źródle albo na rozpiskach:
- **Polskie:** „W dobrą stronę”, „Trójkąty i kwadraty” (Podsiadło), „Chłopaki nie płaczą” (T.Love), „Ciągle pada”, „Zawsze tam, gdzie ty”, „List do M.”.
- **Moduły 8–9:** „Dreams”, „YYZ”, „Army of Me”, „Eleanor Rigby” („Everything Ends” nie występuje w żadnej lekcji).
- **Laboratoria:** szczegóły „Something” (bas, D → F), „Hit the Road Jack” (zapis w a-moll, oryginał pół tonu niżej).
- **Patenty:** pełna lista źródeł jest w `research/03-zrodla-patentow.md` (120 źródeł). Szczególnie do sprawdzenia: „Summer of '69”, „Brown Eyed Girl”, „Roundabout”, „Master of Puppets” (riff chromatyczny), „Good Times” (vamp dorycki), „Conversation”, „Should I Stay or Should I Go”, „You Don't Have to Say You Love Me”, „Twist and Shout” (budowanie na A7), „The Girl from Ipanema” (tonacja nagrania).

### Karty patentów bez prawdziwego przykładu
Mają tylko własne przykłady z kursu, bo nie znaleziono pewnego utworu (numeracja v3; w v2 te lekcje miały numery 10.10–10.21):
- 11.9 sus4 → 3;
- 11.10 „bas po schodach do refrenu” i dokładne IV/V w piosence;
- 11.10 wznoszący durowy line cliché;
- 11.11 fałszywe zakończenie;
- 11.12 fałszywa modulacja (pełny przykład);
- 11.15 układ rymów i polska prozodia;
- 11.15 rym wewnętrzny;
- 11.16 trójdźwięki na górnych strunach;
- 11.16 kształt nad pustymi strunami;
- 11.17 power ballada z potwierdzoną modulacją;
- 11.19 voicingi neo-soulowe;
- 11.20 akord zawieszony jako oddech;
- 11.20 „Lidyjska kulminacja” (podany tylko pokrewny przykład: czołówka „Simpsonów”, gdzie #4 pada na początku, nie w szczycie).

Uzupełnione w audycie strony (2026-11) i przeniesione do v3: 11.11 kadencja zwodnicza ma konkretny przykład z bazy researchu (chorał „Wachet auf” J. S. Bacha); 11.14 opisy „Uptown Funk”, „Help!” i „Rosanna” doprecyzowano tak, by mówiły, co naprawdę pokazują.

### Fakty historyczne i językowe
- 4.4: ciekawostka o Dileckim i Heinichenie.
- 6.4: nazewnictwo „kadencji doskonałej” w polskich podręcznikach.
- 1.5: historia H/B, „si” czy „ti”.

### Dane, które się starzeją
- A3 i E3: ceny i warunki programów.

## Do zrobienia przy budowie strony

- **Callouty:** `cel`, `analogia`, `pojecie`, `gitara`, `uwaga`, `ciekawostka`, `mapa`, `patent`.
- **Grafiki:** 340 specyfikacji w blokach `grafika` (plus bloki audio). Schemat pola `dane` i słownik ról: `tools/GRAFIKI.md` strony Gryfologika (wcześniej `narzedzia/schemat-grafik.md`, archiwum). Typy `schemat`, `tabela-graficzna`, `infografika`, `ilustracja` i `kolo` rysuje człowiek na podstawie `opis`.
- **Audio:** bloki `audio` to lista nagrań do wykonania. Wiele lekcji patentowych ma demonstracje „przed/po”. Melodia „Latarni” w 11.21 (v2: 10.22) wymaga decyzji o rytmie.
- **Mapa ucznia:** `kurs/mapa-ucznia.html`, regenerowana poleceniem `python3 narzedzia/generuj-mape-ucznia.py`.

## Decyzje redakcyjne do rozważenia

1. **Długość lekcji.** Lekcje teorii v2 mają zwykle 2000–3500 słów prozy, laboratoria 3500–6500, synteza 9.8 ponad 5000, a lekcje patentowe 3700–4900 (bez tabel i bloków). To świadoma gęstość materiału. Jeśli strona ma mieć krótsze jednostki, kandydaci do podziału to 9.8, 8.11, 10.12, 10.17 i 10.18.
2. **Pole `poziom`** w module 10 jest niejednolite (średni/zaawansowany).
3. **Powtarzane przykłady** między lekcjami („Creep”, „Let It Be”, „Maiden Voyage”, „Autumn Leaves”, „Ipanema”) są świadomą spiralą, a każdy powrót dodaje nową warstwę. Redakcja językowa może urozmaicić powtarzalną formułę „w lekcji 8.2 ta perspektywa dostanie nazwę”.
4. **Przykłady w bazie researchu.** Warto dopisać do `research/02-przyklady-utworow.md` przykłady zweryfikowane podczas pisania lekcji patentowych (źródła w `research/03-zrodla-patentow.md`).
