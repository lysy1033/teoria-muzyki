// Główna logika aplikacji Gryfologika
// Zarządzanie motywem (noc/dzień/system), nawigacją, laboratorum gryfu oraz systemem donate

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initMobileMenu();
  initViewRouter();
  initFretboardApp();
  initPilotAudio();
  initSyllabusFilter();
  initDonationWidget();
  if (window.GryfTools) {
    window.GryfTools.init();
  }
});

function initThemeSwitcher() {
  const THEME_STORAGE_KEY = 'gryfologika-theme';
  const toggleBtn = document.getElementById('theme-toggle-btn');

  function getSystemPreference() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem('gryfologia-theme');
    } catch (e) {
      return null;
    }
  }

  function getActiveTheme() {
    const stored = getStoredTheme();
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
    return getSystemPreference();
  }

  function updateAriaAttributes(theme) {
    if (!toggleBtn) return;
    const isDark = theme === 'dark';
    const label = isDark ? 'Przełącz na motyw jasny (dzień)' : 'Przełącz na motyw ciemny (noc)';
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.setAttribute('title', label);
  }

  function applyTheme(theme, save = true) {
    if (save) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (e) {}
    }
    document.documentElement.setAttribute('data-theme', theme);
    updateAriaAttributes(theme);
  }

  function toggleTheme() {
    const current = getActiveTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }

  // Nasłuchiwanie zmian preferencji motywu w systemie operacyjnym
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e) => {
      if (!getStoredTheme()) {
        const sysTheme = e.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', sysTheme);
        updateAriaAttributes(sysTheme);
      }
    };
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleSystemThemeChange);
    }
  }

  // Aktywacja stanu początkowego
  const initial = getActiveTheme();
  document.documentElement.setAttribute('data-theme', initial);
  updateAriaAttributes(initial);
}

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  if (!menuBtn || !drawer) return;

  function openMenu() {
    menuBtn.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('nav-menu-open');
  }

  function closeMenu() {
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (backdrop) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('nav-menu-open');
  }

  menuBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      closeMenu();
    });
  }

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeMenu();
    }
  });

  window.closeMobileMenu = closeMenu;
}

function initViewRouter() {
  const views = document.querySelectorAll('.page-view');
  if (!views.length) return;

  const desktopLinks = document.querySelectorAll('#main-nav-links .nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links .mobile-nav-link');
  const footerLinks = document.querySelectorAll('.footer-nav .footer-nav-link');

  const ROUTE_ALIASES = {
    '': 'hero',
    'start': 'hero',
    'home': 'hero',
    'glowna': 'hero',
    'hero': 'hero',

    // Kurs 1: Podstawy & Warsztat
    'podstawy': 'podstawy',
    'elementarz': 'podstawy',
    'abc': 'podstawy',
    'start-od-zera': 'podstawy',

    // Kurs 2: Teoria
    'teoria': 'teoria',
    'teoria-muzyki': 'teoria',
    'kurs-teorii': 'teoria',
    'gryfologia': 'teoria',
    'gryfologika': 'teoria',
    'kurs': 'teoria',
    'spis-tresci': 'teoria',
    'moduly': 'teoria',
    'lekcja-pokazowa': 'teoria',
    'lekcja-demo': 'teoria',
    'demo': 'teoria',

    // Kurs 3: Harmonia
    'harmonia': 'harmonia',
    'harmonia-funkcyjna': 'harmonia',
    'skale-modalne': 'harmonia',
    'tryby': 'harmonia',

    // Kurs 4: Songwriting
    'songwriting': 'songwriting',
    'kompozycja': 'songwriting',
    'tworzenie-piosenek': 'songwriting',
    'pisanie-piosenek': 'songwriting',
    'kurs-songwritingu': 'songwriting',

    // Ściągi i kompendium
    'sciagi': 'sciagi',
    'sciaga': 'sciagi',
    'kompendium': 'sciagi',
    'dodatki': 'sciagi',

    // Narzędzia i patenty
    'laboratorium': 'narzedzia',
    'lab': 'narzedzia',
    'gryf': 'narzedzia',
    'gryf-lab': 'narzedzia',
    'fretboard': 'narzedzia',
    'narzedzia': 'narzedzia',
    'tools': 'narzedzia',
    'patenty': 'narzedzia',
    'patentownik': 'narzedzia',

    // Strona główna
    'filozofia': 'hero',
    'metoda': 'hero',

    // Moduły specyficzne
    'tab': 'modul-tab',
    'taby': 'modul-tab',
    'tabulatury': 'modul-tab',
    'tabulatura': 'modul-tab',
    'kurs-tab': 'modul-tab',
    'kurs-tabulatur': 'modul-tab',
    'dzwieki': 'modul-dzwieki',
    'dzwieki-na-gryfie': 'modul-dzwieki',
    'kurs-dzwiekow': 'modul-dzwieki',
    'nuty-na-gryfie': 'modul-dzwieki',
    'nuty': 'modul-dzwieki',
    'fret-notes': 'modul-dzwieki',
    'fretboard-notes': 'modul-dzwieki',

    // Wsparcie
    'wsparcie': 'wsparcie',
    'donate': 'wsparcie',
    'kawa': 'wsparcie',
    'kostka': 'wsparcie'
  };

  function normalizeRoute(rawHash) {
    if (!rawHash) return 'hero';
    const clean = rawHash.replace(/^[#/]+/, '').replace(/\/+$/, '').trim().toLowerCase();
    return ROUTE_ALIASES[clean] || clean;
  }

  function setActiveNavLinks(activeRoute) {
    desktopLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      const target = normalizeRoute(href);
      link.classList.toggle('active', target === activeRoute);
    });

    mobileLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      const target = normalizeRoute(href);
      link.classList.toggle('active', target === activeRoute);
    });

    footerLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      const target = normalizeRoute(href);
      link.classList.toggle('active', target === activeRoute);
    });
  }

  function navigateTo(targetRoute, updateHash = true) {
    const cleanTarget = (targetRoute || '').replace(/^[#/]+/, '').replace(/\/+$/, '').trim().toLowerCase();
    const canonicalRoute = normalizeRoute(cleanTarget);

    // Przełączenie na zakładkę Gryf Lab w narzędziach, jeśli wywołano stary hash
    if (['laboratorium', 'lab', 'gryf', 'gryf-lab', 'fretboard'].includes(cleanTarget)) {
      const fretTabBtn = document.getElementById('tab-btn-fretboard');
      if (fretTabBtn) {
        fretTabBtn.click();
      }
    }

    // Przełączenie na zakładkę patentów w narzędziach
    if (['patenty', 'patentownik'].includes(cleanTarget)) {
      const patTabBtn = document.getElementById('tab-btn-patents');
      if (patTabBtn) {
        patTabBtn.click();
      }
    }

    // Płynne przewinięcie do bloku filozofii na stronie głównej, jeśli wywołano stary hash #filozofia
    if (['filozofia', 'metoda'].includes(cleanTarget)) {
      const philoEl = document.getElementById('filozofia');
      if (philoEl) {
        setTimeout(() => {
          philoEl.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    }

    // Otwarcie czytnika jeśli hash wskazuje na konkretny moduł lub lekcję
    if (canonicalRoute.startsWith('modul-') || canonicalRoute.startsWith('kurs-')) {
      if (typeof window.openModuleReader === 'function') {
        window.openModuleReader(canonicalRoute);
        return;
      }
    }

    if (canonicalRoute.startsWith('lekcja-')) {
      const lid = canonicalRoute.replace('lekcja-', '');
      if (typeof window.openLessonReader === 'function') {
        window.openLessonReader(lid);
        return;
      }
    }

    if (canonicalRoute.startsWith('dodatek-') || canonicalRoute.startsWith('sciaga-')) {
      const zid = canonicalRoute.replace('dodatek-', '').replace('sciaga-', '');
      if (typeof window.openLessonReader === 'function') {
        window.openLessonReader(zid);
        return;
      }
    }

    // Jeśli czytnik był otwarty, zamknij go i pokaż główny kontener
    const readerView = document.getElementById('course-reader-view');
    const mainView = document.getElementById('main-course-content');
    if (readerView && readerView.style.display !== 'none') {
      readerView.style.display = 'none';
      if (mainView) mainView.style.display = 'block';
      document.body.classList.remove('reader-active');
    }

    let targetSection = document.getElementById(canonicalRoute);
    if (!targetSection || !targetSection.classList.contains('page-view')) {
      targetSection = document.getElementById('hero');
    }

    const finalRoute = targetSection ? targetSection.id : 'hero';

    // Przełączanie widoków: tylko aktywna sekcja ma display: block, reszta display: none
    views.forEach(view => {
      const isTarget = view === targetSection;
      if (isTarget) {
        view.classList.add('active-view');
        view.style.display = 'block';
      } else {
        view.classList.remove('active-view');
        view.style.display = 'none';
      }
    });

    // Aktualizacja tytułu w karcie przeglądarki
    if (targetSection) {
      const pageTitle = targetSection.getAttribute('data-page-title');
      if (pageTitle) {
        document.title = `${pageTitle} | Gryfologika`;
      } else {
        document.title = 'Gryfologika - Teoria Muzyki dla Gitarzystów Songwriterów';
      }
    }

    // Przewinięcie do samej góry aktywnej podstrony
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    // Zaktualizowanie stanu linków w menu
    setActiveNavLinks(finalRoute);

    // Aktualizacja historii przeglądarki
    if (updateHash) {
      const newHash = finalRoute === 'hero' ? '#start' : `#${finalRoute}`;
      if (window.location.hash !== newHash) {
        history.pushState({ route: finalRoute }, '', newHash);
      }
    }
  }

  window.navigateToView = navigateTo;

  // Przechwytywanie kliknięć w odnośniki z hashem
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    if (link.hasAttribute('data-tool') || link.getAttribute('role') === 'tab') return;

    const targetRoute = href.replace(/^#/, '');
    const canonical = normalizeRoute(targetRoute);

    if (canonical.startsWith('modul-') || document.getElementById(canonical)) {
      e.preventDefault();

      if (typeof window.closeMobileMenu === 'function') {
        window.closeMobileMenu();
      }

      navigateTo(targetRoute, true);
    }
  });

  // Obsługa przycisków Wstecz i Dalej w przeglądarce
  window.addEventListener('popstate', () => {
    const currentHash = window.location.hash;
    if (currentHash && currentHash.startsWith('#modul-')) {
      if (typeof window.openModuleReader === 'function') {
        window.openModuleReader(currentHash.substring(1));
      }
    } else {
      navigateTo(currentHash, false);
    }
  });

  window.addEventListener('hashchange', () => {
    const currentHash = window.location.hash;
    if (currentHash && currentHash.startsWith('#modul-')) {
      if (typeof window.openModuleReader === 'function') {
        window.openModuleReader(currentHash.substring(1));
      }
    } else {
      navigateTo(currentHash, false);
    }
  });

  // Uruchomienie widoku początkowego
  const initialHash = window.location.hash;
  if (initialHash && !initialHash.startsWith('#modul-')) {
    navigateTo(initialHash, false);
  } else if (!initialHash || initialHash === '#' || initialHash === '#start') {
    navigateTo('hero', false);
  }
}

function initFretboardApp() {
  const fretContainer = document.getElementById('interactive-fretboard-target');
  if (!fretContainer) return;

  const fretboard = new window.InteractiveFretboard('interactive-fretboard-target', {
    rootNote: 'A',
    preset: 'mode_dorian',
    displayMode: 'intervals'
  });

  const rootSelect = document.getElementById('ctrl-root-select');
  const presetSelect = document.getElementById('ctrl-preset-select');
  const modeSelect = document.getElementById('ctrl-mode-select');
  const subtitleElem = document.getElementById('fretboard-subtitle');
  const lessonLinkBtn = document.getElementById('ctrl-lesson-link-btn');

  const PRESET_LESSON_MAP = {
    scale_major: { id: '3.1', title: 'Lekcja 3.1: Gama durowa' },
    mode_dorian: { id: '9.5', title: 'Lekcja 9.5: Tryb dorycki' },
    mode_phrygian: { id: '9.8', title: 'Lekcja 9.8: Tryb frygijski' },
    mode_lydian: { id: '9.7', title: 'Lekcja 9.7: Tryb lidyjski' },
    mode_mixolydian: { id: '9.6', title: 'Lekcja 9.6: Tryb miksolidyjski' },
    mode_aeolian: { id: '3.5', title: 'Lekcja 3.5: Skala molowa naturalna' },
    mode_locrian: { id: '9.9', title: 'Lekcja 9.9: Tryb lokrycki' },
    pentatonic_minor: { id: '8.1', title: 'Lekcja 8.1: Pentatonika molowa' },
    pentatonic_major: { id: '8.1', title: 'Lekcja 8.1: Pentatonika durowa' },
    blues_minor: { id: '8.1', title: 'Lekcja 8.1: Skala bluesowa' },
    blues_major: { id: '8.1', title: 'Lekcja 8.1: Skala bluesowa' },
    harmonic_minor: { id: '7.1', title: 'Lekcja 7.1: Harmonia molowa' },
    melodic_minor: { id: '7.1', title: 'Lekcja 7.1: Moll melodyczny' },
    phrygian_dominant: { id: '10.6', title: 'Lekcja 10.6: Frygijska dominanta' },
    whole_tone: { id: '2.7', title: 'Lekcja 2.7: Akord zwiększony i tryton' },
    diminished_hw: { id: '2.7', title: 'Lekcja 2.7: Akord zmniejszony' },
    triad_major: { id: '2.2', title: 'Lekcja 2.2: Trójdźwięk durowy' },
    triad_minor: { id: '2.2', title: 'Lekcja 2.2: Trójdźwięk molowy' },
    chord_dom7: { id: '2.8', title: 'Lekcja 2.8: Akordy septymowe' },
    chord_maj7: { id: '2.8', title: 'Lekcja 2.8: Akordy maj7' },
    chord_m7: { id: '2.8', title: 'Lekcja 2.8: Akordy m7' },
    chord_add9: { id: '2.9', title: 'Lekcja 2.9: Akordy add9' },
    chord_sus4: { id: '2.9', title: 'Lekcja 2.9: Akordy sus4' },
    chord_sus2: { id: '2.9', title: 'Lekcja 2.9: Akordy sus2' },
    chords_sixth: { id: '2.9', title: 'Lekcja 2.9: Akordy z sekstą' },
    chord_dim7: { id: '2.8', title: 'Lekcja 2.8: Akord dim7' }
  };

  function updateLessonLink() {
    if (!lessonLinkBtn || !presetSelect) return;
    const item = PRESET_LESSON_MAP[presetSelect.value] || { id: '3.1', title: 'Lekcja 3.1: Gama durowa' };
    lessonLinkBtn.href = `#lekcja-${item.id}`;
    lessonLinkBtn.setAttribute('data-lesson-id', item.id);
    const span = lessonLinkBtn.querySelector('span');
    if (span) span.textContent = item.title;
  }

  function updateSubtitle() {
    if (!subtitleElem || !window.FRETBOARD_PRESETS) return;
    const p = window.FRETBOARD_PRESETS[presetSelect.value];
    if (p) {
      subtitleElem.textContent = `${p.name}: ${p.subtitle}`;
    }
  }

  if (rootSelect) {
    rootSelect.addEventListener('change', (e) => {
      fretboard.setRootNote(e.target.value);
    });
  }

  if (presetSelect) {
    presetSelect.addEventListener('change', (e) => {
      fretboard.setPreset(e.target.value);
      updateSubtitle();
      updateLessonLink();
    });
    updateSubtitle();
    updateLessonLink();
  }

  if (modeSelect) {
    modeSelect.addEventListener('change', (e) => {
      fretboard.setDisplayMode(e.target.value);
    });
  }

  const playPresetBtn = document.getElementById('ctrl-play-preset-btn');
  if (playPresetBtn) {
    playPresetBtn.addEventListener('click', () => {
      if (window.GryfAudio) window.GryfAudio.init();
      fretboard.playPresetAudio();
      playPresetBtn.classList.add('is-playing');
      setTimeout(() => {
        playPresetBtn.classList.remove('is-playing');
      }, 1200);
    });
  }
}

function initPilotAudio() {
  const audioButtons = document.querySelectorAll('[data-audio-action]');
  audioButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-audio-action');
      if (!window.GryfAudio) return;
      window.GryfAudio.init();

      // Kliknięcie w aktualnie grający przycisk zatrzymuje dźwięk
      if (btn.classList.contains('is-playing')) {
        window.GryfAudio.stopAll();
        btn.classList.remove('is-playing');
        if (btn._pilotTimer) clearTimeout(btn._pilotTimer);
        return;
      }

      audioButtons.forEach(b => {
        b.classList.remove('is-playing');
        if (b._pilotTimer) clearTimeout(b._pilotTimer);
      });

      btn.classList.add('is-playing');

      let duration = 3200;
      if (action === 'pilot-dur') {
        duration = window.GryfAudio.playPilotDur() || 3200;
      } else if (action === 'pilot-moll') {
        duration = window.GryfAudio.playPilotMoll() || 3200;
      } else if (action === 'pilot-compare') {
        duration = window.GryfAudio.playPilotComparison() || 6000;
      }

      btn._pilotTimer = setTimeout(() => {
        btn.classList.remove('is-playing');
      }, duration);
    });
  });
}

function initSyllabusFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const moduleCards = document.querySelectorAll('.module-row');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const stage = btn.getAttribute('data-stage');

      moduleCards.forEach(card => {
        if (stage === 'all' || card.getAttribute('data-stage') === stage) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

function initDonationWidget() {
  const donateCards = document.querySelectorAll('.donate-card');
  const customInput = document.getElementById('custom-donate-amount');
  const donateFeedback = document.getElementById('donate-status-msg');
  const customSubmitBtn = document.getElementById('btn-custom-donate');

  donateCards.forEach(card => {
    const btn = card.querySelector('.donate-btn');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const amount = card.getAttribute('data-amount');
        const title = card.getAttribute('data-title');
        showDonationFeedback(amount, title);
      });
    }
  });

  if (customSubmitBtn && customInput) {
    customSubmitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = parseInt(customInput.value, 10);
      if (val && val > 0) {
        showDonationFeedback(val, 'Własne wsparcie');
      } else {
        alert('Wpisz poprawną kwotę (np. 15 zł).');
      }
    });
  }

  function showDonationFeedback(amount, title) {
    if (!donateFeedback) return;
    donateFeedback.style.display = 'block';
    donateFeedback.innerHTML = `
      <div class="well-header" style="margin-bottom: 8px;">
        <span class="well-caption">Dziękuję za chęć wsparcia!</span>
        <span class="module-number">${amount} zł</span>
      </div>
      <p style="margin-bottom: 8px; font-size: 0.95rem;">
        Wybrano opcję: <strong>${title}</strong>. W wersji produkcyjnej ten przycisk przekierowuje bezpośrednio do szybkiej wpłaty BLIK / BuyCoffee.to lub Ko-fi bez zakładania konta.
      </p>
      <p style="margin-bottom: 0; font-size: 0.85rem; color: var(--color-muted);">
        Numer BLIK do mikrowpłat lub link partnerski będzie zintegrowany z Twoim profilem BuyCoffee.
      </p>
    `;
    donateFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

