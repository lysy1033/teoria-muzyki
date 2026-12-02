// Wektorowy silnik interaktywnego gryfu gitary dla serwisu Gryfologika
// Zero zależności, generowanie czystego SVG ze skalowaniem i dostępnością

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Standardowy strój gitary w układzie tabulatury (od najcieńszej 1. na górze do najgrubszej 6. na dole)
const TUNING_INDICES = [4, 11, 7, 2, 9, 4]; // e (struna 1), B (struna 2), G (struna 3), D (struna 4), A (struna 5), E (struna 6)
const STRING_NAMES = ['e', 'B', 'G', 'D', 'A', 'E'];

// Mapa enharmoniczna dla dźwięków chromatycznych
const ENHARMONIC_MAP = {
  'Db': 'C#',
  'Eb': 'D#',
  'Gb': 'F#',
  'Ab': 'G#',
  'Bb': 'A#',
  'H': 'B'
};

// Definicje 26 skal, trybów modalnych i akordów dla songwritera i gitarzysty
const PRESETS = {
  // --- 1. Siedem trybów modalnych (Diatonika) ---
  scale_major: {
    name: 'Tryb joński / Gama durowa (1 - 2 - 3 - 4 - 5 - 6 - 7)',
    subtitle: 'Czysty optymizm, stabilność i hymn: klasyczny słoneczny fundament piosenki',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' },
      { semitones: 11, label: '7', role: 'seventh_maj' }
    ]
  },
  mode_dorian: {
    name: 'Tryb dorycki (1 - 2 - b3 - 4 - 5 - 6 - b7)',
    subtitle: 'Szlachetna, soulowa melancholia piosenki z podniesioną szóstką (Santana, Pink Floyd, Daft Punk)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  mode_phrygian: {
    name: 'Tryb frygijski (1 - b2 - b3 - 4 - 5 - b6 - b7)',
    subtitle: 'Mroczne napięcie, hiszpańskie flamenco, surowy niepokój i metal (Metallica, Billie Eilish)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 1, label: 'b2', role: 'second' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 8, label: 'b6', role: 'sixth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  mode_lydian: {
    name: 'Tryb lidyjski (1 - 2 - 3 - #4 - 5 - 6 - 7)',
    subtitle: 'Najjaśniejszy mod: filmowa magia, przestrzeń i unoszenie się w chmurach (David Bowie, kino sci-fi)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 6, label: '#4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' },
      { semitones: 11, label: '7', role: 'seventh_maj' }
    ]
  },
  mode_mixolydian: {
    name: 'Tryb miksolidyjski (1 - 2 - 3 - 4 - 5 - 6 - b7)',
    subtitle: 'Rockowy luz, wiatr we włosach i hymn bez patosu (AC/DC, Tom Petty, Lynyrd Skynyrd)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  mode_aeolian: {
    name: 'Tryb eolski / Moll naturalny (1 - 2 - b3 - 4 - 5 - b6 - b7)',
    subtitle: 'Klasyczna melancholia, intymny ból i gotycki dramat ballad rockowych',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 8, label: 'b6', role: 'sixth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  mode_locrian: {
    name: 'Tryb lokrycki (1 - b2 - b3 - 4 - b5 - b6 - b7)',
    subtitle: 'Skrajny dysonans, mrok, zredukowana kwinta (tryton) i filmowy niepokój (Björk, thrash metal)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 1, label: 'b2', role: 'second' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 6, label: 'b5', role: 'fifth_dim' },
      { semitones: 8, label: 'b6', role: 'sixth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },

  // --- 2. Pentatoniki i Skale Bluesowe ---
  pentatonic_minor: {
    name: 'Pentatonika molowa (1 - b3 - 4 - 5 - b7)',
    subtitle: 'Najpopularniejszy szkielet gitarowy świata: prosta, drapieżna i zawsze dobrze brzmiąca',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  pentatonic_major: {
    name: 'Pentatonika durowa (1 - 2 - 3 - 5 - 6)',
    subtitle: 'Ciepłe, słoneczne brzmienie southern rocka, soulu i akustycznego folku (Allman Brothers, Clapton)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' }
    ]
  },
  blues_minor: {
    name: 'Skala bluesowa molowa (1 - b3 - 4 - b5 - 5 - b7)',
    subtitle: 'Klasyczna pentatonika z brudną nutą b5 (blue note): dymny klub, pot i ekspresja (Hendrix, SRV)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 6, label: 'b5', role: 'blue_note' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  blues_major: {
    name: 'Skala bluesowa durowa (1 - 2 - b3 - 3 - 5 - 6)',
    subtitle: 'Słodki blues z prześlizgiem b3 do 3: ikoniczne licki B.B. Kinga i gospelowy drive',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 3, label: 'b3', role: 'blue_note' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' }
    ]
  },

  // --- 3. Skale zaawansowane i egzotyczne ---
  harmonic_minor: {
    name: 'Moll harmoniczny (1 - 2 - b3 - 4 - 5 - b6 - 7)',
    subtitle: 'Niezwykły krok półtora tonu między b6 a 7: orientalny klimat, neoklasyka i dramatyczne finały',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 8, label: 'b6', role: 'sixth' },
      { semitones: 11, label: '7', role: 'seventh_maj' }
    ]
  },
  melodic_minor: {
    name: 'Moll melodyczny (1 - 2 - b3 - 4 - 5 - 6 - 7)',
    subtitle: 'Jazzowy moll: połączenie melancholii małej tercji ze stabilnością durowej góry (6 i 7)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' },
      { semitones: 11, label: '7', role: 'seventh_maj' }
    ]
  },
  phrygian_dominant: {
    name: 'Frygijska dominanta (1 - b2 - 3 - 4 - 5 - b6 - b7)',
    subtitle: '5. mod mollu harmonicznego: hiszpańskie flamenco, orientalny żar i potężny metal progresywny',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 1, label: 'b2', role: 'second' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 8, label: 'b6', role: 'sixth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  whole_tone: {
    name: 'Skala całotonowa (1 - 2 - 3 - #4 - #5 - b7)',
    subtitle: 'Sześć dźwięków w równych odstępach całego tonu: senny trans, brak grawitacji (Debussy, Stevie Wonder)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 6, label: '#4', role: 'fourth' },
      { semitones: 8, label: '#5', role: 'fifth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  diminished_hw: {
    name: 'Skala zmniejszona Pół-Cały (1 - b2 - b3 - 3 - #4 - 5 - 6 - b7)',
    subtitle: 'Ośmiotonowa skala symetryczna: potężne napięcie na akordach dominantowych 7b9 (jazz, rock progresywny)',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 1, label: 'b2', role: 'second' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 6, label: '#4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },

  // --- 4. Akordy i arpeggia (Fundament harmonii) ---
  triad_major: {
    name: 'Trójdźwięk durowy (1 - 3 - 5)',
    subtitle: 'Jasna, optymistyczna baza piosenki: nadzieja, triumf i hymn',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 7, label: '5', role: 'fifth' }
    ]
  },
  triad_minor: {
    name: 'Trójdźwięk molowy (1 - b3 - 5)',
    subtitle: 'Emocjonalna melancholia: intymna zwrotka, tęsknota i ballada',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 7, label: '5', role: 'fifth' }
    ]
  },
  chord_dom7: {
    name: 'Akord dominantowy 7 (1 - 3 - 5 - b7)',
    subtitle: 'Brudne, energetyczne napięcie domagające się rozwiązania: kręgosłup bluesa, funku i rocka',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  chord_maj7: {
    name: 'Akord durowy Maj7 (1 - 3 - 5 - 7)',
    subtitle: 'Aksamitny, rozmarzony i intymny: natychmiastowe ciarki w balladach, bossa novie i dream popie',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 11, label: '7', role: 'seventh_maj' }
    ]
  },
  chord_m7: {
    name: 'Akord molowy m7 (1 - b3 - 5 - b7)',
    subtitle: 'Miękka, soulowa melancholia bez ostrego dramatu: ciepłe tło pod dojrzały wokal',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 10, label: 'b7', role: 'seventh' }
    ]
  },
  chord_add9: {
    name: 'Akord Add9 (1 - 3 - 5 - 9)',
    subtitle: 'Krystaliczny, przestrzenny blask: brzmienie The Police, Andy Summersa i współczesnego pop-rocka',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '9', role: 'ninth' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 7, label: '5', role: 'fifth' }
    ]
  },
  chord_sus4: {
    name: 'Akord zawieszony Sus4 (1 - 4 - 5)',
    subtitle: 'Tymczasowe zawieszenie tercji: wyczekiwanie i filmowe uniesienie przed uwolnieniem do duru',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 5, label: '4', role: 'fourth' },
      { semitones: 7, label: '5', role: 'fifth' }
    ]
  },
  chord_sus2: {
    name: 'Akord zawieszony Sus2 (1 - 2 - 5)',
    subtitle: 'Otwarte, falujące i przestrzenne brzmienie: fundament gitary akustycznej i ballad indie',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 2, label: '2', role: 'second' },
      { semitones: 7, label: '5', role: 'fifth' }
    ]
  },
  chords_sixth: {
    name: 'Akord z sekstą 6 (1 - 3 - 5 - 6)',
    subtitle: 'Słodki soul, vintage swing i bujający rock and rollowy groove zwrotki',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 4, label: '3', role: 'third_maj' },
      { semitones: 7, label: '5', role: 'fifth' },
      { semitones: 9, label: '6', role: 'sixth' }
    ]
  },
  chord_dim7: {
    name: 'Akord zmniejszony Dim7 (1 - b3 - b5 - bb7)',
    subtitle: 'Cztery małe tercje ułożone symetrycznie: maksymalne napięcie i filmowy mostek chromatyczny',
    intervals: [
      { semitones: 0, label: '1', role: 'root' },
      { semitones: 3, label: 'b3', role: 'third_min' },
      { semitones: 6, label: 'b5', role: 'fifth_dim' },
      { semitones: 9, label: 'bb7', role: 'seventh_dim' }
    ]
  }
};

class InteractiveFretboard {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.rootNote = options.rootNote || 'A';
    this.presetKey = options.preset || 'mode_dorian';
    this.displayMode = options.displayMode || 'intervals'; // 'intervals' | 'notes'
    this.fretsCount = 12;

    this.render();
  }

  setRootNote(note) {
    if (!note) return;
    let cleanNote = String(note).trim();
    if (cleanNote.includes('/')) {
      cleanNote = cleanNote.split('/')[0].trim();
    }
    if (ENHARMONIC_MAP[cleanNote]) {
      cleanNote = ENHARMONIC_MAP[cleanNote];
    }
    if (NOTES.includes(cleanNote)) {
      this.rootNote = cleanNote;
      this.render();
    }
  }

  setPreset(presetKey) {
    if (PRESETS[presetKey]) {
      this.presetKey = presetKey;
      this.render();
    }
  }

  setDisplayMode(mode) {
    this.displayMode = mode;
    this.render();
  }

  render() {
    let rootIndex = NOTES.indexOf(this.rootNote);
    if (rootIndex === -1) {
      this.rootNote = 'A';
      rootIndex = NOTES.indexOf('A');
    }
    const activePreset = PRESETS[this.presetKey] || PRESETS.mode_dorian;
    const activeMap = new Map();

    activePreset.intervals.forEach(inv => {
      const noteIdx = (rootIndex + inv.semitones) % 12;
      activeMap.set(noteIdx, inv);
    });

    const width = 840;
    const height = 190;
    const nutWidth = 14;
    const stringGap = 24;
    const topPadding = 30;
    const leftMargin = 40;
    const fretboardWidth = width - leftMargin - 20;

    // Pozycje progów z lekkim zwężaniem ku wyższym pozycjom
    const fretPositions = [0];
    let remaining = fretboardWidth;
    for (let f = 1; f <= this.fretsCount; f++) {
      const dist = remaining * 0.055 + 32;
      fretPositions.push(fretPositions[f - 1] + dist);
    }

    let svg = `<svg class="fretboard-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Interaktywny gryf gitary">`;

    // Tło gryfu (grafit / nowoczesne matowe wykończenie)
    svg += `<rect x="${leftMargin}" y="${topPadding - 8}" width="${fretPositions[this.fretsCount]}" height="${stringGap * 5 + 16}" fill="var(--color-wood)" rx="8" />`;

    // Siodełko (nut) na progu 0
    svg += `<rect x="${leftMargin}" y="${topPadding - 8}" width="${nutWidth}" height="${stringGap * 5 + 16}" fill="var(--color-paper-2)" stroke="var(--color-rule)" stroke-width="1.5" />`;

    // Markery progów (markery perłowe na 3, 5, 7, 9 i podwójny na 12)
    const markerFrets = [3, 5, 7, 9];
    markerFrets.forEach(f => {
      const x = leftMargin + (fretPositions[f - 1] + fretPositions[f]) / 2;
      const y = topPadding + stringGap * 2.5;
      svg += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--color-paper-2)" opacity="0.45" />`;
    });
    // Podwójny marker na 12 progu
    const x12 = leftMargin + (fretPositions[11] + fretPositions[12]) / 2;
    svg += `<circle cx="${x12}" cy="${topPadding + stringGap * 1.5}" r="4" fill="var(--color-paper-2)" opacity="0.45" />`;
    svg += `<circle cx="${x12}" cy="${topPadding + stringGap * 3.5}" r="4" fill="var(--color-paper-2)" opacity="0.45" />`;

    // Progi (fret wires)
    for (let f = 1; f <= this.fretsCount; f++) {
      const x = leftMargin + fretPositions[f];
      svg += `<line x1="${x}" y1="${topPadding - 8}" x2="${x}" y2="${topPadding + stringGap * 5 + 8}" stroke="var(--color-fret)" stroke-width="2.5" />`;
      // Numer progu pod gryfem
      const fretCenter = leftMargin + (fretPositions[f - 1] + fretPositions[f]) / 2;
      svg += `<text x="${fretCenter}" y="${topPadding + stringGap * 5 + 24}" font-family="var(--font-mono)" font-size="11" fill="var(--color-muted)" text-anchor="middle">${f}</text>`;
    }

    // Struny w układzie tabulatury (od e1 cienkiej na górze do E6 grubej na dole)
    for (let s = 0; s < 6; s++) {
      const y = topPadding + s * stringGap;
      const thickness = 0.9 + s * 0.32; // cienkie na górze (0.9), grube na dole (2.5)
      svg += `<line x1="${leftMargin}" y1="${y}" x2="${leftMargin + fretPositions[this.fretsCount]}" y2="${y}" stroke="var(--color-string)" stroke-width="${thickness}" opacity="0.85" />`;

      // Nazwa struny po lewej stronie siodełka (standard tabulatury: e, B, G, D, A, E)
      const openNote = STRING_NAMES[s];
      svg += `<text x="${leftMargin - 16}" y="${y + 4}" font-family="var(--font-mono)" font-size="12" fill="var(--color-ink)" text-anchor="middle">${openNote}</text>`;
    }

    // Nuty na progach
    for (let s = 0; s < 6; s++) {
      const stringOpenIdx = TUNING_INDICES[s];
      const y = topPadding + s * stringGap;

      for (let f = 0; f <= this.fretsCount; f++) {
        const noteIdx = (stringOpenIdx + f) % 12;
        if (activeMap.has(noteIdx)) {
          const inv = activeMap.get(noteIdx);
          const isRoot = inv.role === 'root';
          const x = f === 0 
            ? leftMargin + nutWidth / 2 
            : leftMargin + (fretPositions[f - 1] + fretPositions[f]) / 2;

          const fill = isRoot ? 'var(--color-root-fill)' : 'var(--color-note-fill)';
          const textFill = isRoot ? 'var(--color-accent-ink)' : 'var(--color-note-ink)';
          const label = this.displayMode === 'intervals' ? inv.label : NOTES[noteIdx];

          const stringNum = s + 1;
          svg += `
            <g class="fret-note-marker" data-string="${stringNum}" data-fret="${f}" data-note="${NOTES[noteIdx]}" data-interval="${inv.label}">
              <circle cx="${x}" cy="${y}" r="9.5" fill="${fill}" stroke="var(--color-paper)" stroke-width="1.5" />
              <text x="${x}" y="${y + 3.8}" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="${textFill}" text-anchor="middle">${label}</text>
            </g>
          `;
        }
      }
    }

    svg += `</svg>`;
    this.container.innerHTML = svg;

    // Obsługa interaktywnego odsłuchu pojedynczych nut po kliknięciu w gryf
    const markers = this.container.querySelectorAll('.fret-note-marker');
    markers.forEach(marker => {
      marker.style.cursor = 'pointer';
      marker.addEventListener('click', (e) => {
        e.stopPropagation();
        const stringNum = parseInt(marker.getAttribute('data-string'), 10);
        const fretNum = parseInt(marker.getAttribute('data-fret'), 10);
        if (window.GryfAudio) {
          window.GryfAudio.init();
          window.GryfAudio.playFret(stringNum, fretNum);
        }
        const circle = marker.querySelector('circle');
        if (circle) {
          circle.setAttribute('r', '12');
          circle.setAttribute('stroke', 'var(--color-accent)');
          circle.setAttribute('stroke-width', '2.5');
          setTimeout(() => {
            circle.setAttribute('r', '9.5');
            circle.setAttribute('stroke', 'var(--color-paper)');
            circle.setAttribute('stroke-width', '1.5');
          }, 350);
        }
      });
    });
  }

  playPresetAudio() {
    if (!window.GryfAudio) return;
    window.GryfAudio.init();
    const markers = this.container.querySelectorAll('.fret-note-marker');
    if (!markers.length) return;

    const notesToPlay = [];
    markers.forEach(m => {
      const s = parseInt(m.getAttribute('data-string'), 10);
      const f = parseInt(m.getAttribute('data-fret'), 10);
      notesToPlay.push({ string: s, fret: f, marker: m });
    });

    // Filtruj po jednej reprezentacji na strunę od basu (6) do wiolinu (1)
    const sequence = [];
    const usedStrings = new Set();
    notesToPlay.sort((a, b) => b.string - a.string || a.fret - b.fret);
    notesToPlay.forEach(n => {
      if (!usedStrings.has(n.string)) {
        usedStrings.add(n.string);
        sequence.push(n);
      }
    });
    sequence.sort((a, b) => b.string - a.string);

    sequence.forEach((item, idx) => {
      setTimeout(() => {
        window.GryfAudio.playFret(item.string, item.fret, 3.2);
        const c = item.marker.querySelector('circle');
        if (c) {
          c.setAttribute('r', '12');
          setTimeout(() => c.setAttribute('r', '9.5'), 250);
        }
      }, idx * 140);
    });
  }
}

if (typeof window !== 'undefined') {
  window.InteractiveFretboard = InteractiveFretboard;
  window.FRETBOARD_PRESETS = PRESETS;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { InteractiveFretboard, PRESETS };
}
