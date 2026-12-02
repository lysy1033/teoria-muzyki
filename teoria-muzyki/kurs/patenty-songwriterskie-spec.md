# Specyfikacja: patenty songwriterskie (moduł 11, lekcje 11.9–11.21)

> Numeracja zaktualizowana do v3 (przebudowa „Od akordów, które grasz”). Skrócone wersje wybranych patentów trafiają też do laboratoriów 2.10–8.4 (`przebudowa-v3-od-akordow.md` §7).

Dokument obowiązuje autorów i recenzentów rozbudowy modułu songwritingu (v3: moduł 11). Uzupełnia `przewodnik-stylu.md`, `przebudowa-v2-mapa-tonacji.md` i `struktura-kursu.yaml`.

## 1. Cel (wymaganie właściciela kursu)

„Znacznie rozbudować songwriting, w szczególności o patenty.” **Patent** to konkretny, nazwany i powtarzalny chwyt kompozytorski: zmiana jednego akordu, ruch basu, sposób wejścia w refren, sztuczka melodyczna, tekstowa albo gitarowa, którą uczeń może od razu zastosować we własnej piosence i której działanie rozumie dzięki teorii z kursu.

Decyzje właściciela:
- patenty jako **nowe lekcje wewnątrz modułu songwritingu** (v3: moduł 11), przed projektem końcowym (11.22),
- **wszystkie gatunki**: pop i rock, singer-songwriter / folk / akustyka, metal i cięższe brzmienia, jazz / funk / soul / muzyka filmowa,
- **bez** osobnej lekcji o skalach egzotycznych (bliskowschodnie, podwójnie harmoniczna, węgierska są poza zakresem).

## 2. Karta patentu: ramka `> [!patent]`

Każdy patent ma swoją kartę w nowym typie ramki (do obsłużenia przez stronę jak pozostałe callouty):

```markdown
> [!patent] Nazwa patentu (ang. nazwa, jeśli istnieje)
> **Efekt:** co słuchacz czuje, jednym zdaniem.
> **Mechanizm:** dlaczego to działa, w języku mapy tonacji: jakie dźwięki zmieniają funkcję, jaki akord spoza tonacji, jaki tryb (odsyłacze do lekcji).
> **Przepis:** 2–4 kroki, z konkretnymi akordami w C-dur ORAZ w jednej tonacji gitarowej (G, D, A, E-dur lub e-, a-moll).
> **Przykłady:** 1–3 utwory (tytuł, wykonawca, rok, akordy lub miejsce w utworze), w miarę możliwości z różnych gatunków. Tylko pewne fakty.
> **Pułapka:** jak go zepsuć lub nadużyć.
```

Pod kartą (poza ramką) można dać tabulaturę, grafikę albo blok `audio` z „przed/po” (ta sama fraza bez patentu i z patentem). **Przed/po** to preferowana forma demonstracji.

Każda lekcja patentowa ma też:
- `> [!cel]` (czego się nauczysz i po co), krótkie przypomnienie, ≥1 analogię, ≥1 ramkę `[!mapa]`, ≥2 bloki grafika, ćwiczenia, podsumowanie, quiz z odpowiedziami, tabelę nowych pojęć, „Co dalej?”,
- na końcu sekcję **„Twoja ściąga patentów”**: tabelę patent / efekt / przepis w jednej linijce,
- 6–10 patentów na lekcję (lekcje gatunkowe 6–8), 2000–3500 słów prozy.

## 3. Weryfikacja przykładów

Przykład utworu wolno podać tylko, gdy jest pewny:
1. jest w `research/02-przyklady-utworow.md` z pewnością „wysoka”, albo
2. był już użyty i zweryfikowany w lekcjach kursu, albo
3. autor potwierdzi go w co najmniej jednym wiarygodnym źródle (Wikipedia, analiza muzykologiczna, wywiad z twórcą, wiarygodny serwis analiz harmonii) przez WebSearch (`ToolSearch "select:WebSearch"`). Źródło zapisz w komentarzu HTML `<!-- źródło: URL -->` tuż po karcie.

Lepiej podać mniej przykładów niż niepewny. Bez cytatów tekstów piosenek (wolno podać tytuł i miejsce w utworze). Podając tonację, uwzględnij, czy nagranie brzmi w innej tonacji niż popularne rozpiski.

## 4. Lista patentów (minimum; autor może dodać kolejne)

**10.10 Patenty harmoniczne I: jeden akord zmienia wszystko**: molowe iv w tonacji durowej („słodko-gorzki”); bVII przed I („rockowy wydech”, miksolidyjski); bVI–bVII–I („epickie zakończenie”); II durowe (lidyjskie „uniesienie”); III durowe, czyli V/vi (zaskoczenie, np. I–III–IV–iv); zwodnicze V–vi przed refrenem; plagalne „amen” IV–I lub iv–I na końcu; tercja pikardyjska (moll kończy się durem); I–I7–IV (bluesowe otwarcie drzwi do IV); sus4 → 3 i add9 jako „błysk” bez zmiany funkcji.

**10.11 Patenty harmoniczne II: bas, pedał i ruch**: pedał basu pod zmieniającymi się akordami; opadający bas diatoniczny (I–I/7–vi–vi/5–IV…); chromatyczny opadający bas; durowy line cliché (C–Caug–C6–C7); IV/V („gospelowy” akord z basem przed refrenem); inwersja na wejście refrenu (bas idzie w górę krokami); ostinato (powtarzana figura nad zmieniającymi się akordami albo stała figura pod nimi); wspólny dźwięk na górze (puste struny B i e nad przesuwanymi chwytami).

**10.12 Patenty napięcia i odroczenia**: odroczenie toniki (zwrotka unika I, refren w nią uderza); refren od IV lub vi; przedrefren kończący się na V (półkadencja jako trampolina); długa dominanta lub pedał V przed refrenem; podwójna dominanta (II7–V); fałszywe zakończenie (zwodnicza kadencja na końcu, potem powtórzenie); turnaround (I–vi–ii–V) na końcu frazy; „zatrzymanie” na akordzie sus4 przed rozwiązaniem.

**10.13 Patenty modulacyjne i kolorystyczne**: modulacja o półton lub cały ton w ostatnim refrenie (z dominantą nowej tonacji i bez niej); modulacja przez akord wspólny w bridge'u; mediant chromatyczny (C–E, C–Ab, C–A, filmowe „przesunięcie świata”); bridge w tonacji jednoimiennej (dur → moll); zmiana trybu w ostatnim refrenie; fałszywa modulacja (tonikalizacja zamiast przeprowadzki); powrót z bridge'u przez V lub bVII.

**10.14 Patenty melodyczne i hooki**: tytuł na najwyższym dźwięku i mocnej części taktu; skok w górę na początek refrenu; powtórzenie z wariacją (AAB w obrębie frazy); sekwencja; rytmiczny hook (powtarzalny rytm sylab); antycypacja (push): wejście ósemkę przed „raz”; jeden dźwięk zmieniający rolę nad kolejnymi akordami („melodia na jednym dźwięku”); napięcie (9, 11, 13) na długiej nucie; chromatyczny dźwięk przejściowy; kontrast rejestru zwrotka/refren; pytanie–odpowiedź z gitarą.

**10.15 Patenty rytmu, formy i energii**: pauza (stop) przed refrenem; half-time i double-time; przyspieszenie rytmu harmonicznego w przedrefrenie; post-chorus (hook po refrenie); tag (powtórzenie ostatniej linijki na końcu); refren dwa razy na końcu; start od refrenu; nieparzyste długości fraz (3 lub 5 taktów); jeden takt w innym metrum; budowanie (dokładanie warstw) i „zrzut” (breakdown).

**10.16 Patenty tekstowe**: tytuł na pierwszej lub ostatniej linijce refrenu; zwrot akcji (twist): ten sam refren znaczy co innego na końcu; obraz zamiast nazwy emocji; zmiana perspektywy w bridge'u; rym wewnętrzny; zmiana schematu rymów między zwrotką a refrenem; krótkie linijki w refrenie i dłuższe w zwrotce; powtórzenie słowa-hooka; polskie patenty prozodii (rymy żeńskie, akcent, słowa jednosylabowe na mocnych częściach).

**10.17 Patenty gitarowe**: puste struny jako burdon nad przesuwanymi chwytami; kapodaster i dwie gitary w różnych pozycjach (np. kapo VII); strój Nashville (koncepcja); stroje drop D, DADGAD i open G jako generatory pomysłów; riff, który staje się refrenem; trójdźwięki na górnych strunach jako hook; dwudźwięki (tercje i seksty) jako melodia akompaniamentu; ozdobniki akordowe (hammer-on/pull-off w chwytach, styl R&B i soul); flażolety jako kolor; tłumienie dłonią w zwrotce i otwarte struny w refrenie.

**10.18 Patenty gatunkowe: pop i rock**: warianty pętli czterech akordów (przesunięcie startu, zmiana jednego akordu); power ballad z modulacją; rockowe bVII i bIII; miksolidyjski refren; zwrotka na tłumionych power chordach, refren na otwartych akordach; „pompujące” ósemki w basie i gitarze; refren śpiewany chórem; polskie przykłady, jeśli są pewne.

**10.19 Patenty gatunkowe: metal i ciężkie brzmienia**: riff na pedale pustej struny (granie z tłumieniem i dźwięki melodii między uderzeniami); frygijski b2 i tryton; chromatyczne riffy; power chordy z b5; zharmonizowane linie gitar w tercjach; obniżone stroje; breakdown; nieparzyste metra; modulacja o półton w górę „dla siły”.

**10.20 Patenty gatunkowe: jazz, funk, soul**: ii–V–I i łańcuchy ii–V; podstawienie trytonowe; „backdoor” ii–V (iv7–bVII7–I); funkowy vamp na jednym akordzie 9 (dorycki lub miksolidyjski), gitara rytmiczna szesnastkami z tłumieniem; akordy podejścia chromatycznego (półton nad lub pod celem); soulowe IV/V i ii7/V; voicingi neo-soulowe (maj9, m11, 13) na górnych strunach; dominanta wtrącona jako „kolor” w soulu.

**10.21 Patenty gatunkowe: singer-songwriter, folk i muzyka filmowa**: stroje otwarte i burdony; fingerpicking (wzór Travisa) jako tożsamość piosenki; modalny folk (dorycki, miksolidyjski); kapodaster dla barwy, nie tylko dla tonacji; zawieszone akordy jako „oddech”; filmowe: mediant chromatyczny, lidyjski „zachwyt” (#4), molowe iv w dur („nostalgia”), ostinato z pedałem, wolny rytm harmoniczny.

**10.22 Laboratorium patentów**: rozbiór patentów w kilku znanych utworach (różne gatunki, tylko pewne fakty); „Zastosuj trzy patenty w jednej piosence”; ta sama prosta piosenka w 3 wersjach gatunkowych; test przekrojowy (≥30% pytań z modułów 6–9) z rozwiązaniami.

## 5. Zasady dodatkowe

- Patenty **nie zastępują** teorii: każdy mechanizm odwołuje się do istniejących lekcji (funkcje, tryby, mapa tonacji, dominanty wtrącone, zapożyczenia, mieszanie trybów, prowadzenie głosów).
- Nie dublować lekcji 5.8 i 11.2–11.8: tamte lekcje uczą podstaw (forma, emocje, melodia, prozodia, reharmonizacja, aranżacja, kompozycja modalna, blokada). Patenty mają być **konkretnymi gotowcami z przepisem**. Gdy patent dotyka tematu z lekcji 5.8 i 11.2–11.8, odsyłamy do tamtej lekcji i dokładamy coś nowego.
- Każdy patent ma wersję w C-dur (dla mapy) i w tonacji gitarowej (dla palców).
- Bez wzmianek o AI.
