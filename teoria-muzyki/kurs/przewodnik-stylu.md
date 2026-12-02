# Przewodnik stylu i szablon lekcji

Dokument obowiązuje **wszystkich autorów** lekcji (ludzi i agentów). Źródłem prawdy o kolejności pojęć jest `kurs/struktura-kursu.yaml`.

---

> **Przebudowa v3 „Od akordów, które grasz”:** odbiorca, kolejność modułów, projekt „piosenka z szuflady”, warsztat i patenty w laboratoriach oraz zasięg ramki `[!mapa]` są w `kurs/przebudowa-v3-od-akordow.md`. Ten dokument jest **nadrzędny** wobec przewodnika i dokumentu v2 tam, gdzie się różnią.
>
> **Przebudowa v2:** oś mapy tonacji, tabela kanoniczna, polityka pentatoniki i format laboratoriów są w `kurs/przebudowa-v2-mapa-tonacji.md` (numeracja lekcji w tym dokumencie jest historyczna; przelicza ją `narzedzia/mapa-v2-v3.yaml`).

## 1. Odbiorca i ton

- Gitarzysta, dorosły lub nastolatek, który **już gra**: płynnie akordy otwarte, barré F i Bm z wysiłkiem, power chordy, bicie na wyczucie, umie się nastroić. **Nie** rozumie teorii i komponuje tylko przypadkiem. Nie zakładamy czytania tabulatury, diagramów ani nut (kursy poboczne A i B są opcjonalne, C to rozszerzenie).
- Teoria od zera, instruktaż gry nie: nie uczymy chwytania akordów ani budowy gitary. Punktem wyjścia są akordy i piosenki, które uczeń już gra. W ćwiczeniach można wymagać barré, przesuwania kształtów i gry w pozycjach.
- Ton: przyjazny, rzeczowy i lekko humorystyczny, bez infantylizowania. Zwracamy się do ucznia **na „ty”**.
- Krótkie zdania i akapity (2–4 zdania). Jedna myśl na akapit.
- **Każde nowe pojęcie** wprowadzamy według schematu: (1) intuicja lub analogia z życia, (2) prosta definicja, (3) przykład na gitarze, (4) angielski odpowiednik (ważny, bo większość materiałów w sieci jest po angielsku).
- Zawsze mówimy, **po co** coś jest gitarzyście lub kompozytorowi.

## 2. Ciąg sensu (najważniejsza zasada)

- Lekcja X.Y może używać **wyłącznie** pojęć z pola `wprowadza` lekcji o niższym numerze (w kolejności: 0.1, 1.1 … 11.22) oraz własnych.
- Gdy trzeba wspomnieć o czymś późniejszym, robimy to **słowami potocznymi** i odsyłaczem, np.: „Ten akord ma w sobie napięcie, które chce się rozładować (fachowo nazwiemy to w lekcji 5.1)”.
- Nie piszemy „jak wiesz” o czymś, czego nie było. Gdy przypominamy pojęcie, podajemy odsyłacz: „(lekcja 3.2)”.
- Kursy poboczne: lekcja główna może **polecić** kurs poboczny, ale nie może wymagać jego treści, chyba że ten kurs jest w polu `poboczne` tej lub wcześniejszej lekcji.

## 3. Ustalenia terminologiczne (obowiązkowe)

| Temat | Ustalenie |
|---|---|
| Nazwy dźwięków | **Międzynarodowe**: C D E F G A B; znaki: C#, Db, Bb. Znaki ♯/♭ tylko w grafikach, w tekście `#` i `b`. Od lekcji 1.4 przy pierwszym wystąpieniu w lekcji można dodać polską nazwę w nawiasie: „F# (fis)”. Pamiętaj: polskie „B” = międzynarodowe Bb, polskie „H” = międzynarodowe B. |
| Struny | Od 6. (najgrubszej) do 1.: E A D G B e. Małe „e” = 1. struna, gdy trzeba je odróżnić. Zawsze dodawaj numer: „struna A (5.)”. |
| Kroki | **półton**, **cały ton**. Wzory skal zapisujemy: `C – C – P – C – C – C – P` (C = cały ton, P = półton) **oraz** słownie. |
| Interwały | pryma, sekunda, tercja, kwarta, kwinta, seksta, septyma, oktawa, nona, decyma, undecyma, tercdecyma; jakości: czysta, wielka, mała, zwiększona, zmniejszona. Skróty w tekście: `3W` (tercja wielka), `3m` (tercja mała), `5cz` (kwinta czysta), `4zw`, `5zmn`. W formułach skal i akordów stopnie: `1 2 b3 4 5 b6 b7`. |
| Tonacje | Polski zapis: **C-dur** (wielka litera), **a-moll** (mała litera). Symbol akordu molowego: **Am** (nie „a”). Tonacje **równoległe** = te same znaki (C-dur / a-moll; ang. *relative*). Tonacje **jednoimienne** = ta sama tonika (C-dur / c-moll; ang. *parallel*). **To pułapka**, bo angielskie „parallel” to polskie „jednoimienne”! |
| Gama/skala | „gama durowa” i „skala durowa” to synonimy. Mówimy „skala molowa naturalna”, „harmoniczna”, „melodyczna”. |
| Akordy | Symbole: C, Cm, Cdim (C°), Caug (C+), C5, Cmaj7, C7, Cm7, Cm7b5 (Cø), Cdim7 (C°7), Csus2, Csus4, Cadd9, C6, C9, C/E. „Pryma akordu” (ang. *root*), nie „tonika akordu”. |
| Cyfry rzymskie | Wielkie = dur, małe = mol, ° = zmniejszony, ø = półzmniejszony: `I ii iii IV V vi vii°`. Akordy spoza tonacji: `bVI`, `bVII`, `V/V`. |
| Funkcje | T, S, D (tonika, subdominanta, dominanta), małe litery dla molowych (t, s) przy analizie polskiej. Główny zapis to cyfry rzymskie, a funkcje są drugim poziomem opisu. |
| Tryby | joński, dorycki, frygijski, lidyjski, miksolidyjski, eolski, lokrycki; „tryb dorycki” = „skala dorycka”. Podejście **względne** (z gamy macierzystej) i **jednoimienne** (od wspólnej toniki). |
| Burdon | „burdon” (ang. *drone*), czyli dźwięk trzymany lub powtarzany pod melodią. |
| Liczenie rytmu | Ćwierćnuty „raz, dwa, trzy, cztery”, ósemki „raz-i-dwa-i”, szesnastki „raz-e-i-a”. W tekście cyframi: `1 i 2 i`, `1 e i a`. Triole, 6/8 i 12/8: `1 o la 2 o la`. |
| Metrum proste/złożone | Według **polskiej** tradycji: proste = jeden akcent mocny (2/4, 3/4, 3/8), złożone = kilka metrów prostych (4/4, 6/8, 12/8). Angielskie *simple/compound* znaczy co innego (dotyczy podziału uderzenia na 2 lub 3). Zawsze z ramką ostrzegawczą, jak w lekcji 4.3. |
| Nazwy tonacji ze znakami | Polska forma + angielska w nawiasie przy pierwszym użyciu: „fis-moll (*F# minor*)”, „H-dur (*B major*)”, „Es-dur (*Eb major*)”. Uwaga: polskie „B-dur” = *Bb major*. |
| Słowo „tryb” | Po polsku „tryb” bywa też nazwą rodzaju tonacji (tryb durowy/molowy). W modułach 1–8 nie używamy go w tym sensie; „tryb” = skala modalna (od 9.1). |
| Cyfry rzymskie w molu | Dwa zapisy, oba poprawne: **od skali molowej** (i – VI – III – VII, lekcja 7.1) i **od gamy durowej z bemolami** (i – bVI – bIII – bVII, lekcje 7.5, 10.x). W modułach 10–11 domyślny jest zapis z bemolami; przy pierwszym użyciu w lekcji podaj w nawiasie drugi zapis. |
| Unisono | Rzeczownik **nieodmienny**: „para unisono”, „grają unisono”, „zdublowany unisono” (nie „w unisonie”, „unisonów”). |
| Nazwy patentów | W sekcji „Patenty, których już możesz użyć” (laboratoria 2.10–8.4) nazwa patentu może wyprzedzać pojęcie z modułów 9–11, jeśli jest objaśniona jednym zdaniem; sam przepis używa wyłącznie pojęć już wprowadzonych. Odsyłacz do pełnej karty: „Pełna karta czeka w lekcji 11.x”. |
| Znaki ♮, 𝄪 | W tekście dopuszczalne tylko w lekcjach 1.3, 1.4 i kursie C (gdzie są przedmiotem nauki). Podwójny krzyżyk w tekście: `x` lub `##`. |

## 4. Przykłady utworów i prawa autorskie

- Można podawać **tytuł i wykonawcę** oraz **akordy/progresję** (akordy nie są chronione).
- **Nie cytujemy tekstów piosenek** (najwyżej sam tytuł). Nie zapisujemy całych melodii chronionych utworów. Krótki fragment (kilka dźwięków) jest dopuszczalny tylko przy interwałach.
- Własne przykłady, ćwiczenia i melodie piszemy sami. Melodie ludowe i z domeny publicznej („Wlazł kotek na płotek”, „Panie Janie”, „Oda do radości”) są dozwolone.
- Podając przykład z utworu, wybieraj **sprawdzone** fakty z `research/02-przyklady-utworow.md`. Gdy nie masz pewności, nie podawaj.
- Mieszaj przykłady międzynarodowe i polskie.

## 5. Szablon lekcji (Markdown + frontmatter YAML)

Plik: `kurs/lekcje/modul-NN-slug/X-Y-slug-lekcji.md` (np. `kurs/lekcje/modul-03-tonacja/3-3-tonacja-i-znaki-przykluczowe.md`).

````markdown
---
id: "3.3"
slug: tonacja-i-znaki-przykluczowe
tytul: "Tonacja: rodzina dźwięków z jednym domem"
modul: 3
modul_tytul: "Tonacja: dlaczego te akordy do siebie pasują"
typ: lekcja            # lekcja | laboratorium | poboczna | dodatek
poziom: podstawowy     # podstawowy | średni | zaawansowany
czas_min: 20           # szacowany czas lektury + ćwiczeń: ok. 90 słów prozy na minutę, w górę do pełnych 5 min
wymaga: ["3.2"]
wprowadza: ["tonacja", "dźwięki diatoniczne", "znaki przykluczowe"]
poprzednia: "3.2"
nastepna: "3.4"
poboczne: []
opcjonalna: false
---

# Tonacja: rodzina dźwięków z jednym domem

> [!cel] Czego się nauczysz
> - punkt 1
> - punkt 2
>
> **Po co ci to?** 2–4 zdania o praktycznej korzyści dla gitarzysty/kompozytora.

## Krótkie przypomnienie
2–4 zdania łączące z poprzednią lekcją (z odsyłaczami).

## [Sekcje merytoryczne – 3 do 6, tytuły w formie zachęcających nagłówków]

Tekst...

> [!analogia] Tytuł analogii
> Treść analogii z życia codziennego.
> *Gdzie analogia się psuje:* granica analogii (zawsze ta formuła, kursywą, w osobnej linii ramki).

> [!pojecie] Tonacja (ang. *key*)
> Jedno-, dwuzdaniowa definicja do zapamiętania.

> [!gitara] Na gryfie
> Praktyczne zastosowanie na gitarze.

> [!uwaga] Częsty błąd
> Typowe nieporozumienie i jak go uniknąć.

> [!ciekawostka] Tytuł
> Opcjonalnie.

> [!patent] Nazwa patentu
> Karta patentu songwriterskiego (moduł 11, lekcje 11.9–11.20; skrócone wersje w laboratoriach 2.10–8.4): Efekt, Mechanizm, Przepis, Przykłady, Pułapka. Zasady w `patenty-songwriterskie-spec.md`.

> [!mapa] Mapa tonacji: podtytuł
> Obowiązkowa w lekcjach 3.6–10.9 poza modułem 4 (zasady w `przebudowa-v2-mapa-tonacji.md` §2 i `przebudowa-v3-od-akordow.md` §8): łączy temat lekcji z warstwami dźwięk ↔ akord ↔ tryb ↔ gryf.

```grafika
id: g-0-0-01
typ: diagram-gryfu        # diagram-gryfu | diagram-akordu | klawiatura | pieciolinia | kolo | tabela-graficzna | infografika | ilustracja | schemat
tytul: "Gama G-dur w pozycji II"
opis: >
  Dokładny opis dla grafika: zakres progów, które dźwięki na których
  strunach, kolory (np. tonika na czerwono), podpisy.
dane:                      # opcjonalnie: dane do automatycznego generowania
  progi: [2, 5]
  dzwieki: [{struna: 6, prog: 3, etykieta: "G", rola: tonika}]
alt: "Tekst alternatywny dla czytników ekranu"
```

```tab
e|-----------------|
B|-----------------|
G|-----------------|
D|-----------------|
A|-----------------|
E|--3--5--7--------|
```

```audio
id: a-0-0-01
opis: "Co ma zawierać przykład dźwiękowy (do nagrania później)"
```

## Ćwiczenia
1. **[Na gitarze]** …
2. **[Teoria]** …
3. **[Słuch]** …
4. **[Kreatywne]** … (mini-zadanie kompozytorskie, najlepiej na projekcie „piosenka z szuflady”)

## Podsumowanie
- 4–8 punktów: najważniejsze rzeczy z lekcji.

## Sprawdź się
1. Pytanie? 
2. …
(3–5 pytań)

<details>
<summary>Odpowiedzi</summary>

1. …
(Odpowiedzi do quizu ORAZ do ćwiczeń teoretycznych)
</details>

## Nowe pojęcia
| Pojęcie | Po angielsku | W skrócie |
|---|---|---|
| tonacja | key | … |

## Co dalej?
1–2 zdania zapowiedzi następnej lekcji.
````

### Wymagania ilościowe
- Długość: decyduje treść; zwykle **2000–3500 słów** prozy, laboratoria 3500–6500.
- W każdej lekcji: **min. 1 analogia z życia**, **min. 1 ramka `pojecie`** (jeśli lekcja coś wprowadza), **min. 1 ramka `gitara`**, **min. 2 bloki `grafika`**, **3–6 ćwiczeń**, **3–5 pytań quizu**.
- Bloki `grafika` muszą być na tyle precyzyjne, żeby grafik albo skrypt narysował je bez zgadywania (konkretne struny, progi, dźwięki, kolory ról: tonika = czerwony, tercja = niebieski, kwinta = zielony, septyma = fioletowy, dźwięk charakterystyczny = pomarańczowy).
- Słownik ról w polu `dane` (używany w lekcjach, do obsłużenia przez generator grafik): `tonika`, `tercja`, `kwinta`, `septyma`, `charakterystyczny`, `prowadzacy`, `nieakordowy`, `dodany` (np. 9, 6, sus), `burdon`, `struna-pusta`, `usuniety` (dźwięk, który znika, np. przy porównaniu skal: pusty szary okrąg), `wyrozniony` (akcent bez znaczenia harmonicznego), `para` (dwa porównywane dźwięki), `inne`. Grafika używająca kolorów w innym znaczeniu **musi** mieć legendę.
- Pole `dane` grafik ma schemat w `tools/GRAFIKI.md` strony Gryfologika (diagram gryfu, diagram akordu, pięciolinia, klawiatura, koło, tabela); zgodność sprawdza walidator strony `tools/sprawdz_grafiki.py`, a audyt projektu (kod `GRAFIKA`) tylko pola wymagane i typ. Identyfikatory: `g-X-Y-NN` w lekcji X.Y, `g-KOD-NN` w kursach pobocznych i dodatkach.
- W treści dla ucznia nie umieszczamy informacji o autorach, narzędziach ani modelach AI.
- Tabulatury w blokach ```` ```tab ````, 6 linii od e (góra) do E (dół). Diagramy ASCII akordów są dopuszczalne w ```` ```text ````.
- W ćwiczeniach i laboratoriach **żadna grafika, ramka (`[!mapa]`, `[!ciekawostka]` itp.) ani tabulatura z gotową odpowiedzią nie stoi przed rozwiązaniem**, bo uczeń ma najpierw spróbować sam. Takie bloki wstawiamy do `<details>` z rozwiązaniem danego zadania (z pustą linią przed blokiem i po nim).

## 6. Polszczyzna

- Pełne polskie znaki diakrytyczne. Poprawna interpunkcja.
- Unikaj anglicyzmów, gdy jest dobre polskie słowo. Gdy anglicyzm jest powszechny wśród gitarzystów (riff, groove, hook, voicing, bending, power chord, vamp), używaj go i wyjaśnij.
- Liczebniki porządkowe: „5. próg”, „3. stopień”.
