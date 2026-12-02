// Silnik syntezy dźwięku gitary akustycznej dla serwisu Gryfologika
// Architektura Web Audio API:
// 1. Dedykowana tablica harmoniczna PeriodicWave dla strun akustycznych (brąz/stal)
// 2. Podwójna polaryzacja drgań struny z mikro-rozstrojeniem (naturalny blask i falowanie pudła)
// 3. Dynamiczne tłumienie alikwotów (częstotliwościowe gaszenie harmonicznych)
// 4. Rezonator pudła akustycznego (rezonans powietrza Helmholtz 106 Hz + płyty wierzchniej 218 Hz)
// 5. Zintegrowany splotowy pogłos pomieszczenia studyjnego (Convolver Reverb) łączący dźwięki w pełną harmonię
// Zoptymalizowany pod Safari (macOS / iOS), Chrome, Firefox z asynchronicznym odblokowaniem

(function() {
  'use strict';

  let ctx = null;
  let masterGain = null;
  let bodyBus = null;
  let reverbNode = null;
  let dryGain = null;
  let wetGain = null;
  let acousticWave = null;
  let activeNodes = [];
  let sequenceTimeouts = [];
  let playbackToken = 0;

  // Standardowy strój gitary: MIDI nut pustych strun (od 6. E2 do 1. E4)
  const STRING_OPEN_MIDI = {
    6: 40, // E2 (~82.41 Hz)
    5: 45, // A2 (110.00 Hz)
    4: 50, // D3 (~146.83 Hz)
    3: 55, // G3 (~196.00 Hz)
    2: 59, // B3 (~246.94 Hz)
    1: 64  // E4 (~329.63 Hz)
  };

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function getFretFreq(stringNum, fret) {
    const baseMidi = STRING_OPEN_MIDI[stringNum] || 40;
    return midiToFreq(baseMidi + fret);
  }

  // Pobranie lub utworzenie głównego kontekstu audio
  function getAudioContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    return ctx;
  }

  // Safari / iOS WebKit audio unlock: zagraj 1 cichy bufor w ramach gestu użytkownika
  function unlockAudio(ac) {
    if (!ac) return;
    try {
      if (ac.state === 'suspended') {
        ac.resume().catch(() => {});
      }
      const buffer = ac.createBuffer(1, 1, 22050);
      const source = ac.createBufferSource();
      source.buffer = buffer;
      source.connect(ac.destination);
      source.start(0);
    } catch (e) {}
  }

  // Bezpieczne uruchomienie operacji audio dopiero po pełnym wznowieniu AudioContext
  // Gwarantuje, że ac.currentTime jest aktualnym zegarem sprzętowym (> 0), a nie zamrożonym zerem
  function runWithAudio(action) {
    const ac = getAudioContext();
    if (!ac) return;

    unlockAudio(ac);

    if (ac.state === 'suspended') {
      ac.resume().then(() => {
        action(ac);
      }).catch(err => {
        console.warn('GryfAudio: błąd wznowienia AudioContext:', err);
      });
    } else {
      action(ac);
    }
  }

  // Globalny nasłuchiwacz gestu użytkownika (Capture Phase)
  // Natychmiast odblokowuje Web Audio na pierwszym kliknięciu w dowolnym miejscu strony
  if (typeof window !== 'undefined') {
    const unlockGesture = function() {
      const ac = getAudioContext();
      if (ac) {
        unlockAudio(ac);
      }
    };
    window.addEventListener('click', unlockGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', unlockGesture, { capture: true, passive: true });
    window.addEventListener('keydown', unlockGesture, { capture: true, passive: true });
  }

  // Generowanie odpowiedzi impulsowej pomieszczenia studyjnego (Studio Wood Ambience)
  // Łączy pojedyncze struny w bogatą, ciepłą i czytelną harmonię akordową
  function createReverbBuffer(ac) {
    const duration = 1.6;
    const decay = 2.4;
    const sampleRate = ac.sampleRate || 44100;
    const length = Math.floor(sampleRate * duration);
    const buffer = ac.createBuffer(2, length, sampleRate);
    const left = buffer.getChannelData(0);
    const right = buffer.getChannelData(1);

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      // Wykładnicze wygaszanie z naturalnym tłumieniem wysokich tonów
      const env = Math.exp(-t * decay);
      // Wczesne odbicia od ścian drewnianego pudła i studia w pierwszych 45 ms
      let erL = 0;
      let erR = 0;
      if (t < 0.045) {
        const p = t / 0.045;
        erL = Math.sin(t * 1100) * (1 - p) * 0.35;
        erR = Math.sin(t * 1350) * (1 - p) * 0.35;
      }
      left[i] = ((Math.random() * 2 - 1) * 0.65 + erL) * env;
      right[i] = ((Math.random() * 2 - 1) * 0.65 + erR) * env;
    }
    return buffer;
  }

  // Inicjalizacja głównego toru akustycznego z rezonatorem pudła i pogłosem harmonicznym
  function getMasterBus(ac) {
    if (bodyBus && masterGain && masterGain.context === ac) {
      return bodyBus;
    }

    masterGain = ac.createGain();
    masterGain.gain.setValueAtTime(0.92, ac.currentTime);
    masterGain.connect(ac.destination);

    try {
      // 1. Rezonator pudła gitary akustycznej (Acoustic Body Resonator)
      // A. Rezonans powietrzny otworu rezonansowego (Helmholtz) przy 106 Hz
      const airFilter = ac.createBiquadFilter();
      airFilter.type = 'peaking';
      airFilter.frequency.setValueAtTime(106, ac.currentTime);
      airFilter.Q.setValueAtTime(2.8, ac.currentTime);
      airFilter.gain.setValueAtTime(4.0, ac.currentTime); // +4 dB głębokiego, drewnianego dołu

      // B. Rezonans płyty wierzchniej (świerk / cedr) przy 218 Hz
      const woodFilter = ac.createBiquadFilter();
      woodFilter.type = 'peaking';
      woodFilter.frequency.setValueAtTime(218, ac.currentTime);
      woodFilter.Q.setValueAtTime(2.2, ac.currentTime);
      woodFilter.gain.setValueAtTime(3.8, ac.currentTime); // +3.8 dB śpiewnego środka pudła

      // C. Ciepły filtr odcięcia suchych cyfrowych szumów powyżej 5.4 kHz
      const roomCutoff = ac.createBiquadFilter();
      roomCutoff.type = 'lowpass';
      roomCutoff.frequency.setValueAtTime(5400, ac.currentTime);
      roomCutoff.Q.setValueAtTime(0.707, ac.currentTime);

      airFilter.connect(woodFilter);
      woodFilter.connect(roomCutoff);

      // 2. Równoległa szyna sucha (Dry: 74%) i pogłosowa (Wet: 26%)
      dryGain = ac.createGain();
      dryGain.gain.setValueAtTime(0.74, ac.currentTime);
      roomCutoff.connect(dryGain);
      dryGain.connect(masterGain);

      // Convolver dla naturalnego zlania składników akordu w jedną harmonijną całość
      if (ac.createConvolver) {
        reverbNode = ac.createConvolver();
        reverbNode.buffer = createReverbBuffer(ac);
        wetGain = ac.createGain();
        wetGain.gain.setValueAtTime(0.26, ac.currentTime);
        roomCutoff.connect(reverbNode);
        reverbNode.connect(wetGain);
        wetGain.connect(masterGain);
      }

      bodyBus = airFilter;
    } catch (e) {
      bodyBus = masterGain;
    }

    return bodyBus;
  }

  // Tablica harmoniczna PeriodicWave modelująca widmo drgającej struny z brązu fosforowego
  function getAcousticWave(ac) {
    if (acousticWave && acousticWave.context === ac) {
      return acousticWave;
    }
    if (!ac.createPeriodicWave) return null;

    const numHarmonics = 18;
    const real = new Float32Array(numHarmonics);
    const imag = new Float32Array(numHarmonics);
    real[0] = 0;
    imag[0] = 0;

    // Rzeczywisty profil harmoniczny struny gitary akustycznej (ciepły dół, wyrazisty środek, aksamitna góra)
    const harmonicAmps = [
      0,      // DC
      1.0,    // 1: Podstawa (ciepła, nośna tonacja)
      0.64,   // 2: Oktawa (pełnia i mięsistość brzmienia)
      0.40,   // 3: Kwinta (harmoniczna słodycz i czytelność)
      0.26,   // 4: Podwójna oktawa
      0.17,   // 5: Tercja wielka
      0.11,   // 6: Oktawa + kwinta
      0.07,   // 7: Barwna septyma
      0.045,  // 8
      0.030,  // 9
      0.020,  // 10
      0.013,  // 11
      0.008,  // 12
      0.005,  // 13
      0.003,  // 14
      0.002,  // 15
      0.001   // 16
    ];

    for (let i = 1; i < numHarmonics; i++) {
      real[i] = 0;
      imag[i] = harmonicAmps[i] || 0;
    }

    try {
      acousticWave = ac.createPeriodicWave(real, imag, { disableNormalization: false });
    } catch (e) {
      acousticWave = null;
    }
    return acousticWave;
  }

  function stopAll(incrementToken = true) {
    if (incrementToken) {
      playbackToken++;
    }
    activeNodes.forEach(node => {
      try {
        if (node.stop) {
          node.stop();
        }
        if (node.disconnect) {
          node.disconnect();
        }
      } catch (e) {}
    });
    activeNodes = [];

    sequenceTimeouts.forEach(tid => clearTimeout(tid));
    sequenceTimeouts = [];
  }

  // Wewnętrzne planowanie organicznego dźwięku struny akustycznej
  function schedulePluck(ac, outBus, freq, startTime, duration = 3.4, velocity = 0.95) {
    if (!ac || !outBus || !freq || freq < 20 || freq > 8000) return;

    // Bezpieczny czas startu w przyszłości (min. 5 ms naprzód)
    const t = Math.max(ac.currentTime + 0.005, startTime);
    const peakVol = Math.max(0.12, Math.min(0.95, velocity * 0.82));
    const wave = getAcousticWave(ac);

    // 1. Główny oscylator struny (podstawowa płaszczyzna drgań)
    const osc1 = ac.createOscillator();
    if (wave) {
      osc1.setPeriodicWave(wave);
    } else {
      osc1.type = 'triangle';
    }
    osc1.frequency.setValueAtTime(freq, t);

    // 2. Drugi oscylator (poprzeczna polaryzacja drgań z mikro-rozstrojeniem 1.8 centa)
    // Tworzy autentyczny blask, naturalną głębię i perlisty sustain gitary pudłowej
    const osc2 = ac.createOscillator();
    if (wave) {
      osc2.setPeriodicWave(wave);
    } else {
      osc2.type = 'sawtooth';
    }
    osc2.frequency.setValueAtTime(freq * 1.0011, t);

    // 3. Dynamiczny filtr gaszenia struny (struna traci wyższe harmoniczne szybciej niż dół)
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    const startCutoff = Math.min(5800, Math.max(1400, freq * 3.8 + 800));
    const endCutoff = Math.max(220, freq * 1.2 + 150);
    filter.frequency.setValueAtTime(startCutoff, t);
    filter.frequency.exponentialRampToValueAtTime(endCutoff, t + Math.min(1.8, duration * 0.6));

    // 4. Mikser polaryzacji drgań
    const g1 = ac.createGain();
    g1.gain.setValueAtTime(0.72, t);
    osc1.connect(g1);
    g1.connect(filter);

    const g2 = ac.createGain();
    g2.gain.setValueAtTime(0.28, t);
    osc2.connect(g2);
    g2.connect(filter);

    // 5. Główna obwiednia głośności z długim, śpiewnym sustainem harmonii
    const voiceGain = ac.createGain();
    voiceGain.gain.setValueAtTime(0.0001, t);
    // Miękki, czysty atak bez trzasków (4 ms)
    voiceGain.gain.linearRampToValueAtTime(peakVol, t + 0.004);
    // Naturalne osadzenie wibrującej struny na drewnianym pudle (74% głośności po 250 ms)
    voiceGain.gain.exponentialRampToValueAtTime(Math.max(0.001, peakVol * 0.74), t + 0.25);
    // Stabilny, śpiewny sustain harmonii po 1.2 s
    voiceGain.gain.exponentialRampToValueAtTime(Math.max(0.0005, peakVol * 0.38), t + 1.2);
    // Płynne wybrzmiewanie do pełnej ciszy
    voiceGain.gain.exponentialRampToValueAtTime(0.00001, t + duration);

    // 6. Naturalny, miękki impuls kontaktu kostki / opuszka (zamiast ostrego szumu)
    try {
      const clickLen = Math.floor(ac.sampleRate * 0.006);
      if (clickLen > 16) {
        const clickBuf = ac.createBuffer(1, clickLen, ac.sampleRate);
        const clickData = clickBuf.getChannelData(0);
        for (let i = 0; i < clickLen; i++) {
          const env = 1 - (i / clickLen);
          clickData[i] = (Math.random() * 2 - 1) * env * env;
        }
        const clickSource = ac.createBufferSource();
        clickSource.buffer = clickBuf;

        // Miękki filtr pasmowy imitujący stuk drewniany i kontakt z metalem
        const clickFilter = ac.createBiquadFilter();
        clickFilter.type = 'bandpass';
        clickFilter.frequency.setValueAtTime(1400, t);
        clickFilter.Q.setValueAtTime(1.8, t);

        const clickGain = ac.createGain();
        clickGain.gain.setValueAtTime(velocity * 0.065, t);
        clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.006);

        clickSource.connect(clickFilter);
        clickFilter.connect(clickGain);
        clickGain.connect(filter);

        clickSource.start(t);
        clickSource.stop(t + 0.007);
        activeNodes.push(clickSource);
      }
    } catch (e) {}

    // Połączenie z torem Acoustic Body
    filter.connect(voiceGain);
    voiceGain.connect(outBus);

    const stopTime = t + duration + 0.3;
    osc1.start(t);
    osc2.start(t);
    osc1.stop(stopTime);
    osc2.stop(stopTime);

    activeNodes.push(osc1, osc2);
    osc1.onended = () => {
      const idx1 = activeNodes.indexOf(osc1);
      if (idx1 !== -1) activeNodes.splice(idx1, 1);
      const idx2 = activeNodes.indexOf(osc2);
      if (idx2 !== -1) activeNodes.splice(idx2, 1);
    };
  }

  // Odtwarzanie realistycznego pojedynczego dźwięku struny
  function playPluck(freq, startTime, duration = 3.4, velocity = 0.95) {
    runWithAudio(ac => {
      const outBus = getMasterBus(ac);
      const st = (startTime !== undefined && startTime !== null) ? startTime : (ac.currentTime + 0.015);
      schedulePluck(ac, outBus, freq, st, duration, velocity);
    });
  }

  // Wewnętrzne planowanie stuknięcia dłonią w pudło rezonansowe gitary (Body Tap)
  function scheduleBodyTap(ac, outBus, startTime, velocity = 0.95) {
    if (!ac || !outBus) return;
    const t = Math.max(ac.currentTime + 0.005, startTime);
    const vol = Math.max(0.2, Math.min(1.0, velocity));

    // 1. Akustyczny rezonans pudła (spadek z 145 Hz do 56 Hz)
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, t);
    osc.frequency.exponentialRampToValueAtTime(56, t + 0.08);

    const oscGain = ac.createGain();
    oscGain.gain.setValueAtTime(0.001, t);
    oscGain.gain.linearRampToValueAtTime(vol * 0.85, t + 0.004);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);

    osc.connect(oscGain);
    oscGain.connect(outBus);

    // 2. Krótkie uderzenie skóry i dłoni o płytę wierzchnią
    try {
      const clickLen = Math.floor(ac.sampleRate * 0.025);
      if (clickLen > 16) {
        const buf = ac.createBuffer(1, clickLen, ac.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < clickLen; i++) {
          const env = 1 - (i / clickLen);
          data[i] = (Math.random() * 2 - 1) * env * env;
        }
        const src = ac.createBufferSource();
        src.buffer = buf;

        const bpFilter = ac.createBiquadFilter();
        bpFilter.type = 'bandpass';
        bpFilter.frequency.setValueAtTime(620, t);
        bpFilter.Q.setValueAtTime(2.4, t);

        const bpGain = ac.createGain();
        bpGain.gain.setValueAtTime(vol * 0.45, t);
        bpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);

        src.connect(bpFilter);
        bpFilter.connect(bpGain);
        bpGain.connect(outBus);

        src.start(t);
        src.stop(t + 0.03);
        activeNodes.push(src);
      }
    } catch (e) {}

    osc.start(t);
    osc.stop(t + 0.18);
    activeNodes.push(osc);
  }

  // Wewnętrzne planowanie stłumionego perkusyjnego bicia w struny (chuck chop)
  function scheduleChuck(ac, outBus, startTime, velocity = 0.95) {
    if (!ac || !outBus) return;
    const t = Math.max(ac.currentTime + 0.005, startTime);
    const vol = Math.max(0.2, Math.min(1.0, velocity));

    // 1. Zwarty szum uderzenia w stłumione struny
    try {
      const noiseLen = Math.floor(ac.sampleRate * 0.045);
      if (noiseLen > 16) {
        const buf = ac.createBuffer(1, noiseLen, ac.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < noiseLen; i++) {
          const env = 1 - (i / noiseLen);
          data[i] = (Math.random() * 2 - 1) * env;
        }
        const src = ac.createBufferSource();
        src.buffer = buf;

        const hpFilter = ac.createBiquadFilter();
        hpFilter.type = 'highpass';
        hpFilter.frequency.setValueAtTime(1100, t);

        const peakFilter = ac.createBiquadFilter();
        peakFilter.type = 'peaking';
        peakFilter.frequency.setValueAtTime(2400, t);
        peakFilter.Q.setValueAtTime(3.0, t);
        peakFilter.gain.setValueAtTime(5.0, t);

        const noiseGain = ac.createGain();
        noiseGain.gain.setValueAtTime(vol * 0.60, t);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);

        src.connect(hpFilter);
        hpFilter.connect(peakFilter);
        peakFilter.connect(noiseGain);
        noiseGain.connect(outBus);

        src.start(t);
        src.stop(t + 0.05);
        activeNodes.push(src);
      }
    } catch (e) {}

    // 2. Krótkie stłumione tony strun dla organicznej głębi perkusyjnej
    [196, 246, 330].forEach(f => {
      const o = ac.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, t);

      const g = ac.createGain();
      g.gain.setValueAtTime(vol * 0.18, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);

      o.connect(g);
      g.connect(outBus);

      o.start(t);
      o.stop(t + 0.045);
      activeNodes.push(o);
    });
  }

  // Wewnętrzne planowanie akordu z organicznym, spójnym uderzeniem z góry (strumming)
  function scheduleChord(ac, outBus, fretsList, options = {}) {
    if (!ac || !outBus || !Array.isArray(fretsList)) return;

    const baseTime = options.startTime !== undefined 
      ? Math.max(ac.currentTime + 0.005, options.startTime) 
      : (ac.currentTime + 0.015);
    // Optymalne tempo bicia strun (14 ms na strunę: 5-strunowy chwyt brzmi w ~70 ms)
    const rawStrum = options.strumDelay !== undefined ? options.strumDelay : 0.014;
    const strumDelay = rawStrum > 0.025 ? Math.min(0.018, rawStrum * 0.42) : rawStrum;
    const duration = options.duration || 3.5;
    const velocity = options.velocity || 0.95;

    fretsList.forEach((pair, idx) => {
      const [stringNum, fret] = pair;
      if (fret === -1 || fret === null || fret === undefined) return;
      const freq = getFretFreq(stringNum, fret);
      const noteTime = baseTime + idx * strumDelay;
      // Organiczna dynamika uderzenia ręki (mocniejszy bas, dzwoniąca góra)
      const v = velocity * (0.88 + Math.sin((idx / Math.max(1, fretsList.length - 1)) * Math.PI) * 0.14);
      schedulePluck(ac, outBus, freq, noteTime, duration, v);
    });
  }

  // Mapa skrótowych nazw akordów na wewnętrzne klucze
  const CHORD_ALIASES = {
    'C': 'C_dur', 'Cdur': 'C_dur', 'C_dur': 'C_dur',
    'D': 'D_dur', 'Ddur': 'D_dur', 'D_dur': 'D_dur',
    'E': 'E_dur', 'Edur': 'E_dur', 'E_dur': 'E_dur',
    'F': 'F_dur', 'Fdur': 'F_dur', 'F_dur': 'F_dur',
    'G': 'G_dur', 'Gdur': 'G_dur', 'G_dur': 'G_dur',
    'A': 'A_dur', 'Adur': 'A_dur', 'A_dur': 'A_dur',
    'B': 'B_dur', 'H': 'B_dur', 'Bb': 'Bb_dur',
    'Am': 'A_moll', 'Amoll': 'A_moll', 'a': 'A_moll',
    'Em': 'E_moll', 'Emoll': 'E_moll', 'e': 'E_moll',
    'Dm': 'D_moll', 'Dmoll': 'D_moll', 'd': 'D_moll',
    'Fm': 'F_moll', 'Fmoll': 'F_moll',
    'Gm': 'G_moll', 'Gmoll': 'G_moll',
    'Cm': 'C_moll', 'Cmoll': 'C_moll',
    'Bm': 'B_moll', 'Hm': 'B_moll',
    'G7': 'G_dom7', 'A7': 'A_dom7', 'E7': 'E_dur', 'C7': 'C_dur',
    'Cmaj7': 'C_maj7', 'Fmaj7': 'F_maj7',
    'Am7': 'A_min7', 'Dm7': 'D_min7', 'Em7': 'E_min7',
    'Cadd9': 'C_add9', 'Dsus4': 'D_sus4', 'Dsus2': 'D_sus2',
    'Asus4': 'A_sus4', 'Asus2': 'A_sus2', 'Esus4': 'E_dur',
    'Bdim': 'B_dim', 'Hdim': 'B_dim', 'B_dim': 'B_dim',
    'Cdim': 'C_dim7', 'Cdim7': 'C_dim7', 'C#dim': 'Cis_dim7', 'C#dim7': 'Cis_dim7',
    'Caug': 'C_aug',
    'G/B': 'G_over_B', 'D/F#': 'D_over_Fis', 'Am/G': 'Am_over_G', 'C/B': 'C_over_B',
    'G_full': 'G_dur_full', 'Cadd9_full': 'C_add9_full', 'Em7_full': 'Em7_full'
  };

  // Pomocnicze rozpoznanie chwytu jako tablicy par progów lub nazwy
  function resolveChord(chord) {
    if (Array.isArray(chord)) return chord;
    if (typeof chord === 'string') {
      const trimmed = chord.trim();
      const alias = CHORD_ALIASES[trimmed] || CHORD_ALIASES[trimmed.replace(/-/g, '_')];
      if (alias && CHORDS[alias]) return CHORDS[alias];
      const key = trimmed.replace(/-/g, '_');
      return CHORDS[key] || CHORDS[trimmed] || null;
    }
    return null;
  }

  // Odtwarzanie akordu gitarowego
  function playChord(fretsList, options = {}) {
    runWithAudio(ac => {
      const outBus = getMasterBus(ac);
      const resolved = resolveChord(fretsList);
      if (resolved) {
        scheduleChord(ac, outBus, resolved, options);
      }
    });
  }

  // Odtwarzanie sekwencji nut i akordów z automatycznym obliczaniem czasu trwania
  function playSequence(steps) {
    if (!Array.isArray(steps) || !steps.length) return 0;

    // 1. Zsynchronizowane obliczenie łącznego czasu trwania w milisekundach (dla timerów UI)
    let maxEndTime = 0;
    steps.forEach(step => {
      const delay = step.delay || 0;
      const duration = step.duration || (step.percussion ? 0.35 : 3.2);
      let stepTotal = delay + duration;
      const ch = resolveChord(step.chord);
      if (ch && ch.length) {
        const strum = step.strumDelay || 0.038;
        stepTotal += (ch.length * strum);
      }
      if (stepTotal > maxEndTime) {
        maxEndTime = stepTotal;
      }
    });
    const totalMs = Math.max(1200, Math.round((maxEndTime + 0.4) * 1000));

    // 2. Zaplanowanie odtwarzania w działającym AudioContext
    playbackToken++;
    const currentToken = playbackToken;

    runWithAudio(ac => {
      if (currentToken !== playbackToken) return;

      stopAll(false);

      const outBus = getMasterBus(ac);
      const baseTime = ac.currentTime + 0.035;

      steps.forEach(step => {
        const stepTime = baseTime + (step.delay || 0);
        const duration = step.duration || 3.2;
        const velocity = step.velocity || 0.95;

        if (step.chord) {
          const ch = resolveChord(step.chord);
          if (ch) {
            scheduleChord(ac, outBus, ch, {
              startTime: stepTime,
              strumDelay: step.strumDelay || 0.038,
              duration: duration,
              velocity: velocity
            });
          }
        }
        if (step.percussion === 'tap' || step.type === 'tap') {
          scheduleBodyTap(ac, outBus, stepTime, velocity);
        } else if (step.percussion === 'chuck' || step.type === 'chuck') {
          scheduleChuck(ac, outBus, stepTime, velocity);
        } else if (step.string && step.fret !== undefined) {
          const freq = getFretFreq(step.string, step.fret);
          schedulePluck(ac, outBus, freq, stepTime, duration, velocity);
        } else if (step.freq) {
          schedulePluck(ac, outBus, step.freq, stepTime, duration, velocity);
        }
      });
    });

    return totalMs;
  }

  // Definicje podstawowych akordów
  const CHORDS = {
    // Durowe (Major)
    C_dur: [[5, 3], [4, 2], [3, 0], [2, 1], [1, 0]],
    C_maj7: [[5, 3], [4, 2], [3, 0], [2, 0], [1, 0]],
    C_add9: [[5, 3], [4, 2], [3, 0], [2, 3], [1, 0]],
    C_add9_full: [[5, 3], [4, 2], [3, 0], [2, 3], [1, 3]],
    D_dur: [[4, 0], [3, 2], [2, 3], [1, 2]],
    D_sus4: [[4, 0], [3, 2], [2, 3], [1, 3]],
    D_sus2: [[4, 0], [3, 2], [2, 3], [1, 0]],
    E_dur: [[6, 0], [5, 2], [4, 2], [3, 1], [2, 0], [1, 0]],
    F_dur: [[4, 3], [3, 2], [2, 1], [1, 1]],
    F_maj7: [[4, 3], [3, 2], [2, 1], [1, 0]],
    G_dur: [[6, 3], [5, 2], [4, 0], [3, 0], [2, 0], [1, 3]],
    G_dur_full: [[6, 3], [5, 2], [4, 0], [3, 0], [2, 3], [1, 3]],
    G_dom7: [[6, 3], [5, 2], [4, 0], [3, 0], [2, 0], [1, 1]],
    A_dur: [[5, 0], [4, 2], [3, 2], [2, 2], [1, 0]],
    A_dom7: [[5, 0], [4, 2], [3, 0], [2, 2], [1, 0]],
    A_sus2: [[5, 0], [4, 2], [3, 2], [2, 0], [1, 0]],
    A_sus4: [[5, 0], [4, 2], [3, 2], [2, 3], [1, 0]],
    B_dur: [[5, 2], [4, 4], [3, 4], [2, 4], [1, 2]],
    Bb_dur: [[5, 1], [4, 3], [3, 3], [2, 3], [1, 1]],
    Eb_dur: [[5, 6], [4, 5], [3, 3], [2, 4], [1, 3]],
    Ab_dur: [[6, 4], [5, 6], [4, 6], [3, 5], [2, 4], [1, 4]],
    Db_dur: [[5, 4], [4, 3], [3, 1], [2, 2], [1, 1]],
    Fis_dur: [[6, 2], [5, 4], [4, 4], [3, 3], [2, 2], [1, 2]],

    // Mollowe (Minor)
    C_moll: [[5, 3], [4, 5], [3, 5], [2, 4], [1, 3]],
    D_moll: [[4, 0], [3, 2], [2, 3], [1, 1]],
    D_min7: [[4, 0], [3, 2], [2, 1], [1, 1]],
    E_moll: [[6, 0], [5, 2], [4, 2], [3, 0], [2, 0], [1, 0]],
    E_min7: [[6, 0], [5, 2], [4, 0], [3, 0], [2, 0], [1, 0]],
    F_moll: [[6, 1], [5, 3], [4, 3], [3, 1], [2, 1], [1, 1]],
    G_moll: [[6, 3], [5, 5], [4, 5], [3, 3], [2, 3], [1, 3]],
    A_moll: [[5, 0], [4, 2], [3, 2], [2, 1], [1, 0]],
    A_min7: [[5, 0], [4, 2], [3, 0], [2, 1], [1, 0]],
    B_moll: [[5, 2], [4, 4], [3, 4], [2, 3], [1, 2]],
    Bb_moll: [[5, 1], [4, 3], [3, 3], [2, 2], [1, 1]],
    Cis_moll: [[5, 4], [4, 6], [3, 6], [2, 5], [1, 4]],
    Dis_moll: [[5, 6], [4, 8], [3, 8], [2, 7], [1, 6]],
    Fis_moll: [[6, 2], [5, 4], [4, 4], [3, 2], [2, 2], [1, 2]],
    Gis_moll: [[6, 4], [5, 6], [4, 6], [3, 4], [2, 4], [1, 4]],

    // Zmniejszone, zwiększone i z obcym basem (Slash Chords)
    B_dim: [[5, 2], [4, 3], [3, 4], [2, 3]],
    C_dim7: [[5, 3], [4, 4], [3, 2], [2, 4]],
    Cis_dim7: [[5, 4], [4, 5], [3, 3], [2, 5]],
    C_aug: [[5, 3], [4, 2], [3, 1], [2, 1], [1, 0]],
    G_over_B: [[5, 2], [4, 0], [3, 0], [2, 3], [1, 3]],
    D_over_Fis: [[6, 2], [4, 0], [3, 2], [2, 3], [1, 2]],
    Am_over_G: [[6, 3], [5, 0], [4, 2], [3, 2], [2, 1], [1, 0]],
    C_over_B: [[5, 2], [4, 0], [3, 0], [2, 1], [1, 0]],
    Em7_full: [[6, 0], [5, 2], [4, 2], [3, 0], [2, 3], [1, 3]]
  };

  // API publiczne serwisu Gryfologika
  const GryfAudio = {
    init: function() {
      const ac = getAudioContext();
      if (ac) {
        unlockAudio(ac);
        getMasterBus(ac);
      }
      return ac;
    },

    getContext: function() {
      return getAudioContext();
    },

    stopAll: function() {
      stopAll(true);
    },

    stop: function() {
      stopAll(true);
    },

    playBodyTap: function(options) {
      runWithAudio(ac => {
        const outBus = getMasterBus(ac);
        scheduleBodyTap(ac, outBus, ac.currentTime + 0.015, options && options.velocity ? options.velocity : 0.95);
      });
      return 600;
    },

    playChuck: function(options) {
      runWithAudio(ac => {
        const outBus = getMasterBus(ac);
        scheduleChuck(ac, outBus, ac.currentTime + 0.015, options && options.velocity ? options.velocity : 0.95);
      });
      return 400;
    },

    playFret: function(stringNum, fret, duration) {
      runWithAudio(ac => {
        const outBus = getMasterBus(ac);
        const freq = getFretFreq(stringNum, fret);
        schedulePluck(ac, outBus, freq, ac.currentTime + 0.015, duration || 3.2, 0.95);
      });
    },

    playFrequency: function(freq, duration, velocity) {
      runWithAudio(ac => {
        const outBus = getMasterBus(ac);
        schedulePluck(ac, outBus, freq, ac.currentTime + 0.015, duration || 3.2, velocity || 0.95);
      });
    },

    playChord: function(chordNameOrFrets, options) {
      playChord(chordNameOrFrets, options);
    },

    playSequence: function(steps) {
      return playSequence(steps);
    },

    getChordFrets: function(chordName) {
      return resolveChord(chordName);
    },

    // Demonstracje dla lekcji pilotażowej (Hero / Lekcja 02)
    playPilotDur: function() {
      stopAll(true);
      playChord(CHORDS.A_dur, { duration: 3.2, strumDelay: 0.038, velocity: 0.96 });
      return 3200;
    },

    playPilotMoll: function() {
      stopAll(true);
      playChord(CHORDS.A_moll, { duration: 3.2, strumDelay: 0.038, velocity: 0.96 });
      return 3200;
    },

    playPilotComparison: function() {
      return playSequence([
        { chord: CHORDS.A_dur, delay: 0.0, duration: 2.2, strumDelay: 0.038, velocity: 0.95 },
        { chord: CHORDS.A_moll, delay: 2.4, duration: 3.5, strumDelay: 0.038, velocity: 0.95 }
      ]);
    },

    // Dedykowane przykłady muzyczne dla modułów 00 do 10

    playPatentDemo: function(patentId) {
      switch (patentId) {
        case 'patent-drone':
          // Patent 1: Kotwica na 3. progu (G -> Cadd9 -> Em7 -> Dsus4)
          return playSequence([
            { chord: CHORDS.G_dur_full, delay: 0.0, duration: 1.8, strumDelay: 0.038, velocity: 0.95 },
            { chord: CHORDS.C_add9_full, delay: 1.8, duration: 1.8, strumDelay: 0.038, velocity: 0.95 },
            { chord: [[6, 0], [5, 2], [4, 2], [3, 0], [2, 3], [1, 3]], delay: 3.6, duration: 1.8, strumDelay: 0.038, velocity: 0.95 },
            { chord: [[4, 0], [3, 2], [2, 3], [1, 3]], delay: 5.4, duration: 3.2, strumDelay: 0.038, velocity: 0.95 }
          ]);

        case 'patent-minor-iv':
          // Patent 2: Minor iv Beatlesow (C -> F -> Fm -> C)
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 2.0, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.F_dur, delay: 2.0, duration: 2.0, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.F_moll, delay: 4.0, duration: 2.4, strumDelay: 0.040, velocity: 0.96 },
            { chord: CHORDS.C_dur, delay: 6.4, duration: 3.6, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'patent-cliche':
          // Patent 3: Line cliche (C -> C/B -> Am -> Am/G -> F)
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: [[5, 2], [4, 0], [3, 0], [2, 1], [1, 0]], delay: 1.6, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.A_moll, delay: 3.2, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: [[6, 3], [5, 0], [4, 2], [3, 2], [2, 1], [1, 0]], delay: 4.8, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.F_dur, delay: 6.4, duration: 3.2, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'patent-sus-hook':
          // Patent 4: Sus hook (D -> Dsus2 -> D -> Dsus4 -> D)
          return playSequence([
            { chord: CHORDS.D_dur, delay: 0.0, duration: 1.2, strumDelay: 0.035, velocity: 0.92 },
            { chord: CHORDS.D_sus2, delay: 1.2, duration: 1.2, strumDelay: 0.035, velocity: 0.94 },
            { chord: CHORDS.D_dur, delay: 2.4, duration: 1.2, strumDelay: 0.035, velocity: 0.94 },
            { chord: CHORDS.D_sus4, delay: 3.6, duration: 1.4, strumDelay: 0.035, velocity: 0.96 },
            { chord: CHORDS.D_dur, delay: 5.0, duration: 3.0, strumDelay: 0.035, velocity: 0.96 }
          ]);

        case 'patent-dorian-six':
          // Patent 5: Dorycka seksta Santany (Am7 z nuta F# na 7. progu)
          return playSequence([
            { string: 2, fret: 5, delay: 0.0, duration: 0.45, velocity: 0.92 },
            { string: 2, fret: 8, delay: 0.45, duration: 0.45, velocity: 0.92 },
            { string: 2, fret: 5, delay: 0.90, duration: 0.45, velocity: 0.92 },
            { string: 3, fret: 7, delay: 1.35, duration: 0.45, velocity: 0.92 },
            { string: 2, fret: 7, delay: 1.80, duration: 1.80, velocity: 0.98 }, // Nuta F#
            { chord: [[4, 0], [3, 2], [2, 3], [1, 2]], delay: 3.6, duration: 3.4, strumDelay: 0.038, velocity: 0.96 }
          ]);

        case 'patent-modulation':
          // Patent 6: Winda dominantowa o ton w gore (C -> G -> A7 -> D -> A)
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.G_dur, delay: 1.6, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.A_dom7, delay: 3.2, duration: 1.8, strumDelay: 0.038, velocity: 0.98 }, // Winda A7!
            { chord: CHORDS.D_dur, delay: 5.0, duration: 1.8, strumDelay: 0.040, velocity: 0.98 }, // Nowy refren D!
            { chord: CHORDS.A_dur, delay: 6.8, duration: 3.2, strumDelay: 0.040, velocity: 0.98 }
          ]);

        case 'patent-triads':
          // Patent 7: Triady na wiolinach (C, G, Am, F na progach 7-10)
          return playSequence([
            { chord: [[3, 9], [2, 8], [1, 8]], delay: 0.0, duration: 1.5, strumDelay: 0.030, velocity: 0.94 },
            { chord: [[3, 7], [2, 8], [1, 7]], delay: 1.5, duration: 1.5, strumDelay: 0.030, velocity: 0.94 },
            { chord: [[3, 9], [2, 10], [1, 8]], delay: 3.0, duration: 1.5, strumDelay: 0.030, velocity: 0.94 },
            { chord: [[3, 5], [2, 6], [1, 5]], delay: 4.5, duration: 3.0, strumDelay: 0.030, velocity: 0.96 }
          ]);

        case 'patent-pedal':
          // Patent 8: Pedalowanie basem E z przesuwajacymi sie interwalami
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 0.4, velocity: 0.92 },
            { chord: [[4, 9], [3, 9]], delay: 0.2, duration: 0.6, strumDelay: 0.015, velocity: 0.95 },
            { string: 6, fret: 0, delay: 0.8, duration: 0.4, velocity: 0.92 },
            { chord: [[4, 11], [3, 11]], delay: 1.0, duration: 0.6, strumDelay: 0.015, velocity: 0.95 },
            { string: 6, fret: 0, delay: 1.6, duration: 0.4, velocity: 0.92 },
            { chord: [[4, 12], [3, 12]], delay: 1.8, duration: 0.6, strumDelay: 0.015, velocity: 0.95 },
            { string: 6, fret: 0, delay: 2.4, duration: 0.4, velocity: 0.92 },
            { chord: [[4, 14], [3, 14]], delay: 2.6, duration: 2.5, strumDelay: 0.015, velocity: 0.98 }
          ]);

        case 'patent-inversion':
          // Patent 9: Odwrocenie rol akordow (Zwrotka Am-F-C-G -> Refren C-G-Am-F)
          return playSequence([
            { chord: CHORDS.A_moll, delay: 0.0, duration: 1.4, strumDelay: 0.038, velocity: 0.92 },
            { chord: CHORDS.F_dur, delay: 1.4, duration: 1.4, strumDelay: 0.038, velocity: 0.92 },
            { chord: CHORDS.C_dur, delay: 2.8, duration: 1.4, strumDelay: 0.038, velocity: 0.92 },
            { chord: CHORDS.G_dur, delay: 4.2, duration: 1.4, strumDelay: 0.038, velocity: 0.92 },
            { chord: CHORDS.C_dur, delay: 5.6, duration: 1.6, strumDelay: 0.040, velocity: 0.98 },
            { chord: CHORDS.G_dur, delay: 7.2, duration: 1.6, strumDelay: 0.040, velocity: 0.98 },
            { chord: CHORDS.A_moll, delay: 8.8, duration: 1.6, strumDelay: 0.040, velocity: 0.98 },
            { chord: CHORDS.F_dur, delay: 10.4, duration: 3.2, strumDelay: 0.040, velocity: 0.98 }
          ]);

        case 'patent-lydian-sharp4':
          // Patent 10: Akord Lidyjski Cmaj7#11
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 1.8, strumDelay: 0.040, velocity: 0.92 },
            { string: 1, fret: 2, delay: 1.8, duration: 1.6, velocity: 0.98 }, // Nuta F#
            { chord: [[5, 3], [4, 4], [3, 0], [2, 0], [1, 2]], delay: 3.4, duration: 3.6, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'patent-shell':
          // Patent 11: Neo-soul Shell voicings (Cmaj7 -> Am7 -> Dm7 -> G7)
          return playSequence([
            { chord: [[5, 3], [4, 2], [3, 4]], delay: 0.0, duration: 1.8, strumDelay: 0.030, velocity: 0.94 },
            { chord: [[6, 5], [4, 5], [3, 5]], delay: 1.8, duration: 1.8, strumDelay: 0.030, velocity: 0.94 },
            { chord: [[5, 5], [4, 3], [3, 5]], delay: 3.6, duration: 1.8, strumDelay: 0.030, velocity: 0.94 },
            { chord: [[6, 3], [4, 3], [3, 4]], delay: 5.4, duration: 3.2, strumDelay: 0.030, velocity: 0.96 }
          ]);

        case 'patent-capo-high':
          // Patent 12: Kapo 7 (motyw dzwoniacy Here Comes the Sun)
          return playSequence([
            { chord: [[4, 7], [3, 9], [2, 10], [1, 9]], delay: 0.0, duration: 1.6, strumDelay: 0.025, velocity: 0.94 },
            { string: 1, fret: 11, delay: 1.6, duration: 0.6, velocity: 0.96 },
            { string: 1, fret: 9, delay: 2.2, duration: 0.6, velocity: 0.94 },
            { string: 2, fret: 10, delay: 2.8, duration: 0.8, velocity: 0.94 },
            { chord: [[4, 7], [3, 9], [2, 10], [1, 9]], delay: 3.6, duration: 3.2, strumDelay: 0.025, velocity: 0.96 }
          ]);

        case 'patent-hendrix-thumb':
          // Patent 13: Kciukowy bas Hendrixa z ozdobnikami hammer-on
          return playSequence([
            { chord: [[6, 3], [4, 0], [3, 0], [2, 0], [1, 3]], delay: 0.0, duration: 1.4, strumDelay: 0.035, velocity: 0.94 },
            { string: 3, fret: 0, delay: 1.1, duration: 0.25, velocity: 0.88 },
            { string: 3, fret: 2, delay: 1.35, duration: 0.6, velocity: 0.96 },
            { string: 2, fret: 1, delay: 1.8, duration: 0.6, velocity: 0.94 },
            { chord: CHORDS.C_dur, delay: 2.5, duration: 1.4, strumDelay: 0.035, velocity: 0.94 },
            { string: 4, fret: 0, delay: 3.5, duration: 0.25, velocity: 0.88 },
            { string: 4, fret: 2, delay: 3.75, duration: 1.8, velocity: 0.96 }
          ]);

        case 'patent-flamenco-phrygian':
          // Patent 14: Andaluzyjskie zejscie frygijskie (Am -> G -> F -> E)
          return playSequence([
            { chord: CHORDS.A_moll, delay: 0.0, duration: 1.5, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.G_dur, delay: 1.5, duration: 1.5, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.F_dur, delay: 3.0, duration: 1.5, strumDelay: 0.040, velocity: 0.95 },
            { chord: CHORDS.E_dur, delay: 4.5, duration: 3.2, strumDelay: 0.042, velocity: 0.98 }
          ]);

        case 'patent-open-d-voicing':
          // Patent 15: D-dur dzwon akustyczny (ksztalt C na 5. progu z pustymi strunami G i E)
          return playSequence([
            { chord: CHORDS.C_add9, delay: 0.0, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: [[5, 5], [4, 4], [3, 0], [2, 3], [1, 0]], delay: 1.8, duration: 2.0, strumDelay: 0.038, velocity: 0.96 },
            { chord: [[6, 0], [5, 2], [4, 2], [3, 0], [2, 3], [1, 3]], delay: 3.8, duration: 3.2, strumDelay: 0.038, velocity: 0.95 }
          ]);

        case 'patent-modal-mixolydian':
          // Patent 16: Rockowy miksolidyjski bVII (D -> C -> G -> D)
          return playSequence([
            { chord: CHORDS.D_dur, delay: 0.0, duration: 1.4, strumDelay: 0.036, velocity: 0.95 },
            { chord: CHORDS.C_dur, delay: 1.4, duration: 1.4, strumDelay: 0.036, velocity: 0.94 },
            { chord: CHORDS.G_dur, delay: 2.8, duration: 1.4, strumDelay: 0.036, velocity: 0.94 },
            { chord: CHORDS.D_dur, delay: 4.2, duration: 3.0, strumDelay: 0.036, velocity: 0.96 }
          ]);

        case 'patent-two-chord-groove':
          // Patent 17: Hipnotyczny wamp dwuakordowy (Fmaj7 <-> Em7)
          return playSequence([
            { chord: CHORDS.F_maj7, delay: 0.0, duration: 1.8, strumDelay: 0.038, velocity: 0.92 },
            { chord: CHORDS.E_min7, delay: 1.8, duration: 1.8, strumDelay: 0.038, velocity: 0.92 },
            { chord: CHORDS.F_maj7, delay: 3.6, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.E_min7, delay: 5.4, duration: 3.2, strumDelay: 0.038, velocity: 0.94 }
          ]);

        case 'patent-sixth-interval-slide':
          // Patent 18: Wedrujace seksty soulowo-folkowe na strunach G i E
          return playSequence([
            { chord: [[3, 0], [1, 3]], delay: 0.0, duration: 0.9, strumDelay: 0.015, velocity: 0.92 },
            { chord: [[3, 2], [1, 5]], delay: 0.9, duration: 0.9, strumDelay: 0.015, velocity: 0.94 },
            { chord: [[3, 4], [1, 7]], delay: 1.8, duration: 0.9, strumDelay: 0.015, velocity: 0.95 },
            { chord: [[3, 5], [1, 8]], delay: 2.7, duration: 2.0, strumDelay: 0.015, velocity: 0.96 },
            { chord: CHORDS.G_dur, delay: 4.5, duration: 3.0, strumDelay: 0.038, velocity: 0.95 }
          ]);

        case 'patent-secondary-dominant':
          // Patent 19: Dominanta wtracona V/vi (C -> G -> E7 -> Am)
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.G_dur, delay: 1.6, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: [[6, 0], [5, 2], [4, 0], [3, 1], [2, 0], [1, 0]], delay: 3.2, duration: 1.8, strumDelay: 0.038, velocity: 0.98 },
            { chord: CHORDS.A_moll, delay: 5.0, duration: 3.4, strumDelay: 0.038, velocity: 0.96 }
          ]);

        case 'patent-open-e-tuning-vibe':
          // Patent 20: Akustyczna przestrzen stadionowa z pustymi strunami B i E
          return playSequence([
            { chord: CHORDS.E_dur, delay: 0.0, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: [[6, 2], [5, 4], [4, 4], [3, 3], [2, 0], [1, 0]], delay: 1.6, duration: 1.6, strumDelay: 0.038, velocity: 0.94 },
            { chord: [[6, 4], [5, 6], [4, 6], [3, 4], [2, 0], [1, 0]], delay: 3.2, duration: 1.6, strumDelay: 0.038, velocity: 0.95 },
            { chord: [[5, 0], [4, 7], [3, 6], [2, 0], [1, 0]], delay: 4.8, duration: 3.2, strumDelay: 0.038, velocity: 0.96 }
          ]);

        case 'patent-octave-lead':
          // Patent 21: Tlusty hook oktawowy (D -> F -> G -> D)
          return playSequence([
            { chord: [[5, 5], [3, 7]], delay: 0.0, duration: 0.6, strumDelay: 0.015, velocity: 0.95 },
            { chord: [[5, 8], [3, 10]], delay: 0.6, duration: 0.6, strumDelay: 0.015, velocity: 0.95 },
            { chord: [[5, 10], [3, 12]], delay: 1.2, duration: 0.9, strumDelay: 0.015, velocity: 0.98 },
            { chord: [[5, 5], [3, 7]], delay: 2.1, duration: 2.2, strumDelay: 0.015, velocity: 0.96 }
          ]);

        case 'patent-picardy-third':
          // Patent 22: Tercja pikardyjska (Em -> C -> D -> jasny E-dur na koniec)
          return playSequence([
            { chord: CHORDS.E_moll, delay: 0.0, duration: 1.5, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.C_dur, delay: 1.5, duration: 1.5, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.D_dur, delay: 3.0, duration: 1.5, strumDelay: 0.038, velocity: 0.95 },
            { chord: CHORDS.E_dur, delay: 4.5, duration: 3.6, strumDelay: 0.040, velocity: 0.98 }
          ]);

        case 'patent-drop-d-power':
          // Patent 23: Potezny bas Drop D (D -> F -> G -> D)
          return playSequence([
            { freq: 73.42, delay: 0.0, duration: 1.5, velocity: 0.98 },
            { chord: [[4, 0], [3, 2], [2, 3], [1, 2]], delay: 0.0, duration: 1.5, strumDelay: 0.02, velocity: 0.94 },
            { freq: 87.31, delay: 1.5, duration: 0.8, velocity: 0.95 },
            { freq: 98.00, delay: 2.3, duration: 0.9, velocity: 0.96 },
            { freq: 73.42, delay: 3.2, duration: 3.2, velocity: 0.98 },
            { chord: [[4, 0], [3, 2], [2, 3], [1, 2]], delay: 3.2, duration: 3.2, strumDelay: 0.02, velocity: 0.96 }
          ]);

        case 'patent-arpeggio-travis':
          // Patent 24: Travis picking z naprzemiennym basem (C-dur -> Am)
          return playSequence([
            { string: 5, fret: 3, delay: 0.0, duration: 0.7, velocity: 0.96 },
            { string: 2, fret: 1, delay: 0.25, duration: 0.5, velocity: 0.90 },
            { string: 4, fret: 2, delay: 0.50, duration: 0.7, velocity: 0.94 },
            { string: 3, fret: 0, delay: 0.75, duration: 0.5, velocity: 0.90 },
            { string: 5, fret: 3, delay: 1.00, duration: 0.7, velocity: 0.96 },
            { string: 1, fret: 0, delay: 1.25, duration: 0.6, velocity: 0.92 },
            { string: 4, fret: 2, delay: 1.50, duration: 0.7, velocity: 0.94 },
            { string: 2, fret: 1, delay: 1.75, duration: 0.6, velocity: 0.90 },
            { chord: CHORDS.A_moll, delay: 2.2, duration: 3.0, strumDelay: 0.038, velocity: 0.96 }
          ]);

        default:
          console.warn('Nieznany identyfikator patentu:', patentId);
          return 0;
      }
    },

    playModuleDemo: function(demoId) {
      switch (demoId) {
        // ==========================================
        // KURS TABULATUR (Kurs czytania tabulatur)
        // ==========================================
        case 'demo-tab-open-vs-fretted':
          // Puste struny (0) i kolejne progi (1, 3, 5) czytane od lewej do prawej
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 1.2, velocity: 0.94 },
            { string: 6, fret: 1, delay: 1.0, duration: 1.2, velocity: 0.94 },
            { string: 6, fret: 3, delay: 2.0, duration: 1.2, velocity: 0.95 },
            { string: 6, fret: 5, delay: 3.0, duration: 2.2, velocity: 0.96 }
          ]);

        case 'demo-tab-chord-strum':
          // Pionowa kolumna liczb: akord C-dur grany jednocześnie
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 3.5, strumDelay: 0.014, velocity: 0.96 }
          ]);

        case 'demo-tab-hammer-pull':
          // Hammer-on i pull-off: ozdobnik 0h2 i 2p0 na strunie D z akordem C
          return playSequence([
            { string: 4, fret: 0, delay: 0.0, duration: 0.35, velocity: 0.94 },
            { string: 4, fret: 2, delay: 0.35, duration: 0.75, velocity: 0.96 },
            { string: 4, fret: 0, delay: 1.10, duration: 1.20, velocity: 0.94 },
            { chord: CHORDS.C_add9, delay: 2.30, duration: 3.0, strumDelay: 0.014, velocity: 0.95 }
          ]);

        case 'demo-tab-slide':
          // Slide 5/7 i 7\5: śpiewny ślizg po progu w górę i w dół
          return playSequence([
            { string: 3, fret: 5, delay: 0.0, duration: 0.35, velocity: 0.94 },
            { string: 3, fret: 7, delay: 0.35, duration: 1.40, velocity: 0.96 },
            { string: 3, fret: 5, delay: 1.80, duration: 2.00, velocity: 0.94 }
          ]);

        case 'demo-tab-bend-vibrato':
          // Bend i vibrato: ekspresyjny bluesowy krzyk gitary
          return playSequence([
            { string: 2, fret: 7, delay: 0.0, duration: 0.40, velocity: 0.94 },
            { string: 2, fret: 9, delay: 0.40, duration: 1.80, velocity: 0.98 },
            { chord: CHORDS.A_moll, delay: 2.30, duration: 3.2, strumDelay: 0.014, velocity: 0.96 }
          ]);

        case 'demo-tab-palm-mute':
          // Palm Muting (PM) i martwe nuty (x): rockowy, zwarty riff
          return playSequence([
            { chord: [[6, 0], [5, 2]], delay: 0.0, duration: 0.45, velocity: 0.88 },
            { chord: [[6, 0], [5, 2]], delay: 0.45, duration: 0.45, velocity: 0.88 },
            { chord: [[6, 3], [5, 5]], delay: 0.90, duration: 0.60, velocity: 0.96 },
            { chord: [[6, 5], [5, 7]], delay: 1.50, duration: 2.40, velocity: 0.98 }
          ]);

        // ==========================================
        // KURS DŹWIĘKÓW NA GRYFIE (modul-dzwieki)
        // ==========================================
        case 'demo-fret-twin-e':
          // Bliźniacze struny 6:E i 1:e: te same dźwięki na tych samych progach
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 1.0, velocity: 0.92 },
            { string: 1, fret: 0, delay: 0.8, duration: 1.2, velocity: 0.94 },
            { chord: [[6, 0], [1, 0]], delay: 1.8, duration: 1.6, velocity: 0.95 },
            { string: 6, fret: 3, delay: 3.2, duration: 1.0, velocity: 0.94 },
            { string: 1, fret: 3, delay: 4.0, duration: 1.2, velocity: 0.96 },
            { chord: [[6, 3], [1, 3]], delay: 5.0, duration: 2.2, velocity: 0.98 }
          ]);

        case 'demo-fret-octave-12':
          // Dźwięki pustych strun (E-A-D-G-B-e) i ich lustrzane oktawy na 12. progu
          return playSequence([
            { chord: [[6, 0], [5, 0], [4, 0], [3, 0], [2, 0], [1, 0]], delay: 0.0, duration: 2.4, strumDelay: 0.08, velocity: 0.92 },
            { chord: [[6, 12], [5, 12], [4, 12], [3, 12], [2, 12], [1, 12]], delay: 2.4, duration: 3.2, strumDelay: 0.08, velocity: 0.96 }
          ]);

        case 'demo-fret-natural-halfsteps':
          // Naturalne półtony (1 próg) E-F i B-C oraz cały ton (2 progi) C-D
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 0.9, velocity: 0.94 },
            { string: 6, fret: 1, delay: 0.8, duration: 1.4, velocity: 0.96 },
            { string: 5, fret: 2, delay: 2.2, duration: 0.9, velocity: 0.94 },
            { string: 5, fret: 3, delay: 3.0, duration: 1.4, velocity: 0.96 },
            { string: 5, fret: 3, delay: 4.4, duration: 0.9, velocity: 0.94 },
            { string: 5, fret: 5, delay: 5.2, duration: 2.0, velocity: 0.96 }
          ]);

        case 'demo-fret-octave-radar':
          // Radar oktawowy L-shape: skok ze struny 6 na 4 oraz z 5 na 3
          return playSequence([
            { string: 6, fret: 3, delay: 0.0, duration: 1.0, velocity: 0.94 },
            { string: 4, fret: 5, delay: 0.8, duration: 1.2, velocity: 0.95 },
            { chord: [[6, 3], [4, 5]], delay: 1.8, duration: 2.0, velocity: 0.96 },
            { string: 5, fret: 3, delay: 3.6, duration: 1.0, velocity: 0.94 },
            { string: 3, fret: 5, delay: 4.4, duration: 1.2, velocity: 0.95 },
            { chord: [[5, 3], [3, 5]], delay: 5.4, duration: 2.6, velocity: 0.98 }
          ]);

        case 'demo-fret-landmarks':
          // Punkty orientacyjne: kropki na strunie 6 (E -> G -> A -> B -> C -> D -> E)
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 0.8, velocity: 0.92 },
            { string: 6, fret: 3, delay: 0.7, duration: 0.8, velocity: 0.93 },
            { string: 6, fret: 5, delay: 1.4, duration: 0.8, velocity: 0.94 },
            { string: 6, fret: 7, delay: 2.1, duration: 0.8, velocity: 0.95 },
            { string: 6, fret: 8, delay: 2.8, duration: 0.8, velocity: 0.96 },
            { string: 6, fret: 10, delay: 3.5, duration: 0.8, velocity: 0.96 },
            { string: 6, fret: 12, delay: 4.2, duration: 2.4, velocity: 0.98 }
          ]);

        // ==========================================
        // MODUŁ 00: Mapa gryfu, rejestry i oktawy
        // ==========================================
        case 'demo-mod-00':
          // Oktawa G: niska baza G (próg 3), wysoka oktawa G (próg 5), a potem obie razem w harmonii
          return playSequence([
            { string: 6, fret: 3, delay: 0.0, duration: 1.5, velocity: 0.95 },
            { string: 4, fret: 5, delay: 1.2, duration: 1.5, velocity: 0.95 },
            { chord: [[6, 3], [4, 5]], delay: 2.5, duration: 3.2, strumDelay: 0.025, velocity: 0.95 }
          ]);

        case 'demo-mod-00-open-strings':
          // Puste struny od dołu do góry: E2, A2, D3, G3, B3, E4 i pełny otwarty akord Em
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 1.2, velocity: 0.92 },
            { string: 5, fret: 0, delay: 0.5, duration: 1.2, velocity: 0.92 },
            { string: 4, fret: 0, delay: 1.0, duration: 1.2, velocity: 0.92 },
            { string: 3, fret: 0, delay: 1.5, duration: 1.2, velocity: 0.92 },
            { string: 2, fret: 0, delay: 2.0, duration: 1.2, velocity: 0.92 },
            { string: 1, fret: 0, delay: 2.5, duration: 1.5, velocity: 0.94 },
            { chord: CHORDS.E_moll, delay: 3.3, duration: 3.2, strumDelay: 0.040, velocity: 0.95 }
          ]);

        case 'demo-mod-00-b-step':
          // Uskok struny B: Baza D (struna 4, próg 0) -> Oktawa D (struna 2, próg 3) ze schodkiem o 1 próg w prawo
          return playSequence([
            { string: 4, fret: 0, delay: 0.0, duration: 1.3, velocity: 0.94 },
            { string: 2, fret: 3, delay: 1.2, duration: 1.4, velocity: 0.95 },
            { chord: [[4, 0], [2, 3]], delay: 2.5, duration: 3.0, strumDelay: 0.030, velocity: 0.96 }
          ]);

        case 'demo-mod-00-registers':
          // Mętny dół (trzy grube struny) vs czysta, jasna wysoka triada E (struny 3, 2, 1) zostawiająca przestrzeń na wokal
          return playSequence([
            { chord: [[6, 0], [5, 2], [4, 2]], delay: 0.0, duration: 1.8, strumDelay: 0.040, velocity: 0.95 },
            { chord: [[3, 9], [2, 9], [1, 7]], delay: 2.0, duration: 3.2, strumDelay: 0.035, velocity: 0.94 }
          ]);

        // ==========================================
        // MODUŁ 01: Dźwięki, progi i interwały bazowe
        // ==========================================
        case 'demo-mod-01-riff':
          // Smoke on the water: klasyczny rockowy motyw
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 0.65, velocity: 0.95 },
            { string: 6, fret: 3, delay: 0.6, duration: 0.65, velocity: 0.95 },
            { string: 6, fret: 5, delay: 1.2, duration: 0.95, velocity: 0.95 },
            { string: 6, fret: 0, delay: 2.1, duration: 0.65, velocity: 0.95 },
            { string: 6, fret: 3, delay: 2.7, duration: 0.65, velocity: 0.95 },
            { string: 6, fret: 6, delay: 3.3, duration: 0.50, velocity: 0.98 },
            { string: 6, fret: 5, delay: 3.8, duration: 1.50, velocity: 0.95 }
          ]);

        case 'demo-mod-01-halftones':
          // Półtonowe wyjątki E-F (0 - 1) i B-C (struna 2: 0 - 1)
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 0.9, velocity: 0.92 },
            { string: 6, fret: 1, delay: 0.9, duration: 1.2, velocity: 0.96 },
            { string: 2, fret: 0, delay: 2.2, duration: 0.9, velocity: 0.92 },
            { string: 2, fret: 1, delay: 3.1, duration: 2.2, velocity: 0.96 }
          ]);

        case 'demo-mod-01-seven-nation':
          // Seven Nation Army na strunie 6: 7 -> 7 -> 10 -> 7 -> 5 -> 3 -> 2
          return playSequence([
            { string: 6, fret: 7, delay: 0.0, duration: 0.60, velocity: 0.95 },
            { string: 6, fret: 7, delay: 0.55, duration: 0.35, velocity: 0.92 },
            { string: 6, fret: 10, delay: 0.90, duration: 0.55, velocity: 0.96 },
            { string: 6, fret: 7, delay: 1.50, duration: 0.55, velocity: 0.95 },
            { string: 6, fret: 5, delay: 2.10, duration: 0.55, velocity: 0.94 },
            { string: 6, fret: 3, delay: 2.70, duration: 0.80, velocity: 0.95 },
            { string: 6, fret: 2, delay: 3.50, duration: 2.20, velocity: 0.96 }
          ]);

        case 'demo-mod-01-chromatic':
          // Napięcie półtonu: Motyw Szczęk (Jaws) z przyspieszającym tempem
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 0.8, velocity: 0.88 },
            { string: 6, fret: 1, delay: 0.9, duration: 0.8, velocity: 0.92 },
            { string: 6, fret: 0, delay: 1.8, duration: 0.6, velocity: 0.92 },
            { string: 6, fret: 1, delay: 2.4, duration: 0.6, velocity: 0.95 },
            { string: 6, fret: 0, delay: 3.0, duration: 0.4, velocity: 0.95 },
            { string: 6, fret: 1, delay: 3.4, duration: 0.4, velocity: 0.98 },
            { string: 6, fret: 0, delay: 3.8, duration: 0.3, velocity: 0.98 },
            { string: 6, fret: 1, delay: 4.1, duration: 2.5, velocity: 1.00 }
          ]);

        // ==========================================
        // MODUŁ 02: Interwały w piosence (Tercja i emocje)
        // ==========================================
        case 'demo-mod-02-tercja':
        case 'demo-mod-02-major':
          // Dur (nadzieja: A-dur z tercją C#) vs Moll (tęsknota: A-moll z tercją C)
          return playSequence([
            { chord: CHORDS.A_dur, delay: 0.0, duration: 2.2, strumDelay: 0.038, velocity: 0.95 },
            { chord: CHORDS.A_moll, delay: 2.4, duration: 3.5, strumDelay: 0.038, velocity: 0.95 }
          ]);

        case 'demo-mod-02-shuffle':
        case 'demo-mod-02-minor':
          // Rock and roll shuffle: A5 (struna 5 pusta + struna 4 próg 2) -> A6 (struna 4 próg 4)
          return playSequence([
            { chord: [[5, 0], [4, 2]], delay: 0.0, duration: 0.5, strumDelay: 0.015, velocity: 0.94 },
            { chord: [[5, 0], [4, 2]], delay: 0.5, duration: 0.5, strumDelay: 0.015, velocity: 0.94 },
            { chord: [[5, 0], [4, 4]], delay: 1.0, duration: 0.5, strumDelay: 0.015, velocity: 0.96 },
            { chord: [[5, 0], [4, 4]], delay: 1.5, duration: 0.5, strumDelay: 0.015, velocity: 0.96 },
            { chord: [[5, 0], [4, 2]], delay: 2.0, duration: 0.5, strumDelay: 0.015, velocity: 0.94 },
            { chord: [[5, 0], [4, 2]], delay: 2.5, duration: 0.5, strumDelay: 0.015, velocity: 0.94 },
            { chord: [[5, 0], [4, 4]], delay: 3.0, duration: 1.4, strumDelay: 0.015, velocity: 0.96 }
          ]);

        case 'demo-mod-02-fifth':
          // Powerchord A5 (czysta kwinta 1 + 5 bez tercji) vs A-dur vs A-moll
          return playSequence([
            { chord: [[6, 5], [5, 7], [4, 7]], delay: 0.0, duration: 0.6, strumDelay: 0.020, velocity: 0.96 },
            { chord: [[6, 5], [5, 7], [4, 7]], delay: 0.6, duration: 0.6, strumDelay: 0.020, velocity: 0.96 },
            { chord: [[6, 5], [5, 7], [4, 7]], delay: 1.2, duration: 1.2, strumDelay: 0.020, velocity: 0.96 },
            { chord: CHORDS.A_dur, delay: 2.4, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.A_moll, delay: 4.2, duration: 2.8, strumDelay: 0.038, velocity: 0.94 }
          ]);

        case 'demo-mod-02-minor-sixth':
          // Mała seksta: filmowa tęsknota i ballada (nuta C nad basem E, przejście Em do C)
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 1.2, velocity: 0.92 },
            { string: 2, fret: 1, delay: 0.8, duration: 1.8, velocity: 0.96 },
            { chord: CHORDS.E_moll, delay: 2.4, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.C_dur, delay: 4.4, duration: 3.2, strumDelay: 0.040, velocity: 0.96 }
          ]);

        // ==========================================
        // MODUŁ 03: Gama durowa i melodie
        // ==========================================
        case 'demo-mod-03-scale':
        case 'demo-mod-03-triad':
          // Gama C-dur na strunie B: progi 1, 3, 5, 6, 8, 10, 12, 13
          return playSequence([
            { string: 2, fret: 1, delay: 0.0, duration: 0.5, velocity: 0.92 },  // C
            { string: 2, fret: 3, delay: 0.5, duration: 0.5, velocity: 0.92 },  // D
            { string: 2, fret: 5, delay: 1.0, duration: 0.5, velocity: 0.92 },  // E
            { string: 2, fret: 6, delay: 1.5, duration: 0.5, velocity: 0.96 },  // F (półton)
            { string: 2, fret: 8, delay: 2.0, duration: 0.5, velocity: 0.92 },  // G
            { string: 2, fret: 10, delay: 2.5, duration: 0.5, velocity: 0.92 }, // A
            { string: 2, fret: 12, delay: 3.0, duration: 0.5, velocity: 0.92 }, // B
            { string: 2, fret: 13, delay: 3.5, duration: 2.2, velocity: 0.98 }  // C (oktawa)
          ]);

        case 'demo-mod-03-vocal-hook':
          // Wokalny hook oparty na skokach po trójdźwięku (1 - 3 - 5 - 8 - 5 - 3 - 1)
          return playSequence([
            { string: 5, fret: 3, delay: 0.00, duration: 0.45, velocity: 0.94 }, // C3
            { string: 4, fret: 2, delay: 0.45, duration: 0.45, velocity: 0.94 }, // E3
            { string: 3, fret: 0, delay: 0.90, duration: 0.45, velocity: 0.94 }, // G3
            { string: 2, fret: 1, delay: 1.35, duration: 0.80, velocity: 0.98 }, // C4
            { string: 3, fret: 0, delay: 2.15, duration: 0.45, velocity: 0.92 }, // G3
            { string: 4, fret: 2, delay: 2.60, duration: 0.45, velocity: 0.92 }, // E3
            { string: 5, fret: 3, delay: 3.05, duration: 2.20, velocity: 0.96 }  // C3
          ]);

        case 'demo-mod-03-major-arpeggio':
          // Falujące nuty arpeggia C-dur wybrzmiewające harmonijnie w akord
          return playSequence([
            { string: 5, fret: 3, delay: 0.0, duration: 2.2, velocity: 0.94 },
            { string: 4, fret: 2, delay: 0.3, duration: 2.0, velocity: 0.92 },
            { string: 3, fret: 0, delay: 0.6, duration: 2.0, velocity: 0.92 },
            { string: 2, fret: 1, delay: 0.9, duration: 2.0, velocity: 0.94 },
            { string: 1, fret: 0, delay: 1.2, duration: 2.2, velocity: 0.95 },
            { chord: CHORDS.C_dur, delay: 2.4, duration: 3.2, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-03-resolution':
          // Magnetyzm stopnia 7: Dźwięk prowadzący (B4) zawieszony przed oktawą (C5)
          return playSequence([
            { string: 2, fret: 8, delay: 0.0, duration: 0.6, velocity: 0.92 },
            { string: 2, fret: 10, delay: 0.6, duration: 0.6, velocity: 0.92 },
            { string: 2, fret: 12, delay: 1.2, duration: 1.5, velocity: 0.98 }, // Zawieszenie B
            { string: 2, fret: 13, delay: 2.7, duration: 3.0, velocity: 1.00 }  // Lądowanie C!
          ]);

        // ==========================================
        // MODUŁ 04: Kanapka akordowa i akordy Sus
        // ==========================================
        case 'demo-mod-04-sandwich':
          // Rozbicie kanapki C-dur: Chleb C -> Ser E -> Szynka G -> Cały akord C-dur
          return playSequence([
            { string: 5, fret: 3, delay: 0.0, duration: 0.9, velocity: 0.95 },
            { string: 4, fret: 2, delay: 0.9, duration: 0.9, velocity: 0.95 },
            { string: 3, fret: 0, delay: 1.8, duration: 0.9, velocity: 0.95 },
            { chord: CHORDS.C_dur, delay: 2.7, duration: 3.6, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-04-sus':
          // Zawieszenie napięcia i rozwiązanie: D-dur -> Dsus4 -> D-dur
          return playSequence([
            { chord: CHORDS.D_dur, delay: 0.0, duration: 1.80, strumDelay: 0.038, velocity: 0.92 },
            { chord: CHORDS.D_sus4, delay: 1.8, duration: 1.80, strumDelay: 0.038, velocity: 0.95 },
            { chord: CHORDS.D_dur, delay: 3.6, duration: 3.20, strumDelay: 0.038, velocity: 0.95 }
          ]);

        case 'demo-mod-04-sus2':
          // Zwiewna przestrzeń popu: D-dur -> Dsus2 -> D-dur oraz Asus2 -> A-dur
          return playSequence([
            { chord: CHORDS.D_dur, delay: 0.0, duration: 1.6, strumDelay: 0.038, velocity: 0.92 },
            { chord: CHORDS.D_sus2, delay: 1.6, duration: 1.8, strumDelay: 0.038, velocity: 0.95 },
            { chord: CHORDS.D_dur, delay: 3.4, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.A_sus2, delay: 5.2, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.A_dur, delay: 7.0, duration: 3.0, strumDelay: 0.038, velocity: 0.96 }
          ]);

        case 'demo-mod-04-add9':
          // Akustyczny kolor ballady (Oasis Wonderwall): Cadd9 -> G-dur z dwoma palcami na wiolinach
          return playSequence([
            { chord: CHORDS.C_add9_full, delay: 0.0, duration: 2.2, strumDelay: 0.040, velocity: 0.95 },
            { chord: CHORDS.G_dur_full, delay: 2.2, duration: 3.5, strumDelay: 0.040, velocity: 0.96 }
          ]);

        // ==========================================
        // MODUŁ 05: System CAGED
        // ==========================================
        case 'demo-mod-05-caged':
          // Akord C-dur w 3 pozycjach gryfu: Kształt C -> Kształt A -> Kształt E
          return playSequence([
            { chord: [[5, 3], [4, 2], [3, 0], [2, 1], [1, 0]], delay: 0.0, duration: 2.10, strumDelay: 0.038, velocity: 0.95 },
            { chord: [[5, 3], [4, 5], [3, 5], [2, 5]], delay: 2.2, duration: 2.10, strumDelay: 0.038, velocity: 0.95 },
            { chord: [[6, 8], [5, 10], [4, 10], [3, 9], [2, 8], [1, 8]], delay: 4.4, duration: 3.50, strumDelay: 0.038, velocity: 0.96 }
          ]);

        case 'demo-mod-05-caged-e':
          // Kształt E-barre: otwarty E-dur przesunięty poprzeczką na 8. próg (C-dur)
          return playSequence([
            { chord: CHORDS.E_dur, delay: 0.0, duration: 2.0, strumDelay: 0.040, velocity: 0.94 },
            { chord: [[6, 8], [5, 10], [4, 10], [3, 9], [2, 8], [1, 8]], delay: 2.2, duration: 3.5, strumDelay: 0.042, velocity: 0.96 }
          ]);

        case 'demo-mod-05-caged-a':
          // Kształt A-barre: otwarty A-dur przesunięty na 3. próg (C-dur)
          return playSequence([
            { chord: CHORDS.A_dur, delay: 0.0, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: [[5, 3], [4, 5], [3, 5], [2, 5], [1, 3]], delay: 2.2, duration: 3.5, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-05-triads-high':
          // Odchudzenie akordu dla wokalu: ciężki dół C vs wysoka lśniąca triada C na progach 12-13
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 2.2, strumDelay: 0.040, velocity: 0.95 },
            { chord: [[3, 12], [2, 13], [1, 12]], delay: 2.4, duration: 3.5, strumDelay: 0.035, velocity: 0.94 }
          ]);

        // ==========================================
        // MODUŁ 06: Progresje akordów i role
        // ==========================================
        case 'demo-mod-06-four-chords':
          // Magiczna czwórka przebojów: C -> G -> Am -> F
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 2.20, strumDelay: 0.040, velocity: 0.95 },
            { chord: CHORDS.G_dur, delay: 2.2, duration: 2.20, strumDelay: 0.040, velocity: 0.95 },
            { chord: CHORDS.A_moll, delay: 4.4, duration: 2.20, strumDelay: 0.040, velocity: 0.95 },
            { chord: CHORDS.F_dur, delay: 6.6, duration: 3.60, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-06-ballad-minor':
          // Tęskna ballada: Am -> F -> C -> G (vi -> IV -> I -> V)
          return playSequence([
            { chord: CHORDS.A_moll, delay: 0.0, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.F_dur, delay: 2.0, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.C_dur, delay: 4.0, duration: 2.0, strumDelay: 0.040, velocity: 0.95 },
            { chord: CHORDS.G_dur, delay: 6.0, duration: 3.2, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-06-rock-anthem':
          // Stadionowy hymn: D -> Cadd9 -> G -> D (I -> bVII -> IV -> I)
          return playSequence([
            { chord: CHORDS.D_dur, delay: 0.0, duration: 1.8, strumDelay: 0.038, velocity: 0.95 },
            { chord: CHORDS.C_add9_full, delay: 1.8, duration: 1.8, strumDelay: 0.038, velocity: 0.95 },
            { chord: CHORDS.G_dur_full, delay: 3.6, duration: 1.8, strumDelay: 0.038, velocity: 0.95 },
            { chord: CHORDS.D_dur, delay: 5.4, duration: 3.2, strumDelay: 0.038, velocity: 0.96 }
          ]);

        case 'demo-mod-06-doo-wop':
          // Klasyk lat 50. Doo-wop: C -> Am -> F -> G (I -> vi -> IV -> V)
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.A_moll, delay: 1.8, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.F_dur, delay: 3.6, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.G_dur, delay: 5.4, duration: 3.2, strumDelay: 0.040, velocity: 0.96 }
          ]);

        // ==========================================
        // MODUŁ 07: Prawda o pentatonice
        // ==========================================
        case 'demo-mod-07-pentatonic':
          // Pentatonika A-moll Boks 1 z błękitną nutą Blue Note
          return playSequence([
            { string: 6, fret: 5, delay: 0.0, duration: 0.45, velocity: 0.92 },
            { string: 6, fret: 8, delay: 0.45, duration: 0.45, velocity: 0.92 },
            { string: 5, fret: 5, delay: 0.90, duration: 0.45, velocity: 0.92 },
            { string: 5, fret: 6, delay: 1.35, duration: 0.65, velocity: 0.98 }, // Blue Note
            { string: 5, fret: 7, delay: 2.00, duration: 0.45, velocity: 0.92 },
            { string: 4, fret: 5, delay: 2.45, duration: 0.45, velocity: 0.92 },
            { string: 4, fret: 7, delay: 2.90, duration: 3.00, velocity: 0.98 }  // Baza A
          ]);

        case 'demo-mod-07-flat-trap':
          // Płaska pentatonika: 5 bezpiecznych nut bez koloru modalnego
          return playSequence([
            { string: 6, fret: 5, delay: 0.0, duration: 0.5, velocity: 0.92 }, // A
            { string: 6, fret: 8, delay: 0.5, duration: 0.5, velocity: 0.92 }, // C
            { string: 5, fret: 5, delay: 1.0, duration: 0.5, velocity: 0.92 }, // D
            { string: 5, fret: 7, delay: 1.5, duration: 0.5, velocity: 0.92 }, // E
            { string: 4, fret: 5, delay: 2.0, duration: 0.5, velocity: 0.92 }, // G
            { string: 4, fret: 7, delay: 2.5, duration: 2.2, velocity: 0.96 }  // A
          ]);

        case 'demo-mod-07-restored-dorian':
          // Przywrócenie seksty doryckiej F# (struna 2 próg 7) do boksu pentatoniki A-moll
          return playSequence([
            { string: 3, fret: 5, delay: 0.0, duration: 0.4, velocity: 0.92 },
            { string: 3, fret: 7, delay: 0.4, duration: 0.4, velocity: 0.92 },
            { string: 2, fret: 7, delay: 0.9, duration: 1.5, velocity: 0.98 }, // Nuta Santany (F#)
            { chord: CHORDS.D_dur, delay: 2.5, duration: 3.2, strumDelay: 0.038, velocity: 0.96 }
          ]);

        case 'demo-mod-07-restored-lydian':
          // Dodanie kwarty zwiększonej #4 (F#) do pentatoniki durowej C
          return playSequence([
            { string: 3, fret: 5, delay: 0.0, duration: 0.45, velocity: 0.92 }, // C
            { string: 2, fret: 5, delay: 0.45, duration: 0.45, velocity: 0.92 }, // E
            { string: 2, fret: 7, delay: 0.90, duration: 1.50, velocity: 0.98 }, // #4 F#
            { chord: [[5, 3], [4, 2], [3, 0], [2, 7], [1, 0]], delay: 2.5, duration: 3.5, strumDelay: 0.038, velocity: 0.96 }
          ]);

        // ==========================================
        // MODUŁ 08: Skale modalne (7 nastrojów)
        // ==========================================
        case 'demo-mod-08-dorian':
          // Porównanie klimatu: mała seksta (smutek) vs wielka seksta Santany (słońce)
          return playSequence([
            { string: 2, fret: 6, delay: 0.0, duration: 1.40, velocity: 0.92 },
            { chord: CHORDS.A_moll, delay: 0.8, duration: 2.00, strumDelay: 0.038, velocity: 0.92 },
            { string: 2, fret: 7, delay: 2.8, duration: 1.40, velocity: 0.98 }, // Nuta Santany
            { chord: [[4, 0], [3, 2], [2, 3], [1, 2]], delay: 3.6, duration: 3.40, strumDelay: 0.038, velocity: 0.96 }
          ]);

        case 'demo-mod-08-lydian':
          // Tryb Lidyjski: kosmiczna jasność i magia sci-fi (#4 F# na tle C-dur)
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 1.8, strumDelay: 0.040, velocity: 0.94 },
            { string: 1, fret: 2, delay: 1.8, duration: 1.5, velocity: 0.98 }, // F#4
            { chord: [[5, 3], [4, 4], [3, 0], [2, 0], [1, 2]], delay: 3.4, duration: 3.6, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-08-mixolydian':
          // Tryb Miksolidyjski: bluesowy rockowy luz z obniżoną siódemką b7 (D na tle E)
          return playSequence([
            { chord: CHORDS.E_dur, delay: 0.0, duration: 1.5, strumDelay: 0.040, velocity: 0.94 },
            { string: 2, fret: 3, delay: 1.5, duration: 0.8, velocity: 0.96 }, // D4 (b7)
            { string: 3, fret: 2, delay: 2.3, duration: 0.8, velocity: 0.94 }, // A3
            { chord: [[6, 0], [5, 2], [4, 0], [3, 1], [2, 3], [1, 0]], delay: 3.2, duration: 3.5, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-08-phrygian':
          // Tryb Frygijski: mroczny hiszpański płomień flamenco (sekunda mała b2: E -> F)
          return playSequence([
            { string: 6, fret: 0, delay: 0.0, duration: 0.8, velocity: 0.92 },
            { string: 6, fret: 1, delay: 0.8, duration: 0.8, velocity: 0.96 },
            { string: 6, fret: 0, delay: 1.6, duration: 0.4, velocity: 0.92 },
            { string: 6, fret: 1, delay: 2.0, duration: 0.4, velocity: 0.95 },
            { string: 6, fret: 3, delay: 2.4, duration: 0.4, velocity: 0.95 },
            { string: 6, fret: 1, delay: 2.8, duration: 0.6, velocity: 0.96 },
            { chord: [[6, 0], [5, 3], [4, 3], [3, 2], [2, 1], [1, 0]], delay: 3.5, duration: 3.6, strumDelay: 0.038, velocity: 0.96 }
          ]);

        // ==========================================
        // MODUŁ 09: Akordy barwne (7, maj7, 9)
        // ==========================================
        case 'demo-mod-09-extensions':
          // Kolorystyka akordów: C-dur -> Cmaj7 -> Cadd9
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 2.20, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.C_maj7, delay: 2.2, duration: 2.20, strumDelay: 0.040, velocity: 0.95 },
            { chord: CHORDS.C_add9, delay: 4.4, duration: 3.50, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-09-maj7':
          // Paryska kawiarnia: surowy C-dur -> nastrojowy Cmaj7 -> zwiewny Fmaj7
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 2.0, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.C_maj7, delay: 2.0, duration: 2.2, strumDelay: 0.040, velocity: 0.95 },
            { chord: CHORDS.F_maj7, delay: 4.2, duration: 3.5, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-09-dom7':
          // Dominanta bluesowa: napięcie trytonu w G7 i nieodparte rozwiązanie na C-dur
          return playSequence([
            { chord: CHORDS.G_dom7, delay: 0.0, duration: 2.4, strumDelay: 0.040, velocity: 0.95 },
            { string: 1, fret: 1, delay: 2.4, duration: 1.2, velocity: 0.98 }, // Nuta F
            { chord: CHORDS.C_dur, delay: 3.6, duration: 3.6, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-09-min7':
          // Smooth soul / neo-soul: Am7 -> Dm7 -> Em7 -> Am7
          return playSequence([
            { chord: CHORDS.A_min7, delay: 0.0, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.D_min7, delay: 2.0, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.E_min7, delay: 4.0, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.A_min7, delay: 6.0, duration: 3.5, strumDelay: 0.038, velocity: 0.96 }
          ]);

        // ==========================================
        // MODUŁ 10: Koło kwintowe i kompozycja
        // ==========================================
        case 'demo-mod-10-circle':
          // Koło kwintowe i reguła sąsiadów: C -> F -> G -> C
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 2.00, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.F_dur, delay: 2.0, duration: 2.00, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.G_dur, delay: 4.0, duration: 2.00, strumDelay: 0.040, velocity: 0.96 },
            { chord: CHORDS.C_dur, delay: 6.0, duration: 3.60, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-10-rel-minor':
          // Zmiana zwrotka/refren: mroczna zwrotka w Am i F -> triumfalny refren w C i G
          return playSequence([
            { chord: CHORDS.A_moll, delay: 0.0, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.F_dur, delay: 2.0, duration: 2.0, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.C_dur, delay: 4.0, duration: 2.0, strumDelay: 0.040, velocity: 0.96 },
            { chord: CHORDS.G_dur, delay: 6.0, duration: 3.5, strumDelay: 0.040, velocity: 0.96 }
          ]);

        case 'demo-mod-10-modulation':
          // Winda emocjonalna (modulacja w górę): refren w C -> łącznik dominantowy A7 -> refren w D!
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.G_dur, delay: 1.8, duration: 1.8, strumDelay: 0.038, velocity: 0.94 },
            { chord: CHORDS.A_dom7, delay: 3.6, duration: 2.0, strumDelay: 0.038, velocity: 0.98 }, // Pivot A7
            { chord: CHORDS.D_dur, delay: 5.6, duration: 2.0, strumDelay: 0.040, velocity: 0.98 }, // Nowy refren D!
            { chord: CHORDS.A_dur, delay: 7.6, duration: 3.5, strumDelay: 0.040, velocity: 0.98 }
          ]);

        case 'demo-mod-10-minor-iv':
          // Tajemny składnik Beatlesów: C -> F -> Fm (minor iv z łamiącą serce tercją) -> C
          return playSequence([
            { chord: CHORDS.C_dur, delay: 0.0, duration: 2.0, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.F_dur, delay: 2.0, duration: 2.0, strumDelay: 0.040, velocity: 0.94 },
            { chord: CHORDS.F_moll, delay: 4.0, duration: 2.4, strumDelay: 0.040, velocity: 0.96 },
            { chord: CHORDS.C_dur, delay: 6.4, duration: 3.6, strumDelay: 0.040, velocity: 0.96 }
          ]);

        default:
          if (demoId && demoId.startsWith('patent-')) return this.playPatentDemo(demoId);
          console.warn('Nieznany identyfikator demo:', demoId);
          return 0;
      }
    }
  };

  if (typeof window !== 'undefined') {
    window.GryfAudio = GryfAudio;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GryfAudio;
  }
})();
