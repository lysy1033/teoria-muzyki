---
id: "A2"
slug: "symbole-technik-w-tabulaturze"
tytul: "Symbole technik w tabulaturze"
modul: "A"
kurs: "Czytanie tabulatury"
modul_tytul: "Czytanie tabulatury"
typ: poboczna
poziom: podstawowy
czas_min: 25
wymaga: ["A1"]
wprowadza: ["hammer-on", "pull-off", "slajd", "podciąganie (bending)", "opuszczenie (release)", "pre-bend", "wibrato", "dźwięk stłumiony (dead note)", "palm muting", "zapis flażoletu (harm., <12>)", "let ring", "tapping", "legenda tabulatury"]
poprzednia: "A1"
nastepna: "A3"
poboczne: []
opcjonalna: true
---

# Symbole technik w tabulaturze

> [!uwaga] Kurs opcjonalny
> To kurs opcjonalny dla tych, którzy nie czytają jeszcze symboli technik w tabulaturze. Polecamy go w autodiagnozie w lekcji 0.1. Jeśli czytasz te symbole bez kłopotu, możesz go pominąć.

> [!cel] Czego się nauczysz
> - co znaczą litery i znaczki między liczbami: `h`, `p`, `/`, `\`, `b`, `r`, `pb`, `~`, `x`, `PM`, `harm.`, `let ring` i `t`,
> - jak wykonać każdą z tych technik w najprostszej postaci,
> - dlaczego zawsze warto zajrzeć do legendy tabulatury.
>
> **Po co ci to?** Same liczby dają poprawne dźwięki, ale to symbole sprawiają, że zagrywka brzmi jak na płycie. Po tej lekcji tabulatura z internetu przestanie wyglądać jak hasło do Wi-Fi. Zobaczysz w niej instrukcję: tu wbij palec, tu przesuń, tu podciągnij strunę.

## Krótkie przypomnienie

Z lekcji A1 wiesz, że sześć linii tabulatury to sześć strun (górna to struna 1., najcieńsza), a liczby to numery progów. Czytasz od lewej do prawej, a liczby w jednej kolumnie grasz razem. Liczby mówią, **gdzie** zagrać. Dziś dokładamy symbole, które mówią **jak**.

## Liczby to słowa, symbole to interpunkcja

> [!analogia] SMS bez emotikonów
> Napisz komuś „no dobrze”. A teraz „no dobrze!” i „no dobrze…”. Słowa te same, a znaczenie zupełnie inne. Liczby w tabulaturze są jak słowa, a symbole technik jak interpunkcja i emotikony: mówią, z jakim wyrazem te słowa „wypowiedzieć”.
> *Gdzie analogia się psuje:* interpunkcji uczy jedna szkolna reguła. Symbole w tabulaturach różnią się zależnie od autora, dlatego dobre taby mają na początku legendę.

> [!pojecie] Legenda tabulatury (ang. *tab legend*, *tab key*)
> Spis symboli użytych w danej tabulaturze, zwykle na jej początku. Gdy symbol cię zaskoczy, najpierw zajrzyj tam.

Poniżej poznasz zapis najczęstszy. Symbole układają się w cztery rodziny.

```grafika
id: g-A2-01
typ: tabela-graficzna
tytul: "Ściąga: symbole technik w tabulaturze"
opis: >
  Tabela w czterech kolorowych blokach (każdy blok ma nagłówek-pasek),
  trzy kolumny: „Symbol” (czcionka o stałej szerokości), „Nazwa”, „Co
  robisz”. Blok 1, zielony, „Łączenie dźwięków”: 5h7 – hammer-on – wbij
  palec na 7. próg bez uderzania struny; 7p5 – pull-off – zerwij palec
  z 7. progu, brzmi 5.; 5/7 – slajd w górę – przesuń palec z 5. na 7. próg;
  7\5 – slajd w dół – przesuń palec z 7. na 5. próg; t12 – tapping – stuknij
  w 12. próg palcem prawej ręki. Blok 2, pomarańczowy, „Zmiana wysokości”:
  7b9 – podciągnięcie – wypchnij strunę na 7. progu, aż zabrzmi jak 9.;
  7b9r7 – podciągnięcie i opuszczenie – podciągnij i wróć; 7pb9 – pre-bend
  – najpierw podciągnij, potem uderz; 7~~~ – wibrato – rozkołysz dźwięk.
  Blok 3, szary, „Tłumienie i wybrzmiewanie”: x – dźwięk stłumiony – stuk
  zamiast dźwięku; PM – palm muting – bok dłoni na strunach przy mostku;
  let ring – pozwól wybrzmieć. Blok 4, niebieski, „Dźwięki specjalne”:
  <12> lub 12 harm. – flażolet naturalny – dotknij struny nad prętem 12.
  progu, nie dociskaj. Pod tabelą drobnym drukiem: „Zapis bywa różny.
  Sprawdź legendę swojej tabulatury”.
dane:
  tabela:
    kolumny: ["Symbol", "Nazwa", "Co robisz"]
    naglowek_wierszy: false
    wiersze:
      - [{t: "**Łączenie dźwięków**", kolumny: 3, rola: k7}]
      - [{t: "**5h7**", mono: true, rola: k7}, "hammer-on", "wbij palec na 7. próg bez uderzania struny"]
      - [{t: "**7p5**", mono: true, rola: k7}, "pull-off", "zerwij palec z 7. progu, brzmi 5."]
      - [{t: "**5/7**", mono: true, rola: k7}, "slajd w górę", "przesuń palec z 5. na 7. próg"]
      - [{t: '**7\5**', mono: true, rola: k7}, "slajd w dół", "przesuń palec z 7. na 5. próg"]
      - [{t: "**t12**", mono: true, rola: k7}, "tapping", "stuknij w 12. próg palcem prawej ręki"]
      - [{t: "**Zmiana wysokości**", kolumny: 3, rola: k3}]
      - [{t: "**7b9**", mono: true, rola: k3}, "podciągnięcie", "wypchnij strunę na 7. progu, aż zabrzmi jak 9."]
      - [{t: "**7b9r7**", mono: true, rola: k3}, "podciągnięcie i opuszczenie", "podciągnij i wróć"]
      - [{t: "**7pb9**", mono: true, rola: k3}, "pre-bend", "najpierw podciągnij, potem uderz"]
      - [{t: "**7~~~**", mono: true, rola: k3}, "wibrato", "rozkołysz dźwięk"]
      - [{t: "**Tłumienie i wybrzmiewanie**", kolumny: 3, rola: k8}]
      - [{t: "**x**", mono: true, rola: k8}, "dźwięk stłumiony", "stuk zamiast dźwięku"]
      - [{t: "**PM**", mono: true, rola: k8}, "palm muting", "bok dłoni na strunach przy mostku"]
      - [{t: "**let ring**", mono: true, rola: k8}, "let ring", "pozwól wybrzmieć"]
      - [{t: "**Dźwięki specjalne**", kolumny: 3, rola: k1}]
      - [{t: "**<12>**\n**lub 12 harm.**", mono: true, rola: k1}, "flażolet naturalny", "dotknij struny nad prętem 12. progu, nie dociskaj"]
    uwaga: "Zapis bywa różny. Sprawdź legendę swojej tabulatury."
alt: "Tabela symboli tabulatury w czterech grupach: łączenie dźwięków (h, p, slajdy, t), zmiana wysokości (b, r, pb, wibrato), tłumienie i wybrzmiewanie (x, PM, let ring) oraz flażolet."
```

## Rodzina pierwsza: łączenie dźwięków (h, p, /, \, t)

Zwykle każdy dźwięk dostaje osobne uderzenie prawej ręki. Symbole z tej rodziny mówią: **kolejny dźwięk wydobądź samą lewą ręką**, bez nowego uderzenia. Dźwięki zlewają się wtedy płynnie, jak sylaby wypowiedziane na jednym oddechu.

> [!pojecie] Hammer-on (symbol `h`)
> „Wbicie” palca. Zagraj dźwięk, a potem mocno i szybko opuść kolejny palec na wyższy próg tej samej struny. Struna zabrzmi wyżej bez uderzenia prawą ręką. Zapis `5h7`: zagraj 5. próg, wbij palec na 7.

> [!pojecie] Pull-off (symbol `p`)
> Odwrotność hammer-on. Palec zrywa się ze struny, lekko ją przy tym zaczepiając, i odsłania niższy próg. Zapis `7p5`: zagraj 7. próg, zerwij palec, zabrzmi 5. Palec na 5. progu musi leżeć na strunie już wcześniej.

> [!pojecie] Slajd (symbole `/` i `\`; ang. *slide*)
> Ślizg. Zagraj dźwięk i przesuń palec po strunie na inny próg, nie odrywając go i nie puszczając docisku. `5/7` to slajd w stronę korpusu, `7\5` w stronę główki. Niektórzy autorzy piszą po prostu `5s7`.

```tab
e|-----------------------|
B|-----------------------|
G|-5h7---7p5---5/7---7\5-|
D|-----------------------|
A|-----------------------|
E|-----------------------|
```

> [!gitara] Jak to zagrać
> Ustaw rękę w V pozycji na strunie 3. Palec 1 leży na 5. progu, palec 3 czeka nad 7. Przy `5h7` uderz strunę raz i wbij palec 3 jak mały młoteczek, tuż przed prętem. Przy `7p5` nie podnoś palca 3 prosto w górę, tylko ściągnij go lekko w stronę podłogi, jakbyś szarpał strunę. Przy slajdach prowadź palec 3 po strunie i zatrzymaj go dokładnie na docelowym progu.

Symbole można łączyć w łańcuszki. `5h7p5` to trzy dźwięki z jednego uderzenia: 5., 7. i znów 5. próg. Samotny ukośnik przed liczbą, na przykład `/7`, znaczy: wjedź na 7. próg slajdem z bliżej nieokreślonego, niższego miejsca.

> [!pojecie] Tapping (symbol `t`)
> Hammer-on wykonany palcem **prawej** ręki na gryfie. `t12` znaczy: stuknij mocno w 12. próg palcem prawej ręki (zwykle wskazującym lub środkowym). Najczęściej zaraz potem następuje pull-off tym samym palcem.

```tab
e|-----------------|
B|-t12p5h8-t12p5h8-|
G|-----------------|
D|-----------------|
A|-----------------|
E|-----------------|
```

Czytamy: prawa ręka stuka w 12. próg i zrywa się ze struny (brzmi 5. próg, trzymany palcem 1 lewej ręki), po czym palec 4 lewej ręki wbija się na 8. próg. I od nowa.

> [!ciekawostka] Dwie ręce na gryfie
> Tapping rozsławił Eddie Van Halen instrumentalną miniaturą „Eruption” (1978). Dla wielu gitarzystów był to szok: szybkie kaskady dźwięków, w których prawa ręka zamiast szarpać struny, stuka palcem w gryf. Kostkę Van Halen trzymał przy tym schowaną między kciukiem a palcem środkowym.

## Rodzina druga: zmiana wysokości (b, r, pb, ~)

Tu palec zostaje na swoim progu, a zmienia się napięcie struny. Im mocniej ją naciągasz, tym wyżej brzmi.

> [!pojecie] Podciąganie (symbol `b`; ang. *bend*, *bending*)
> Wypychasz przyciśniętą strunę w poprzek gryfu, aż dźwięk podniesie się do wysokości innego progu. `7b9`: zagraj 7. próg i podciągaj strunę, aż zabrzmi tak, jak brzmi 9. próg.

> [!pojecie] Opuszczenie (symbol `r`; ang. *release*)
> Powrót podciągniętej struny na miejsce, tak by dźwięk słyszalnie opadł. `7b9r7`: podciągnij do brzmienia 9. progu i wróć do brzmienia 7.

> [!pojecie] Pre-bend (symbol `pb`)
> Podciągnięcie „po cichu”. Najpierw naciągasz strunę, dopiero potem ją uderzasz, więc słychać od razu dźwięk docelowy. `7pb9r7`: podciągnij bezgłośnie, uderz (brzmi jak 9. próg) i opuść do 7.

> [!pojecie] Wibrato (symbol `~`; ang. *vibrato*)
> Rozkołysanie dźwięku: seria drobnych, rytmicznych podciągnięć i powrotów. Im dłuższa falka `~~~~`, tym dłużej trzymasz wibrato.

```tab
e|-----------------------------|
B|-----------------------------|
G|-7b9---7b9r7---7pb9r7---7~~~-|
D|-----------------------------|
A|-----------------------------|
E|-----------------------------|
```

W drukowanych tabulaturach zamiast litery `b` zobaczysz łukowatą strzałkę z napisem. **full** oznacza podciągnięcie o tyle, ile dają dwa progi. **1/2** to odpowiednik jednego progu. (Te dwie odległości mają w teorii własne nazwy: cały ton i półton. Poznasz je w lekcji 1.2.)

> [!gitara] Podciąganie bez bólu
> Strunę na 7. progu przyciśnij palcem 3, a palce 1 i 2 połóż na tej samej strunie tuż za nim. Pchają we trzech. Struny 1.–3. wypychaj w stronę sufitu, struny 4.–6. ściągaj w stronę podłogi. Ruch ma wyjść z obrotu nadgarstka, a nie z samych palców. Na gitarze klasycznej z nylonowymi strunami podciąganie daje niewielki efekt, więc się nie zrażaj.

> [!uwaga] Częsty błąd: podciąganie „na oko”
> Podciągnięcie ma trafić w konkretny dźwięk. Zanim zagrasz `7b9`, zagraj zwyczajnie 9. próg i zapamiętaj brzmienie. Potem podciągaj z 7. progu, aż usłyszysz to samo. Za nisko podciągnięta struna brzmi po prostu fałszywie.

```grafika
id: g-A2-02
typ: ilustracja
tytul: "Podciąganie struny: 7b9"
opis: >
  Dwa rysunki fragmentu gryfu obok siebie (widok z przodu, progi 5–9,
  sześć strun, struna 1. na dole rysunku tak jak widzi ją grający). Lewy
  rysunek, podpis „przed”: struna 3. prosta, palec 3 (kółko z cyfrą 3) na
  7. progu, palce 1 i 2 (kółka z cyframi) na tej samej strunie na progach
  5. i 6. Prawy rysunek, podpis „po”: ta sama struna 3. wygięta w łuk
  w stronę struny 6. (ku górze rysunku), palce przesunięte razem z nią;
  pomarańczowa strzałka wzdłuż kierunku pchania z podpisem „pchaj trzema
  palcami”. Nad prawym rysunkiem dymek: „brzmi jak 9. próg”. Na obu
  rysunkach 9. próg struny 3. oznaczony pustym, przerywanym kółkiem
  z podpisem „dźwięk docelowy”. Pod spodem zapis: 7b9.
alt: "Dwa rysunki gryfu: przed podciągnięciem struna 3. jest prosta, po podciągnięciu wygięta ku górze przez trzy palce i brzmi jak 9. próg."
```

## Rodzina trzecia: tłumienie i wybrzmiewanie (x, PM, let ring)

> [!pojecie] Dźwięk stłumiony (symbol `x`; ang. *dead note*, *muted note*)
> Stuk bez wyraźnej wysokości. Lewa ręka tylko **dotyka** struny, nie dociskając jej do progu, a prawa uderza normalnie. `x` stoi na linii w miejscu liczby.

> [!pojecie] Palm muting (symbol `PM` lub `P.M.`)
> Tłumienie bokiem prawej dłoni. Kładziesz jej krawędź (tę od małego palca) lekko na strunach tuż przy mostku i grasz. Dźwięk staje się krótki, głuchy i „pykający”. Napis `PM` z kreskami stoi nad tabulaturą i pokazuje, jak długo tłumić.

> [!pojecie] Let ring
> Po angielsku „pozwól dzwonić”. Nie tłum strun i nie odrywaj palców: każdy dźwięk ma brzmieć tak długo, jak się da, i nakładać się na następne. Napis stoi nad tabulaturą, podobnie jak `PM`.

```tab
   PM----------|
e|-----------------------|
B|-----------------------|
G|-----------------x-x---|
D|-----------------x-x---|
A|-----------------x-x---|
E|-0-0-0-0-0-0-----------|
```

Sześć uderzeń w pustą strunę 6. tłumisz bokiem dłoni. Potem dwa razy uderzasz stłumione struny 5., 4. i 3. naraz: wychodzi perkusyjne „czk-czk”.

```tab
   let ring--------|
e|-----------0-----|
B|---------0-------|
G|-------0---------|
D|-----2-----------|
A|---2-------------|
E|-0---------------|
```

To chwyt z lekcji A1 zagrany struna po strunie. Dzięki `let ring` nie skracasz żadnego dźwięku i na końcu brzmią wszystkie struny.

```grafika
id: g-A2-03
typ: ilustracja
tytul: "Palm muting: gdzie położyć dłoń"
opis: >
  Widok z góry na fragment korpusu gitary przy mostku: sześć strun biegnie
  poziomo, mostek po prawej (podpis „mostek” ze strzałką), po lewej podpis „←
  w stronę gryfu”. Krawędź prawej dłoni narysowana jako wąski, zaokrąglony
  kontur leżący w poprzek strun tuż przed mostkiem, z podpisem „krawędź
  dłoni”. Pod nią jasny pas w kolorze k-7 z podpisem „tu: tuż przy mostku”,
  „dźwięk głuchy, ale wyraźny”. Dalej w stronę gryfu przerywany pas w kolorze
  k-6 z podpisem „za daleko”, „struna w ogóle nie brzmi”.
alt: "Krawędź prawej dłoni leży na strunach tuż przy mostku. Zielony pas pokazuje właściwe miejsce tłumienia, czerwony miejsce zbyt daleko od mostka."
```

## Rodzina czwarta: flażolety (harm.)

> [!pojecie] Flażolet naturalny (symbol `harm.` albo liczba w nawiasach ostrych `<12>`; ang. *natural harmonic*)
> Szklisty, dzwoneczkowy dźwięk. Palec lewej ręki **tylko dotyka** struny dokładnie nad metalowym prętem progu (nie w polu przed nim!) i odrywa się tuż po uderzeniu. Najłatwiej wychodzi nad 12., 7. i 5. progiem.

```tab
e|-<12>--<7>--<5>-|
B|----------------|
G|----------------|
D|----------------|
A|----------------|
E|----------------|
```

Dlaczego flażolety brzmią właśnie w tych miejscach, wyjaśnia ciekawostka w lekcji 1.1.

## Ćwiczenia

1. **[Na gitarze]** Zagraj po pięć razy każdy z czterech przykładów ze struny 3.: `5h7`, `7p5`, `5/7`, `7\5`. Drugi dźwięk ma być prawie tak głośny jak pierwszy.
2. **[Słuch]** Zagraj zwyczajnie 9. próg struny 3. i zapamiętaj brzmienie. Teraz zagraj `7b9`. Powtarzaj na zmianę, aż oba dźwięki będą brzmiały tak samo. Potem spróbuj tego samego z `7b8`.
3. **[Teoria]** Opisz słowami, krok po kroku, co zapisano poniżej:

```tab
e|------------------------------|
B|------------------------------|
G|-5h7p5-----5/7--7b9r7--5~~~---|
D|-------7----------------------|
A|------------------------------|
E|------------------------------|
```

4. **[Na gitarze]** Zagraj zagrywkę z ćwiczenia 3. Zacznij bardzo wolno. Gdy wyjdzie czysto trzy razy pod rząd, przyspiesz odrobinę.
5. **[Teoria]** Zapisz symbolami: „na strunie 2. zagraj 8. próg, podciągnij strunę do brzmienia 10. progu, opuść z powrotem, a potem pull-offem zejdź na 5. próg i zakończ długim wibrato”.
6. **[Kreatywne]** Weź trzy dowolne progi na jednej strunie. Ułóż z nich krótką zagrywkę, w której są przynajmniej dwie różne techniki z tej lekcji. Zapisz ją w tabulaturze z symbolami.

## Podsumowanie

- Liczby mówią **gdzie**, symbole mówią **jak**.
- `h` i `p` (hammer-on, pull-off) oraz slajdy `/` i `\` łączą dźwięki bez nowego uderzenia. `t` to hammer-on prawą ręką.
- `b` podciąga strunę do brzmienia wyższego progu, `r` ją opuszcza, `pb` podciąga przed uderzeniem, `~` to wibrato.
- `x` to stłumiony stuk, `PM` to tłumienie dłonią przy mostku, `let ring` to wybrzmiewanie.
- `harm.` lub `<12>` to flażolet: dotknięcie struny nad prętem progu.
- Zapis nie jest w pełni ujednolicony. Gdy coś się nie zgadza, sprawdź **legendę**.

## Sprawdź się

1. Czym różni się `5h7` od `5/7`?
2. Co musi leżeć na strunie, zanim wykonasz `7p5`?
3. Co oznacza `7b9`, a co napis „full” przy strzałce w drukowanej tabulaturze?
4. Gdzie kładziesz prawą dłoń przy `PM` i jak zmienia się dźwięk?
5. Wróć do lekcji A1: jak odczytasz zapis `x` stojący w jednej kolumnie na trzech sąsiednich liniach?

<details>
<summary>Odpowiedzi</summary>

**Quiz**
1. W obu przypadkach z 5. progu przechodzisz na 7. bez nowego uderzenia. Przy `5h7` robi to drugi palec, który wbija się w strunę (hammer-on). Przy `5/7` ten sam palec przesuwa się po strunie (slajd), więc słychać ślizg.
2. Palec (zwykle 1) na 5. progu tej samej struny. Inaczej po zerwaniu palca z 7. progu zabrzmi struna pusta.
3. `7b9`: zagraj 7. próg i podciągnij strunę, aż zabrzmi jak 9. próg. „Full” to podciągnięcie o odległość dwóch progów, czyli dokładnie taka sama sytuacja.
4. Krawędzią dłoni lekko na strunach tuż przy mostku. Dźwięk robi się krótki, głuchy, perkusyjny.
5. Trzy struny stłumione lewą ręką uderzasz jednocześnie. Liczby i symbole w jednej kolumnie zawsze grasz razem.

**Ćwiczenie 3**
Wszystko na strunie 3., z jednym wyjątkiem. Zagraj 5. próg, wbij palec na 7. (hammer-on) i zerwij go z powrotem na 5. (pull-off): trzy dźwięki z jednego uderzenia. Potem zagraj 7. próg na strunie 4. Wróć na strunę 3.: zagraj 5. próg i przesuń palec slajdem na 7. Zagraj 7. próg, podciągnij strunę do brzmienia 9. progu i opuść. Na koniec zagraj 5. próg z wibrato.

**Ćwiczenie 5**

```tab
e|--------------------|
B|-8b10r8p5~~~~-------|
G|--------------------|
D|--------------------|
A|--------------------|
E|--------------------|
```
</details>

## Nowe pojęcia

| Pojęcie | Po angielsku | W skrócie |
|---|---|---|
| legenda tabulatury | tab legend, tab key | spis symboli użytych w danym zapisie |
| hammer-on (`h`) | hammer-on | wbicie palca na wyższy próg bez uderzenia |
| pull-off (`p`) | pull-off | zerwanie palca, brzmi niższy próg |
| slajd (`/`, `\`) | slide | przesunięcie palca po strunie na inny próg |
| tapping (`t`) | tapping | hammer-on palcem prawej ręki |
| podciąganie (`b`) | bend, bending | naciągnięcie struny do brzmienia wyższego progu |
| opuszczenie (`r`) | release | powrót podciągniętej struny |
| pre-bend (`pb`) | pre-bend | podciągnięcie przed uderzeniem |
| wibrato (`~`) | vibrato | rozkołysanie dźwięku |
| dźwięk stłumiony (`x`) | dead note, muted note | stuk bez wysokości |
| palm muting (`PM`) | palm muting | tłumienie krawędzią dłoni przy mostku |
| let ring | let ring | pozwól dźwiękom wybrzmieć |
| flażolet naturalny (`harm.`, `<12>`) | natural harmonic | dotknięcie struny nad prętem progu; skąd się bierze, wyjaśnia lekcja 1.1 |

## Co dalej?

Znasz już „gdzie” i „jak”. Brakuje trzeciego pytania: **kiedy** i **jak długo**. W lekcji A3 zobaczysz, jak tabulatura zapisuje rytm, jakie programy potrafią ją odtworzyć i po czym poznać dobry tab w internecie. Tamta lekcja korzysta z wiedzy o wartościach rytmicznych, więc najpierw przerób lekcję 4.2.
