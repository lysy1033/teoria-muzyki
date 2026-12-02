# Research 01: pedagogika i terminologia

Dokument roboczy dla autorów lekcji kursu „Teoria muzyki i komponowanie dla gitarzystów”. Źródło prawdy o kolejności pojęć to nadal `kurs/struktura-kursu.yaml`, a o stylu `kurs/przewodnik-stylu.md`. Ten plik nic w nich nie zmienia, tylko podpowiada i ostrzega.

**Jak czytać oznaczenia pewności:**
- **[źródło]**: potwierdzone w źródle z sekcji 6.
- **[praktyka]**: powszechna praktyka nauczycieli gitary (blogi, kursy). To opinia, nie badanie.
- **[do weryfikacji]**: wiedza ogólna, której nie udało się potwierdzić w sieci. Przed użyciem w lekcji sprawdź w podręczniku.

Część analogii (sekcja 2, pozycje oznaczone „F”) i część błędnych przekonań (sekcja 3) zaproponował pomocniczo model Claude Fable. Zostały przejrzane i poprawione merytorycznie.

---

## 1. Najlepsze praktyki dydaktyczne (z odniesieniem do lekcji)

### 1.1. Najpierw dźwięk, potem symbol
Kodály, Orff, Suzuki i Gordon (Music Learning Theory) zgodnie stawiają zasadę „sound before symbol”: najpierw usłyszeć i zagrać, potem nazwać i zapisać. Przegląd badań nad nauczaniem instrumentalnym wiąże tę strategię (granie ze słuchu, echo, improwizacja) z lepszym rytmem, graniem ze słuchu i nawet czytaniem a vista **[źródło]**. Brytyjski framework gitary klasycznej („A Common Approach”) stawia słuchanie i uwewnętrznienie przed zapisem **[źródło]**.

**W kursie:** metoda „usłysz → zagraj → zrozum → użyj” z lekcji 0.1 jest z tym zgodna. Rekomendacje:
- W każdej lekcji blok `audio` **przed** definicją w ramce `pojecie`, a nie po niej. Na przykład w 4.5 uczeń najpierw słyszy C-dur i c-moll obok siebie, dopiero potem dostaje wzór.
- Ćwiczenie **[Słuch]** w każdej lekcji, także w module 1 i 2 (szablon tego nie wymusza).
- W 3.2 piosenki-podpowiedzi interwałów (pomysł z D2) są dobrym przykładem tej zasady.

### 1.2. Teoria jako opis, nie zbiór przepisów
Najczęstsze „grzechy” gitarzystów uczących się teorii to: teoria bez zastosowania, traktowanie jej jak sztywnych reguł, całkowite ignorowanie teorii i brak twórczej praktyki **[źródło: musictheoryforguitar.com]**. Rada źródła: traktuj każdą regułę jak sugestię, ale znaj ją, żeby łamać ją świadomie.

**W kursie:** 0.1 (analogia gramatyki) i 10.1 (przybornik, nie kajdany). Rekomendacja: ćwiczenie **[Kreatywne]** już od modułu 1 lub 2, a nie dopiero od modułu 4. Przykłady: 1.3 „ułóż 4-dźwiękowy motyw na jednej strunie z samych półtonów i całych tonów”, 2.2 „wymyśl własny wzorzec bicia z ósemek i pauzy”.

### 1.3. Teoria to nie czytanie nut
Wielu gitarzystów myli teorię z czytaniem nut i rezygnuje, bo boi się pięciolinii **[praktyka]**. JustinGuitar i Fretjam uczą teorii przez gryf, koło dźwięków i tabulaturę, a nuty zostawiają na później **[źródło]**.

**W kursie:** decyzja o oddzieleniu kursu C (nuty) jest trafna. W 0.1 warto powiedzieć wprost: „nie musisz czytać nut, żeby skończyć ten kurs”.

### 1.4. Koło 12 dźwięków zamiast „alfabetu z dziurami”
JustinGuitar zaczyna od „note circle”: 12 dźwięków na okręgu jak na tarczy zegara, potem tony i półtony, krzyżyki i bemole, potem dźwięki strun pustych **[źródło]**. Fretjam najpierw kładzie skalę chromatyczną i interwały na jednej strunie, potem przenosi je na cały gryf **[źródło]**.

**W kursie:** 1.2–1.4 pasują do tego układu. Rekomendacja: w 1.4 dodać grafikę „tarcza zegara z 12 dźwiękami” (godzina 12 = C). Zegar świetnie pokazuje też, że po B wraca C, czyli oktawę.

### 1.5. Nauka gryfu: wiele metod naraz, krótko i często
Nie ma badań porównujących metody nauki gryfu. Przegląd w Substacku mówi wprost, że recenzowanych prac jest bardzo mało **[źródło]**. Praktycy zgodnie polecają **łączenie metod** **[praktyka]**:
1. Jeden dźwięk naraz, znaleziony na wszystkich strunach (np. „wszystkie G na gryfie w 60 sekund”).
2. Kształty oktaw (lekcja 1.7) jako most między strunami.
3. Najpierw dźwięki naturalne, potem chromatyczne (to już jest w 1.6).
4. Łączenie dźwięku z brzmieniem: śpiewaj nazwę, gdy grasz.
5. Krótkie codzienne ćwiczenie (5 min) zamiast jednej długiej sesji.

**W kursie:** 1.6–1.7, potem utrwalanie przez 3.3, 4.2 i 5.4. Rekomendacja: w każdej lekcji modułów 3–5 jedno mikro-ćwiczenie „znajdź na gryfie” jako powtórka.

### 1.6. Powtórki rozłożone w czasie i przeplatanie
Badanie Carter i Grahn (2016) na klarnecistach: przeplatanie ćwiczeń (interleaving) gorzej wypada w trakcie treningu, ale daje lepsze zapamiętanie po czasie **[źródło]**. Ogólne badania nad uczeniem się potwierdzają też efekt powtórek rozłożonych w czasie i przywoływania z pamięci (retrieval practice) **[źródło: Learning Scientists]**.

**W kursie:** E1 o tym mówi. Rekomendacje:
- W „Sprawdź się” 1 z 3–5 pytań powinno dotyczyć lekcji sprzed 2–3 lekcji (wbudowana powtórka).
- Ćwiczenia na gitarze mieszać: np. w 4.6 nie tylko pentatonika, ale też jedna gama durowa z 4.2.
- Uprzedzić ucznia, że przeplatanie wydaje się trudniejsze i to jest normalne.

### 1.7. Pentatonika: wszystkie pozycje, wszystkie tonacje, muzyka zamiast wprawek
Najczęstsze błędy przy pentatonice molowej: zatrzymanie się na pierwszym „boxie”, granie tylko w A i E, granie samej skali bez muzyki, zaczynanie zawsze od 6. struny, uczenie się numerów progów zamiast kształtów, ćwiczenie bez metronomu **[źródło: study-guitar.com]**. Pentatonika durowa i molowa to „dwie strony tych samych pięciu dźwięków” **[źródło]**.

**W kursie:** 4.6–4.7. Rekomendacja: od razu w 4.6 pokazać, że ten sam kształt w innej tonacji to tylko przesunięcie (transpozycja z 4.2). W 4.7 ćwiczenie „lick w każdej pozycji”, a nie tylko skala w górę i w dół.

### 1.8. Tryby: względnie, by je zbudować; jednoimiennie, by je usłyszeć
Dydaktyka trybów jest sporna. Część nauczycieli uczy ich jako pozycji gamy durowej, część jako osobnych skal **[źródło: Guitar World]**. Coraz częściej poleca się oba widoki: podejście względne, by szybko ustalić dźwięki (gama macierzysta), i zaraz potem jednoimienne, by usłyszeć charakter (które stopnie są podwyższone lub obniżone względem dur/mol) **[źródło: music-theory-practice.com]**. Widok względny kusi, by słyszeć D dorycki jako „przebrany C-dur”, a ucho tak tego nie odbiera **[źródło]**.

**W kursie:** 8.1 (względne) → 8.2 (jednoimienne) to dokładnie ta kolejność. Rekomendacja: burdon od pierwszego przykładu w 8.1, a w 8.2 ćwiczenie „ten sam burdon D, zmieniamy tylko jeden dźwięk”.

### 1.9. Cyfry zamiast liter
Myślenie stopniami (cyfry rzymskie, Nashville Number System) pozwala przenosić progresje między tonacjami i jest naturalne dla gitarzysty, bo kształty na gryfie są przesuwalne **[praktyka]**.

**W kursie:** 6.1 i B2. Rekomendacja: zapowiedź myślenia stopniami już w 4.1 („stopień 1, 4, 5”) i w 4.2 przy transpozycji.

### 1.10. Utwory, które uczeń zna
Odnoszenie pojęć do znanych piosenek (interwały, kadencje, progresje, tryby) daje kotwicę w pamięci **[praktyka]**. Przewodnik stylu słusznie odsyła do `research/02-przyklady-utworow.md`. Warto mieszać przykłady polskie (śpiewnik ogniskowy, rock lat 80., współczesny pop) i międzynarodowe.

### 1.11. Specyfika polska
- **Liczenie po polsku jest „nierówne”**: „raz” i „dwa” mają po jednej sylabie, a „trzy” jest krótkie, ale „czte-ry” ma dwie. Przy szybkich ósemkach „czte-ry-i” się tłoczy. Rozwiązanie: pozwolić skracać do „czte”, albo przy szybkich tempach liczyć „raz-i-dwa-i” w kółko (po dwie ćwierćnuty). **[do weryfikacji: praktyka polskich nauczycieli; nie znaleziono źródła]**. Lekcje 2.1–2.2.
- **Szesnastki**: przewodnik stylu przyjmuje „1 e i a” (spolszczona wersja amerykańskiego „1 e & a”). W polskiej praktyce spotyka się różne warianty sylab, a w sieci nie znaleziono jednego standardu **[źródło: brak polskiego standardu]**. Rekomendacja: w 2.2 powiedzieć wprost, że to konwencja, i wspomnieć, że w materiałach anglojęzycznych zobaczysz „1 e & a”. Dla trioli (2.3) przyjąć jedną konwencję, np. „raz-trzy-o-la” albo „tri-o-la”, i dopisać ją do przewodnika stylu (obecnie jej brakuje).
- **Solmizacja**: w polskich szkołach używa się sylab do re mi fa sol la si; w metodzie Kodály’a „ti” zamiast „si” **[źródło: Wikipedia PL dla do–si; do weryfikacji dla polskiej praktyki „ti”]**. Lekcja 1.5.
- **Prozodia polska** (10.5): akcent paroksytoniczny, ale z wyjątkami (szczegóły w sekcji 4.6).

---

## 2. Analogie z życia (80 pozycji: 50 + 30 od modelu Fable)

Każda analogia ma wskazaną lekcję i „gdzie się psuje”. Ograniczenie warto powiedzieć uczniowi wprost, bo inaczej analogia może zrodzić błędne przekonanie. Pozycje z „F” zaproponował model Fable.

| # | Pojęcie | Lekcja | Analogia | Gdzie się psuje |
|---|---|---|---|---|
| 1 | teoria muzyki | 0.1 | Gramatyka języka, którym już mówisz: dzieci mówią poprawnie, zanim poznają nazwy części mowy. | Gramatyka języka jest bardziej normatywna; w muzyce „błąd” bywa celowym efektem. |
| 2 | teoria muzyki | 0.1 | Mapa miasta: możesz chodzić bez niej, ale z nią znajdziesz skróty i nie zgubisz się w nowej dzielnicy. | Mapa nie powie, które miejsce jest ładne; ucho musi to ocenić samo. |
| 3 | struna, próg | 0.2 | Gryf to szachownica: struny to rzędy, progi to kolumny, każde pole ma współrzędne (struna, próg). | Na gitarze ten sam dźwięk ma kilka „pól”, na szachownicy każde pole jest jedyne. |
| 4 | częstotliwość | 1.1 | Skakanka: im szybciej się kręci, tym wyżej „świszcze”. Krótsza struna drga szybciej jak krótka skakanka. | Głośność nie zależy od szybkości drgań, tylko od ich zasięgu. |
| 5 | barwa | 1.1 | Ten sam tekst powiedziany przez dwie różne osoby: słowa i wysokość te same, głos inny. | Barwa to też sposób ataku dźwięku, nie tylko „głos” instrumentu. |
| 6 | alfabet muzyczny | 1.2 | Dni tygodnia: po niedzieli znowu poniedziałek, po B znowu C. | Między dniami tygodnia odstępy są równe, między literami nie (E–F, B–C). |
| 7 | oktawa | 1.2 | To samo imię w rodzinie, dziadek i wnuk: Jan senior i Jan junior. Ta sama „tożsamość”, inny wiek (wysokość). | — |
| 8 | półton, cały ton | 1.3 | Schody, w których dwa stopnie są o połowę niższe (E–F i B–C). | Na gitarze wszystkie progi są „takie same”: krótsze stopnie widać tylko na klawiaturze. |
| 9 | 12 dźwięków | 1.4 | Tarcza zegara: 12 godzin, po 12 wraca 1. Krok o godzinę = półton. | Zegar nie ma oktaw: 13:00 i 1:00 to ta sama pozycja wskazówki, a C4 i C5 to różne wysokości. |
| 10 | enharmonia | 1.4 | Imię i ksywka: C# i Db to ta sama osoba. | Wybór „imienia” nie jest dowolny: zależy od tonacji (4.3). |
| 11 | polski zapis H/B | 1.5 | Waluta w dwóch krajach o tej samej nazwie (dolar amerykański i kanadyjski): ta sama litera B, inna wartość. | — |
| 12 | mapa gryfu | 1.6 | Uczenie się nowej dzielnicy: najpierw główne ulice (dźwięki naturalne na strunach E i A), potem przecznice. | — |
| 13 | strojenie relatywne | 1.7 | Ustawianie zegarków w domu według jednego: dobrze ze sobą, ale wszystkie mogą się spieszyć. | Właśnie o to chodzi: gitara nastrojona relatywnie może nie pasować do innych instrumentów. |
| 14 | puls | 2.1 | Bicie serca albo kroki w marszu: równe, nawet gdy nic się nie dzieje. | Serce przyspiesza samo; puls w muzyce trzymamy stały świadomie. |
| 15 | metrum | 2.1 | Układ akapitu w wierszu: 4/4 to zwrotka czterowersowa, 3/4 to trzywersowa. | Akcent w takcie jest mocniejszy niż „akcent” wersu. |
| 16 | wartości rytmiczne | 2.2 | Krojenie pizzy: cała, połówki, ćwiartki, ósemki. | Kawałki pizzy się zjada, a wartości rytmiczne układamy po kolei w czasie. |
| 17 | pauza | 2.2 | Pauza w rozmowie przed puentą dowcipu: cisza buduje efekt. | — |
| 18 | swing | 2.3 | Chód z lekkim utykaniem rytmicznym albo „ta-da, ta-da” konia w kłusie: długi-krótki zamiast równego. | Swing nie jest „zepsutym” rytmem; proporcja długi/krótki zależy od stylu i tempa. |
| 19 | synkopa | 2.4 | Potknięcie, które brzmi celowo; albo mrugnięcie w środku zdania. | — |
| 20 | groove | 2.4 | Chód ulubionej osoby: rozpoznajesz go z daleka, choć tempo kroków jest zwyczajne. | — |
| 21 | interwał | 3.1 | Odległość między przystankami: liczy się, ile przystanków (liter) mijasz, licząc oba końce. | Liczenie „włącznie” jest nieintuicyjne: C–E to tercja (3), choć „różnica” wynosi 2. |
| 22 | jakość interwału | 3.2 | Rozmiar butów: „czterdziestka” (liczba) to za mało, potrzebna jest jeszcze tęgość (wielka, mała). | — |
| 23 | konsonans, dysonans | 3.4 | Naciągnięta gumka (dysonans) i jej puszczenie (rozwiązanie). | Dysonans nie jest „zły”, to przyprawa; bez niego muzyka jest mdła. |
| 24 | przewrót interwału | 3.4 | Odległość z domu do sklepu i ze sklepu do domu „przez drugą stronę” okrężnej trasy: obie dają razem jedno okrążenie (oktawę). | — |
| 25 | skala | 4.1 | Paleta kolorów malarza: wybór barw, z których powstanie obraz. | Paleta nie ma kolejności; skala ma. |
| 26 | tonika | 4.1 | Dom albo środek ciężkości: wszystko do niej ciąży. | — |
| 27 | dźwięk prowadzący | 4.1 | Ostatni stopień przed progiem domu: noga sama chce zrobić ten krok. | W skali molowej naturalnej tego „ciągnięcia” brakuje (6.6). |
| 28 | tonacja | 4.3 | Drużyna piłkarska: tonika to kapitan, siedmiu zawodników na boisku to dźwięki diatoniczne, ławka rezerwowych to pozostałe 5 dźwięków. | Rezerwowi mogą wejść na chwilę (dźwięki chromatyczne, akordy zapożyczone). |
| 29 | koło kwintowe | 4.4 | Sąsiednie dzielnice: przy przejściu przez granicę zmienia się jeden szczegół (jeden dźwięk). | — |
| 30 | tonacje równoległe | 4.5 | Ten sam zestaw klocków LEGO, z którego budujesz dwie różne budowle. | Różnicę tworzy centrum (tonika), a nie same klocki. |
| 31 | pentatonika | 4.6 | Zestaw „bezpieczny” w restauracji: dania, które smakują prawie każdemu, bo wyjęto najostrzejsze przyprawy (półtony). | „Zawsze pasuje” tylko w obrębie jednej tonacji; nad zmianami akordów trzeba myśleć (7.4). |
| 32 | akord, budowa tercjowa | 5.1 | Piętrowy dom albo kanapka: kolejne piętra co tercję. | Na gitarze kolejność pięter bywa przemieszana (voicing, 5.3). |
| 33 | voicing | 5.3 | Ta sama trójka przyjaciół na zdjęciu, raz ustawiona w rzędzie, raz piramidą. | — |
| 34 | power chord | 5.4 | Szkic ołówkiem bez kolorów: kontur jest, nastroju (dur/mol) jeszcze nie ma. | — |
| 35 | przewrót akordu | 5.5 | Ta sama drużyna, inny zawodnik na bramce (w basie). | — |
| 36 | CAGED | 5.6 | Pięć wejść do tego samego budynku: każde prowadzi do tych samych pomieszczeń. | — |
| 37 | funkcje T S D | 6.3 | Podróż: dom (T), wyjście w świat (S), tęsknota za domem (D), powrót (T). | — |
| 38 | kadencje | 6.4 | Interpunkcja: kropka (V–I), przecinek albo znak zapytania (półkadencja), wielokropek zaskoczenia (V–vi). | — |
| 39 | dominanta wtrącona | 6.7 | Wizyta u znajomych: na chwilę ich dom jest „twoim” centrum, ale nocujesz u siebie. | — |
| 40 | modulacja | 6.8 | Przeprowadzka: nowy adres, nowe „domowe” akordy. | — |
| 41 | akord zapożyczony | 6.10 | Sól pożyczona od sąsiada: ta sama kuchnia, nagle inny smak. | — |
| 42 | prowadzenie głosów | 6.9 | Chór, w którym każdy śpiewak robi jak najmniejszy krok, żeby nie wpadać na innych. | — |
| 43 | dźwięki akordowe | 7.1 | Kamienie w rzece, po których skacze melodia; dźwięki nieakordowe to krótkie przeskoki nad wodą. | — |
| 44 | motyw | 7.2 | Hasło reklamowe albo dzwonek telefonu: krótki, rozpoznawalny od razu. | — |
| 45 | tryb | 8.1 | Ta sama obsada aktorów, inny główny bohater: film opowiada inną historię. | — |
| 46 | harmonia modalna vs funkcyjna | 9.1 | Funkcyjna to podróż (wyjazd i powrót), modalna to krajobraz, w którym przebywasz. | — |
| 47 | vamp | 9.1 | Kołysanie na huśtawce: dwa punkty, ciągle tam i z powrotem, i to wystarcza. | — |
| 48 | forma utworu | 10.2 | Plan mieszkania: przedpokój (intro), pokoje (zwrotki), salon (refren). | — |
| 49 | hook | 10.4 | Haczyk na ryby albo „earworm”, którego nie możesz się pozbyć z głowy. | — |
| 50 | reharmonizacja | 10.6 | Nowa oprawa starego zdjęcia: obraz ten sam, odbiór inny. | Oprawa nie może zasłonić zdjęcia: melodia musi dalej „pasować”. |


**Analogie zaproponowane przez model Fable (przejrzane i poprawione):**

| # | Pojęcie | Lekcja | Analogia | Gdzie się psuje |
|---|---|---|---|---|
| F1 | Częstotliwość a wysokość dźwięku | 1.1 | Kartonik wpięty w szprychy roweru: im szybciej kręci się koło, tym więcej uderzeń na sekundę i tym wyższy terkot. | Na gitarze wysokość zmieniasz długością i napięciem struny, a nie „prędkością jazdy”. Struna drga też płynnie, nie stuka. |
| F2 | Barwa | 1.1 | Rosół babci i rosół z baru mlecznego: ten sam przepis (ta sama nuta), inny smak, bo inne proporcje składników (alikwotów). | Smak jest subiektywny, a alikwoty to mierzalne składowe o ściśle określonych częstotliwościach. |
| F3 | Oktawa | 1.2 | Matrioszki: ta sama lalka w większym i mniejszym rozmiarze. Od razu widać, że to „ta sama”, choć innej wielkości. | Matrioszki szybko się kończą i różnią detalami. Oktawa to dokładnie podwojenie częstotliwości. |
| F4 | Półton i cały ton | 1.3 | Dziurki w pasku: półton to jedna dziurka (jeden próg), cały ton to dwie. Mniejszego kroku pasek nie oferuje. | Bendem, slide'em lub na instrumencie bezprogowym zagrasz dźwięki „między dziurkami”. |
| F5 | Enharmonia | 1.4 | Narożna kamienica z dwoma adresami: Długa 1 i Krótka 12. Budynek jest jeden, a adres zależy od ulicy, którą idziesz. | Listonosz trafi pod oba adresy, a w zapisie tylko jedna nazwa jest poprawna w danej tonacji. |
| F6 | Polski zapis H/B | 1.5 | Data 03.04: Polak przeczyta „3 kwietnia”, Amerykanin „4 marca”. Te same znaki, inne znaczenie, więc trzeba wiedzieć, kto pisał. | Datę z dniem powyżej 12 rozszyfrujesz zawsze. Samotne „B” w śpiewniku bywa nie do rozstrzygnięcia bez kontekstu. |
| F7 | Dudnienia przy strojeniu | 1.7 | Kierunkowskazy dwóch aut w korku: migają razem, potem się rozjeżdżają. Im bliższe tempa, tym wolniej to trwa. | Kierunkowskazy nigdy się nie zgrają. Dobrze nastrojone struny tak, i wtedy falowanie znika. |
| F8 | Puls, tempo, metrum | 2.1 | Stukot kół pociągu: równe uderzenia to puls, prędkość pociągu to tempo, a powtarzalne „tu-dum, tu-dum” to grupowanie w takty. | Stukot wynika z fizyki szyn. Metrum to umowa muzyków: ten sam puls można pogrupować po 2, 3 lub 4. |
| F9 | Wartości rytmiczne | 2.2 | Formaty papieru: A4 złożone na pół daje dwie A5, potem cztery A6. Tak cała nuta dzieli się na półnuty i ćwierćnuty. | Papier dzieli się tylko na pół, więc nie pokaże trioli. Kartka ma też stały rozmiar, a długość nuty zależy od tempa. |
| F10 | Synkopa | 2.4 | Kierowca, który rusza ułamek sekundy przed zielonym: wyprzedza moment, na który wszyscy czekają. | Synkopa to też akcent na słabej części taktu bez żadnego wyprzedzania. I jest celowa, a nie wykroczeniem. |
| F11 | Interwał | 3.1 | Różnica wieku rodzeństwa: 3 lata zostają 3 latami, czy mają 5 i 8 lat, czy 40 i 43. Tercja jest tercją od każdego dźwięku. | Wiek ma jedną miarę. Interwał ma dwie: liczbę stopni (tercja) i liczbę półtonów (wielka lub mała). |
| F12 | Konsonans i dysonans | 3.4 | Krzywo wiszący obraz: ręka świerzbi, żeby go poprawić. Dysonans tak samo domaga się rozwiązania. | Krzywy obraz to błąd, a dysonans to celowy środek. W bluesie i jazzie często zostaje nierozwiązany. |
| F13 | Przewrót interwału | 3.4 | Tarcza zegara: z 12 na 4 dojdziesz 4 godziny w przód albo 8 wstecz, razem zawsze 12. Tercja wielka (4 półtony) i seksta mała (8) też dają oktawę. | Zegar liczy tylko półtony. Nazwy liczbowe sumują się do 9 (3 + 6), a zegar nie pokaże zamiany wielka ↔ mała. |
| F14 | Wzór gamy durowej | 4.1 | Kod do domofonu: ta sama sekwencja C-C-P-C-C-C-P „otwiera” gamę durową od dowolnego dźwięku. | Kod jest przypadkowy. Wzór gamy wynika z brzmienia i można go usłyszeć, a nie tylko wykuć. |
| F15 | Znaki przykluczowe | 4.3 | Znak „strefa 30” przy wjeździe na osiedle: stoi raz i obowiązuje do odwołania, nie na każdym skrzyżowaniu. | Znak mówi tylko, jakie dźwięki obowiązują, a nie który jest toniką. C-dur i a-moll mają te same znaki. |
| F16 | Koło kwintowe | 4.4 | Programator pralki: każde kliknięcie w prawo dodaje jeden krzyżyk, w lewo jeden bemol. | Programator ma listę osobnych programów. Koło się zamyka (F#-dur = Gb-dur) i pokazuje też pokrewieństwo tonacji i akordów. |
| F17 | Tonacje równoległe | 4.5 | Dwustronna kurtka: ten sam materiał (te same dźwięki), a po przełożeniu na drugą stronę zupełnie inny charakter. | Stronę kurtki widać od razu. O tym, czy to C-dur czy a-moll, decyduje dopiero to, gdzie muzyka „odpoczywa”. |
| F18 | Pentatonika | 4.6 | Bandy na torze do kręgli: usunięto dwie „rynny” (dźwięki tworzące półtony), więc trudno o bolesną wpadkę. | Sugeruje wersję dla dzieci, a to pełnoprawna skala. Poza tym nie każdy jej dźwięk brzmi dobrze nad każdym akordem. |
| F19 | Budowa trójdźwięku | 5.1 | Pociąg pospieszny na trasie gamy: staje na co drugiej stacji, czyli na 1, 3 i 5. | Nie mówi, jak daleko są stacje. To rodzaj tercji (wielka lub mała) decyduje, czy akord jest durowy, molowy czy zmniejszony. |
| F20 | Przewroty akordów i slash | 5.5 | Wieża z trzech klocków: klocki te same, ale to, który leży na spodzie, zmienia stabilność całości. | W akordzie typu C/D bas jest spoza akordu. To już dołożony czwarty klocek, a nie przestawienie. |
| F21 | System CAGED | 5.6 | Paczkomaty jednej firmy: tę samą paczkę (akord) odbierzesz w pięciu miejscach gryfu, wybierasz najbliższy. | Paczka wszędzie jest identyczna. Każdy kształt brzmi nieco inaczej, a kształty zazębiają się w jeden ciąg. |
| F22 | Dominanta i napięcie | 6.3 | Kichnięcie: „aaa…” to dominanta, „psik!” to tonika. Samo „aaa” jest nie do zniesienia. | Kichnięcie musi się skończyć. Dominanta może rozwiązać się zwodniczo albo wcale (w bluesie akordy 7 są stabilne). |
| F23 | Cyfry rzymskie | 6.1 | Przepis podany w proporcjach (1 szklanka ryżu na 2 wody) zamiast w gramach: działa w każdym garnku, czyli w każdej tonacji. | Cyfry niosą też rodzaj akordu (wielkie i małe litery). Przy modulacji „garnek” zmienia się w trakcie gotowania. |
| F24 | Kadencje | 6.4 | Kończenie rozmowy telefonicznej: „No to pa!” (doskonała), „Słuchaj, a w ogóle…” (zawieszona), „Pa… a, jeszcze jedno!” (zwodnicza). | Siła zakończenia zależy też od rytmu i melodii, nie tylko od pary akordów. |
| F25 | Modulacja akordem wspólnym | 6.8 | Przesiadka na węźle: przystanek leży na obu liniach, więc wysiadasz z jednej tonacji i wsiadasz w drugą bez szarpnięcia. | Na przystanku wiesz, że się przesiadasz. W muzyce akord wspólny rozpoznajesz dopiero wstecz. Bywają też modulacje nagłe. |
| F26 | Akordy zapożyczone | 6.10 | Obce słowo w polskim zdaniu („wrzuć to na czat”): dodaje kolorytu, ale nadal mówisz po polsku. | Słowa pożyczamy z dowolnego języka. Akordy najczęściej z tonacji jednoimiennej (z c-moll do C-dur). |
| F27 | Dźwięki akordowe i nieakordowe | 7.1 | Chodnik po deszczu: stajesz na suchych płytach (dźwięki akordowe), a kałuże przeskakujesz szybko (dźwięki przejściowe). | Czasem najpiękniej jest celowo wdepnąć w kałużę na mocnej części taktu i dopiero potem z niej wyjść. |
| F28 | Tryby jako kolory | 8.1 | Filtry w aparacie telefonu: to samo zdjęcie (dur lub mol) z jedną zmienioną barwą. Dorycki to mol z jaśniejszą sekstą. | Filtr nakładasz na gotowe zdjęcie. Tryb trzeba zbudować: bas i akordy muszą utwierdzać jego tonikę. |
| F29 | Nuta pedałowa | 9.1 | Linia horyzontu nad morzem: fale (akordy) wciąż się zmieniają, a ona stoi w miejscu. | Horyzont jest neutralnym tłem. Pedał wchodzi w relacje z akordami: raz zgodne, raz mocno napięte. |
| F30 | Prozodia | 10.5 | Nawigacja czytająca nazwy ulic ze złym akcentem: słowa się zgadzają, a ucho boli. Tak brzmi tekst z akcentem na słabej części taktu. | Nawigacja myli się zawsze niechcący. W piosence przesunięty akcent bywa świadomym stylem (rap, pop). |

---

## 3. Typowe błędy i nieporozumienia uczniów (per moduł)

Format: **przekonanie** → sprostowanie (gdzie w kursie). Pozycje z „F” zaproponował model Fable.

### Moduł 0
- (F) **„Teoria zabija kreatywność.”** Teoria niczego nie nakazuje. Nazywa to, co już słyszysz, i podsuwa więcej możliwości do wyboru.
- (F) **„Wielcy gitarzyści nie znali teorii.”** Często nie czytali nut, ale zależności między dźwiękami znali doskonale ze słuchu. To też jest teoria, tylko bez nazw.
- (F) **„Bez czytania nut nie ma teorii.”** Do tego kursu wystarczą tabulatura, diagramy i nazwy dźwięków.
- (F) **„Gitara nie stroi wyżej na gryfie, więc źle ją stroję.”** Częściej winne są stare struny albo źle ustawiona intonacja na mostku (potocznie „menzura”).

### Moduł 1
- (F) **„E# i Cb nie istnieją.”** Istnieją jako nazwy: E# brzmi jak F, Cb jak B. Nie ma tylko osobnego progu między E–F i B–C.
- (F) **„B w polskim śpiewniku to B z amerykańskiego taba.”** Polskie B to międzynarodowe Bb, a międzynarodowe B to polskie H (lekcja 1.5).
- (F) **„F# i Gb można pisać zamiennie.”** Brzmią tak samo, ale w gamie każda litera występuje raz, więc o nazwie decyduje tonacja.
- (F) **„Górna struna to ta bliżej sufitu.”** „Wyższa” znaczy wyżej brzmiąca: najwyższa jest cienka struna e (1.), choć leży najbliżej podłogi.

### Moduł 2
- (F) **„Tempo i rytm to to samo.”** Tempo to szybkość pulsu. Rytm to układ długich i krótkich dźwięków na tym pulsie.
- (F) **„Metronom zabija feeling.”** Stabilny puls to punkt odniesienia. Świadomie grać „przed” lub „za” można dopiero, gdy się go ma.
- (F) **„6/8 to to samo co 3/4, bo mieści sześć ósemek.”** 3/4 to trzy grupy po dwie ósemki, a 6/8 to dwie grupy po trzy. Akcenty padają inaczej.
- (F) **„Pauza to chwila odpoczynku.”** Pauza ma dokładną długość i trzeba ją „zagrać”, czyli wytłumić struny.

### Moduł 3
- (F) **„Tercja to trzy progi.”** Nazwa liczy stopnie (litery) łącznie z pierwszym. Tercja wielka to 4 półtony, mała to 3.
- (F) **„Dysonans to fałsz.”** Dysonans to napięcie, bez którego muzyka stoi w miejscu. Fałsz to dźwięk nietrafiony.
- (F) **„Tryton to trzy półtony.”** Tryton to trzy całe tony, czyli 6 półtonów.
- (F) **„Kształt interwału jest taki sam na każdej parze strun.”** Między strunami G (3.) i B (2.) kształt przesuwa się o jeden próg, bo dzieli je tercja, a nie kwarta.

### Moduł 4
- (F) **„Pentatonika pasuje zawsze.”** Molowa nad progresją durową zderza małą tercję z wielką. Bywa to bluesowe, bywa po prostu brudne. Trzeba dobrać rodzaj i słuchać akordów.
- (F) **„a-moll i C-dur to ta sama skala.”** Dźwięki są te same, ale centrum inne. Liczy się, na którym dźwięku muzyka odpoczywa.
- (F) **„Każda pozycja to inna skala.”** Pięć pozycji to pięć wycinków tej samej skali w różnych miejscach gryfu.
- (F) **„Dur jest wesoły, mol smutny.”** To tylko tendencja. Tempo, rytm i aranżacja często znaczą więcej.

### Moduł 5
- (F) **„Akord to chwyt.”** Jeden akord ma wiele chwytów, a ten sam kształt przesunięty o próg to już inny akord.
- (F) **„Akord molowy ma zupełnie inne dźwięki niż durowy.”** Różni się jednym dźwiękiem: tercją obniżoną o półton.
- (F) **„Power chord jest durowy.”** Nie ma tercji, więc nie jest ani durowy, ani molowy.
- (F) **„C7 i Cmaj7 to prawie to samo.”** C7 ma septymę małą (Bb) i napięcie dominanty (nazwa wyjaśniona w 6.3). Cmaj7 ma septymę wielką (B) i brzmi spokojnie. Podobnie Cadd9 nie ma septymy, a C9 ją ma.

### Moduł 6
- (F) **„W tonacji wolno grać tylko siedem jej akordów.”** Dominanty wtrącone i akordy zapożyczone to codzienność w popie i rocku.
- (F) **„Pierwszy akord piosenki wyznacza tonację.”** Tonika jest tam, gdzie słychać spoczynek. Wiele piosenek zaczyna się od IV lub vi.
- (F) **„W a-moll dominantą jest zawsze e-moll.”** Bardzo często jest nią E lub E7 z dźwiękiem G#, bo ciągnie do toniki mocniej. Obie wersje są w użyciu.
- (F) **„Akord spoza tonacji oznacza modulację.”** Modulacja jest dopiero wtedy, gdy nowa tonika zostaje utwierdzona, zwykle kadencją.

### Moduł 7
- (F) **„Wystarczy grać dźwięki ze skali.”** Liczy się, które z nich padają na mocne części taktu. Najpewniej brzmią dźwięki aktualnego akordu.
- (F) **„Dźwięk spoza akordu to błąd.”** Dźwięki nieakordowe dają melodii ruch. Ważne, dokąd prowadzą.
- (F) **„Dobra melodia ma dużo dźwięków.”** Zapamiętuje się rytm, powtórzenie i pauzę, a nie liczbę nut.
- (F) **„Improwizacja to granie z niczego.”** To składanie na żywo przyswojonych motywów, podobnie jak mówienie składa się ze znanych słów.

### Moduł 8
- (F) **„D dorycki to C-dur grany od D.”** To opis pochodzenia dźwięków, a nie brzmienia. Praktyczniej: d-moll z wielką sekstą (B zamiast Bb) i wyraźną toniką D.
- (F) **„Zmieniam pozycję na gryfie, więc zmieniam tryb.”** O trybie decyduje centrum tonalne w basie i akordach, a nie palcowanie.
- (F) **„Tryby są tylko dla jazzmanów.”** Dorycki i miksolidyjski są wszędzie w rocku, folku i popie.
- (F) **„Wszystkie siedem trybów jest równie użytecznych.”** Lokrycki ma zmniejszoną kwintę nad toniką, więc brak mu stabilnego oparcia i rzadko niesie cały utwór.

### Moduł 9
- (F) **„Harmonia modalna działa jak funkcyjna i też potrzebuje V7–I.”** Dominanta z trytonem ciągnie w stronę zwykłego duru lub molu i zaciera tryb. Zamiast niej używa się vampu, pedału i akordu charakterystycznego.
- (F) **„Vamp na dwóch akordach to lenistwo.”** Statyczność jest cechą tej muzyki. Ciekawość budują melodia, rytm i faktura.
- (F) **„Modal interchange to modulacja.”** Pożyczasz kolor z innego trybu, a tonika zostaje ta sama.
- (F) **„Każdy akord trybu nadaje się równie dobrze.”** Najwięcej robi akord z dźwiękiem charakterystycznym. Akordu zmniejszonego zwykle się unika.

### Moduł 10
- (F) **„Im więcej akordów, tym lepsza piosenka.”** Wiele przebojów stoi na trzech lub czterech. O sile decydują melodia, tekst i forma.
- (F) **„Kapodaster jest dla tych, którzy nie umieją barré.”** To narzędzie do dopasowania tonacji do głosu przy zachowaniu brzmienia pustych strun.
- (F) **„Tonację wybiera się pod gitarę.”** Wybiera się ją pod głos, a gitarę dopasowuje kapodastrem, strojem lub innymi chwytami.
- (F) **„Akcent w tekście sam się ułoży.”** Polski akcent pada na przedostatnią sylabę i powinien trafiać w mocne części taktu. Inaczej tekst brzmi sztucznie.

### Uzupełnienia z researchu (wszystkie moduły)
- **Moduł 0: „Teoria to sztywne reguły, których nie wolno łamać”** → reguły to sugestie, ale świadome łamanie wymaga ich znajomości (0.1; źródło: musictheoryforguitar.com).
- **Moduł 0: „Najpierw zrozumiem, potem zagram”** → odwrotnie: usłysz i zagraj, potem nazwij (0.1, zasada „sound before symbol”).
- **Moduł 1: „Gryf trzeba wykuć na pamięć jak tabliczkę”** → lepiej jeden dźwięk naraz na wszystkich strunach, przez kształty oktaw i ze śpiewaniem nazwy (1.6–1.7).
- **Moduł 1: „W górę gryfu” = w stronę główki** → gitarzyści mówią „w górę” o wyższych dźwiękach, czyli w stronę korpusu. To samo z „górną struną” (0.2).
- **Moduł 2: „Liczę raz-dwa-trzy-cztery i jest równo”** → po polsku „czte-ry” ma dwie sylaby i przy szybkich ósemkach rozjeżdża rytm; skracać do „czte” (2.1–2.2).
- **Moduł 2: „Ruch ręki w dół zawsze = dźwięk”** → ręka chodzi jak wahadło również wtedy, gdy nie uderza (pauza, synkopa) (2.4).
- **Moduł 3: „3m to to samo co m3”** → w kursie `3m` = tercja mała; w angielskich materiałach `m3`. Ale `Cm` to akord, a w polskiej szkole tercję małą zapisuje się `3>` (3.2).
- **Moduł 4: „Tonacje równoległe to C-dur i c-moll”** → to tonacje jednoimienne. Równoległe = te same znaki (C-dur i a-moll). Angielskie *parallel* to polskie „jednoimienne” (4.5).
- **Moduł 4: „Grałem tylko pierwszy box, więc znam pentatonikę”** → potrzebne są wszystkie pozycje i różne tonacje (4.7; źródło: study-guitar.com).
- **Moduł 4: „Pentatonika durowa i molowa to dwie różne skale do nauczenia”** → te same pięć dźwięków, inna tonika (4.6).
- **Moduł 5: „a7 w śpiewniku to A7”** → w polskim zapisie mała litera to moll: a7 = Am7, h = Bm (5.1, B2).
- **Moduł 5: „Bas to zawsze pryma”** → bas to najniższy dźwięk, pryma to dźwięk, od którego budujemy akord (5.5).
- **Moduł 6: „D7 to dominanta”** → „D7” to symbol akordu D z septymą; funkcję zapisujemy V7 albo „funkcja D7” (6.3).
- **Moduł 7: „Improwizacja to bieganie po skali”** → skala bez frazowania, pauz i dźwięków docelowych to wprawka, nie muzyka (7.4).
- **Moduł 8: „Tryb to pozycja na gryfie”** → najczęstsze nieporozumienie; tryb wyznacza centrum (burdon, bas), nie palcowanie (8.1; źródło: Guitar World).
- **Moduł 10: „Melodia z angielskiej piosenki zadziała z polskim tekstem”** → polskie frazy kończą się zwykle słabą sylabą (akcent na przedostatniej); trzeba dopasować rytm lub dobór słów (10.5).

---

## 4. Słownik terminologii PL–EN z pułapkami

### 4.1. Fałszywi przyjaciele i pułapki numer 1

| Polski | Angielski | Pułapka |
|---|---|---|
| tonacje **równoległe** (C-dur / a-moll) | **relative** keys | Angielskie *parallel* to polskie **jednoimienne**. Wikipedia PL: równoległe = „ten sam materiał dźwiękowy”, tonika molowa o tercję małą niżej; jednoimienne = „ta sama tonika, różne tryby” **[źródło]**. |
| tonacje **jednoimienne** (C-dur / c-moll) | **parallel** keys | j.w. Także „tryby jednoimienne” = *parallel modes*, „tryby względne” = *relative modes*. |
| **B** (polskie) | **Bb** | Polskie H = międzynarodowe B. W polskich śpiewnikach mała litera **„h” = Bm**, **„b” = Bbm** **[do weryfikacji w konkretnym śpiewniku]**. |
| **tryb** | *mode*, ale też *major/minor* | Po polsku „tryb” znaczy też „tryb durowy/molowy” (Wikipedia PL o tonacjach jednoimiennych: „utrzymane w różnych trybach”). W 4.5 nie używać słowa „tryb” w sensie dur/mol albo zaznaczyć, że prawdziwe „tryby” przyjdą w 8.1. |
| **nuta** vs **dźwięk** | *note* (oba) | Po polsku nuta = znak na papierze, dźwięk = to, co słychać. Angielskie *note* oznacza oba. W tekstach lekcji pisać „dźwięk”, gdy chodzi o brzmienie. |
| **ton**, **cały ton** | *tone*, *whole tone/step* | Angielskie *tone* bywa też „dźwiękiem” lub „brzmieniem” (*guitar tone* = brzmienie gitary, nie „ton”). |
| **gama** vs **skala** | *scale* | „Skala” po polsku to też zakres (skala głosu = *range*). Przewodnik stylu uznaje „gamę durową” i „skalę durową” za synonimy, to dobrze. |
| **zwrotka** / **wers** | *verse* / *line* | Angielskie *verse* = zwrotka, a nie wers. Polski „wers” = *line*. Pułapka dla 10.2 i 10.5. |
| **łuk** | *tie* i *slur* | Po polsku „łuk” obejmuje łuk wartości (*tie*, 2.3) i łuk legato (*slur*). Na gitarze *slur* to hammer-on/pull-off. W 2.3 doprecyzować „łuk przedłużający”. |
| **gryf** vs **podstrunnica** | *neck* vs *fretboard/fingerboard* | Potocznie „gryf” = *fretboard*. Formalnie podstrunnica to deska z progami na gryfie. Kurs może zostać przy „gryf”, ale w 0.2 warto podać oba słowa. |
| **akord otwarty** | *open chord* | W harmonii klasycznej *open position* = **układ rozległy** (szeroki), a nie „akord otwarty” gitarzystów. Nie mieszać. |
| **pryma akordu** | *root* | Starsze polskie podręczniki: „podstawa akordu”. Nie pisać „tonika akordu” (przewodnik stylu). |
| **kwinta** | *fifth* | Ciekawostka: dawniej „kwinta” to też najwyższa struna instrumentu smyczkowego („spuścić nos na kwintę”) **[do weryfikacji]**. |
| **takt** | *bar*, *measure* | Potocznie „w takcie na trzy” = metrum 3/4. Rozróżniać takt i metrum (2.1). |
| **metrum** | *time signature*, *meter* | — |
| **opóźnienie** (zatrzymanie) | *suspension* | Akordy *sus* (5.8) biorą nazwę od *suspension*, ale „akord zawieszony” nie zawsze rozwiązuje się jak opóźnienie. |
| **dźwięk prowadzący** | *leading tone/note* | 7. stopień o półton pod toniką. Obniżony 7. stopień (*subtonic*) nie jest dźwiękiem prowadzącym. |
| **septyma wielka** / **akord maj7** | *major seventh* | „Septyma wielka” to interwał. Akord Cmaj7 po polsku: „akord z septymą wielką”. Uwaga: w starszych europejskich śpiewnikach zdarza się zapis **C7+** lub **CΔ** dla maj7 **[do weryfikacji]**. |
| **akord septymowy dominantowy** | *dominant seventh* | Polska analiza: **D7**. Kolizja: „D7” to też symbol akordu D z septymą! W 6.3 zawsze pisać „funkcja D7” albo „V7”. |

### 4.2. Interwały

| Polski | Skrót w kursie | Polska szkoła | Angielski | Skrót EN/jazz |
|---|---|---|---|---|
| pryma czysta | 1cz | 1 | perfect unison | P1 |
| sekunda mała | 2m | 2> | minor second | m2, b2 |
| sekunda wielka | 2W | 2 | major second | M2, 2 |
| tercja mała | 3m | 3> | minor third | m3, b3 |
| tercja wielka | 3W | 3 | major third | M3, 3 |
| kwarta czysta | 4cz | 4 | perfect fourth | P4 |
| kwarta zwiększona / kwinta zmniejszona (tryton) | 4zw / 5zmn | 4< / 5> | augmented fourth / diminished fifth (tritone) | #4, b5 |
| kwinta czysta | 5cz | 5 | perfect fifth | P5 |
| seksta mała | 6m | 6> | minor sixth | m6, b6 |
| seksta wielka | 6W | 6 | major sixth | M6 |
| septyma mała | 7m | 7 | minor seventh | m7, b7 |
| septyma wielka | 7W | 7< | major seventh | M7, maj7 |
| oktawa czysta | 8cz | 8 | perfect octave | P8 |
| nona, decyma, undecyma, duodecyma, tercdecyma | 9, 10, 11, 12, 13 | — | ninth, tenth, eleventh, twelfth, thirteenth | 9, 10, 11, 12, 13 |

**Pułapki:**
- Polska Wikipedia opisuje szkolny zapis cyfrą ze znakami: sama cyfra = czysta lub wielka, `>` = mała, `<` = zwiększona, `>>` = zmniejszona (dla czystych `>` = zmniejszona). **Wyjątek septym**: wielka to `7<`, mała to sama `7`, zmniejszona `7>` **[źródło]**. Ten zapis jest mylący dla amatora i niezgodny ze skrótami kursu (`3W`, `3m`). Rekomendacja: kurs zostaje przy `3W/3m` i `b3`, a w 3.2 jedna ramka `ciekawostka` „Jak to zapisują w szkole muzycznej”.
- `3m` (polski skrót kursu) vs `m3` (angielski) vs `Cm` (akord). Kolejność litery i cyfry zmienia znaczenie. W 3.2 to wytłumaczyć.
- „Duodecyma” (12) istnieje po polsku, ale w akordach nie występuje (12 = kwinta przez oktawę). Przewodnik stylu słusznie jej nie wymienia wśród skrótów.

### 4.3. Akordy i ich zapis w Polsce

| Zapis międzynarodowy | Zapis w polskich śpiewnikach (tradycyjny) | Uwagi |
|---|---|---|
| C | C | — |
| Cm | c | Mała litera = moll **[do weryfikacji: brak źródła w sieci, ale konwencja powszechna]**. |
| Am | a | — |
| B (=H) | H | Polskie H. |
| Bm | h | Częsta pułapka dla ucznia z internetu. |
| Bb | B | — |
| Bbm | b | — |
| E7 | E7 | — |
| Am7 | a7 | „a7” to **Am7**, nie A7! |
| C/E | C/E | Zapis z basem bez zmian. |

Rekomendacja: tabela w 5.1 (już planowana) i rozwinięcie w B2. W zadaniach z polskich śpiewników zawsze podawać zapis międzynarodowy obok.

### 4.4. Funkcje harmoniczne
- Litery T, S, D pochodzą z systemu Riemanna **[źródło]**.
- W tradycji niemieckiej (de la Motte) funkcje molowe zapisuje się małymi literami: t, s, d **[źródło]**. Przewodnik stylu przyjmuje ten zapis.
- **[do weryfikacji]**: w polskich podręcznikach harmonii (szkoła Sikorskiego) funkcję molową oznacza się często kółkiem przy literze (np. „S°” dla subdominanty molowej). Jeśli tak jest, to **koliduje** z kółkiem „°” = zmniejszony w cyfrach rzymskich (`vii°`). Przed napisaniem 6.3 sprawdzić w: K. Sikorski, *Harmonia*, cz. 1. W lekcji: wspomnieć, że w szkołach bywa inny zapis, i trzymać się małych liter.
- Polskie nazwy zastępstw: „funkcje poboczne”, „akord zastępczy”, „VI stopień jako tonika zastępcza” **[do weryfikacji]**.

### 4.5. Rytm

| Polski | Angielski (US) | Angielski (UK) |
|---|---|---|
| cała nuta | whole note | semibreve |
| półnuta | half note | minim |
| ćwierćnuta | quarter note | crotchet |
| ósemka | eighth note | quaver |
| szesnastka | sixteenth note | semiquaver |
| pauza | rest | rest |
| kropka (przy nucie) | dot | dot |
| łuk (przedłużający) | tie | tie |
| triola | triplet | triplet |
| synkopa | syncopation | syncopation |
| przedtakt | pickup, anacrusis | upbeat |
| metrum proste / złożone | simple / compound meter | simple / compound time |
| mocna / słaba część taktu | downbeat / upbeat, strong / weak beat | — |

**Pułapka:** brytyjskie *upbeat* = przedtakt, a amerykańskie *upbeat* = słaba część miary („i”). Polskie „bicie” (strumming) to nie *beat*.

### 4.6. Akcent w języku polskim (do 10.5)
- **Reguła**: akcent paroksytoniczny, na przedostatniej sylabie („re-CEP-ta”, „ZA-jąc”) **[źródło: ZPE]**.
- **Wyjątki normatywne** (akcent na trzeciej sylabie od końca): wyrazy z łaciny i greki na -ika/-yka („MU-zy-ka”, „ma-te-MA-ty-ka”, „LO-gi-ka”), liczebniki typu „OSIEM-set”, 1. i 2. os. lm czasu przeszłego („BY-liś-my”, „zro-BI-liś-cie”), tryb przypuszczający („ZRO-bił-bym”, „na-pi-SA-li-by”, a dla my/wy czwarta od końca: „zro-BI-li-byś-my”) **[źródło: UWM, ZPE; poprawione redakcyjnie: wcześniejsza wersja podawała błędnie „by-LI-śmy” i „zro-BIŁ-bym” jako formy normatywne]**.
- W mowie potocznej wiele z tych wyjątków się „wyrównuje” do przedostatniej sylaby. W piosence obie wersje są akceptowane, ale świadomy wybór jest częścią warsztatu.
- **Wyrazy jednosylabowe** łączą się z sąsiednimi („nie wiem”, „do mnie”) i akcent przesuwa się na zestaw **[do weryfikacji]**.
- **Wniosek dla songwritingu**: polska fraza zwykle kończy się na słabej sylabie (końcówka żeńska), stąd przewaga rymów żeńskich. Słowo zaśpiewane z akcentem na ostatniej sylabie („mu-zy-KA”) brzmi obco, chyba że to efekt zamierzony. Melodie pisane „po angielsku”, z mocnym akcentem na końcu frazy, trzeba dopasować, np. kończąc frazę wyrazem jednosylabowym.

### 4.7. Słownik ogólny PL–EN (do dodatku Z6)

| Polski | Angielski | Lekcja | Uwaga |
|---|---|---|---|
| dźwięk | note, pitch, sound | 1.1 | Zob. nuta vs dźwięk. |
| wysokość dźwięku | pitch | 1.1 | — |
| barwa | timbre, tone color | 1.1 | — |
| alikwoty | overtones, harmonics | 1.1 | — |
| flażolet | harmonic (natural harmonic) | 1.1 | — |
| oktawa | octave | 1.2 | — |
| półton / cały ton | semitone, half step / whole tone, whole step | 1.3 | — |
| krzyżyk / bemol / kasownik | sharp / flat / natural | 1.4 | — |
| znak chromatyczny (przygodny) | accidental | 1.4 | — |
| enharmonia | enharmonic equivalence | 1.4 | — |
| strój standardowy | standard tuning | 1.6 | — |
| unisono | unison | 1.7 | — |
| puls, miara | beat, pulse | 2.1 | — |
| tempo | tempo | 2.1 | — |
| takt / kreska taktowa | bar, measure / bar line | 2.1 | — |
| podział rytmiczny | subdivision | 2.2 | — |
| wzorzec bicia | strumming pattern | 2.4 | — |
| interwał melodyczny / harmoniczny | melodic / harmonic interval | 3.1 | — |
| przewrót interwału | interval inversion | 3.4 | — |
| interwał złożony | compound interval | 3.4 | — |
| gama durowa | major scale | 4.1 | — |
| stopień skali | scale degree | 4.1 | — |
| tonika | tonic | 4.1 | — |
| znaki przykluczowe | key signature | 4.3 | — |
| dźwięki diatoniczne | diatonic notes | 4.3 | — |
| koło kwintowe | circle of fifths | 4.4 | — |
| skala molowa naturalna / harmoniczna / melodyczna | natural / harmonic / melodic minor | 4.5, 6.6 | — |
| pentatonika | pentatonic scale | 4.6 | — |
| skala bluesowa | blues scale | 4.7 | — |
| podciąganie | bend | 4.7 | Potocznie „bending”. |
| trójdźwięk / czterodźwięk | triad / seventh chord (tetrad) | 5.1, 5.7 | — |
| akord zmniejszony / zwiększony | diminished / augmented chord | 5.2 | — |
| akord przesuwalny | movable chord | 5.4 | — |
| przewrót akordu / postać zasadnicza | chord inversion / root position | 5.5 | — |
| akord z basem | slash chord | 5.5 | — |
| akord półzmniejszony | half-diminished (m7b5) | 5.7 | — |
| rozszerzenia | extensions, tensions | 5.9 | — |
| alteracje | alterations | 5.9 | — |
| harmonizacja skali | harmonizing the scale | 6.1 | — |
| akordy diatoniczne | diatonic chords | 6.1 | — |
| progresja akordów | chord progression | 6.1 | — |
| funkcja harmoniczna | harmonic function | 6.3 | — |
| subdominanta, dominanta | subdominant, dominant | 6.3 | — |
| kadencja doskonała (autentyczna) | perfect / authentic cadence | 6.4 | — |
| kadencja plagalna | plagal cadence | 6.4 | — |
| półkadencja | half cadence | 6.4 | — |
| kadencja zwodnicza | deceptive cadence | 6.4 | — |
| ruch prym | root motion | 6.5 | — |
| blues 12-taktowy | 12-bar blues | 6.5 | — |
| dominanta wtrącona | secondary dominant | 6.7 | — |
| tonikalizacja | tonicization | 6.7 | — |
| podstawienie trytonowe | tritone substitution | 6.7 | — |
| modulacja / akord wspólny | modulation / pivot chord | 6.8 | — |
| tonacje pokrewne | closely related keys | 6.8 | Wikipedia PL: pokrewieństwo kwintowe, tercjowe (równoległe), jednoimienne. |
| prowadzenie głosów | voice leading | 6.9 | — |
| akord zapożyczony | borrowed chord | 6.10 | — |
| mieszanie dur–moll | modal mixture | 6.10 | — |
| dźwięk przejściowy / pomocniczy | passing / neighbor tone | 7.1 | — |
| opóźnienie | suspension | 7.1 | — |
| motyw / fraza | motif / phrase | 7.2 | — |
| sekwencja | sequence | 7.2 | — |
| ambitus | range | 7.3 | — |
| kulminacja | climax, high point | 7.3 | — |
| pytanie–odpowiedź | call and response; antecedent–consequent | 7.3 | — |
| zagrywka | lick | 7.4 | — |
| granie zmian | playing the changes | 7.4 | — |
| tryb, skala modalna | mode | 8.1 | Zob. pułapka „tryb”. |
| burdon | drone | 8.1 | — |
| gama macierzysta | parent scale | 8.2 | — |
| dźwięk charakterystyczny | characteristic note, color tone | 8.2 | — |
| centrum tonalne | tonal center | 9.1 | — |
| nuta pedałowa | pedal point, pedal tone | 9.1 | — |
| mieszanie trybów | modal interchange | 9.4 | — |
| akord neapolitański | Neapolitan chord | 9.4 | — |
| zwrotka / przedrefren / refren | verse / pre-chorus / chorus | 10.2 | *verse* ≠ wers. |
| łącznik, bridge | bridge | 10.2 | Po polsku też „most”, „łącznik”. |
| rytm harmoniczny | harmonic rhythm | 10.3 | — |
| prozodia | prosody | 10.5 | — |
| rym męski / żeński | masculine / feminine rhyme | 10.5 | — |
| faktura | texture | 10.7 | — |
| strój alternatywny / otwarty | alternate / open tuning | 10.7 | — |
| kapodaster | capo | 10.7 | — |

---

## 5. Uwagi do struktury kursu (rekomendacje)

Wszystkie punkty to **propozycje** dla właściciela `struktura-kursu.yaml`. Pliku nie zmieniono.

### 5.1. Priorytet wysoki

1. **Akordy pojawiają się bardzo późno (5.1 wymaga 4.7).** Amator zwykle gra akordy od pierwszego dnia, a JustinGuitar przeplata teorię z praktyką akordową od początku **[praktyka]**. Przez 4 moduły uczeń nie dowie się, czym jest akord, który gra. Propozycje (do wyboru):
   - (a) Zmienić `wymaga` w 5.1 na `["4.5"]` i przesunąć pentatonikę (4.6–4.7) za 5.4 albo za 5.6. Pięć pozycji pentatoniki naturalnie łączy się z CAGED (5.6).
   - (b) Zostawić kolejność, ale dodać w 0.2 lub 1.6 ramkę „akordy, które już grasz” z zapowiedzią 5.1 i 5.3 (potocznym językiem, zgodnie z zasadą ciągu sensu).
   - Rekomendacja: (a), bo pentatonika i tak potrzebuje pojęcia akordu przy „Am pentatonika nad Am”.
2. **Brak zasady liczenia trioli.** Przewodnik stylu ustala ćwierćnuty, ósemki i szesnastki, ale nie triole (2.3) i 6/8 (2.4). Dopisać jedną konwencję.
3. **„Tryb” w znaczeniu dur/mol.** W 4.5 i 6.x unikać słowa „tryb” dla dur/mol albo dodać ramkę `uwaga`. Dopisać do tabeli terminologicznej w przewodniku stylu.
4. **Kapodaster dopiero w 10.7.** Amatorzy używają kapodastra od początku (śpiewniki). Wprowadzić go jako pojęcie w 4.2 (przy transpozycji) albo 5.4 (akord przesuwalny), a w 10.7 rozwinąć aranżacyjnie.
5. **Blues: pojęcia rozproszone.** Shuffle (2.3), skala bluesowa (4.7), blues 12-taktowy dopiero w 6.5. Uczeń w 4.7 improwizuje bez znajomości formy, nad którą gra. Propozycja: w 4.7 podać 12-taktowy blues jako „mapę akordów do ćwiczeń” potocznym językiem (cyfry I, IV, V jako numery stopni z 4.1), a pełną teorię zostawić w 6.5.

### 5.2. Priorytet średni

6. **Moduł 3 bez muzycznej „nagrody”.** Cztery lekcje interwałów przed pierwszą skalą to dużo abstrakcji. musictheory.net uczy gamy durowej przed interwałami (krokami), a interwały nazywa później **[źródło]**. Nie trzeba zmieniać kolejności, ale warto w każdej lekcji 3.x dać mini-utwór lub riff zbudowany na danym interwale (np. power chord w 3.4, już zapowiedziany).
7. **Lekcja praktyczna „Jak rozpoznać tonację piosenki”.** Dziś ta umiejętność jest rozproszona (4.3, 6.11, D5). Propozycja: lekcja 6.1a lub rozszerzenie 6.1 o praktyczny algorytm (ostatni akord, akord najczęstszy, znaki).
8. **Lekcje-powtórki na końcu modułów.** Np. 2.5, 3.5, 4.8: „projekt modułu”, quiz przekrojowy, piosenka do analizy. Wspiera powtórki rozłożone w czasie (sekcja 1.6).
9. **Arpeggia (7.1) po CAGED (5.6) są daleko.** Arpeggio pojawia się jako pojęcie dopiero w 7.1, a uczeń w 5.6 już widzi akordy w pięciu kształtach. Propozycja: pojęcie „arpeggio” w 5.3 lub 5.6 (granie akordu dźwięk po dźwięku to też technika prawej ręki), a w 7.1 jego melodyczna rola.
10. **Polski zapis akordów w śpiewnikach.** W 5.1 tylko wzmianka, rozwinięcie w B2 (wymaga 6.1). Uczeń korzystający ze śpiewników potrzebuje tego wcześniej. Propozycja: B2 rozdzielić na B2a „polskie śpiewniki” (wymaga 5.1 i 1.5) i B2b „chord charts i Nashville” (wymaga 6.1).
11. **Funkcje T S D a polska szkoła.** Przed 6.3 sprawdzić zapis molowych funkcji w podręczniku Sikorskiego (sekcja 4.4). Jeśli szkoła używa „°”, dodać ramkę o kolizji z akordem zmniejszonym.

### 5.3. Priorytet niski / drobiazgi

12. **1.1**: flażolet na 12. progu użyty jako ciekawostka, a 12. próg jako oktawa pojawia się dopiero w 1.6. Kolejność jest OK, ale w 1.1 nie nazywać jeszcze „oktawą”.
13. **2.1** wymaga tylko 0.2. To dobrze: moduł rytmu można przerabiać równolegle z modułem 1. Warto to powiedzieć w 0.1 („moduł 2 możesz zacząć od razu”).
14. **3.2 a skróty**: zob. sekcja 4.2, ramka o szkolnym zapisie `3>`.
15. **4.3**: kolejność bemoli podawać też po polsku (b, es, as, des, ges, ces, fes), bo uczeń zobaczy ją w polskich materiałach.
16. **8.1**: test z burdonem bardzo dobry; to zgodne z dydaktyką „parallel first for the ear” (sekcja 1.8).
17. **10.5**: rozszerzyć zakres o listę wyjątków akcentowych (sekcja 4.6) i ćwiczenie „przenieś akcent zdania na mocną część taktu”.
18. **Z6 (słowniczek)**: można zbudować z sekcji 4.7 tego dokumentu.

---

## 6. Źródła

### Pedagogika gitary i teorii
- JustinGuitar, Practical Music Theory (struktura kursu): https://justinguitar.com/categories/PMT (strona zwraca 403 dla automatów; struktura z poniższych)
- JustinGuitar, PMT Workbook Grade 1: https://justinguitar.com/guitar-lessons/pmt-workbook-grade-1-mt-000
- JustinGuitar, mapa strony: https://justinguitar.com/site-map-and-lesson-structure
- Practical Music Theory, playlista (Class Central): https://classcentral.com/classroom/youtube-justinguitar-practical-music-theory-56079
- musictheory.net, lista lekcji: https://www.musictheory.net/lessons
- Fretjam, guitar theory lessons: https://www.fretjam.com/guitar-theory-lessons.html
- Fretjam, intervals on the fretboard: https://www.fretjam.com/guitar-intervals-fretboard.html
- Hal Leonard, T. Kolb, *Music Theory for Guitarists*: https://ejazzlines.com/music-theory-for-guitarists-tom-kolb
- Berklee Guitar Theory (K. Perlak): https://www.halleonard.com/product-family/PC26902/berklee-guitar-theory
- 4 Deadly Mistakes Guitar Players Make When Learning Music Theory: https://musictheoryforguitar.com/Four-Mistakes-In-Learning-Music-Theory.html
- 9 Mistakes… Minor Pentatonic: https://study-guitar.com/blog/9-mistakes-guitarists-make-when-learning-the-minor-pentatonic-scale
- Pentatonic scales guide: https://sollohubmusic.com/pentatonic-scales-guitar/
- Guitar World, fastest way to learn any mode: https://www.guitarworld.com/lessons/fastest-way-learn-any-mode-any-scale
- Modes of the major scale (relative vs parallel): https://music-theory-practice.com/guides/modes-of-the-major-scale
- Nauka gryfu, przegląd: https://theeruditeguitarist.substack.com/p/the-science-of-fretboard-learning
- Pickup Music, fretboard notes: https://www.pickupmusic.com/blog/how-to-know-the-notes-on-your-guitar-fretboard-the-ultimate-guide

### Psychologia uczenia się muzyki
- Audiation-based learning (AP School of Arts): https://ap-arts.be/en/research/audiation-based-learning
- Music Learning Theory (Yamaha): https://hub.yamaha.com/music-educators/prof-dev/teaching-tips/music-learning-theory
- A Common Approach – Classical Guitar (Music Mark): https://www.musicmark.org.uk/a-common-approach/wp-content/uploads/2023/03/A-Common-Approach-Classical-Guitar.pdf
- Carter, Grahn (2016), blocked vs interleaved practice: https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2016.01251/pdf
- Learning Scientists, practice strategies for musicians: https://www.learningscientists.org/blog/2017/3/28-1
- Systemy sylab rytmicznych: https://dynamicmusicroom.com/counting-rhythm-and-rhythm-syllables/

### Terminologia polska
- Wikipedia PL, Pokrewieństwo tonacji: https://pl.wikipedia.org/wiki/Pokrewieństwo_tonacji
- Wikipedia PL, Interwał: https://pl.wikipedia.org/wiki/Interwał
- Wikipedia PL, Solmizacja: https://pl.wikipedia.org/wiki/Solmizacja
- Wikipedia PL, Subdominanta: https://pl.wikipedia.org/wiki/Subdominanta
- Funkcje harmoniczne, oznaczenia (Function, music): https://www.wikipedia.com/wiki/Function_(music)
- Akademia Muzyczna w Gdańsku, sylabus harmonii (Sikorski): https://amuz.gda.pl/upload/tinymce/4c03960449168026df099393582b2a7b9b674cb1.pdf
- Zasady pisowni tytułów dzieł muzycznych (AMuz): https://amuz.edu.pl/wp-content/uploads/Zalacznik_nr_3_do_zarzadzenia_nr_39.pdf
- ZPE, gamy durowe i molowe (zapis C-dur / a-moll): https://zpe.gov.pl/pdf/PihOpyFNN
- ZPE, Typy akcentu w języku polskim: https://zpe.gov.pl/a/przeczytaj/DQ1t5Sfjr
- ZPE, Akcent w języku polskim: https://zpe.gov.pl/a/akcent-w-jezyku-polskim/DGIpY178D
- Osowicka-Kondratowicz, wariantywność akcentu (UWM): https://czasopisma.uwm.edu.pl/index.php/pj/article/download/7049/5566/17239
- H7 = H, Dis, Fis, A (Songtive): https://www.songtive.com/pl/chords/guitar/a/Hdom

### Do weryfikacji (nie znaleziono w sieci)
- K. Sikorski, *Harmonia*, cz. 1–3, PWM: oznaczenia funkcji molowych.
- Dowolny polski śpiewnik z legendą zapisu akordów (mała litera = moll, h = Bm).
- Polskie sylaby liczenia szesnastek i trioli w podręcznikach rytmiki.
