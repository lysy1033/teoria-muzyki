---
id: "Z5"
slug: sciaga-progresje-i-nastroje
tytul: "Ściąga: progresje i przepisy na nastroje"
typ: dodatek
poziom: średni
czas_min: 20
wymaga: ["11.2"]
powiazane: ["3.7", "3.8", "5.1", "5.2", "5.3", "5.4", "5.5", "7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "10.2", "10.3", "10.4", "10.5", "10.6", "11.2", "11.5"]
---

# Ściąga: progresje i przepisy na nastroje

> [!cel] Do czego służy ta ściąga
> - Funkcje dźwięków i funkcje akordów w jednym miejscu: skąd bierze się napięcie i spoczynek.
> - Algorytm „Detektyw tonacji” w 6 krokach i odcisk palca tonacji: jak ustalić tonację z samych akordów.
> - Najważniejsze progresje w cyfrach rzymskich i w wygodnych gitarowych tonacjach.
> - Kadencje, dominanty wtrącone, akordy zapożyczone i vampy modalne w pigułce.
> - Paleta nastrojów: od „radośnie” do „mrocznie” – jaki tryb, tempo, progresja i kolor akordów.
>
> **Po co ci to?** Gdy dostajesz rozpiskę akordów, ta strona pomoże ci w minutę ustalić tonację i zrozumieć, co się w niej dzieje. Gdy siadasz do pisania i masz w głowie tylko nastrój, da ci gotowy punkt startu. Potem i tak zmienisz połowę, ale zaczniesz od czegoś, co działa. Szczegóły: moduły 3, 5 i 7 oraz lekcja [11.2](../lekcje/modul-11-songwriting/11-2-harmonia-dla-emocji.md). Całość na jednym arkuszu: ściąga-plakat [Z7](Z7-mapa-tonacji.md).

> Gotowe chwyty kompozytorskie oparte na tych progresjach (zmiana jednego akordu, bas, odroczenie toniki, modulacje i inne) zebrano w ściądze [Z8: patenty songwriterskie](Z8-sciaga-patenty.md).

## Funkcje dźwięków: stabilne i ciążące

Każdy stopień tonacji ma swoją rolę (lekcja [5.1](../lekcje/modul-05-pierwsza-piosenka/5-1-funkcje-dzwiekow.md)). **Stabilne** to 1, 3 i 5, czyli dźwięki akordu toniki: na nich melodia odpoczywa. **Ciążące** to 2, 4, 6 i 7: chcą przejść do stabilnego sąsiada. Półton ciągnie najmocniej.

| Stopień | W C-dur | W G-dur | Rola | Dokąd ciąży | Krok | Siła ciążenia |
|---|---|---|---|---|---|---|
| 1 | C | G | stabilny, „dom” | – | – | – |
| 2 | D | A | ciążący | do 1 albo do 3 | cały ton w dół lub w górę | słaba |
| 3 | E | B | stabilny (tercja toniki) | – | – | – |
| 4 | F | C | ciążący | do 3 | półton w dół | silna |
| 5 | G | D | stabilny (kwinta toniki) | – | – | – |
| 6 | A | E | ciążący | do 5 | cały ton w dół | średnia |
| 7 | B | F# | ciążący, dźwięk prowadzący | do 1 | półton w górę | najsilniejsza |

- **Tryton 4–7 to sprężyna tonacji.** F i B w C-dur (C i F# w G-dur) ciążą w przeciwne strony i rozwiązują się w 3 i 1. Cały tryton mają tylko dwa akordy tonacji: V7 i viiø7 (w trójdźwiękach vii°). Dlatego to one pełnią funkcję dominanty.
- **W tonacji molowej równoległej** te same dźwięki dostają inne role. W a-moll stabilne są A, C i E. B ciąży półtonem do C (2 → b3), F półtonem do E (b6 → 5), D schodzi do C. G leży cały ton pod A i nie prowadzi, dlatego skala harmoniczna podnosi je do G# (lekcja [7.1](../lekcje/modul-07-poza-tonacje/7-1-harmonia-w-molu.md)).
- **Ten sam dźwięk, różne akordy.** Funkcja dźwięku w tonacji się nie zmienia, ale jego rola w akordzie tak: F jest prymą w F, tercją w Dm, septymą w G7 i kwintą (b5) w Bdim. Co z tego wynika dla melodii i improwizacji: lekcje 5.6 i 9.3.

## Mapa funkcji: kto jest kim w tonacji

Funkcja akordu wynika z dźwięków, które zawiera (lekcja [5.2](../lekcje/modul-05-pierwsza-piosenka/5-2-funkcje-akordow.md)).

| Funkcja | Rola | Akord główny | Zastępcy | Dlaczego (dźwięki) | W C-dur | W a-moll |
|---|---|---|---|---|---|---|
| **T** – tonika | dom, spoczynek | I (i) | vi, iii | I to stabilne 1, 3, 5; vi i iii dzielą z nim po dwa dźwięki (iii ma też 7, więc jest słabszy) | C (Am, Em) | t: Am (C) |
| **S** – subdominanta | wyjście z domu | IV (iv) | ii | zawiera 4. stopień (i 6.), ale nie 7. | F (Dm) | s: Dm (B°, F) |
| **D** – dominanta | napięcie, tęsknota za domem | V, V7 | vii° | zawiera 7. stopień, dźwięk prowadzący; V7 i vii° mają cały tryton 4–7 | G, G7 (B°) | D: E, E7 (G#°) |

Typowa podróż: **T → S → D → T**. Rozwiązanie V7 → I to dwa ciążenia naraz: w G7 → C dźwięk B idzie do C (7 → 1), F schodzi na E (4 → 3), a bas G skacze do C.

```grafika
id: g-Z5-01
typ: schemat
tytul: "Podróż funkcji T – S – D – T w C-dur"
opis: >
  Trzy koła w trójkącie, w kolorach funkcji jak w całym kursie (T limonkowy,
  S fuksjowy, D bursztynowy): u góry „S: wyjście” z „F (IV)” i „Dm (ii)”, u dołu
  po lewej „T: dom” z „C (I)” i „Am (vi), Em (iii)”, u dołu po prawej
  „D: napięcie” z „G, G7 (V)” i „B° (vii°)”. Przy kołach szare etykiety
  dźwięków-kluczy: nad S „4 = F (i 6 = A)”, pod T „1 3 5 = C E G”, pod D
  „7 = B (i 4 = F: tryton)”. Strzałki ciągłe: T → S „wychodzę z domu”,
  S → D „robi się napięcie”, D → T najgrubsza „wracam”. Przerywane: S → T
  „amen”, T → D „skrót” (tylko podpis strzałki, to nie kadencja), łuk D → T
  „zwodnicza”. Pod schematem lista „kadencje” w kolejności tabeli niżej:
  doskonała: V-I „wracam”: B → C, F → E; plagalna: IV-I „amen”;
  półkadencja: fraza staje na V (D); zwodnicza: V-vi: G → Am.
alt: "Schemat trzech funkcji harmonicznych w C-dur: tonika, subdominanta i dominanta z akordami, dźwiękami, które o nich decydują, i strzałkami kadencji."
```

## Kadencje: interpunkcja muzyki

| Kadencja | Zapis | W C-dur | Co robią dźwięki | Działa jak… |
|---|---|---|---|---|
| doskonała (autentyczna) | V–I, V7–I | G7 – C | B → C (7 → 1), F → E (4 → 3), bas G → C | kropka |
| plagalna | IV–I | F – C | F → E (4 → 3), A → G (6 → 5); dźwięku prowadzącego brak | łagodne „amen” |
| półkadencja | … – V | Dm – G | fraza staje na akordzie z dźwiękiem prowadzącym B | znak zapytania, przecinek |
| zwodnicza | V–vi | G – Am | B → C i F → E jak zwykle, ale bas G → A (5 → 6) zamiast do C | „!?” – zaskoczenie |
| molowa plagalna (pożyczona) | iv–I | Fm – C | Ab → G (b6 → 5) półtonem | słodko-gorzkie „amen” |
| modalne | bVII–I, IV–i, II–I, bII–i, bVI–bVII–i | Bb – C, F – Cm, D – C, Db – Cm, Ab – Bb – Cm | koniec bez dźwięku prowadzącego | koniec bez dominanty (lekcja [10.2](../lekcje/modul-10-harmonia-modalna/10-2-akordy-charakterystyczne-trybow.md)) |

Więcej: lekcja [5.3](../lekcje/modul-05-pierwsza-piosenka/5-3-kadencje.md). Kadencja to też najmocniejsza poszlaka domu dla detektywa tonacji.

## Odcisk palca tonacji

Trzy ślady, które w tonacji durowej występują tylko raz (lekcja [3.8](../lekcje/modul-03-tonacja/3-8-septymowe-w-tonacji.md)): **jedyny akord 7 (V7)**, **jedyny akord zmniejszony lub m7b5 (vii°, viiø7)** i **jedyna para akordów durowych odległych o cały ton (IV–V)**. Każdy z nich wskazuje zbiór dźwięków, czyli parę: tonację durową i jej molową równoległą. Kto w tej parze jest domem, rozstrzyga dopiero centrum.

| Para tonacji | Jedyny V7 | Jedyny viiø7 (vii°) | Para IV–V w durze (w molu bVI–bVII, od skali molowej VI–VII) | Sygnał molu: durowe V / V7 ze skali harmonicznej |
|---|---|---|---|---|
| C-dur / a-moll | G7 | Bm7b5 (Bdim) | F – G | E / E7 (G#) |
| G-dur / e-moll | D7 | F#m7b5 (F#dim) | C – D | B / B7 (D#) |
| D-dur / h-moll | A7 | C#m7b5 (C#dim) | G – A | F# / F#7 (A#) |
| A-dur / fis-moll | E7 | G#m7b5 (G#dim) | D – E | C# / C#7 (E#) |
| E-dur / cis-moll | B7 | D#m7b5 (D#dim) | A – B | G# / G#7 (B#) |
| F-dur / d-moll | C7 | Em7b5 (Edim) | Bb – C | A / A7 (C#) |

Jak czytać ślad: przy parze IV–V tonika dur leży kwartę nad wyższym akordem (F – G → C). Przy akordzie m7b5 tonika dur leży półton nad jego prymą (Bm7b5 → C). Przy akordzie 7 tonika dur leży kwintę pod nim (G7 → C). W molowej równoległej ten sam zbiór ma inne numery: para IV–V to bVI–bVII, vii° to ii°, a jedyny akord 7 to bVII7 (VII7), np. G7 w a-moll. Jego tryton celuje w C, nie w A, dlatego sam akord 7 nie rozstrzyga, gdzie jest dom.

## Detektyw tonacji: 6 kroków

Ustalenie tonacji to dwa pytania: **jaki zbiór dźwięków?** (kroki 1–3) i **gdzie jest dom?** (krok 4). Kroki 5 i 6 wyjaśniają resztę i sprawdzają wynik. Algorytm rośnie razem z kursem: lekcje [5.5](../lekcje/modul-05-pierwsza-piosenka/5-5-detektyw-tonacji.md) (kroki 1–4), [7.6](../lekcje/modul-07-poza-tonacje/7-6-analiza-utworu.md) (pełny algorytm) i [10.3](../lekcje/modul-10-harmonia-modalna/10-3-detektyw-tonacji-tryby.md) (tryby).

| Krok | Pytanie | Co robisz | Lekcja |
|---|---|---|---|
| **1. Zbierz dźwięki** | Z jakich dźwięków są akordy? | Rozpisz każdy akord, wypisz dźwięki bez powtórzeń, policz krzyżyki i bemole. | 5.5 |
| **2. Szukaj odcisku palca** | Jest para IV–V, akord zmniejszony (m7b5), jedyny akord 7? | Ślad wskazuje zbiór (parę: dur i jego mol równoległy), jeszcze nie dom. | 3.8, 5.5 |
| **3. Dopasuj tonację** | W której tonacji mieści się najwięcej akordów? | Sprawdź kandydata i jego sąsiadów na kole kwintowym. Niepasujące akordy odłóż na bok jako „podejrzane”. | 3.4, 5.5 |
| **4. Znajdź centrum** | Gdzie jest dom? | Kadencje (V–I, IV–I), pierwszy i ostatni akord fraz, najczęstszy i najdłuższy akord, bas i pedał. Centrum rozstrzyga między durem a molem równoległym, a w muzyce modalnej także między trybami. | 5.5, 10.3 |
| **5. Wyjaśnij podejrzanych** | Skąd wzięły się obce akordy? | Sprawdź po kolei: dominanta wtrącona, durowe V w molu, zapożyczenie, modulacja (tabela niżej). | 7.1–7.5 |
| **6. Sprawdź uchem** | Czy dom brzmi jak dom? | Zanuć tonikę na końcu frazy. Da się zanucić dwa domy? Zapisz niejednoznaczność i podaj oba odczytania. | 7.6, 10.3 |

### Krok 5: kim są podejrzani

| Sygnał | Wyjaśnienie | Przykład | Lekcja |
|---|---|---|---|
| akord durowy lub 7, którego pryma leży kwintę nad następnym akordem | dominanta wtrącona (chwilowy dom) | w C-dur: E7 → Am (V7/vi), D7 → G (V7/V), A7 → Dm (V7/ii) | [7.2](../lekcje/modul-07-poza-tonacje/7-2-dominanty-wtracone.md) |
| durowe V lub V7 w tonacji molowej | skala molowa harmoniczna (podniesiony 7. stopień) | w a-moll: E7 → Am (G#) | [7.1](../lekcje/modul-07-poza-tonacje/7-1-harmonia-w-molu.md) |
| akord „z bemolem” w tonacji durowej: iv, bVI, bVII, bIII | zapożyczenie z tonacji jednoimiennej molowej | w C-dur: Fm, Ab, Bb, Eb | [7.5](../lekcje/modul-07-poza-tonacje/7-5-akordy-zapozyczone.md) |
| trwała zmiana zbioru dźwięków i nowa kadencja | modulacja (przeprowadzka) | z C-dur do G-dur: F# zostaje na stałe, a frazy kończy D7 → G | [7.3](../lekcje/modul-07-poza-tonacje/7-3-modulacja.md) |

O tym, czy E7 → Am to dominanta w a-moll, czy dominanta wtrącona w C-dur, decyduje krok 4. Jeśli frazy odpoczywają na Am, domem jest a-moll. Jeśli muzyka płynie dalej i zamyka się na C, E7 to V7/vi.

**W muzyce modalnej krok 4 ma trzy podpunkty** (lekcja [10.3](../lekcje/modul-10-harmonia-modalna/10-3-detektyw-tonacji-tryby.md)): 4a – na którym stopniu gamy macierzystej stoi dom (1 joński, 2 dorycki, 3 frygijski, 4 lidyjski, 5 miksolidyjski, 6 eolski, 7 lokrycki); 4b – czy obok domu pada akord charakterystyczny trybu; 4c – czy akord V7 gamy macierzystej rozwiązuje się do jej toniki (jeśli tak, dom przenosi się tam). Tabela „te same akordy – różne centra”: ściąga [Z4](Z4-sciaga-tryby.md).

### Przykład krok po kroku: C – E7 – Am – F – Fm – C – G7 – C

1. **Dźwięki:** C E G, E G# B D, A C E, F A C, F Ab C, G B D F. Zbiór C-dur (bez znaków) plus dwa obce dźwięki: G# i Ab.
2. **Odcisk palca:** G7 to jedyny akord 7 zbudowany z samych dźwięków bez znaków (E7 ma obce G#, więc odkładasz go jako podejrzanego), a F – G to para durowa o cały ton. Zbiór: C-dur / a-moll.
3. **Dopasowanie:** C, Am, F i G7 mieszczą się w C-dur. Podejrzani: E7 (G#) i Fm (Ab).
4. **Centrum:** początek i koniec na C, kadencja doskonała G7 → C. Dom: **C-dur**.
5. **Podejrzani:** pryma E7 leży kwintę nad A, a po E7 pada Am, więc to V7/vi, dominanta wtrącona. Fm ma Ab, czyli „bemol” w C-dur: iv zapożyczone z c-moll (Fm → C to molowa kadencja plagalna).
6. **Ucho:** zanuć koniec: C.

Wynik: **I – V7/vi – vi – IV – iv – I – V7 – I**. Co grać nad podejrzanymi: nad E7 E frygijska dominanta, nad Fm F dorycki (ściąga-plakat [Z7](Z7-mapa-tonacji.md)).

## Progresje w tonacji durowej

| Progresja | Charakter | C | G | D | A | E | Przykłady (z lekcji 5.4) |
|---|---|---|---|---|---|---|---|
| I – IV – V | prosta, rock'n'rollowa | C – F – G | G – C – D | D – G – A | A – D – E | E – A – B | „La Bamba”, „Twist and Shout”, „Wild Thing” (I–IV–V–IV) |
| I – V – vi – IV | pewna, jasna, „hymn popu” | C – G – Am – F | G – D – Em – C | D – A – Bm – G | A – E – F#m – D | E – B – C#m – A | „Let It Be”, „With or Without You”, „Someone Like You” |
| vi – IV – I – V | tęskna, tonika schowana | Am – F – C – G | Em – C – G – D | Bm – G – D – A | F#m – D – A – E | C#m – A – E – B | „Zombie”, refren „Africa” |
| I – vi – IV – V | nostalgiczna, lata 50. („doo-wop”) | C – Am – F – G | G – Em – C – D | D – Bm – G – A | A – F#m – D – E | E – C#m – A – B | „Stand by Me”, „Every Breath You Take”, zwrotka „Ciągle pada” |
| ii7 – V7 – Imaj7 | jazzowa „cegiełka” | Dm7 – G7 – Cmaj7 | Am7 – D7 – Gmaj7 | Em7 – A7 – Dmaj7 | Bm7 – E7 – Amaj7 | F#m7 – B7 – Emaj7 | „Autumn Leaves” |

> [!gitara] Ta sama pętla, inny nastrój
> I – V – vi – IV, vi – IV – I – V i IV – I – V – vi to te same cztery akordy. Zmienia się tylko, od którego zaczynasz, a z tym zmienia się „dom”, który słyszy słuchacz (lekcja [11.2](../lekcje/modul-11-songwriting/11-2-harmonia-dla-emocji.md)). Detektyw tonacji powie to samo: zbiór jest jeden, a o domu decyduje krok 4.

## Progresje w tonacji molowej

Cyfry z bemolami liczone od gamy durowej na tej samej tonice (jak w lekcjach 7.5, 10.2 i 11.2). W lekcji 7.1 te same akordy zapisujemy III, VI, VII.

| Progresja | Charakter | a-moll | e-moll | d-moll | h-moll (Bm) | Przykłady |
|---|---|---|---|---|---|---|
| i – bVI – bIII – bVII | smutna pętla pop-rockowa | Am – F – C – G | Em – C – G – D | Dm – Bb – F – C | Bm – G – D – A | wariant vi – IV – I – V widziany z molowego domu |
| i – bVI – bVII – i | epicka, „marszowa” | Am – F – G – Am | Em – C – D – Em | Dm – Bb – C – Dm | Bm – G – A – Bm | – |
| i – iv – V7 – i | dramatyczna, klasyczna (durowa dominanta) | Am – Dm – E7 – Am | Em – Am – B7 – Em | Dm – Gm – A7 – Dm | Bm – Em – F#7 – Bm | lekcja 7.1 |
| i – bVII – bVI – V | kadencja andaluzyjska, „hiszpańska” | Am – G – F – E | Em – D – C – B | Dm – C – Bb – A | Bm – A – G – F# | „Hit the Road Jack”, „Runaway” |
| iiø7 – V7 – i | molowe ii–V–i, jazzowe | Bm7b5 – E7 – Am | F#m7b5 – B7 – Em | Em7b5 – A7 – Dm | C#m7b5 – F#7 – Bm | „Autumn Leaves” (wersja w e-moll) |
| i – bVII – bVI | rockowa, opadająca | Am – G – F | Em – D – C | Dm – C – Bb | Bm – A – G | „All Along the Watchtower” (Bob Dylan) |

## Blues 12-taktowy

| Takty 1–4 | Takty 5–8 | Takty 9–12 |
|---|---|---|
| I7 – I7 – I7 – I7 | IV7 – IV7 – I7 – I7 | V7 – IV7 – I7 – I7 |
| A7 – A7 – A7 – A7 | D7 – D7 – A7 – A7 | E7 – D7 – A7 – A7 |

Wszystkie trzy akordy to akordy 7, choć w tonacji durowej tylko V7 jest diatoniczny. Blues to osobny „dialekt” (lekcja [5.4](../lekcje/modul-05-pierwsza-piosenka/5-4-popularne-progresje.md)). Uwaga detektywa: trzy akordy 7 nie oznaczają trzech tonacji, tylko bluesa w A.

## Przyprawy: akordy spoza tonacji

### Dominanty wtrącone (lekcja [7.2](../lekcje/modul-07-poza-tonacje/7-2-dominanty-wtracone.md))

Akord durowy lub 7, który chwilowo robi „dom” z innego akordu tonacji. Zawsze leży **kwintę wyżej** od akordu docelowego i wnosi nowy dźwięk prowadzący do jego prymy (np. G# w E7 ciągnie do A). W C-dur to A7 → Dm (V7/ii), B7 → Em (V7/iii), C7 → F (V7/IV), D7 → G (V7/V) i E7 → Am (V7/vi). Przykłady użycia: C – A7 – Dm – G7 – C, C – B7 – Em, C – C7 – F, C – D7 – G – C, C – E7 – Am – F. Skale nad nimi (lekcja 10.6) i te same dominanty w G-dur: tabela satelitów w ściądze-plakacie [Z7](Z7-mapa-tonacji.md).

### Akordy zapożyczone i mieszanie trybów (lekcje [7.5](../lekcje/modul-07-poza-tonacje/7-5-akordy-zapozyczone.md) i [10.5](../lekcje/modul-10-harmonia-modalna/10-5-mieszanie-trybow.md))

| Akord (w C-dur) | Skąd | Nowy dźwięk | Nastrój | Przepis | Przykład |
|---|---|---|---|---|---|
| iv (Fm) | mol / eolski | Ab | słodko-gorzki, nostalgiczny | I – IV – iv – I: C – F – Fm – C | „Creep” (G – B – C – Cm, czyli I – III – IV – iv) |
| bVII (Bb) | miksolidyjski / mol | Bb | rockowy luz | I – bVII – IV: C – Bb – F | „Hey Jude” (koda: F – Eb – Bb – F), „Sweet Home Alabama” (D – C – G) |
| bVI (Ab) | mol / eolski | Ab, Eb | epicki, filmowy | bVI – bVII – I: Ab – Bb – C | „kadencja Mario” („Super Mario Bros.”; od G: Eb – F – G) |
| bIII (Eb) | mol | Eb, Bb | „ciężki”, rockowy | I – bIII – IV: C – Eb – F | – |
| II (D) | lidyjski | F# | jasny, marzycielski | I – II – IV – I: C – D – F – C | – |
| bII (Db) | frygijski (akord neapolitański) | Db, Ab | mroczny, dramatyczny | bII – V – I albo bII – i | – |

Nad akordem zapożyczonym grasz tryb, z którego go pożyczono, od jego prymy (np. Fm → F dorycki). Skale nad wszystkimi pożyczkami, także w G-dur: tabela satelitów w ściądze-plakacie [Z7](Z7-mapa-tonacji.md).

> [!uwaga] Tonika zostaje
> Akord zapożyczony to wizyta, nie przeprowadzka. Tonacja i tonika się nie zmieniają. Gdy nowe akordy trzymają się dłużej i zamyka je kadencja, to już **modulacja** (lekcja [7.3](../lekcje/modul-07-poza-tonacje/7-3-modulacja.md)).

### Linie basu i line cliché (lekcja [7.4](../lekcje/modul-07-poza-tonacje/7-4-prowadzenie-glosow.md))

- **Opadający bas:** C – G/B – Am – Am/G – F. Ta sama progresja co I – V – vi – IV, ale bas schodzi krokiem.
- **Line cliché:** Am – Am(maj7) – Am7 – Am6. Jeden głos schodzi chromatycznie (A – G# – G – F#), reszta stoi.
- **Pedał:** ten sam dźwięk w basie pod zmieniającymi się akordami, np. C – F/C – G/C – C.
- **Ciążenia jako głosy:** w G7 – C prowadź B → C i F → E w tych samych strunach, a przejście zabrzmi gładko.

## Vampy modalne: dwa akordy, cały nastrój

Szczegóły w ściądze [Z4](Z4-sciaga-tryby.md) i lekcjach [10.2](../lekcje/modul-10-harmonia-modalna/10-2-akordy-charakterystyczne-trybow.md)–[10.4](../lekcje/modul-10-harmonia-modalna/10-4-pisanie-progresji-modalnych.md).

| Tryb | Vamp | Na gitarze | Nastrój |
|---|---|---|---|
| dorycki | i – IV | Em – A, Am7 – D7 | „cool”, funkowy |
| miksolidyjski | I – bVII | D – C, A – G | rockowy luz |
| lidyjski | I – II | G – A, C – D | marzycielski |
| eolski | i – bVI | Am – F | smutny, epicki |
| frygijski | i – bII | Em – F, A5 – Bb5 | mroczny, metalowy |

## Paleta nastrojów

Tabela z lekcji [11.2](../lekcje/modul-11-songwriting/11-2-harmonia-dla-emocji.md), uzupełniona o wskazówki do rytmu harmonicznego i rejestru. Tempo jest orientacyjne.

| Nastrój | Tryb / tonacja | Tempo | Progresja | Kolory akordów | Rytm harmoniczny |
|---|---|---|---|---|---|
| radosny, pogodny | durowa (joński) | 110–140 BPM | I – IV – V (C – F – G); I – V – vi – IV | proste trójdźwięki, add9, sus4 | akord na takt lub szybciej |
| marzycielski, unoszący się | lidyjski | 60–90 BPM | I – II (C – D) nad burdonem na tonice | maj7, add9, długie wybrzmienia | wolno: 2 takty na akord lub dłużej |
| rockowy luz | miksolidyjski | 100–130 BPM | I – bVII – IV (A – G – D) | power chordy, akordy 7, sus4 | akord na takt |
| nostalgiczny, słodko-gorzki | durowa z pożyczkami | 70–100 BPM | I – IV – iv – I (C – F – Fm – C) | maj7, pożyczone iv, add9 | akord na takt |
| smutny, poważny | molowa (eolski) | 60–90 BPM | i – bVI – bVII (Am – F – G) | m7, sus2, add9 | wolno |
| „cool”, bujający | dorycki | 90–120 BPM | i – IV (Am7 – D7) | m7, akordy 7 i 9, m6 | vamp, groove ważniejszy od zmian |
| dramatyczny, namiętny | molowa z durową dominantą | dowolne | i – iv – V7 – i (Am – Dm – E7 – Am); i – bVII – bVI – V (Am – G – F – E) | V7, dim7 | przyspieszaj zmiany przed kadencją |
| mroczny, groźny | frygijski | wolno i ciężko albo bardzo szybko | i – bII (Am – Bb; A5 – Bb5) | power chordy, niskie struny | riff, mało zmian |
| epicki, triumfalny | durowa z bVI i bVII | 80–120 BPM | bVI – bVII – I (Ab – Bb – C) | pełne akordy durowe, power chordy | długie akordy, mocne wejście na I |

```grafika
id: g-Z5-02
typ: infografika
tytul: "Paleta nastrojów: od jasnych do mrocznych"
opis: >
  Pionowa lista dziewięciu kart od najjaśniejszej do najciemniejszej:
  marzycielski (lidyjski: I - II, C - D, 60-90 BPM), radosny (dur: I - IV - V,
  C - F - G, 110-140 BPM), epicki (dur: bVI - bVII - I, Ab - Bb - C, 80-120 BPM),
  rockowy luz (miksolidyjski: I - bVII - IV, A - G - D, 100-130 BPM),
  nostalgiczny (dur z pożyczką: I - IV - iv - I, C - F - Fm - C, 70-100 BPM),
  cool (dorycki: i - IV, Am7 - D7, 90-120 BPM), smutny (eolski: i - bVI - bVII,
  Am - F - G, 60-90 BPM), dramatyczny (mol: i - iv - V7 - i, Am - Dm - E7 - Am,
  tempo dowolne), mroczny (frygijski: i - bII, Am - Bb, wolno i ciężko albo
  bardzo szybko). Na karcie: nazwa nastroju i tempo w pierwszej linii, tryb
  z progresją w cyfrach i akordy w drugiej. Karty durowe bursztynowe, molowe
  indygo (kolory rodzin trybów), legenda. Bez ikon.
alt: "Dziewięć kart nastrojów od marzycielskiego do mrocznego, każda z trybem, progresją w cyfrach rzymskich, akordami i tempem."
```

## Sterowanie napięciem: 8 szybkich trików

1. **Zwrotka od vi, refren od I**, albo zwrotka od I, refren od IV: zmiana punktu startu zmienia energię.
2. **Unikaj toniki** w zwrotce i przedrefrenie, a daj ją dopiero na początku refrenu.
3. **Kończ frazę na V** (półkadencja), żeby słuchacz czekał na ciąg dalszy.
4. **Kadencja zwodnicza** (V – vi) przed ostatnim refrenem przedłuża napięcie.
5. **Przyspiesz rytm harmoniczny** (dwa akordy na takt) przed kulminacją, a zwolnij w refrenie.
6. **Pożycz iv** w ostatnim takcie przed toniką: I – IV – iv – I brzmi jak westchnienie.
7. **Dominanta wtrącona** (np. E7 przed Am) dodaje „szarpnięcia” w znanej progresji.
8. **Modulacja o półton w górę** w ostatnim refrenie: prosta, ale skuteczna (lekcja [7.3](../lekcje/modul-07-poza-tonacje/7-3-modulacja.md)).

## Szybki test

1. Przetransponuj I – V – vi – IV do D-dur.
2. Jaki akord jest V/V w G-dur?
3. Chcesz zwrotkę „cool” i bujającą. Jaki tryb i jaki vamp wybierzesz od E?
4. Rozpiska: Em – C – G – D – Em – B7 – Em. Jaka to tonacja i kim jest B7?
5. Dlaczego Bdim brzmi jak akord, który „prosi się o przejście dalej”?

<details>
<summary>Odpowiedzi</summary>

1. D – A – Bm – G.
2. A lub A7 (prowadzi do D).
3. Dorycki: Em – A (i – IV), np. Em7 – A7 dla bardziej funkowego koloru.
4. Kroki 1–3: Em, C, G i D to zbiór z jednym krzyżykiem, a C – D to para durowa o cały ton, więc G-dur albo e-moll. B7 (D#) to podejrzany. Krok 4: początek i koniec na Em, a B7 → Em zamyka frazę, więc dom to **e-moll**. Krok 5: B7 to durowe V7 ze skali harmonicznej (D# to podniesiony 7. stopień), najmocniejszy sygnał molu.
5. Bdim (B D F) zawiera cały tryton 4–7 tonacji C-dur: B ciąży półtonem w górę do C, F półtonem w dół do E. To akord o funkcji dominanty (zastępczej).
</details>
