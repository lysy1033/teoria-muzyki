// Moduł narzędzi dla gitarzysty i songwritera: Gryfologika
// 1. Koło Kwintowe i Matryca Piosenki (Circle of Fifths)
// 2. Metronom i Tap Tempo z bezbłędnym zegarem Web Audio
// 3. Stroik Gitarowy (Generator dźwięków strun + Stroik mikrofonowy na żywo)
// 4. Patentownik Songwritera (12 Złotych Patentów)

(function() {
  'use strict';

  // =========================================================================
  // 1. DANE KOŁA KWINTOWEGO
  // =========================================================================
  const CIRCLE_KEYS = [
    {
      id: 'C',
      name: 'C-dur',
      rel: 'A-moll',
      accidentals: '0 znaków',
      numAcc: 0,
      tonicChord: 'C_dur',
      subChord: 'F_dur',
      domChord: 'G_dur',
      relChord: 'A_moll',
      iiChord: 'D_moll',
      iiiChord: 'E_moll',
      subName: 'F-dur',
      domName: 'G-dur',
      iiName: 'D-moll',
      iiiName: 'E-moll',
      viiName: 'B dim',
      progressionChords: ['C_dur', 'F_dur', 'G_dur', 'A_moll'],
      progressionDesc: 'C -> F -> G -> Am (Klasyczny hymn piosenkowy)',
      mood: 'Czysty, neutralny, uniwersalny fundament kompozycji'
    },
    {
      id: 'G',
      name: 'G-dur',
      rel: 'E-moll',
      accidentals: '1 # (F#)',
      numAcc: 1,
      tonicChord: 'G_dur',
      subChord: 'C_dur',
      domChord: 'D_dur',
      relChord: 'E_moll',
      iiChord: 'A_moll',
      iiiChord: 'B_moll',
      subName: 'C-dur',
      domName: 'D-dur',
      iiName: 'A-moll',
      iiiName: 'B-moll (H-moll)',
      viiName: 'F# dim',
      progressionChords: ['G_dur', 'C_dur', 'D_dur', 'E_moll'],
      progressionDesc: 'G -> C -> D -> Em (Folk, country, gitara akustyczna)',
      mood: 'Ciepły, otwarty, naturalny dla pudła akustycznego'
    },
    {
      id: 'D',
      name: 'D-dur',
      rel: 'B-moll',
      accidentals: '2 # (F#, C#)',
      numAcc: 2,
      tonicChord: 'D_dur',
      subChord: 'G_dur',
      domChord: 'A_dur',
      relChord: 'B_moll',
      iiChord: 'E_moll',
      iiiChord: 'Fis_moll',
      subName: 'G-dur',
      domName: 'A-dur',
      iiName: 'E-moll',
      iiiName: 'F#-moll',
      viiName: 'C# dim',
      progressionChords: ['D_dur', 'G_dur', 'A_dur', 'B_moll'],
      progressionDesc: 'D -> G -> A -> Bm (Triumfalny rock, hymn pop)',
      mood: 'Dźwięczny, radosny, pełen blasku w wysokich tonach'
    },
    {
      id: 'A',
      name: 'A-dur',
      rel: 'F#-moll',
      accidentals: '3 # (F#, C#, G#)',
      numAcc: 3,
      tonicChord: 'A_dur',
      subChord: 'D_dur',
      domChord: 'E_dur',
      relChord: 'Fis_moll',
      iiChord: 'B_moll',
      iiiChord: 'Cis_moll',
      subName: 'D-dur',
      domName: 'E-dur',
      iiName: 'B-moll (H-moll)',
      iiiName: 'C#-moll',
      viiName: 'G# dim',
      progressionChords: ['A_dur', 'D_dur', 'E_dur', 'Fis_moll'],
      progressionDesc: 'A -> D -> E -> F#m (Rock and roll, AC/DC, indie)',
      mood: 'Energetyczny, pewny siebie, mocno osadzony na pustych strunach'
    },
    {
      id: 'E',
      name: 'E-dur',
      rel: 'C#-moll',
      accidentals: '4 # (F#, C#, G#, D#)',
      numAcc: 4,
      tonicChord: 'E_dur',
      subChord: 'A_dur',
      domChord: 'B_dur',
      relChord: 'Cis_moll',
      iiChord: 'Fis_moll',
      iiiChord: 'Gis_moll',
      subName: 'A-dur',
      domName: 'B-dur (H-dur)',
      iiName: 'F#-moll',
      iiiName: 'G#-moll',
      viiName: 'D# dim',
      progressionChords: ['E_dur', 'A_dur', 'B_dur', 'Cis_moll'],
      progressionDesc: 'E -> A -> B -> C#m (Głęboki bas, blues, ballad rock)',
      mood: 'Mocny, rezonujący, najniższa pusta struna basowa gitary'
    },
    {
      id: 'B',
      name: 'B-dur / H-dur',
      rel: 'G#-moll',
      accidentals: '5 # (F#, C#, G#, D#, A#)',
      numAcc: 5,
      tonicChord: 'B_dur',
      subChord: 'E_dur',
      domChord: 'Fis_dur',
      relChord: 'Gis_moll',
      iiChord: 'Cis_moll',
      iiiChord: 'Dis_moll',
      subName: 'E-dur',
      domName: 'F#-dur',
      iiName: 'C#-moll',
      iiiName: 'D#-moll',
      viiName: 'A# dim',
      progressionChords: ['B_dur', 'E_dur', 'Fis_dur', 'Gis_moll'],
      progressionDesc: 'B -> E -> F# -> G#m (Nowoczesny pop, gospel)',
      mood: 'Jasny, wzniosły, wyrazisty w partiach wokalnych'
    },
    {
      id: 'F#',
      name: 'F#-dur / Gb-dur',
      rel: 'D#-moll / Eb-moll',
      accidentals: '6 # / 6 b',
      numAcc: 6,
      tonicChord: 'Fis_dur',
      subChord: 'B_dur',
      domChord: 'Db_dur',
      relChord: 'Dis_moll',
      iiChord: 'Gis_moll',
      iiiChord: 'B_moll',
      subName: 'B-dur (H-dur)',
      domName: 'C#-dur / Db-dur',
      iiName: 'G#-moll',
      iiiName: 'A#-moll / Bb-moll',
      viiName: 'E# dim',
      progressionChords: ['Fis_dur', 'B_dur', 'Db_dur', 'Dis_moll'],
      progressionDesc: 'F# -> B -> C# -> D#m (R&B, synth-pop)',
      mood: 'Głęboki, ciepły, punkt zwrotny całego koła kwintowego'
    },
    {
      id: 'Db',
      name: 'Db-dur / C#-dur',
      rel: 'Bb-moll',
      accidentals: '5 b (Bb, Eb, Ab, Db, Gb)',
      numAcc: -5,
      tonicChord: 'Db_dur',
      subChord: 'Fis_dur',
      domChord: 'Ab_dur',
      relChord: 'Bb_moll',
      iiChord: 'Dis_moll',
      iiiChord: 'F_moll',
      subName: 'Gb-dur / F#-dur',
      domName: 'Ab-dur',
      iiName: 'Eb-moll',
      iiiName: 'F-moll',
      viiName: 'C dim',
      progressionChords: ['Db_dur', 'Fis_dur', 'Ab_dur', 'Bb_moll'],
      progressionDesc: 'Db -> Gb -> Ab -> Bbm (Filmowa elegancja)',
      mood: 'Aksamitny, miękki, bardzo głęboki'
    },
    {
      id: 'Ab',
      name: 'Ab-dur',
      rel: 'F-moll',
      accidentals: '4 b (Bb, Eb, Ab, Db)',
      numAcc: -4,
      tonicChord: 'Ab_dur',
      subChord: 'Db_dur',
      domChord: 'Eb_dur',
      relChord: 'F_moll',
      iiChord: 'Bb_moll',
      iiiChord: 'C_moll',
      subName: 'Db-dur',
      domName: 'Eb-dur',
      iiName: 'Bb-moll',
      iiiName: 'C-moll',
      viiName: 'G dim',
      progressionChords: ['Ab_dur', 'Db_dur', 'Eb_dur', 'F_moll'],
      progressionDesc: 'Ab -> Db -> Eb -> Fm (Soulowa nostalgia)',
      mood: 'Ciepły, szlachetny, popularny w balladach fortepianowych'
    },
    {
      id: 'Eb',
      name: 'Eb-dur',
      rel: 'C-moll',
      accidentals: '3 b (Bb, Eb, Ab)',
      numAcc: -3,
      tonicChord: 'Eb_dur',
      subChord: 'Ab_dur',
      domChord: 'Bb_dur',
      relChord: 'C_moll',
      iiChord: 'F_moll',
      iiiChord: 'G_moll',
      subName: 'Ab-dur',
      domName: 'Bb-dur',
      iiName: 'F-moll',
      iiiName: 'G-moll',
      viiName: 'D dim',
      progressionChords: ['Eb_dur', 'Ab_dur', 'Bb_dur', 'C_moll'],
      progressionDesc: 'Eb -> Ab -> Bb -> Cm (Mocny pop, ballada stadionowa)',
      mood: 'Odważny, pełny, często grany z kapodasterem na progu 1 lub 3'
    },
    {
      id: 'Bb',
      name: 'Bb-dur',
      rel: 'G-moll',
      accidentals: '2 b (Bb, Eb)',
      numAcc: -2,
      tonicChord: 'Bb_dur',
      subChord: 'Eb_dur',
      domChord: 'F_dur',
      relChord: 'G_moll',
      iiChord: 'C_moll',
      iiiChord: 'D_moll',
      subName: 'Eb-dur',
      domName: 'F-dur',
      iiName: 'C-moll',
      iiiName: 'D-moll',
      viiName: 'A dim',
      progressionChords: ['Bb_dur', 'Eb_dur', 'F_dur', 'G_moll'],
      progressionDesc: 'Bb -> Eb -> F -> Gm (Radiowy indie pop)',
      mood: 'Otwarty, płynny, idealny pod kapodaster na III progu (chwyt G)'
    },
    {
      id: 'F',
      name: 'F-dur',
      rel: 'D-moll',
      accidentals: '1 b (Bb)',
      numAcc: -1,
      tonicChord: 'F_dur',
      subChord: 'Bb_dur',
      domChord: 'C_dur',
      relChord: 'D_moll',
      iiChord: 'G_moll',
      iiiChord: 'A_moll',
      subName: 'Bb-dur',
      domName: 'C-dur',
      iiName: 'G-moll',
      iiiName: 'A-moll',
      viiName: 'E dim',
      progressionChords: ['F_dur', 'Bb_dur', 'C_dur', 'D_moll'],
      progressionDesc: 'F -> Bb -> C -> Dm (Ciepły folk, akustyczny groove)',
      mood: 'Łagodny, kojący, naturalny mostek do tonacji C-dur'
    }
  ];

  // =========================================================================
  // 2. DANE STROJENIA DLA STROIKA
  // =========================================================================
  const TUNINGS = {
    standard: {
      name: 'Standard (E-A-D-G-B-E)',
      desc: 'Podstawowy strój gitary. Najbardziej uniwersalny.',
      strings: [
        { num: 6, note: 'E2', freq: 82.41, label: '6: E2' },
        { num: 5, note: 'A2', freq: 110.00, label: '5: A2' },
        { num: 4, note: 'D3', freq: 146.83, label: '4: D3' },
        { num: 3, note: 'G3', freq: 196.00, label: '3: G3' },
        { num: 2, note: 'B3', freq: 246.94, label: '2: B3' },
        { num: 1, note: 'E4', freq: 329.63, label: '1: E4' }
      ]
    },
    drop_d: {
      name: 'Drop D (D-A-D-G-B-E)',
      desc: 'Obniżona 6. struna do D. Ciężkie riffy rockowe i łatwe powerchords jednym palcem.',
      strings: [
        { num: 6, note: 'D2', freq: 73.42, label: '6: D2' },
        { num: 5, note: 'A2', freq: 110.00, label: '5: A2' },
        { num: 4, note: 'D3', freq: 146.83, label: '4: D3' },
        { num: 3, note: 'G3', freq: 196.00, label: '3: G3' },
        { num: 2, note: 'B3', freq: 246.94, label: '2: B3' },
        { num: 1, note: 'E4', freq: 329.63, label: '1: E4' }
      ]
    },
    dadgad: {
      name: 'DADGAD (Celtycki / Akustyczny)',
      desc: 'Ulubiony strój songwritera akustycznego (Jimmy Page, folk, ballady). Otwarte, przestrzenne akordy.',
      strings: [
        { num: 6, note: 'D2', freq: 73.42, label: '6: D2' },
        { num: 5, note: 'A2', freq: 110.00, label: '5: A2' },
        { num: 4, note: 'D3', freq: 146.83, label: '4: D3' },
        { num: 3, note: 'G3', freq: 196.00, label: '3: G3' },
        { num: 2, note: 'A3', freq: 220.00, label: '2: A3' },
        { num: 1, note: 'D4', freq: 293.66, label: '1: D4' }
      ]
    },
    open_d: {
      name: 'Open D (D-A-F#-D-A-D)',
      desc: 'Puste struny tworzą akord D-dur. Podstawa gry slide, bluesa delty i ballad.',
      strings: [
        { num: 6, note: 'D2', freq: 73.42, label: '6: D2' },
        { num: 5, note: 'A2', freq: 110.00, label: '5: A2' },
        { num: 4, note: 'D3', freq: 146.83, label: '4: D3' },
        { num: 3, note: 'F#3', freq: 185.00, label: '3: F#3' },
        { num: 2, note: 'A3', freq: 220.00, label: '2: A3' },
        { num: 1, note: 'D4', freq: 293.66, label: '1: D4' }
      ]
    },
    half_step_down: {
      name: 'Pół tonu w dół (Eb-Ab-Db-Gb-Bb-Eb)',
      desc: 'Strój Hendrixa, SRV, Guns N Roses i Nirvany. Mniejszy naciąg strun i cieplejszy dół pod męski wokal.',
      strings: [
        { num: 6, note: 'Eb2', freq: 77.78, label: '6: Eb2' },
        { num: 5, note: 'Ab2', freq: 103.83, label: '5: Ab2' },
        { num: 4, note: 'Db3', freq: 138.59, label: '4: Db3' },
        { num: 3, note: 'Gb3', freq: 185.00, label: '3: Gb3' },
        { num: 2, note: 'Bb3', freq: 233.08, label: '2: Bb3' },
        { num: 1, note: 'Eb4', freq: 311.13, label: '1: Eb4' }
      ]
    }
  };

  // =========================================================================
  // GŁÓWNY ZARZĄDCA NARZĘDZI (GryfTools)
  // =========================================================================
  const GryfTools = {
    currentKeyId: 'C',
    currentTuningKey: 'standard',

    // Stan metronomu
    metronome: {
      bpm: 120,
      isPlaying: false,
      meter: 4,
      currentBeat: 0,
      nextNoteTime: 0.0,
      timerId: null,
      tapTimes: [],
      audioCtx: null
    },

    // Stan stroika
    tuner: {
      loopTimer: null,
      loopingString: null,
      autoTuneTimer: null,
      isAutoTuning: false,
      isListening: false,
      mediaStream: null,
      audioCtx: null,
      analyser: null,
      buf: null,
      rafId: null
    },

    init: function() {
      this.initTabs();
      this.initCircle();
      this.initMetronome();
      this.initTuner();
      this.initPatents();
    },

    // -----------------------------------------------------------------------
    // PRZEŁĄCZANIE ZAKŁADEK
    // -----------------------------------------------------------------------
    initTabs: function() {
      const tabBtns = document.querySelectorAll('.tools-tab-btn');
      const panels = document.querySelectorAll('.tool-panel');

      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const targetTool = btn.getAttribute('data-tool');

          tabBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          panels.forEach(p => {
            p.classList.remove('active');
            p.setAttribute('aria-hidden', 'true');
          });

          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');

          const activePanel = document.getElementById(`tool-panel-${targetTool}`);
          if (activePanel) {
            activePanel.classList.add('active');
            activePanel.setAttribute('aria-hidden', 'false');
          }

          // Bezpieczne zatrzymanie odtwarzania w tle przy zmianie narzędzia
          if (targetTool !== 'metronome' && GryfTools.metronome.isPlaying) {
            GryfTools.stopMetronome();
          }
          if (targetTool !== 'tuner') {
            GryfTools.stopTunerLoop();
            if (GryfTools.tuner.isListening) GryfTools.stopLiveTuner();
          }
          if (targetTool !== 'patents') {
            GryfTools.stopPatentAudio();
          }
        });
      });
    },

    // -----------------------------------------------------------------------
    // 1. KOŁO KWINTOWE
    // -----------------------------------------------------------------------
    initCircle: function() {
      this.renderCircleSvg();
      this.updateCircleCard('C');

      const select = document.getElementById('circle-key-select');
      if (select) {
        select.addEventListener('change', (e) => {
          GryfTools.selectCircleKey(e.target.value);
        });
      }

      const tonicPlayBtn = document.getElementById('circle-play-tonic-btn');
      if (tonicPlayBtn) {
        tonicPlayBtn.addEventListener('click', () => {
          const keyData = CIRCLE_KEYS.find(k => k.id === GryfTools.currentKeyId);
          if (keyData && window.GryfAudio) {
            window.GryfAudio.init();
            window.GryfAudio.stopAll();
            window.GryfAudio.playChord(keyData.tonicChord, { duration: 3.2, velocity: 0.95 });
            tonicPlayBtn.classList.add('is-playing');
            setTimeout(() => tonicPlayBtn.classList.remove('is-playing'), 1200);
          }
        });
      }

      const progPlayBtn = document.getElementById('circle-play-prog-btn');
      if (progPlayBtn) {
        progPlayBtn.addEventListener('click', () => {
          const keyData = CIRCLE_KEYS.find(k => k.id === GryfTools.currentKeyId);
          if (keyData && window.GryfAudio) {
            window.GryfAudio.init();
            window.GryfAudio.stopAll();
            const chords = keyData.progressionChords;
            const steps = [
              { chord: window.GryfAudio.getChordFrets(chords[0]), delay: 0.0, duration: 2.0, velocity: 0.94 },
              { chord: window.GryfAudio.getChordFrets(chords[1]), delay: 2.0, duration: 2.0, velocity: 0.94 },
              { chord: window.GryfAudio.getChordFrets(chords[2]), delay: 4.0, duration: 2.0, velocity: 0.95 },
              { chord: window.GryfAudio.getChordFrets(chords[3]), delay: 6.0, duration: 3.5, velocity: 0.96 }
            ];
            window.GryfAudio.playSequence(steps);
            progPlayBtn.classList.add('is-playing');
            setTimeout(() => progPlayBtn.classList.remove('is-playing'), 8000);
          }
        });
      }

      const viewInLabBtn = document.getElementById('circle-view-in-lab-btn');
      if (viewInLabBtn) {
        viewInLabBtn.addEventListener('click', () => {
          const rootSelect = document.getElementById('ctrl-root-select');
          if (rootSelect) {
            const rawRoot = GryfTools.currentKeyId;
            const matchingOption = Array.from(rootSelect.options).find(opt =>
              opt.value === rawRoot || opt.textContent.startsWith(rawRoot)
            );
            if (matchingOption) {
              rootSelect.value = matchingOption.value;
              rootSelect.dispatchEvent(new Event('change'));
            }
          }
          const tabBtnFretboard = document.getElementById('tab-btn-fretboard');
          if (tabBtnFretboard) {
            tabBtnFretboard.click();
          }
          const toolsSection = document.getElementById('narzedzia');
          if (toolsSection) {
            toolsSection.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }
    },

    renderCircleSvg: function() {
      const svg = document.getElementById('circle-svg-element');
      if (!svg) return;

      const cx = 200;
      const cy = 200;
      const rOuterMax = 185;
      const rOuterMin = 125;
      const rInnerMax = 125;
      const rInnerMin = 75;
      const totalSlices = 12;
      const anglePerSlice = (2 * Math.PI) / totalSlices;

      // Kąt startowy: C jest na samej górze (kąt -PI/2)
      const offsetAngle = -Math.PI / 2 - anglePerSlice / 2;

      let pathsHtml = '';

      function describeArc(x, y, rIn, rOut, startAngle, endAngle) {
        const x1 = x + rOut * Math.cos(startAngle);
        const y1 = y + rOut * Math.sin(startAngle);
        const x2 = x + rOut * Math.cos(endAngle);
        const y2 = y + rOut * Math.sin(endAngle);

        const x3 = x + rIn * Math.cos(endAngle);
        const y3 = y + rIn * Math.sin(endAngle);
        const x4 = x + rIn * Math.cos(startAngle);
        const y4 = y + rIn * Math.sin(startAngle);

        const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

        return `M ${x1} ${y1} A ${rOut} ${rOut} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${rIn} ${rIn} 0 ${largeArc} 0 ${x4} ${y4} Z`;
      }

      for (let i = 0; i < totalSlices; i++) {
        const key = CIRCLE_KEYS[i];
        const a1 = offsetAngle + i * anglePerSlice;
        const a2 = a1 + anglePerSlice;
        const aMid = a1 + anglePerSlice / 2;

        // Pierścień zewnętrzny: Tonacje Durowe
        const dOuter = describeArc(cx, cy, rOuterMin, rOuterMax, a1, a2);
        const txOuter = cx + ((rOuterMax + rOuterMin) / 2) * Math.cos(aMid);
        const tyOuter = cy + ((rOuterMax + rOuterMin) / 2) * Math.sin(aMid) + 5;

        // Pierścień wewnętrzny: Tonacje Mollowe
        const dInner = describeArc(cx, cy, rInnerMin, rInnerMax, a1, a2);
        const txInner = cx + ((rInnerMax + rInnerMin) / 2) * Math.cos(aMid);
        const tyInner = cy + ((rInnerMax + rInnerMin) / 2) * Math.sin(aMid) + 4;

        pathsHtml += `
          <g class="circle-wedge" data-key-id="${key.id}" tabindex="0" role="button" aria-label="Wybierz tonację ${key.name}">
            <path class="wedge-outer" d="${dOuter}" />
            <text class="wedge-text-outer" x="${txOuter}" y="${tyOuter}" text-anchor="middle">${key.id}</text>
            <path class="wedge-inner" d="${dInner}" />
            <text class="wedge-text-inner" x="${txInner}" y="${tyInner}" text-anchor="middle">${key.rel.split('-')[0]}</text>
          </g>
        `;
      }

      // Centrum koła
      pathsHtml += `
        <circle class="circle-hub" cx="${cx}" cy="${cy}" r="${rInnerMin - 2}" />
        <text id="circle-hub-acc" class="circle-hub-acc" x="${cx}" y="${cy - 8}" text-anchor="middle">0 znaków</text>
        <text id="circle-hub-key" class="circle-hub-key" x="${cx}" y="${cy + 18}" text-anchor="middle">C-dur</text>
      `;

      svg.innerHTML = pathsHtml;

      // Obsługa kliknięć w wycinki
      svg.querySelectorAll('.circle-wedge').forEach(g => {
        const id = g.getAttribute('data-key-id');
        g.addEventListener('click', () => GryfTools.selectCircleKey(id));
        g.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            GryfTools.selectCircleKey(id);
          }
        });
      });
    },

    selectCircleKey: function(keyId) {
      this.currentKeyId = keyId;

      const select = document.getElementById('circle-key-select');
      if (select && select.value !== keyId) {
        select.value = keyId;
      }

      // Aktualizacja aktywnych klas na SVG
      const wedges = document.querySelectorAll('.circle-wedge');
      wedges.forEach(w => {
        if (w.getAttribute('data-key-id') === keyId) {
          w.classList.add('is-active');
        } else {
          w.classList.remove('is-active');
        }
      });

      this.updateCircleCard(keyId);
    },

    updateCircleCard: function(keyId) {
      const keyData = CIRCLE_KEYS.find(k => k.id === keyId) || CIRCLE_KEYS[0];

      const hubAcc = document.getElementById('circle-hub-acc');
      const hubKey = document.getElementById('circle-hub-key');
      if (hubAcc) hubAcc.textContent = keyData.accidentals;
      if (hubKey) hubKey.textContent = keyData.name;

      const titleElem = document.getElementById('circle-card-title');
      const moodElem = document.getElementById('circle-card-mood');
      const accElem = document.getElementById('circle-card-acc');

      if (titleElem) titleElem.textContent = `${keyData.name} (Relatywny ${keyData.rel})`;
      if (moodElem) moodElem.textContent = keyData.mood;
      if (accElem) accElem.textContent = keyData.accidentals;

      // Trio diatoniczne
      const tonicElem = document.getElementById('circle-chord-tonic');
      const subElem = document.getElementById('circle-chord-sub');
      const domElem = document.getElementById('circle-chord-dom');
      const relElem = document.getElementById('circle-chord-rel');

      if (tonicElem) tonicElem.textContent = `I: ${keyData.name}`;
      if (subElem) subElem.textContent = `IV: ${keyData.subName}`;
      if (domElem) domElem.textContent = `V: ${keyData.domName}`;
      if (relElem) relElem.textContent = `vi: ${keyData.rel}`;

      // Dodatkowe stopnie
      const iiElem = document.getElementById('circle-chord-ii');
      const iiiElem = document.getElementById('circle-chord-iii');
      const viiElem = document.getElementById('circle-chord-vii');

      if (iiElem) iiElem.textContent = `ii: ${keyData.iiName}`;
      if (iiiElem) iiiElem.textContent = `iii: ${keyData.iiiName}`;
      if (viiElem) viiElem.textContent = `vii°: ${keyData.viiName}`;

      // Progresja piosenkowa
      const progDescElem = document.getElementById('circle-prog-desc');
      if (progDescElem) progDescElem.textContent = keyData.progressionDesc;
    },

    // -----------------------------------------------------------------------
    // 2. METRONOM & TAP TEMPO
    // -----------------------------------------------------------------------
    initMetronome: function() {
      const bpmSlider = document.getElementById('metronome-bpm-slider');
      const bpmDisplay = document.getElementById('metronome-bpm-val');
      const tempoName = document.getElementById('metronome-tempo-name');
      const toggleBtn = document.getElementById('metronome-toggle-btn');
      const tapBtn = document.getElementById('metronome-tap-btn');

      const updateTempoLabel = (bpm) => {
        let label = 'Moderato';
        if (bpm < 60) label = 'Largo (Bardzo wolno)';
        else if (bpm < 76) label = 'Adagio (Spokojna ballada)';
        else if (bpm < 108) label = 'Andante (Krokiem, lofi / groove)';
        else if (bpm < 132) label = 'Moderato (Światowy standard piosenki pop / rock)';
        else if (bpm < 168) label = 'Allegro (Szybki, energetyczny rock)';
        else label = 'Presto (Błyskawiczny punk / bluegrass)';
        if (tempoName) tempoName.textContent = label;
      };

      if (bpmSlider && bpmDisplay) {
        bpmSlider.addEventListener('input', (e) => {
          const val = parseInt(e.target.value, 10);
          GryfTools.metronome.bpm = val;
          bpmDisplay.textContent = String(val);
          updateTempoLabel(val);
        });
      }

      // Przyciski korekty BPM (-5, -1, +1, +5)
      document.querySelectorAll('[data-bpm-step]').forEach(btn => {
        btn.addEventListener('click', () => {
          const step = parseInt(btn.getAttribute('data-bpm-step'), 10);
          let newBpm = Math.max(40, Math.min(240, GryfTools.metronome.bpm + step));
          GryfTools.metronome.bpm = newBpm;
          if (bpmSlider) bpmSlider.value = String(newBpm);
          if (bpmDisplay) bpmDisplay.textContent = String(newBpm);
          updateTempoLabel(newBpm);
        });
      });

      // Presety tempa (pills)
      document.querySelectorAll('[data-bpm-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = parseInt(btn.getAttribute('data-bpm-preset'), 10);
          GryfTools.metronome.bpm = p;
          if (bpmSlider) bpmSlider.value = String(p);
          if (bpmDisplay) bpmDisplay.textContent = String(p);
          updateTempoLabel(p);
        });
      });

      // Wybór metrum (4/4, 3/4, 6/8, 2/4)
      document.querySelectorAll('[data-meter]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-meter]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const m = parseInt(btn.getAttribute('data-meter'), 10);
          GryfTools.metronome.meter = m;
          GryfTools.renderBeatDots(m);
        });
      });

      this.renderBeatDots(4);

      // Start / Stop
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          if (GryfTools.metronome.isPlaying) {
            GryfTools.stopMetronome();
          } else {
            GryfTools.startMetronome();
          }
        });
      }

      // Tap Tempo
      if (tapBtn) {
        tapBtn.addEventListener('click', () => {
          const now = performance.now();
          const taps = GryfTools.metronome.tapTimes;

          // Jeśli minęło więcej niż 2.5 sekundy od ostatniego uderzenia, zacznij od nowa
          if (taps.length > 0 && now - taps[taps.length - 1] > 2500) {
            taps.length = 0;
          }

          taps.push(now);
          if (taps.length > 5) taps.shift();

          tapBtn.classList.add('tapped');
          setTimeout(() => tapBtn.classList.remove('tapped'), 150);

          if (taps.length >= 2) {
            let intervals = [];
            for (let i = 1; i < taps.length; i++) {
              intervals.push(taps[i] - taps[i - 1]);
            }
            const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
            const detectedBpm = Math.max(40, Math.min(240, Math.round(60000 / avgInterval)));

            GryfTools.metronome.bpm = detectedBpm;
            if (bpmSlider) bpmSlider.value = String(detectedBpm);
            if (bpmDisplay) bpmDisplay.textContent = String(detectedBpm);
            updateTempoLabel(detectedBpm);
          }
        });
      }
    },

    renderBeatDots: function(count) {
      const container = document.getElementById('metronome-beats-row');
      if (!container) return;
      let html = '';
      for (let i = 0; i < count; i++) {
        html += `<span class="beat-dot ${i === 0 ? 'accent-dot' : ''}" data-beat="${i}"></span>`;
      }
      container.innerHTML = html;
    },

    startMetronome: function() {
      if (this.metronome.isPlaying) return;

      if (window.GryfAudio) {
        window.GryfAudio.init();
        this.metronome.audioCtx = window.GryfAudio.getContext();
      } else if (!this.metronome.audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.metronome.audioCtx = new AudioCtx();
      }

      const ac = this.metronome.audioCtx;
      if (!ac) return;

      const runLoop = () => {
        this.metronome.isPlaying = true;
        this.metronome.currentBeat = 0;
        this.metronome.nextNoteTime = ac.currentTime + 0.05;

        const toggleBtn = document.getElementById('metronome-toggle-btn');
        if (toggleBtn) {
          toggleBtn.classList.add('is-running');
          const textSpan = toggleBtn.querySelector('.btn-text');
          if (textSpan) textSpan.textContent = 'Zatrzymaj metronom';
        }

        // Pętla planowania z wyprzedzeniem (lookahead) dla precyzji zegara
        const scheduleLookahead = 0.100; // 100 ms okno planowania
        const checkInterval = 25;       // sprawdzanie co 25 ms

        this.metronome.timerId = setInterval(() => {
          while (this.metronome.nextNoteTime < ac.currentTime + scheduleLookahead) {
            this.scheduleClick(this.metronome.nextNoteTime, this.metronome.currentBeat);
            const secondsPerBeat = 60.0 / this.metronome.bpm;
            this.metronome.nextNoteTime += secondsPerBeat;
            this.metronome.currentBeat = (this.metronome.currentBeat + 1) % this.metronome.meter;
          }
        }, checkInterval);
      };

      if (ac.state === 'suspended') {
        ac.resume().then(runLoop).catch(runLoop);
      } else {
        runLoop();
      }
    },

    stopMetronome: function() {
      this.metronome.isPlaying = false;
      if (this.metronome.timerId) {
        clearInterval(this.metronome.timerId);
        this.metronome.timerId = null;
      }

      const toggleBtn = document.getElementById('metronome-toggle-btn');
      if (toggleBtn) {
        toggleBtn.classList.remove('is-running');
        const textSpan = toggleBtn.querySelector('.btn-text');
        if (textSpan) textSpan.textContent = 'Włącz metronom';
      }

      document.querySelectorAll('.beat-dot').forEach(d => d.classList.remove('active'));
    },

    scheduleClick: function(time, beat) {
      const ac = this.metronome.audioCtx;
      if (!ac) return;

      const isAccent = beat === 0;
      const clickTime = Math.max(ac.currentTime + 0.005, time);

      // 1. Dźwięk kliknięcia (syntetyczny rimshot / woodblock)
      const osc = ac.createOscillator();
      const gain = ac.createGain();

      osc.connect(gain);
      gain.connect(ac.destination);

      const freq = isAccent ? 1760 : 880;
      osc.type = isAccent ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, clickTime);

      const vol = isAccent ? 0.95 : 0.65;
      gain.gain.setValueAtTime(vol, clickTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, clickTime + 0.045);

      osc.start(clickTime);
      osc.stop(clickTime + 0.055);

      // 2. Wizualne zapalenie kropki dokładnie w momencie uderzenia
      const delayMs = Math.max(0, Math.round((time - ac.currentTime) * 1000));
      setTimeout(() => {
        if (!GryfTools.metronome.isPlaying) return;
        const dots = document.querySelectorAll('.beat-dot');
        dots.forEach((d, i) => {
          if (i === beat) {
            d.classList.add('active');
          } else {
            d.classList.remove('active');
          }
        });
        setTimeout(() => {
          const currentDot = document.querySelector(`.beat-dot[data-beat="${beat}"]`);
          if (currentDot) currentDot.classList.remove('active');
        }, 120);
      }, delayMs);
    },

    // -----------------------------------------------------------------------
    // 3. STROIK GITAROWY
    // -----------------------------------------------------------------------
    initTuner: function() {
      this.renderTunerStrings('standard');

      // Wybór stroju
      const tuningSelect = document.getElementById('tuner-preset-select');
      if (tuningSelect) {
        tuningSelect.addEventListener('change', (e) => {
          GryfTools.currentTuningKey = e.target.value;
          GryfTools.stopTunerLoop();
          GryfTools.renderTunerStrings(e.target.value);
        });
      }

      // Przełącznik podzakładek stroika (Generator ze słuchu vs Stroik mikrofonowy)
      const tunerModeBtns = document.querySelectorAll('.tuner-submode-btn');
      tunerModeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-tuner-mode');
          tunerModeBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          const refBox = document.getElementById('tuner-ref-box');
          const liveBox = document.getElementById('tuner-live-box');

          if (mode === 'live') {
            if (refBox) refBox.style.display = 'none';
            if (liveBox) liveBox.style.display = 'block';
            GryfTools.stopTunerLoop();
          } else {
            if (refBox) refBox.style.display = 'block';
            if (liveBox) liveBox.style.display = 'none';
            GryfTools.stopLiveTuner();
          }
        });
      });

      // Zapętlenie dźwięku
      const loopToggle = document.getElementById('tuner-loop-toggle');
      if (loopToggle) {
        loopToggle.addEventListener('change', () => {
          if (!loopToggle.checked) {
            GryfTools.stopTunerLoop();
          }
        });
      }

      // Strojenie sekwencyjne
      const autoTuneBtn = document.getElementById('tuner-auto-tune-btn');
      if (autoTuneBtn) {
        autoTuneBtn.addEventListener('click', () => {
          if (GryfTools.tuner.isAutoTuning) {
            GryfTools.stopAutoTune();
          } else {
            GryfTools.startAutoTune();
          }
        });
      }

      // Mikrofonowy stroik na żywo
      const micStartBtn = document.getElementById('tuner-mic-start-btn');
      if (micStartBtn) {
        micStartBtn.addEventListener('click', () => {
          if (GryfTools.tuner.isListening) {
            GryfTools.stopLiveTuner();
          } else {
            GryfTools.startLiveTuner();
          }
        });
      }
    },

    renderTunerStrings: function(tuningKey) {
      const container = document.getElementById('tuner-strings-grid');
      const descElem = document.getElementById('tuner-preset-desc');
      const tuning = TUNINGS[tuningKey] || TUNINGS.standard;

      if (descElem) descElem.textContent = tuning.desc;
      if (!container) return;

      let html = '';
      tuning.strings.forEach(s => {
        html += `
          <button type="button" class="tuner-string-btn" data-string-num="${s.num}" data-freq="${s.freq}">
            <div class="tuner-str-meta">
              <span class="str-num">${s.num}. struna</span>
              <span class="str-freq">${s.freq.toFixed(1)} Hz</span>
            </div>
            <div class="tuner-str-note">${s.note}</div>
            <div class="tuner-str-status">Kliknij, aby nastroić</div>
          </button>
        `;
      });
      container.innerHTML = html;

      // Obsługa kliknięcia w strunę
      container.querySelectorAll('.tuner-string-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const freq = parseFloat(btn.getAttribute('data-freq'));
          const strNum = parseInt(btn.getAttribute('data-string-num'), 10);
          GryfTools.playTunerString(strNum, freq, btn);
        });
      });
    },

    playTunerString: function(stringNum, freq, btnElement) {
      if (window.GryfAudio) {
        window.GryfAudio.init();
        window.GryfAudio.stopAll();
        window.GryfAudio.playFrequency(freq, 3.4, 0.98);
      }

      document.querySelectorAll('.tuner-string-btn').forEach(b => b.classList.remove('is-playing'));
      if (btnElement) btnElement.classList.add('is-playing');

      const loopCheckbox = document.getElementById('tuner-loop-toggle');
      if (loopCheckbox && loopCheckbox.checked) {
        if (this.tuner.loopTimer) clearInterval(this.tuner.loopTimer);
        this.tuner.loopingString = { stringNum, freq, btnElement };
        this.tuner.loopTimer = setInterval(() => {
          if (window.GryfAudio) window.GryfAudio.playFrequency(freq, 3.4, 0.98);
          if (btnElement) {
            btnElement.classList.add('is-playing');
            setTimeout(() => btnElement.classList.remove('is-playing'), 800);
          }
        }, 3600);
      } else {
        setTimeout(() => {
          if (btnElement) btnElement.classList.remove('is-playing');
        }, 3400);
      }
    },

    stopTunerLoop: function() {
      if (this.tuner.loopTimer) {
        clearInterval(this.tuner.loopTimer);
        this.tuner.loopTimer = null;
      }
      this.tuner.loopingString = null;
      document.querySelectorAll('.tuner-string-btn').forEach(b => b.classList.remove('is-playing'));
    },

    startAutoTune: function() {
      const tuning = TUNINGS[this.currentTuningKey] || TUNINGS.standard;
      const buttons = Array.from(document.querySelectorAll('.tuner-string-btn'));
      if (!buttons.length) return;

      this.tuner.isAutoTuning = true;
      const autoBtn = document.getElementById('tuner-auto-tune-btn');
      if (autoBtn) autoBtn.textContent = 'Zatrzymaj kolejkę';

      let currentIdx = 0;

      const playNext = () => {
        if (!GryfTools.tuner.isAutoTuning) return;
        if (currentIdx >= buttons.length) {
          GryfTools.stopAutoTune();
          return;
        }

        const btn = buttons[currentIdx];
        const s = tuning.strings[currentIdx];
        GryfTools.playTunerString(s.num, s.freq, btn);
        currentIdx++;

        GryfTools.tuner.autoTuneTimer = setTimeout(playNext, 4200);
      };

      playNext();
    },

    stopAutoTune: function() {
      this.tuner.isAutoTuning = false;
      if (this.tuner.autoTuneTimer) {
        clearTimeout(this.tuner.autoTuneTimer);
        this.tuner.autoTuneTimer = null;
      }
      const autoBtn = document.getElementById('tuner-auto-tune-btn');
      if (autoBtn) autoBtn.textContent = 'Strojenie po kolei (Od 6. do 1.)';
      document.querySelectorAll('.tuner-string-btn').forEach(b => b.classList.remove('is-playing'));
    },

    // -----------------------------------------------------------------------
    // STROIK MIKROFONOWY (Autokorelacja)
    // -----------------------------------------------------------------------
    startLiveTuner: function() {
      const micStartBtn = document.getElementById('tuner-mic-start-btn');
      const errorMsg = document.getElementById('tuner-mic-error');
      if (errorMsg) errorMsg.style.display = 'none';

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (errorMsg) {
          errorMsg.style.display = 'block';
          errorMsg.textContent = 'Twoja przeglądarka nie obsługuje wejścia mikrofonowego. Użyj generatora ze słuchu powyżej.';
        }
        return;
      }

      navigator.mediaDevices.getUserMedia({ audio: true, video: false })
        .then(stream => {
          GryfTools.tuner.mediaStream = stream;
          GryfTools.tuner.isListening = true;

          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const ac = new AudioCtx();
          GryfTools.tuner.audioCtx = ac;

          const source = ac.createMediaStreamSource(stream);
          const analyser = ac.createAnalyser();
          analyser.fftSize = 2048;
          source.connect(analyser);

          GryfTools.tuner.analyser = analyser;
          GryfTools.tuner.buf = new Float32Array(analyser.fftSize);

          if (micStartBtn) {
            micStartBtn.classList.add('is-running');
            micStartBtn.textContent = 'Wyłącz mikrofon';
          }

          GryfTools.updatePitchLoop();
        })
        .catch(err => {
          console.warn('Błąd dostępu do mikrofonu:', err);
          if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.textContent = 'Brak dostępu do mikrofonu (odrzucono uprawnienia lub urządzenie zajęte). Użyj generatora dźwięków ze słuchu.';
          }
        });
    },

    stopLiveTuner: function() {
      this.tuner.isListening = false;
      if (this.tuner.rafId) {
        cancelAnimationFrame(this.tuner.rafId);
        this.tuner.rafId = null;
      }
      if (this.tuner.mediaStream) {
        this.tuner.mediaStream.getTracks().forEach(t => t.stop());
        this.tuner.mediaStream = null;
      }
      if (this.tuner.audioCtx) {
        this.tuner.audioCtx.close().catch(() => {});
        this.tuner.audioCtx = null;
      }

      const micStartBtn = document.getElementById('tuner-mic-start-btn');
      if (micStartBtn) {
        micStartBtn.classList.remove('is-running');
        micStartBtn.textContent = 'Włącz mikrofon do strojenia';
      }

      const needle = document.getElementById('tuner-gauge-needle');
      const noteDisplay = document.getElementById('tuner-detected-note');
      const freqDisplay = document.getElementById('tuner-detected-freq');
      const hintDisplay = document.getElementById('tuner-detected-hint');

      if (needle) needle.style.transform = 'translateX(-50%) rotate(0deg)';
      if (noteDisplay) noteDisplay.textContent = '--';
      if (freqDisplay) freqDisplay.textContent = 'Oczekiwanie na dźwięk...';
      if (hintDisplay) hintDisplay.textContent = 'Zagraj pojedynczą strunę na gitarze';
    },

    updatePitchLoop: function() {
      if (!GryfTools.tuner.isListening || !GryfTools.tuner.analyser) return;

      const analyser = GryfTools.tuner.analyser;
      const buf = GryfTools.tuner.buf;
      analyser.getFloatTimeDomainData(buf);

      const sampleRate = GryfTools.tuner.audioCtx.sampleRate;
      const pitch = GryfTools.autoCorrelate(buf, sampleRate);

      const needle = document.getElementById('tuner-gauge-needle');
      const noteDisplay = document.getElementById('tuner-detected-note');
      const freqDisplay = document.getElementById('tuner-detected-freq');
      const hintDisplay = document.getElementById('tuner-detected-hint');
      const gaugeWrap = document.getElementById('tuner-gauge-wrapper');

      if (pitch === -1 || pitch < 60 || pitch > 500) {
        // Zbyt cicho lub brak wyrazistego tonu
        if (freqDisplay) freqDisplay.textContent = 'Zagraj strunę...';
        if (hintDisplay) hintDisplay.textContent = 'Uderz pojedynczą strunę palcem lub kostką';
        if (gaugeWrap) gaugeWrap.classList.remove('in-tune');
      } else {
        // Mamy wykrytą częstotliwość!
        const tuning = TUNINGS[GryfTools.currentTuningKey] || TUNINGS.standard;

        // Znajdź najbliższą strunę ze stroju
        let closestStr = tuning.strings[0];
        let minDiff = 99999;
        tuning.strings.forEach(s => {
          const diff = Math.abs(s.freq - pitch);
          if (diff < minDiff) {
            minDiff = diff;
            closestStr = s;
          }
        });

        // Oblicz odchylenie w centach: cents = 1200 * log2(pitch / targetFreq)
        const cents = 1200 * Math.log2(pitch / closestStr.freq);
        const clampedCents = Math.max(-50, Math.min(50, cents));
        const rotateDeg = (clampedCents / 50) * 45; // od -45 do +45 stopni

        if (needle) needle.style.transform = `translateX(-50%) rotate(${rotateDeg}deg)`;
        if (noteDisplay) noteDisplay.textContent = closestStr.note;
        if (freqDisplay) freqDisplay.textContent = `${pitch.toFixed(1)} Hz (Wzorzec: ${closestStr.freq.toFixed(1)} Hz)`;

        if (Math.abs(cents) <= 3) {
          if (hintDisplay) hintDisplay.innerHTML = `<span style="color: var(--color-accent); font-weight: 700;">Idealnie w punkt! Struna nastrojona.</span>`;
          if (gaugeWrap) gaugeWrap.classList.add('in-tune');
        } else if (cents < -3) {
          if (hintDisplay) hintDisplay.textContent = `Za nisko o ${Math.abs(Math.round(cents))} centów → Naciągnij strunę kluczem`;
          if (gaugeWrap) gaugeWrap.classList.remove('in-tune');
        } else {
          if (hintDisplay) hintDisplay.textContent = `Za wysoko o ${Math.round(cents)} centów → Poluzuj strunę kluczem`;
          if (gaugeWrap) gaugeWrap.classList.remove('in-tune');
        }
      }

      GryfTools.tuner.rafId = requestAnimationFrame(() => GryfTools.updatePitchLoop());
    },

    autoCorrelate: function(buf, sampleRate) {
      // 1. Sprawdź energię RMS
      let sum = 0;
      for (let i = 0; i < buf.length; i++) {
        sum += buf[i] * buf[i];
      }
      const rms = Math.sqrt(sum / buf.length);
      if (rms < 0.012) return -1; // zbyt cicho

      // 2. Przycięcie brzegów sygnału
      let r1 = 0;
      let r2 = buf.length - 1;
      const thres = 0.2;
      for (let i = 0; i < buf.length / 2; i++) {
        if (Math.abs(buf[i]) < thres) { r1 = i; break; }
      }
      for (let i = 1; i < buf.length / 2; i++) {
        if (Math.abs(buf[buf.length - i]) < thres) { r2 = buf.length - i; break; }
      }

      const sliced = buf.slice(r1, r2);
      const c = new Float32Array(sliced.length);

      for (let i = 0; i < sliced.length; i++) {
        for (let j = 0; j < sliced.length - i; j++) {
          c[i] += sliced[j] * sliced[j + i];
        }
      }

      let d = 0;
      while (c[d] > c[d + 1]) d++;
      let maxval = -1;
      let maxpos = -1;
      for (let i = d; i < sliced.length; i++) {
        if (c[i] > maxval) {
          maxval = c[i];
          maxpos = i;
        }
      }

      let T0 = maxpos;
      if (T0 <= 0 || T0 >= sliced.length - 1) return -1;

      // Interpolacja paraboliczna dla sub-hercowej dokładności
      const x1 = c[T0 - 1];
      const x2 = c[T0];
      const x3 = c[T0 + 1];
      const a = (x1 + x3 - 2 * x2) / 2;
      const b = (x3 - x1) / 2;
      if (a !== 0) T0 = T0 - b / (2 * a);

      return sampleRate / T0;
    },

    // -----------------------------------------------------------------------
    // 4. PATENTOWNIK SONGWRITERA
    // -----------------------------------------------------------------------
    initPatents: function() {
      const filterBtns = document.querySelectorAll('.patent-filter-btn');
      const cards = document.querySelectorAll('.patent-card');

      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-category');
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          cards.forEach(card => {
            if (cat === 'all' || card.getAttribute('data-category') === cat) {
              card.style.display = '';
            } else {
              card.style.display = 'none';
            }
          });
        });
      });

      const audioBtns = document.querySelectorAll('.patent-audio-btn');
      const playSvg = '<svg class="audio-svg-icon" width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5L4 2.5z"/></svg>';
      const stopSvg = '<svg class="audio-svg-icon" width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="1"/></svg>';

      audioBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const audioId = btn.getAttribute('data-patent-audio');
          if (!window.GryfAudio) return;
          window.GryfAudio.init();

          if (btn.classList.contains('is-playing')) {
            window.GryfAudio.stopAll();
            btn.classList.remove('is-playing');
            const svgIcon = btn.querySelector('.audio-svg-icon');
            if (svgIcon) svgIcon.outerHTML = playSvg;
            if (btn._audioTimer) clearTimeout(btn._audioTimer);
            return;
          }

          audioBtns.forEach(b => {
            b.classList.remove('is-playing');
            const ic = b.querySelector('.audio-svg-icon');
            if (ic) ic.outerHTML = playSvg;
            if (b._audioTimer) clearTimeout(b._audioTimer);
          });

          btn.classList.add('is-playing');
          const curSvg = btn.querySelector('.audio-svg-icon');
          if (curSvg) curSvg.outerHTML = stopSvg;

          const durationMs = (window.GryfAudio.playPatentDemo && window.GryfAudio.playPatentDemo(audioId)) ||
                             (window.GryfAudio.playModuleDemo && window.GryfAudio.playModuleDemo(audioId)) || 6000;

          btn._audioTimer = setTimeout(() => {
            btn.classList.remove('is-playing');
            const finSvg = btn.querySelector('.audio-svg-icon');
            if (finSvg) finSvg.outerHTML = playSvg;
          }, durationMs);
        });
      });
    },

    stopPatentAudio: function() {
      const audioBtns = document.querySelectorAll('.patent-audio-btn');
      const playSvg = '<svg class="audio-svg-icon" width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5L4 2.5z"/></svg>';
      audioBtns.forEach(btn => {
        btn.classList.remove('is-playing');
        const ic = btn.querySelector('.audio-svg-icon');
        if (ic) ic.outerHTML = playSvg;
        if (btn._audioTimer) clearTimeout(btn._audioTimer);
      });
      if (window.GryfAudio) window.GryfAudio.stopAll();
    }
  };

  // Eksport globalny do przeglądarki
  if (typeof window !== 'undefined') {
    window.GryfTools = GryfTools;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GryfTools;
  }
})();

