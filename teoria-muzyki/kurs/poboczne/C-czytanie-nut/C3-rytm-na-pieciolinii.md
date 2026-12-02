---
id: "C3"
slug: "rytm-na-pieciolinii"
tytul: "Rytm na pięciolinii"
modul: "C"
kurs: "Czytanie nut dla gitarzystów"
modul_tytul: "Czytanie nut dla gitarzystów"
typ: poboczna
poziom: podstawowy
czas_min: 30
wymaga: ["C1", "4.3"]
wprowadza: ["laseczka", "chorągiewka", "belka", "kierunek laseczek", "znaki pauz", "oznaczenie metrum na pięciolinii", "kreska podwójna i końcowa", "oznaczenie tempa w nutach"]
poprzednia: "C2"
nastepna: "C4"
poboczne: []
opcjonalna: false
---

# Rytm na pięciolinii

> [!cel] Czego się nauczysz
> - jak z kształtu nuty odczytać jej długość: główka, laseczka, chorągiewka, belka,
> - w którą stronę rysuje się laseczki i dlaczego belki grupują nuty po uderzeniach,
> - jak wyglądają pauzy i gdzie stoją na pięciolinii,
> - gdzie w zapisie stoi metrum, tempo, kreski taktowe i kreska końcowa,
> - jak zapisuje się kropkę, łuk i triolę.
>
> **Po co ci to?** Wysokość dźwięku to połowa informacji. Druga połowa to rytm, a tego zwykła tabulatura nie pokazuje. Gdy przeczytasz rytm z pięciolinii, zagrasz poprawnie melodię, której nigdy nie słyszałeś, i odczytasz rytm także z zapisu podwójnego (nuty nad tabulaturą).

## Krótkie przypomnienie

W lekcji C1 poznałeś pięciolinię, klucz wiolinowy i główki nut, które mówią, **jaki** dźwięk zagrać. Z lekcji 4.1 znasz puls, tempo w BPM, takt, kreskę taktową i metrum, z lekcji 4.2 wartości rytmiczne i pauzy oraz liczenie `1 i 2 i`, a także kropkę i łuk, a z lekcji 4.3 triolę i swing. Tam opisaliśmy je słowami i liczbami. Dziś zobaczysz, jak wyglądają na pięciolinii.

## Anatomia nuty: z czego odczytać długość

```audio
id: a-C3-01
opis: "Metronom 72 BPM, metrum 4/4. Na strunie G (3.) pusty dźwięk G zagrany kolejno: jedna cała nuta, dwie półnuty, cztery ćwierćnuty, osiem ósemek, szesnaście szesnastek. Lektor przed każdym taktem mówi nazwę wartości."
```

Każda nuta składa się z najwyżej trzech elementów: główki, laseczki oraz chorągiewki albo belki (te dwie nigdy nie występują razem). Główkę już znasz. Teraz pozostałe:

> [!pojecie] Laseczka (ang. *stem*)
> Pionowa kreska przyczepiona do główki. Ma ją każda wartość krótsza od całej nuty.

> [!pojecie] Chorągiewka (ang. *flag*)
> Mały, falisty ogonek na końcu laseczki. Jedna chorągiewka = ósemka, dwie = szesnastka. Każda kolejna chorągiewka skraca nutę o połowę.

> [!pojecie] Belka (ang. *beam*)
> Gruba kreska łącząca laseczki kilku nut. Zastępuje chorągiewki: jedna belka = ósemki, dwie belki = szesnastki.

| Wartość | Główka | Laseczka | Chorągiewki / belki | W 4/4 trwa |
|---|---|---|---|---|
| cała nuta | pusta | brak | – | 4 uderzenia |
| półnuta | pusta | jest | – | 2 uderzenia |
| ćwierćnuta | pełna | jest | – | 1 uderzenie |
| ósemka | pełna | jest | 1 | ½ uderzenia |
| szesnastka | pełna | jest | 2 | ¼ uderzenia |

> [!analogia] Flagi na maszcie
> Pomyśl o laseczce jak o maszcie, a o chorągiewkach jak o flagach. Im więcej flag na maszcie, tym szybciej „wieje” i tym krócej trwa nuta.
> *Gdzie analogia się psuje:* prawdziwy wiatr przyspiesza płynnie, a każda chorągiewka skraca nutę dokładnie o połowę.

### W którą stronę rysuje się laseczkę?

Zasada jest prosta i dotyczy wyglądu, a nie brzmienia:
- nuta **poniżej 3. linii**: laseczka **w górę**, po **prawej** stronie główki,
- nuta **na 3. linii lub wyżej**: laseczka **w dół**, po **lewej** stronie główki (dla nuty na samej 3. linii to zwyczaj, a nie sztywna reguła).

W grupie nut pod belką wszystkie laseczki idą w tę samą stronę, a decyduje nuta leżąca najdalej od 3. linii. Chorągiewka zawsze odchodzi w prawo. Dzięki tym zasadom nuty nie wystają daleko poza pięciolinię i zapis jest czytelny.

> [!uwaga] Laseczka w dół to nie „niżej”
> Kierunek laseczki nic nie mówi o wysokości ani o długości dźwięku. Ćwierćnuta z laseczką w górę i ćwierćnuta z laseczką w dół trwają tyle samo. O wysokości decyduje tylko miejsce główki.

### Belki pokazują puls

Belki nie łączą nut przypadkowo. Grupują je tak, żeby oko widziało uderzenia pulsu. W 4/4 dwie ósemki pod belką to jedno „1 i”, a cztery szesnastki pod podwójną belką to jedno „1 e i a”. Wolno też połączyć cztery ósemki w obrębie jednej połowy taktu (na „1 i 2 i” albo „3 i 4 i”), ale belka nie przechodzi przez środek taktu, z „2 i” na „3”.

```grafika
id: g-C3-01
typ: pieciolinia
tytul: "Anatomia nuty i kierunek laseczek"
opis: >
  Plik SVG, cztery części jedna pod drugą. 1) „budowa nuty”: powiększona
  ósemka (pełna główka, laseczka w górę po prawej, chorągiewka) z podpisami
  „główka”, „laseczka”, „chorągiewka”; obok dwie ósemki pod belką z podpisem
  „belka”. 2) „kierunek laseczek”: pięciolinia z kluczem wiolinowym i 4/4,
  ćwierćnuty E4 i A4 (laseczki w górę po prawej), B4 i E5 (laseczki w dół po
  lewej); 3. linia podświetlona w kolorze k-3, obok opis: poniżej w górę z
  prawej, na niej i wyżej w dół z lewej. 3) „belki grupują ósemki po
  uderzeniach”: takt ośmiu ósemek C5 D5 E5 F5 | E5 D5 C5 B4 w dwóch grupach po
  cztery (laseczki w dół), przerywana linia „połowa taktu”, pod spodem
  liczenie 1 i 2 i 3 i 4 i. 4) Mniejsza błędna wersja z jedną belką przez
  osiem nut, przekreślona (k-6), z podpisem „źle: jedna belka przez środek
  taktu”.
alt: "Budowa nuty (główka, laseczka, chorągiewka, belka). Nuty poniżej 3. linii mają laseczki w górę, od 3. linii w dół. Belki łączą ósemki najwyżej do połowy taktu, nie przez jego środek."
```

## Pauzy na pięciolinii

Każda wartość ma swoją pauzę (lekcja 4.2). Na pięciolinii wyglądają tak:

| Pauza | Wygląd | Miejsce |
|---|---|---|
| całonutowa | czarny prostokąt **wiszący** pod linią | pod 4. linią |
| półnutowa | czarny prostokąt **leżący** na linii | na 3. linii |
| ćwierćnutowa | pionowy zygzak | na środku pięciolinii |
| ósemkowa | ukośna kreska z jednym „oczkiem” (jak cyfra 7) | na środku pięciolinii |
| szesnastkowa | ukośna kreska z dwoma „oczkami” | na środku pięciolinii |

Jak odróżnić całonutową od półnutowej? Całonutowa jest „cięższa”, więc **wisi** jak płaszcz na wieszaku. Półnutowa jest lżejsza, więc **siedzi** na linii jak kapelusz. Pauza całonutowa ma też drugą rolę: oznacza **cały takt ciszy** w każdym metrum, także w 3/4.

```grafika
id: g-C3-02
typ: pieciolinia
tytul: "Pauzy na pięciolinii"
opis: >
  Plik SVG, dwie pięciolinie z kluczem wiolinowym. Górna: pauza całonutowa
  (prostokąt wiszący pod 4. linią) i półnutowa (prostokąt leżący na 3. linii);
  4. i 3. linia podświetlone w kolorze k-3; pod pauzami nazwa, „4 uderzenia” /
  „2 uderzenia” i w kolorze k-3 „wisi pod 4. linią” / „siedzi na 3. linii”.
  Dolna: pauzy ćwierćnutowa, ósemkowa i szesnastkowa, pod każdą nazwa i czas
  (1, ½, ¼ uderzenia). Na dole: „czas trwania w metrum 4/4”.
alt: "Pięć pauz: całonutowa wisi pod 4. linią, półnutowa siedzi na 3. linii, ćwierćnutowa to zygzak, a ósemkowa i szesnastkowa to kreski z jednym i dwoma oczkami."
```

## Początek linijki: klucz, metrum, tempo

Na początku utworu elementy stoją zawsze w tej samej kolejności: **klucz**, potem znaki przykluczowe (poznasz je w lekcji C4), potem **metrum**.

Metrum z lekcji 4.1 zapisuje się dwiema dużymi cyframi jedna nad drugą, wpisanymi w pięciolinię: górna zajmuje górną połowę, dolna dolną. Pisze się je tylko na początku utworu i tam, gdzie metrum się zmienia. Zamiast 4/4 możesz zobaczyć dużą literę **C** (ang. *common time*).

Nad pięciolinią, na początku, stoi zwykle **tempo**, na przykład ♩ = 80. Znaczy to: 80 ćwierćnut na minutę, czyli 80 BPM. Czasem zamiast liczby jest słowo, np. *Andante* (dość wolno, „spokojnym krokiem”) albo *Allegro* (szybko).

> [!pojecie] Oznaczenie metrum i tempa w nutach (ang. *time signature*, *tempo marking*)
> Metrum: dwie cyfry jedna nad drugą zaraz po kluczu (górna = ile uderzeń w takcie, dolna = jaka wartość jest uderzeniem). Tempo: nad pięciolinią, w postaci „nuta = liczba” albo włoskiego słowa.

Kreska taktowa przecina pięciolinię od 1. do 5. linii. Do tego dwie odmiany:
- **kreska podwójna** (dwie cienkie): koniec fragmentu, np. zwrotki,
- **kreska końcowa** (cienka i gruba): koniec utworu.

> [!pojecie] Kreska podwójna i końcowa (ang. *double bar line*, *final bar line*)
> Dwie cienkie kreski oddzielają części utworu. Cienka i gruba kreska kończą utwór.

## Kropka, łuk i triola w zapisie

**Kropka** stoi tuż za główką, po prawej. Jeśli nuta leży w polu, kropka jest w tym samym polu. Jeśli nuta leży na linii, kropkę stawia się w polu **nad** linią, żeby nie zlała się z linią.

**Łuk** (dokładniej: łuk przedłużający, ang. *tie*) to łagodna krzywa łącząca dwie sąsiednie główki **tej samej wysokości**. Rysuje się go po stronie przeciwnej do laseczek. Często przechodzi przez kreskę taktową, jak „płot” z lekcji 4.2. Uwaga: w lekcji C4 poznasz bardzo podobnie wyglądający łuk nad nutami o **różnych** wysokościach. Ten oznacza coś innego.

**Triola** to trzy nuty połączone belką (albo spięte nawiasem) z małą cyfrą **3** nad lub pod grupą. Liczysz ją `1 o la`, jak w lekcji 4.3.

**Swing** w nutach: ósemki zapisuje się jak zwykle, równo, a na początku utworu stoi słowo *Swing* albo mały wzór: dwie ósemki = ćwierćnuta i ósemka pod klamrą trioli z cyfrą 3 (czyli triola, w której dwie pierwsze nuty połączono łukiem, jak w lekcji 4.3). Grający wie, że ma je kołysać.

> [!gitara] Rytm czytasz okiem, pulsem i ręką
> Zanim zagrasz pierwszy dźwięk, przeczytaj rytm na głos, licząc `1 i 2 i` i klaszcząc tylko na nutach. Dopiero potem dołóż wysokości i gryf. Dwie trudności naraz to za dużo nawet dla zawodowców. Prawa ręka gra kostką w dół na liczbach i w górę na „i”, jak w strummingu z lekcji 4.2.

## Pierwsze czytanie: „Panie Janie”

Zastosuj wszystko naraz. Oto „Panie Janie” (melodia ludowa, domena publiczna) zaczynająca się od C, w metrum 4/4. Nuty i rytm:

| Takt | Nuty (wartości) | Liczenie |
|---|---|---|
| 1, 2 | C D E C (ćwierćnuty) | 1 2 3 4 |
| 3, 4 | E F (ćwierćnuty), G (półnuta) | 1 2 3 (4) |
| 5, 6 | G A G F (ósemki w dwóch parach, każda para pod jedną belką), E C (ćwierćnuty) | 1 i 2 i 3 4 |
| 7, 8 | C (ćwierćnuta), G niskie (ćwierćnuta), C (półnuta) | 1 2 3 (4) |

W zapisie gitarowym: C to środkowe C (1. linia dodana), D pod pięciolinią, E na 1. linii, F w 1. polu, G na 2. linii, A w 2. polu, a „niskie G” wisi pod 2. linią dodaną. Wszystko w I pozycji:

```tab
e|-------------|-------------|----------|----------|-------------------|-------------------|----------|-----------|
B|-------------|-------------|----------|----------|-------------------|-------------------|----------|-----------|
G|-------------|-------------|--------0-|--------0-|--0--2--0----------|--0--2--0----------|----------|-----------|
D|-----0--2----|-----0--2----|--2--3----|--2--3----|-----------3--2----|-----------3--2----|----------|-----------|
A|--3--------3-|--3--------3-|----------|----------|-----------------3-|-----------------3-|--3-----3-|--3-----3--|
E|-------------|-------------|----------|----------|-------------------|-------------------|-----3----|-----3-----|
    C  D  E  C    C  D  E  C    E  F  G    E  F  G    G  A  G  F  E  C    G  A  G  F  E  C    C  G  C    C  G  C
```

Najpierw wyklaszcz rytm całości z liczeniem, potem zagraj.

```grafika
id: g-C3-03
typ: pieciolinia
tytul: "„Panie Janie”: zapis z rytmem"
opis: >
  Plik SVG. Cztery linijki po dwa takty, klucz wiolinowy z ósemką, w pierwszej
  metrum 4/4 (podpis „metrum”), nad nią tempo: ćwierćnuta = 90 (podpis
  „tempo”). Takty 1-2: ćwierćnuty C4 D4 E4 C4. Takty 3-4: ćwierćnuty E4 F4,
  półnuta G4. Takty 5-6: ósemki G4 A4 i G4 F4 (pary pod belką), ćwierćnuty E4
  C4. Takty 7-8: ćwierćnuty C4 i G3 (pod 2. linią dodaną), półnuta C4. Na
  końcu kreska końcowa z podpisem „koniec utworu”. Pod nutami liczenie: 1 2 3
  4, 1 2 3 (4), 1 i 2 i 3 4.
alt: "Melodia „Panie Janie” w nutach: osiem taktów 4/4 z ćwierćnutami, półnutami i ósemkami, z liczeniem pod nutami i kreską końcową na końcu."
```

## Ćwiczenia

1. **[Teoria]** Narysuj (albo opisz słowami): ćwierćnutę na 2. linii, półnutę na 4. linii, dwie ósemki pod belką w 3. polu. W którą stronę pójdą laseczki?
2. **[Teoria]** W takcie 4/4 stoją: półnuta z kropką i jedna brakująca wartość. Jaka nuta lub pauza dopełni takt? A w 3/4: ćwierćnuta, pauza ósemkowa i co jeszcze, żeby takt był pełny (podaj jedną możliwość)?
3. **[Na gitarze]** „Oda do radości” w I pozycji (lekcja C2): E E F G | G F E D | C C D E | E. D D. Ostatni takt to ćwierćnuta z kropką (E), ósemka (D) i półnuta (D). Wyklaszcz, potem zagraj w tempie 70 BPM.
4. **[Słuch]** Zagraj na pustej strunie G (3.) cztery ósemki, a potem dwie triole ósemkowe (każda na jedno uderzenie). Czy słyszysz różnicę w „kołysaniu”? Jak zapisałbyś oba rytmy na pięciolinii?
5. **[Kreatywne]** Ułóż dwutaktowy rytm w 4/4, w którym jest co najmniej jedna pauza, jedna para ósemek i jeden łuk przez kreskę taktową. Zapisz go na nucie G (2. linia) i zagraj na pustej strunie G (3.).

## Podsumowanie

- Długość nuty czytasz z **główki** (pusta/pełna), **laseczki** oraz **chorągiewek** lub **belek**.
- Poniżej 3. linii laseczka w górę po prawej, od 3. linii w dół po lewej. Kierunek nie zmienia brzmienia.
- **Belki** grupują nuty po uderzeniach pulsu, dzięki czemu widać, gdzie wypada „1”, „2”, „3”, „4”.
- Pauza całonutowa **wisi** pod 4. linią, półnutowa **siedzi** na 3. linii.
- Kolejność na początku: klucz, (znaki przykluczowe), metrum. Tempo stoi nad pięciolinią.
- Kropka za główką, łuk między nutami tej samej wysokości, triola z cyfrą 3.
- Kreska podwójna kończy część, kreska końcowa (cienka + gruba) kończy utwór.

## Sprawdź się

1. Czym różni się wyglądem półnuta od ćwierćnuty?
2. Nuta stoi w 4. polu. W którą stronę i po której stronie główki pójdzie laseczka?
3. Jak odróżnisz pauzę całonutową od półnutowej?
4. Co oznacza zapis ♩ = 120 nad pięciolinią?
5. (Powtórka z 4.2) Ile trwa w 4/4 półnuta z kropką i jak zapiszesz kropkę przy nucie na 2. linii?

<details>
<summary>Odpowiedzi</summary>

**Quiz**
1. Półnuta ma pustą główkę, ćwierćnuta pełną. Obie mają laseczkę.
2. W dół, po lewej stronie główki (nuta jest powyżej 3. linii).
3. Całonutowa wisi pod 4. linią, półnutowa leży na 3. linii.
4. Tempo: 120 ćwierćnut na minutę, czyli 120 BPM.
5. Trzy uderzenia (2 + 1). Kropkę stawia się za główką, w polu nad 2. linią, czyli w 2. polu.

**Ćwiczenie 1**
Ćwierćnuta na 2. linii (G): laseczka w górę, po prawej. Półnuta na 4. linii (D): laseczka w dół, po lewej. Ósemki w 3. polu (C): powyżej 3. linii, więc laseczki w dół, po lewej, połączone jedną belką.

**Ćwiczenie 2**
4/4: półnuta z kropką trwa 3 uderzenia, więc brakuje jednej ćwierćnuty (albo pauzy ćwierćnutowej). 3/4: ćwierćnuta (1) + pauza ósemkowa (½) = 1½, brakuje 1½ uderzenia, np. ósemka (dopełnia 2. uderzenie) i ćwierćnuta (3. uderzenie). Ćwierćnuta z kropką też trwa 1½, ale zaczęta na „2 i” zasłoniłaby początek 3. uderzenia, więc w poprawnym zapisie się jej tu unika.

**Ćwiczenie 4**
Ósemki: cztery nuty pod belkami po dwie (lub cztery), liczenie `1 i 2 i`. Triole: dwie grupy po trzy ósemki pod belką, z cyfrą 3 nad każdą grupą, liczenie `1 o la 2 o la`.
</details>

## Nowe pojęcia

| Pojęcie | Po angielsku | W skrócie |
|---|---|---|
| laseczka | stem | pionowa kreska przy główce |
| chorągiewka | flag | ogonek: 1 = ósemka, 2 = szesnastka |
| belka | beam | łączy laseczki, grupuje po uderzeniach |
| kierunek laseczek | stem direction | poniżej 3. linii w górę, od 3. linii w dół |
| znaki pauz | rests | całonutowa wisi, półnutowa siedzi, reszta na środku |
| oznaczenie metrum i tempa | time signature, tempo marking | cyfry po kluczu, ♩ = BPM nad pięciolinią |
| kreska podwójna / końcowa | double / final bar line | koniec części / koniec utworu |

## Co dalej?

W lekcji C4 dołożymy ostatnie elementy zapisu: znaki przykluczowe na pięciolinii, znaki przygodne w środku taktu, skoki w zapisie (repetycje, volty, D.C., D.S., coda) oraz dynamikę i artykulację.
