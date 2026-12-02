---
id: "B1"
slug: "diagram-akordowy"
tytul: "Jak czytać diagram akordowy"
modul: "B"
kurs: "Diagramy akordowe i zapisy akordów"
modul_tytul: "Diagramy akordowe i zapisy akordów"
typ: poboczna
poziom: podstawowy
czas_min: 25
wymaga: ["0.1"]
wprowadza: ["diagram akordowy", "diagram pionowy", "diagram poziomy", "symbole x i o", "kreska barré", "numer progu startowego", "zapis cyfrowy chwytu"]
poprzednia: null
nastepna: "B2"
poboczne: []
opcjonalna: true
---

# Jak czytać diagram akordowy

> [!uwaga] Kurs opcjonalny
> To kurs opcjonalny dla tych, którzy nie czytają jeszcze diagramów akordowych. Polecamy go w autodiagnozie w lekcji 0.1. Jeśli czytasz diagramy bez kłopotu, możesz go pominąć.

> [!cel] Czego się nauczysz
> - czym jest diagram akordowy i jak ma się do prawdziwego gryfu,
> - jak czytać diagram pionowy i poziomy,
> - co znaczą `x` i `o`, cyfry w kropkach, gruba kreska w poprzek strun i dopisek w rodzaju „5fr”,
> - jak czytać skrócony zapis chwytu, na przykład `x32010`,
> - jakich pomyłek unikać.
>
> **Po co ci to?** Diagramy z chwytami znajdziesz w każdym śpiewniku, podręczniku i aplikacji. W tym kursie też spotkasz je na każdym kroku, najgęściej w module 2. Po tej lekcji spojrzysz na „kratkę z kropkami” i od razu ułożysz palce, nawet jeśli tego chwytu nigdy wcześniej nie widziałeś.

## Krótkie przypomnienie

Z lekcji 0.1 znasz numerację strun (1. najcieńsza, 6. najgrubsza), progi liczone od siodełka, strunę pustą i numery palców lewej ręki: 1 wskazujący, 2 środkowy, 3 serdeczny, 4 mały, T kciuk. Dziś wszystko to zobaczysz na jednym małym rysunku.

Jedno słowo wyjaśnienia. **Chwyt** to ułożenie palców lewej ręki, dzięki któremu kilka strun brzmi razem. To, co wtedy słychać, nazywamy akordem. W lekcji 0.1 padło, że akord to kilka dźwięków zagranych naraz. Jak akordy są zbudowane i skąd biorą się ich nazwy, opowie moduł 2. Dziś uczymy się tylko czytać rysunek.

## Diagram to zdjęcie gryfu

> [!analogia] Plan rozsadzenia gości
> Na weselu przy wejściu wisi plan stołów: kto siedzi na którym krześle. Nie mówi, o czym goście będą rozmawiać ani kiedy podadzą rosół. Diagram akordowy jest takim planem dla palców: który palec siada na której strunie i przy którym progu.
> *Gdzie analogia się psuje:* plan stołów obowiązuje cały wieczór. Chwyty zmieniasz co kilka sekund, a o tym, kiedy i w jakim rytmie, diagram milczy.

> [!pojecie] Diagram akordowy (ang. *chord diagram*, *chord box*)
> Mały rysunek fragmentu gryfu, który pokazuje, gdzie położyć palce lewej ręki, żeby zagrać dany chwyt. Linie to struny i progi, kropki to palce.

Tabulatura z kursu A pokazuje muzykę płynącą w czasie, jak film. Diagram pokazuje jedną zatrzymaną chwilę, jak zdjęcie.

## Diagram pionowy: gitara stoi naprzeciw ciebie

Najczęściej spotkasz diagram pionowy. Wyobraź sobie, że gitara stoi w stojaku, główką do góry, strunami w twoją stronę. Patrzysz jej prosto „w twarz”.

> [!pojecie] Diagram pionowy (ang. *vertical chord diagram*)
> Diagram, w którym struny biegną z góry na dół, a progi w poprzek. **Lewa** pionowa linia to struna 6. (najgrubsza), **prawa** to struna 1. (najcieńsza). Gruba linia u góry to siodełko.

Elementy czytamy tak:

- **Pionowe linie** to sześć strun. Od lewej: 6., 5., 4., 3., 2., 1.
- **Poziome linie** to metalowe pręty progów. Pola między nimi to progi: pierwsze pole pod siodełkiem to 1. próg, następne to 2. próg i tak dalej.
- **Gruba linia na górze** to siodełko. Jeśli jest, diagram zaczyna się od początku gryfu.
- **Kropka** na strunie mówi: tu przyciśnij.
- **Cyfra** w kropce lub pod diagramem to numer palca: 1, 2, 3, 4, czasem T.
- **Litera i dodatki nad diagramem** (na przykład Em, A, D7) to nazwa akordu. Na razie traktuj ją jak imię chwytu. Co znaczy każda jej część, dowiesz się w module 2.

> [!pojecie] Symbole `x` i `o` (ang. *muted string* / *open string*)
> Stoją nad diagramem, każdy nad swoją struną. **`o`** (kółko) znaczy: zagraj tę strunę pustą. **`x`** znaczy: tej struny nie graj. Omiń ją prawą ręką albo wytłum, dotykając jej lekko palcem.

Oto chwyt o nazwie Em. Jeśli przerobiłeś lekcję A1, grałeś go już z tabulatury.

```text
        Em
  o        o  o  o
  ╒══╤══╤══╤══╤══╕   ← siodełko
  │  │  │  │  │  │     1. próg
  ├──┼──┼──┼──┼──┤
  │  2  3  │  │  │     2. próg
  ├──┼──┼──┼──┼──┤
  │  │  │  │  │  │     3. próg
  └──┴──┴──┴──┴──┘
  6  5  4  3  2  1   ← numery strun
```

Czytamy od lewej. Struna 6.: kółko, czyli pusta. Struna 5.: palec 2 na 2. progu. Struna 4.: palec 3 na 2. progu. Struny 3., 2. i 1.: kółka, czyli puste. Uderzasz wszystkie sześć strun.

```grafika
id: g-B1-01
typ: diagram-akordu
tytul: "Anatomia diagramu pionowego na przykładzie chwytu Em"
opis: >
  Plik SVG. Duży pionowy diagram Em: 6 strun, gruba linia siodełka i trzy pola
  progów (numery 1-3 z prawej), nad strunami 6., 3., 2., 1. kółka „o”, na 2.
  progu ciemne kropki z palcami 2 (struna 5.) i 3 (struna 4.), pod spodem
  numery strun 6-1. Odnośniki z lewej: „nazwa akordu (moduł 2)”, „o: graj
  pustą”, „siodełko”, „2. próg”, „struna 6. (najgrubsza)”; z prawej: „pręt
  progu”, „kropka: tu przyciśnij, cyfra = palec”, „struna 1. (najcieńsza)”.
  Niżej prosty liniowy rysunek gitary główką do góry z przerywaną ramką na
  siodełku i trzech pierwszych progach i strzałką do napisu „to widzisz na
  diagramie: siodełko i trzy pierwsze progi, gitara stoi główką do góry”. Bez
  kolorów kategorii.
alt: "Pionowy diagram chwytu Em z podpisanymi elementami: siodełko, struny od 6. po lewej do 1. po prawej, progi, kółka nad strunami pustymi i kropki z numerami palców 2 i 3 na 2. progu strun 5. i 4."
```

A teraz chwyt z iksami. Nazywa się D.

```text
        D
  x  x  o
  ╒══╤══╤══╤══╤══╕
  │  │  │  │  │  │     1. próg
  ├──┼──┼──┼──┼──┤
  │  │  │  1  │  2     2. próg
  ├──┼──┼──┼──┼──┤
  │  │  │  │  3  │     3. próg
  └──┴──┴──┴──┴──┘
  6  5  4  3  2  1
```

Strun 6. i 5. nie grasz. Struna 4. jest pusta. Palec 1 leży na 2. progu struny 3., palec 3 na 3. progu struny 2., a palec 2 na 2. progu struny 1. Prawa ręka zaczyna uderzenie dopiero od struny 4.

> [!gitara] Trzy kroki do każdego chwytu
> Ułóż palce według kropek, po jednym, od najniższego numeru palca. Potem sprawdź iksy i kółka: które struny grasz, a których nie. Na koniec szarpnij **każdą strunę osobno**. Jeśli któraś brzęczy lub milczy, zwykle palec leży za daleko od pręta albo sąsiedni palec ją przygłusza.

## Diagram poziomy: gitara leży jak w tabulaturze

Czasem diagram jest obrócony. Struny biegną poziomo, tak jak w tabulaturze i na rysunkach gryfu z lekcji 0.1.

> [!pojecie] Diagram poziomy (ang. *horizontal chord diagram*)
> Diagram, w którym struny biegną z lewej na prawo. **Górna** linia to struna 1. (najcieńsza), **dolna** to struna 6. Siodełko jest po **lewej** stronie, a progi rosną w prawo.

Ten sam chwyt Em w wersji poziomej:

```text
          Em
      1. pr.  2. pr.  3. pr.
 1  o ║──────┼──────┼──────┤
 2  o ║──────┼──────┼──────┤
 3  o ║──────┼──────┼──────┤
 4    ║──────┼──(3)─┼──────┤
 5    ║──────┼──(2)─┼──────┤
 6  o ║──────┼──────┼──────┤
```

Układ pionowy jest wygodniejszy dla chwytów, więc dominuje w śpiewnikach. Układ poziomy lepiej nadaje się do pokazywania długich odcinków gryfu, dlatego w tym kursie zobaczysz go przy skalach.

```grafika
id: g-B1-02
typ: schemat
tytul: "Jeden chwyt, trzy zapisy"
opis: >
  Plik SVG, chwyt Em trzy razy. Z lewej diagram pionowy (struna 6. po lewej,
  kółka nad strunami 6., 3., 2., 1., palce 2 i 3 na 2. progu strun 5. i 4.),
  podpisy „diagram pionowy” i „struna 6. po lewej”. Z prawej u góry diagram
  poziomy (numery strun 1-6 z lewej, struna 1. u góry, siodełko z lewej, kółka
  przy strunach 1., 2., 3. i 6., palce 3 i 2 na 2. progu strun 4. i 5.),
  podpisy „diagram poziomy” i „struna 6. na dole”. Pod nim tabulatura z
  literami strun e B G D A E i kolumną liczb 0, 0, 0, 2, 2, 0, podpisy
  „tabulatura” i „struna 6. na dole”. Zakrzywiona strzałka od diagramu
  pionowego do poziomego: „obrót o ćwierć koła w lewo”. Struna 6. (linia,
  kółko, numer lub litera i podpis) we wszystkich trzech zapisach w kolorze
  k-1; podpisy w tym kolorze zastępują legendę.
alt: "Chwyt Em w trzech zapisach: diagram pionowy, diagram poziomy i tabulatura. Wyróżniona struna 6. jest po lewej w diagramie pionowym, a na dole w poziomym i w tabulaturze."
```

## Kreska barré i numer progu startowego

Dwa elementy pojawiają się w chwytach granych dalej od siodełka.

> [!pojecie] Kreska barré (ang. *barre*)
> Gruba kreska lub łuk w poprzek kilku strun na jednym progu. Znaczy: **jeden palec** (prawie zawsze palec 1) leży płasko i przyciska wszystkie te struny naraz. Chwyty barré rozbierzemy na części w lekcji 2.6.

> [!pojecie] Numer progu startowego (ang. *fret number*, *starting fret*)
> Dopisek z boku diagramu, na przykład **5fr**, **5.** albo rzymskie **V**. Mówi, że pierwsze pole diagramu to nie 1., tylko 5. próg. Taki diagram nie ma grubej linii siodełka.

Oto dwa chwyty z kreską barré. Lewy zaczyna się przy siodełku. Prawy zaczyna się od 5. progu.

```text
        F                       Dm
                             x
  ╒══╤══╤══╤══╤══╕           ┌──┬──┬──┬──┬──┐
  1══1══1══1══1══1  1. próg  │  1══1══1══1══1  5fr
  ├──┼──┼──┼──┼──┤           ├──┼──┼──┼──┼──┤
  │  │  │  2  │  │  2. próg  │  │  │  │  2  │
  ├──┼──┼──┼──┼──┤           ├──┼──┼──┼──┼──┤
  │  3  4  │  │  │  3. próg  │  │  3  4  │  │
  └──┴──┴──┴──┴──┘           └──┴──┴──┴──┴──┘
  6  5  4  3  2  1           6  5  4  3  2  1
```

W chwycie F palec 1 leży w poprzek wszystkich sześciu strun na 1. progu. Palec 2 przyciska strunę 3. na 2. progu, palec 3 strunę 5. na 3. progu, a palec 4 strunę 4. na 3. progu.

W chwycie Dm dopisek „5fr” przesuwa wszystko o cztery progi. Palec 1 leży w poprzek strun od 5. do 1. na **5. progu**. Palec 2 przyciska strunę 2. na **6. progu**. Palce 3 i 4 przyciskają struny 4. i 3. na **7. progu**. Struny 6. nie grasz.

```grafika
id: g-B1-03
typ: diagram-akordu
tytul: "Kreska barré i numer progu startowego"
opis: >
  Plik SVG. Dwa pionowe diagramy obok siebie, pod każdym numery strun 6-1.
  Lewy „F”: gruba linia siodełka, trzy pola; na 1. progu kreska barré (k-1) od
  struny 6. do 1. z cyfrą 1; palce: 2 na 3. strunie (2. próg), 3 na 5. strunie
  i 4 na 4. strunie (3. próg). Prawy „Dm”: bez siodełka, górna cienka linia w
  kolorze k-3, „×” nad struną 6., obok pierwszego pola ramka „5fr” (k-3); w
  pierwszym polu kreska barré (k-1) od struny 5. do 1. z cyfrą 1; palce: 2 na
  2. strunie (drugie pole), 3 na 4. i 4 na 3. strunie (trzecie pole). Pod
  diagramami opisy: „kreska barré: palec 1 przyciska kilka strun naraz” (k-1)
  oraz „5fr: pierwsze pole to 5. próg, brak grubej linii siodełka” (k-3).
alt: "Dwa diagramy: chwyt F z kreską barré na 1. progu przez wszystkie struny oraz chwyt Dm z dopiskiem 5fr, w którym kreska barré leży na 5. progu."
```

## Skrót dla leniwych: sześć znaków zamiast rysunku

W internecie, gdzie rysowanie kratek jest kłopotliwe, chwyty zapisuje się ciągiem sześciu znaków.

> [!pojecie] Zapis cyfrowy chwytu (ang. *chord shorthand*)
> Sześć znaków czytanych **od struny 6. do struny 1.** Każdy znak to numer progu na danej strunie, `0` to struna pusta, `x` to struna pomijana.

Em to `022000`. D to `xx0232`. F to `133211`. Gdy pojawiają się progi dwucyfrowe, znaki trzeba rozdzielić myślnikami albo spacjami, np. `10-12-12-10-10-10` (Dm z 10. progu). Wolno to robić zawsze: nasz chwyt Dm z 5. progu to `x-5-7-7-6-5`, a w lekcjach modułu 2 zobaczysz zapis ze spacjami, np. `x 5 7 7 6 5`. Zapis cyfrowy nie podaje palców, więc dobierasz je sam.

## Typowe pomyłki

1. **Lustrzane odbicie.** W diagramie pionowym najgrubsza struna jest po **lewej**. Kto czyta odwrotnie, układa chwyt „na lewą stronę”.
2. **Cyfry w kropkach brane za progi.** Cyfra w kropce to palec. Próg odczytujesz z tego, w którym polu kropka leży.
3. **Zignorowane iksy.** Struna z `x` zagrana „na doczepkę” często psuje brzmienie całego chwytu.
4. **Przeoczony dopisek „5fr”.** Bez niego zagrasz właściwy kształt w złym miejscu gryfu. Zawsze najpierw sprawdź, czy u góry jest gruba linia siodełka.
5. **Diagram poziomy do góry nogami.** Tak jak w tabulaturze, górna linia to struna 1.
6. **Palec na środku pola.** Kropkę rysuje się pośrodku pola, ale palec kładziesz na jego końcu, tuż przed prętem bliższym korpusu, tak jak w lekcji 0.1.

> [!uwaga] Diagramy dla leworęcznych
> Niektóre aplikacje mają przełącznik „dla leworęcznych” i rysują wtedy diagram w lustrzanym odbiciu. Jeśli chwyt z ekranu brzmi dziwnie, sprawdź, czy ktoś tego przełącznika nie włączył.

## Ćwiczenia

1. **[Na gitarze]** Ułóż chwyty Em i D według diagramów z tej lekcji. Przy każdym szarpnij osobno wszystkie struny, które masz grać, i sprawdź, czy brzmią czysto.
2. **[Teoria]** Opisz słowami (struna, próg, palec; które struny puste, których nie grasz) chwyt z tego diagramu:

```text
        A
  x  o           o
  ╒══╤══╤══╤══╤══╕
  │  │  │  │  │  │     1. próg
  ├──┼──┼──┼──┼──┤
  │  │  1  2  3  │     2. próg
  ├──┼──┼──┼──┼──┤
  │  │  │  │  │  │     3. próg
  └──┴──┴──┴──┴──┘
  6  5  4  3  2  1
```

3. **[Teoria]** Zapisz chwyt z ćwiczenia 2 w zapisie cyfrowym (sześć znaków) oraz jako kolumnę liczb w tabulaturze.
4. **[Teoria]** Narysuj diagram pionowy chwytu `x32010` (nazywa się C). Palce: 3 na strunie 5., 2 na strunie 4., 1 na strunie 2.
5. **[Słuch]** Zagraj chwyt D poprawnie, od struny 4. Potem zagraj go, uderzając wszystkie sześć strun, razem z tymi oznaczonymi `x`. Która wersja brzmi czyściej? Opisz różnicę własnymi słowami.
6. **[Na gitarze]** Weź kształt chwytu Dm z dopiskiem „5fr” i przesuń go tak, żeby zaczynał się od 3. progu. Zapisz nowy chwyt w zapisie cyfrowym. (Jak nazywa się ten akord i dlaczego, wyjaśni lekcja 2.6).

## Podsumowanie

- **Diagram akordowy** to rysunek fragmentu gryfu: pokazuje, gdzie położyć palce.
- W **diagramie pionowym** struna 6. jest po lewej, struna 1. po prawej, a siodełko u góry.
- W **diagramie poziomym** struna 1. jest na górze, a siodełko po lewej, jak w tabulaturze.
- **`o`** to struna pusta, którą grasz. **`x`** to struna, której nie grasz.
- Cyfry w kropkach to **palce**, nie progi.
- **Kreska barré** to jeden palec na kilku strunach. Dopisek typu **5fr** mówi, od którego progu zaczyna się diagram.
- **Zapis cyfrowy** (`022000`) podaje progi od struny 6. do 1.

## Sprawdź się

1. Po której stronie diagramu pionowego leży najgrubsza struna?
2. Czym różni się `x` od `o` nad struną?
3. W kropce na diagramie stoi cyfra 3. Co ona oznacza?
4. Diagram nie ma grubej linii u góry, a obok pierwszego pola stoi „7fr”. Na którym progu leży kropka narysowana w drugim polu?
5. Wróć do lekcji 0.1: w której pozycji stoi ręka, gdy palec 1 leży na 5. progu, jak w chwycie Dm z tej lekcji?

<details>
<summary>Odpowiedzi</summary>

**Quiz**
1. Po lewej. Po prawej jest struna 1., najcieńsza.
2. `x`: tej struny nie grasz (omijasz ją lub tłumisz). `o`: grasz ją jako pustą.
3. Numer palca: palec 3, czyli serdeczny. Próg odczytujesz z położenia kropki.
4. Na 8. progu. Pierwsze pole to 7. próg, drugie to 8.
5. W V pozycji.

**Ćwiczenie 2**
Struny 6. nie grasz. Struna 5. pusta. Palec 1 na 2. progu struny 4., palec 2 na 2. progu struny 3., palec 3 na 2. progu struny 2. Struna 1. pusta.

**Ćwiczenie 3**
Zapis cyfrowy: `x02220`. W tabulaturze (od górnej linii, czyli od struny 1.): 0, 2, 2, 2, 0, a na dolnej linii nic albo `x`.

**Ćwiczenie 4**

```text
        C
  x        o     o
  ╒══╤══╤══╤══╤══╕
  │  │  │  │  1  │     1. próg
  ├──┼──┼──┼──┼──┤
  │  │  2  │  │  │     2. próg
  ├──┼──┼──┼──┼──┤
  │  3  │  │  │  │     3. próg
  └──┴──┴──┴──┴──┘
  6  5  4  3  2  1
```

**Ćwiczenie 6**
`x-3-5-5-4-3`, czyli `x35543`. Palec 1 leży w poprzek strun 5.–1. na 3. progu, palec 2 na 4. progu struny 2., palce 3 i 4 na 5. progu strun 4. i 3.
</details>

## Nowe pojęcia

| Pojęcie | Po angielsku | W skrócie |
|---|---|---|
| diagram akordowy | chord diagram, chord box | rysunek gryfu z ułożeniem palców |
| diagram pionowy | vertical chord diagram | struny z góry na dół, 6. po lewej, siodełko u góry |
| diagram poziomy | horizontal chord diagram | struny z lewej na prawo, 1. na górze, siodełko po lewej |
| symbole `x` i `o` | muted string / open string | `x` nie graj, `o` graj pustą |
| kreska barré | barre | jeden palec przyciska kilka strun na jednym progu |
| numer progu startowego | fret number, starting fret | dopisek typu „5fr”: od którego progu zaczyna się diagram |
| zapis cyfrowy chwytu | chord shorthand, fret numbers | sześć znaków od struny 6. do 1., np. `x32010` |

## Co dalej?

Umiesz już przeczytać każdy pojedynczy chwyt. Lekcja B2 pokaże, jak czytać całe piosenki: akordy nad tekstem w śpiewnikach, rozpiski z taktami i zapis cyframi. Wymaga ona wiedzy z lekcji 1.4, 3.7 i 4.1, więc wrócisz do niej później. Teraz wracaj na ścieżkę główną: do lekcji 0.2 albo tam, skąd tu przyszedłeś.
