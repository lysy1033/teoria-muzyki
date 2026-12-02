// Silnik czytnika pełnego kursu Gryfologika
// Obsługa 127 jednostek edukacyjnych: 12 modułów głównych (0-11), 5 kursów pobocznych i 8 kompendiów/ściąg
// Spójna integracja z syntezą Web Audio API (GryfAudio), wektorami SVG, wyszukiwarką i profilem postępów (localStorage)
// Zgodność z Hallmark Gate 19: bez dywizów półpauzy i pauzy

const PROGRESS_STORAGE_KEY = 'gryfologika_completed_lessons';
const LAST_LESSON_KEY = 'gryfologika_last_lesson';

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReader);
  } else {
    initReader();
  }
}

function initReader() {
  const readerView = document.getElementById('course-reader-view');
  const mainView = document.getElementById('main-course-content');

  // Delegacja kliknięć w przyciski otwarcia modułów, lekcji i oznaczania postępu
  document.addEventListener('click', (e) => {
    // Kliknięcie w przycisk oznaczania ukończenia lekcji
    const completeBtn = e.target.closest('#lesson-complete-toggle-btn');
    if (completeBtn) {
      e.preventDefault();
      const lid = completeBtn.getAttribute('data-lesson-id');
      if (lid) {
        toggleLessonCompleted(lid);
      }
      return;
    }

    // Kliknięcie w przycisk lekcji
    const lessonBtn = e.target.closest('[data-lesson-id]');
    if (lessonBtn) {
      e.preventDefault();
      const lid = lessonBtn.getAttribute('data-lesson-id');
      if (lid) openLessonReader(lid);
      return;
    }

    // Kliknięcie w przycisk modułu
    const modBtn = e.target.closest('.open-module-btn') || e.target.closest('[data-module-id]');
    if (modBtn) {
      e.preventDefault();
      const modId = modBtn.getAttribute('data-module-id');
      if (modId) openModuleReader(modId);
      return;
    }
  });

  // Obsługa powrotu do spisu kursu
  const backBtn = document.getElementById('reader-back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModuleReader();
    });
  }

  // Klawiatura: strzałki lewo/prawo do nawigacji między lekcjami
  document.addEventListener('keydown', (e) => {
    if (e.target && e.target.matches && e.target.matches('input, textarea, select')) return;
    const rView = document.getElementById('course-reader-view');
    if (!rView || rView.style.display === 'none') return;

    if (e.key === 'ArrowRight') {
      const nextBtn = document.getElementById('reader-next-btn');
      if (nextBtn && nextBtn.style.display !== 'none') {
        nextBtn.click();
      }
    } else if (e.key === 'ArrowLeft') {
      const prevBtn = document.getElementById('reader-prev-btn');
      if (prevBtn && prevBtn.style.display !== 'none') {
        prevBtn.click();
      }
    }
  });

  // Inicjalizacja bocznego menu w czytniku i w drawerze
  initSideNavDrawers();

  // Inicjalizacja kafelka wznawiania na stronie głównej
  updateAllProgressUI();

  // Obsługa hasha w URL (np. #lekcja-1.1, #modul-01, #sciaga-Z1)
  handleInitialHash();
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('hashchange', handleInitialHash);
  }
}

function getCompletedLessons() {
  if (typeof localStorage === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (e) {
    return new Set();
  }
}

function setLessonCompleted(lessonId, isCompleted) {
  const set = getCompletedLessons();
  if (isCompleted) {
    set.add(lessonId);
  } else {
    set.delete(lessonId);
  }
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }
  updateAllProgressUI();
}

function toggleLessonCompleted(lessonId) {
  const set = getCompletedLessons();
  const next = !set.has(lessonId);
  setLessonCompleted(lessonId, next);
  return next;
}

function getProgressStats() {
  const completedSet = getCompletedLessons();
  const allLessons = getAllLessonsFlatList();
  const total = allLessons.length || 127;
  const completed = completedSet.size;
  const percent = Math.min(100, Math.round((completed / total) * 100));
  return { completed, total, percent, completedSet };
}

function updateAllProgressUI() {
  const stats = getProgressStats();

  // 1. Przycisk w czytniku
  const toggleBtn = document.getElementById('lesson-complete-toggle-btn');
  if (toggleBtn && window._currentReadingLessonId) {
    const isDone = stats.completedSet.has(window._currentReadingLessonId);
    toggleBtn.classList.toggle('is-completed', isDone);
    toggleBtn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
    const label = toggleBtn.querySelector('.complete-label');
    if (label) label.textContent = isDone ? 'Ukończono ✓' : 'Oznacz jako opanowane';
    const box = toggleBtn.querySelector('.complete-checkbox');
    if (box) box.textContent = isDone ? '✓' : '';
  }

  // 2. Widget postępu w panelach bocznych
  document.querySelectorAll('.reader-progress-count').forEach(el => {
    el.textContent = `${stats.completed} / ${stats.total} (${stats.percent}%)`;
  });
  document.querySelectorAll('.reader-progress-bar-fill').forEach(el => {
    el.style.width = `${stats.percent}%`;
  });

  // 3. Znaczniki ukończenia przy lekcjach w spisie
  document.querySelectorAll('.toc-sub-nav-btn').forEach(btn => {
    const lid = btn.getAttribute('data-lesson-id');
    const isDone = stats.completedSet.has(lid);
    btn.classList.toggle('is-completed', isDone);
    let checkIcon = btn.querySelector('.toc-check-icon');
    if (isDone) {
      if (!checkIcon) {
        checkIcon = document.createElement('span');
        checkIcon.className = 'toc-check-icon';
        checkIcon.textContent = '✓';
        checkIcon.setAttribute('aria-hidden', 'true');
        btn.appendChild(checkIcon);
      }
    } else {
      if (checkIcon) checkIcon.remove();
    }
  });

  // 4. Baner w sekcji hero na stronie głównej
  updateHeroResumeCard(stats);
}

function updateHeroResumeCard(stats) {
  const heroCard = document.getElementById('hero-user-progress');
  if (!heroCard) return;

  if (stats.completed === 0) {
    heroCard.style.display = 'none';
    return;
  }

  let lastLessonId = '0.1';
  if (typeof localStorage !== 'undefined') {
    try {
      lastLessonId = localStorage.getItem(LAST_LESSON_KEY) || '0.1';
    } catch (e) {}
  }

  const course = window.GRYF_COURSE;
  const lastLesson = course && course.lessons ? course.lessons[lastLessonId] : null;
  const lastTitle = lastLesson ? lastLesson.title : 'Wstęp do gryfu';

  heroCard.style.display = 'block';
  heroCard.innerHTML = `
    <div class="hero-progress-banner">
      <div class="hero-progress-info">
        <span class="hero-progress-tag">Twój profil nauki</span>
        <h3 class="hero-progress-title">Ukończono ${stats.completed} ze ${stats.total} lekcji (${stats.percent}%)</h3>
        <p class="hero-progress-text">Ostatnio przerabiany materiał: <strong>Lekcja ${lastLessonId}: ${lastTitle}</strong></p>
        <div class="hero-progress-bar-bg">
          <div class="hero-progress-bar-fill" style="width: ${stats.percent}%;"></div>
        </div>
      </div>
      <div class="hero-progress-action">
        <button type="button" class="btn-primary" data-lesson-id="${lastLessonId}">
          Wznów naukę (${lastLessonId})
        </button>
      </div>
    </div>
  `;
}

function handleInitialHash() {
  if (typeof window === 'undefined' || !window.location) return;
  const hash = window.location.hash ? window.location.hash.substring(1) : '';
  if (!hash) return;

  if (hash.startsWith('lekcja-')) {
    const lid = hash.replace('lekcja-', '');
    openLessonReader(lid, false);
  } else if (hash.startsWith('modul-')) {
    openModuleReader(hash, false);
  } else if (hash.startsWith('dodatek-') || hash.startsWith('sciaga-')) {
    const zid = hash.replace('dodatek-', '').replace('sciaga-', '');
    openLessonReader(zid, false);
  }
}

function getAllLessonsFlatList() {
  const course = window.GRYF_COURSE;
  if (!course || !course.manifest || !course.lessons) return [];

  const list = [];
  course.manifest.modules.forEach(m => {
    (m.lessons || []).forEach(l => {
      if (course.lessons[l.id]) {
        list.push({
          id: l.id,
          title: l.title,
          moduleId: m.id,
          moduleTitle: m.title
        });
      }
    });
  });
  return list;
}

function initSideNavDrawers() {
  renderCourseSidebarNav('reader-sidebar-nav', null);
  renderCourseSidebarNav('site-toc-drawer-nav', null);

  // Drawer w czytniku
  const readerTocBtn = document.getElementById('reader-toc-toggle-btn');
  const readerSidebar = document.getElementById('reader-sidebar');
  const readerBackdrop = document.getElementById('reader-sidebar-backdrop');
  const readerCloseBtn = document.getElementById('reader-sidebar-close-btn');

  function toggleReaderDrawer() {
    if (!readerSidebar) return;
    const isOpen = readerSidebar.classList.contains('drawer-open');
    if (isOpen) {
      readerSidebar.classList.remove('drawer-open');
      if (readerBackdrop) readerBackdrop.classList.remove('drawer-open');
      if (readerTocBtn) readerTocBtn.setAttribute('aria-expanded', 'false');
    } else {
      readerSidebar.classList.add('drawer-open');
      if (readerBackdrop) readerBackdrop.classList.add('drawer-open');
      if (readerTocBtn) readerTocBtn.setAttribute('aria-expanded', 'true');
    }
  }

  if (readerTocBtn) readerTocBtn.addEventListener('click', toggleReaderDrawer);
  if (readerCloseBtn) readerCloseBtn.addEventListener('click', () => {
    if (readerSidebar) readerSidebar.classList.remove('drawer-open');
    if (readerBackdrop) readerBackdrop.classList.remove('drawer-open');
    if (readerTocBtn) readerTocBtn.setAttribute('aria-expanded', 'false');
  });
  if (readerBackdrop) readerBackdrop.addEventListener('click', () => {
    if (readerSidebar) readerSidebar.classList.remove('drawer-open');
    if (readerBackdrop) readerBackdrop.classList.remove('drawer-open');
    if (readerTocBtn) readerTocBtn.setAttribute('aria-expanded', 'false');
  });

  // Drawer na stronie głównej
  const globalTocBtn = document.getElementById('global-toc-toggle-btn');
  const siteDrawer = document.getElementById('site-toc-drawer');
  const siteBackdrop = document.getElementById('site-toc-backdrop');
  const siteCloseBtn = document.getElementById('site-toc-drawer-close');

  function toggleSiteDrawer() {
    if (!siteDrawer) return;
    const isOpen = siteDrawer.classList.contains('drawer-open');
    if (isOpen) {
      siteDrawer.classList.remove('drawer-open');
      if (siteBackdrop) siteBackdrop.classList.remove('drawer-open');
      if (globalTocBtn) globalTocBtn.setAttribute('aria-expanded', 'false');
    } else {
      siteDrawer.classList.add('drawer-open');
      if (siteBackdrop) siteBackdrop.classList.add('drawer-open');
      if (globalTocBtn) globalTocBtn.setAttribute('aria-expanded', 'true');
    }
  }

  if (globalTocBtn) globalTocBtn.addEventListener('click', toggleSiteDrawer);
  if (siteCloseBtn) siteCloseBtn.addEventListener('click', () => {
    if (siteDrawer) siteDrawer.classList.remove('drawer-open');
    if (siteBackdrop) siteBackdrop.classList.remove('drawer-open');
    if (globalTocBtn) globalTocBtn.setAttribute('aria-expanded', 'false');
  });
  if (siteBackdrop) siteBackdrop.addEventListener('click', () => {
    if (siteDrawer) siteDrawer.classList.remove('drawer-open');
    if (siteBackdrop) siteBackdrop.classList.remove('drawer-open');
    if (globalTocBtn) globalTocBtn.setAttribute('aria-expanded', 'false');
  });

  // Escape zamyka panele
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (readerSidebar && readerSidebar.classList.contains('drawer-open')) {
        readerSidebar.classList.remove('drawer-open');
        if (readerBackdrop) readerBackdrop.classList.remove('drawer-open');
        return;
      }
      if (siteDrawer && siteDrawer.classList.contains('drawer-open')) {
        siteDrawer.classList.remove('drawer-open');
        if (siteBackdrop) siteBackdrop.classList.remove('drawer-open');
        return;
      }
      const rView = document.getElementById('course-reader-view');
      if (rView && rView.style.display !== 'none') {
        closeModuleReader();
      }
    }
  });
}

function formatLekcjeCount(count) {
  if (count === 1) return '1 lekcja';
  const rem100 = count % 100;
  const rem10 = count % 10;
  if (rem100 >= 11 && rem100 <= 14) return `${count} lekcji`;
  if (rem10 >= 2 && rem10 <= 4) return `${count} lekcje`;
  return `${count} lekcji`;
}

function renderCourseSidebarNav(targetElementId, activeLessonId) {
  const navEl = document.getElementById(targetElementId);
  const course = window.GRYF_COURSE;
  if (!navEl || !course || !course.manifest) return;

  const stats = getProgressStats();

  let html = `
    <div class="reader-progress-card">
      <div class="reader-progress-header">
        <span class="reader-progress-label">Twój postęp w kursie</span>
        <span class="reader-progress-count">${stats.completed} / ${stats.total} (${stats.percent}%)</span>
      </div>
      <div class="reader-progress-bar-bg">
        <div class="reader-progress-bar-fill" style="width: ${stats.percent}%;"></div>
      </div>
    </div>
    <div class="reader-search-box">
      <input type="search" id="${targetElementId}-search" class="reader-search-input" placeholder="Szukaj lekcji, pojęcia lub akordu..." aria-label="Szukaj w kursie" />
    </div>
    <div class="reader-toc-tree" id="${targetElementId}-tree">
  `;

  course.manifest.tracks.forEach(track => {
    html += `
      <div class="toc-stage-block">
        <div class="toc-stage-title-row">
          <span class="toc-stage-name">${track.title}</span>
        </div>
        <ul class="toc-modules-group">
    `;

    track.modules.forEach(modNum => {
      const mod = course.manifest.modules.find(m => m.num === modNum || m.id === modNum || m.id === `modul-${modNum}` || m.id === `kurs-${modNum.toLowerCase()}`);
      if (!mod) return;

      const hasActiveLesson = (mod.lessons || []).some(l => l.id === activeLessonId);

      html += `
        <li class="toc-module-entry ${hasActiveLesson ? 'is-active-entry' : ''}">
          <details class="toc-module-details" ${hasActiveLesson ? 'open' : ''}>
            <summary class="toc-module-nav-btn">
              <span class="toc-entry-number">${mod.num}</span>
              <div class="toc-entry-text">
                <span class="toc-entry-title">${mod.title}</span>
                <span class="toc-entry-duration">${formatLekcjeCount(mod.lessons ? mod.lessons.length : 0)}</span>
              </div>
            </summary>
            <ul class="toc-subsections-group">
              ${(mod.lessons || []).map(l => {
                const isActive = l.id === activeLessonId;
                const isDone = stats.completedSet.has(l.id);
                return `
                  <li>
                    <button type="button" class="toc-sub-nav-btn ${isActive ? 'is-active' : ''} ${isDone ? 'is-completed' : ''}" data-lesson-id="${l.id}">
                      <span class="toc-sub-num">${l.id}</span>
                      <span class="toc-sub-title">${l.title}</span>
                      ${isDone ? '<span class="toc-check-icon" aria-hidden="true">✓</span>' : ''}
                    </button>
                  </li>
                `;
              }).join('')}
            </ul>
          </details>
        </li>
      `;
    });

    html += `
        </ul>
      </div>
    `;
  });

  html += '</div>';
  navEl.innerHTML = html;

  // Obsługa wyszukiwarki na żywo
  const searchInput = document.getElementById(`${targetElementId}-search`);
  const treeContainer = document.getElementById(`${targetElementId}-tree`);
  if (searchInput && treeContainer) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const allSubBtns = treeContainer.querySelectorAll('.toc-sub-nav-btn');
      const allModules = treeContainer.querySelectorAll('.toc-module-details');

      if (!q) {
        allSubBtns.forEach(b => b.closest('li').style.display = 'block');
        return;
      }

      allModules.forEach(modDetails => {
        let hasMatchInMod = false;
        modDetails.querySelectorAll('.toc-sub-nav-btn').forEach(btn => {
          const text = btn.textContent.toLowerCase();
          const match = text.includes(q);
          btn.closest('li').style.display = match ? 'block' : 'none';
          if (match) hasMatchInMod = true;
        });
        if (hasMatchInMod) {
          modDetails.open = true;
          modDetails.closest('.toc-module-entry').style.display = 'block';
        } else {
          modDetails.closest('.toc-module-entry').style.display = 'none';
        }
      });
    });
  }
}

function openLessonReader(lessonId, updateHash = true) {
  const course = window.GRYF_COURSE;
  if (!course || !course.lessons) return;

  const lesson = course.lessons[lessonId];
  if (!lesson) {
    console.warn(`Nie znaleziono lekcji: ${lessonId}`);
    return;
  }

  // Treść lekcji ładuje się na żądanie (js/lekcje/*.js), metadane są w course-data.js
  if (!lesson.html) {
    const loaded = window.GRYF_LESSON_HTML && window.GRYF_LESSON_HTML[lessonId];
    if (loaded) {
      lesson.html = loaded;
    } else {
      const loadingTarget = document.getElementById('reader-content-target');
      if (loadingTarget) loadingTarget.innerHTML = '<p class="reader-prose-p">Wczytywanie lekcji…</p>';
      loadLessonContent(lesson, () => openLessonReader(lessonId, updateHash), () => {
        if (loadingTarget) loadingTarget.innerHTML = '<p class="reader-prose-p">Nie udało się wczytać lekcji. Sprawdź połączenie i odśwież stronę.</p>';
      });
      return;
    }
  }

  window._currentReadingLessonId = lessonId;
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(LAST_LESSON_KEY, lessonId);
    } catch (e) {}
  }

  const readerView = document.getElementById('course-reader-view');
  const mainView = document.getElementById('main-course-content');
  const contentTarget = document.getElementById('reader-content-target');
  const currentTitleTarget = document.getElementById('reader-current-module-title');
  const nextBtn = document.getElementById('reader-next-btn');
  const prevBtn = document.getElementById('reader-prev-btn');

  // Tytuł w nagłówku czytnika
  if (currentTitleTarget) {
    currentTitleTarget.textContent = `${lesson.id}: ${lesson.title}`;
  }

  // Obsługa pagerów (Poprzednia / Następna lekcja)
  const allLessons = getAllLessonsFlatList();
  const currentIndex = allLessons.findIndex(l => l.id === lessonId);

  if (prevBtn) {
    if (currentIndex > 0) {
      prevBtn.style.display = 'inline-flex';
      const prevL = allLessons[currentIndex - 1];
      prevBtn.onclick = () => openLessonReader(prevL.id);
      prevBtn.innerHTML = `
        <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M10.5 3.5L6 8l4.5 4.5L9.5 14l-6-6 6-6z" />
        </svg>
        <span>Poprzednia (${prevL.id})</span>
      `;
      prevBtn.title = `Poprzednia: ${prevL.id} ${prevL.title}`;
      prevBtn.setAttribute('aria-label', `Poprzednia lekcja: ${prevL.id} ${prevL.title}`);
    } else {
      prevBtn.style.display = 'none';
    }
  }

  if (nextBtn) {
    if (currentIndex < allLessons.length - 1 && currentIndex !== -1) {
      nextBtn.style.display = 'inline-flex';
      const nextL = allLessons[currentIndex + 1];
      nextBtn.onclick = () => openLessonReader(nextL.id);
      nextBtn.innerHTML = `
        <span>Następna (${nextL.id})</span>
        <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M5.5 3.5L10 8l-4.5 4.5L6.5 14l6-6-6-6z" />
        </svg>
      `;
      nextBtn.title = `Następna: ${nextL.id} ${nextL.title}`;
      nextBtn.setAttribute('aria-label', `Następna lekcja: ${nextL.id} ${nextL.title}`);
    } else {
      nextBtn.style.display = 'none';
    }
  }

  const stats = getProgressStats();
  const isCompleted = stats.completedSet.has(lessonId);

  // Budowa pełnego widoku lekcji
  let html = `
    <nav class="reader-breadcrumb" aria-label="Ścieżka lekcji">
      <span class="breadcrumb-item">${lesson.moduleTitle}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">Lekcja ${lesson.id}</span>
    </nav>

    <div class="reader-meta-bar">
      <span class="badge">Moduł ${lesson.module}</span>
      <span class="badge">${lesson.duration}</span>
      <span class="module-number">Lekcja ${lesson.id}</span>
      <button type="button" class="reader-print-btn" onclick="window.print()" title="Drukuj materiał lub zapisz jako PDF (format A4)">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 6 2 18 2 18 9"></polyline>
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
          <rect x="6" y="14" width="12" height="8"></rect>
        </svg>
        <span>Drukuj / PDF</span>
      </button>
      <button type="button" class="lesson-complete-toggle ${isCompleted ? 'is-completed' : ''}" id="lesson-complete-toggle-btn" aria-pressed="${isCompleted ? 'true' : 'false'}" data-lesson-id="${lesson.id}" title="Oznacz tę lekcję jako opanowaną w profilu nauki">
        <span class="complete-checkbox" aria-hidden="true">${isCompleted ? '✓' : ''}</span>
        <span class="complete-label">${isCompleted ? 'Ukończono ✓' : 'Oznacz jako opanowane'}</span>
      </button>
    </div>

    <h1 class="reader-main-headline">${lesson.title}</h1>

    ${lesson.requires && lesson.requires.length ? `
      <div class="reader-req-bar">
        <span class="reader-req-label">Wymaga znajomości:</span>
        <div class="reader-req-badges">
          ${lesson.requires.map(r => `
            <button type="button" class="reader-badge-link" data-lesson-id="${r}">Lekcja ${r}</button>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${lesson.introduces && lesson.introduces.length ? `
      <div class="reader-intro-bar">
        <span class="reader-req-label">Wprowadza pojęcia:</span>
        <div class="reader-intro-tags">
          ${lesson.introduces.map(t => `<span class="reader-intro-tag">${t}</span>`).join('')}
        </div>
      </div>
    ` : ''}

    <div class="reader-lesson-content">
      ${lesson.html}
    </div>

    <!-- Nawigacja dolna lekcji -->
    <nav class="reader-footer-pager" aria-label="Nawigacja między lekcjami">
      ${currentIndex > 0 ? `
        <button type="button" class="reader-pager-card prev" data-lesson-id="${allLessons[currentIndex - 1].id}">
          <span class="pager-card-dir">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M10.5 3.5L6 8l4.5 4.5L9.5 14l-6-6 6-6z" />
            </svg>
            Poprzednia lekcja
          </span>
          <span class="pager-card-title">${allLessons[currentIndex - 1].id} ${allLessons[currentIndex - 1].title}</span>
        </button>
      ` : '<div class="reader-pager-placeholder"></div>'}
      
      ${currentIndex < allLessons.length - 1 && currentIndex !== -1 ? `
        <button type="button" class="reader-pager-card next" data-lesson-id="${allLessons[currentIndex + 1].id}">
          <span class="pager-card-dir">
            Następna lekcja
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M5.5 3.5L10 8l-4.5 4.5L6.5 14l6-6-6-6z" />
            </svg>
          </span>
          <span class="pager-card-title">${allLessons[currentIndex + 1].id} ${allLessons[currentIndex + 1].title}</span>
        </button>
      ` : '<div class="reader-pager-placeholder"></div>'}
    </nav>

    <!-- Ramka wsparcia -->
    <div class="reader-donate-footer">
      <div>
        <h3 style="font-size: 1.15rem; margin-bottom: 4px;">Zrozumiałeś ten temat pod palcami?</h3>
        <p style="margin-bottom: 0; font-size: 0.92rem; color: var(--color-ink-2);">
          Gryfologika jest wolna od reklam i abonamentów. Jeśli ten materiał dał Ci moment olśnienia, postaw kostkę (5 zł).
        </p>
      </div>
      <a href="#wsparcie" class="btn-primary" style="padding: 10px 22px; font-size: 0.95rem;">Postaw kostkę (5 zł)</a>
    </div>
  `;

  contentTarget.innerHTML = html;

  // Inicjalizacja odtwarzaczy audio w lekcji
  initReaderAudio(contentTarget);

  // Aktualizacja aktywnej pozycji w bocznych menu
  renderCourseSidebarNav('reader-sidebar-nav', lessonId);
  renderCourseSidebarNav('site-toc-drawer-nav', lessonId);

  // Przełączenie widoku
  if (mainView) mainView.style.display = 'none';
  if (readerView) readerView.style.display = 'block';
  document.body.classList.add('reader-active');

  // Zamknięcie drawera bocznego na urządzeniach mobilnych
  const rSidebar = document.getElementById('reader-sidebar');
  const rBackdrop = document.getElementById('reader-sidebar-backdrop');
  if (rSidebar && typeof window !== 'undefined' && window.innerWidth < 1024) {
    rSidebar.classList.remove('drawer-open');
    if (rBackdrop) rBackdrop.classList.remove('drawer-open');
  }

  if (typeof window !== 'undefined' && window.scrollTo) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Następną lekcję wczytujemy z wyprzedzeniem, żeby przejście było natychmiastowe
  const nextLesson = allLessons[currentIndex + 1];
  if (nextLesson) setTimeout(() => prefetchLesson(nextLesson.id), 800);

  if (updateHash && typeof history !== 'undefined' && history.replaceState) {
    history.replaceState(null, '', `#lekcja-${lessonId}`);
  }
}

const LESSON_LOADS = {};

function loadLessonContent(lesson, onDone, onError) {
  if (!lesson || !lesson.file) {
    if (onError) onError();
    return;
  }
  if (LESSON_LOADS[lesson.id]) {
    LESSON_LOADS[lesson.id].push([onDone, onError]);
    return;
  }
  LESSON_LOADS[lesson.id] = [[onDone, onError]];
  const script = document.createElement('script');
  script.src = lesson.file;
  script.async = true;
  const finish = (ok) => {
    const callbacks = LESSON_LOADS[lesson.id] || [];
    delete LESSON_LOADS[lesson.id];
    const html = window.GRYF_LESSON_HTML && window.GRYF_LESSON_HTML[lesson.id];
    if (ok && html) {
      lesson.html = html;
      callbacks.forEach(cb => cb[0] && cb[0]());
    } else {
      script.remove();
      callbacks.forEach(cb => cb[1] && cb[1]());
    }
  };
  script.onload = () => finish(true);
  script.onerror = () => finish(false);
  document.head.appendChild(script);
}

function prefetchLesson(lessonId) {
  const course = window.GRYF_COURSE;
  const lesson = course && course.lessons ? course.lessons[lessonId] : null;
  if (lesson && !lesson.html && !(window.GRYF_LESSON_HTML && window.GRYF_LESSON_HTML[lessonId])) {
    loadLessonContent(lesson);
  }
}

function openModuleReader(moduleId, updateHash = true) {
  const course = window.GRYF_COURSE;
  if (!course || !course.manifest) return;

  const mod = course.manifest.modules.find(m => m.id === moduleId || m.num === moduleId.replace('modul-', ''));
  if (mod && mod.lessons && mod.lessons.length) {
    openLessonReader(mod.lessons[0].id, updateHash);
  }
}

function closeModuleReader() {
  const readerView = document.getElementById('course-reader-view');
  const mainView = document.getElementById('main-course-content');

  if (readerView) readerView.style.display = 'none';
  if (mainView) mainView.style.display = 'block';
  document.body.classList.remove('reader-active');

  if (typeof history !== 'undefined' && history.replaceState) {
    history.replaceState(null, '', '#hero');
  }
  if (typeof window !== 'undefined' && window.scrollTo) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  updateAllProgressUI();
}

// Baza dedykowanych schematów brzmieniowych gitary akustycznej dla lekcji
const AUDIO_RECIPES = {
  // MODUŁ 0: TRZY FILARY MUZYKI (Lekcja 0.1)
  // 1. Melodia: motyw "Panie Janie" zagrany czysto na strunach 2 i 1 w tempie 108 BPM
  'a-0-1-01-melodia': () => window.GryfAudio.playSequence([
    // Takt 1: C D E C
    { string: 2, fret: 1, delay: 0.00, duration: 0.50, velocity: 0.95 },
    { string: 2, fret: 3, delay: 0.55, duration: 0.50, velocity: 0.95 },
    { string: 1, fret: 0, delay: 1.10, duration: 0.50, velocity: 0.95 },
    { string: 2, fret: 1, delay: 1.65, duration: 0.50, velocity: 0.95 },
    // Takt 2: C D E C
    { string: 2, fret: 1, delay: 2.20, duration: 0.50, velocity: 0.95 },
    { string: 2, fret: 3, delay: 2.75, duration: 0.50, velocity: 0.95 },
    { string: 1, fret: 0, delay: 3.30, duration: 0.50, velocity: 0.95 },
    { string: 2, fret: 1, delay: 3.85, duration: 0.50, velocity: 0.95 },
    // Takt 3: E F G
    { string: 1, fret: 0, delay: 4.40, duration: 0.50, velocity: 0.95 },
    { string: 1, fret: 1, delay: 4.95, duration: 0.50, velocity: 0.95 },
    { string: 1, fret: 3, delay: 5.50, duration: 1.05, velocity: 0.98 },
    // Takt 4: E F G
    { string: 1, fret: 0, delay: 6.60, duration: 0.50, velocity: 0.95 },
    { string: 1, fret: 1, delay: 7.15, duration: 0.50, velocity: 0.95 },
    { string: 1, fret: 3, delay: 7.70, duration: 1.40, velocity: 0.98 }
  ]),
  'a-0-1-01a': () => AUDIO_RECIPES['a-0-1-01-melodia'](),

  // 2. Harmonia: akordy C-dur i G-dur grane równym biciem w tym samym tempie
  'a-0-1-01-harmonia': () => window.GryfAudio.playSequence([
    // Takt 1: C-dur na raz i trzy
    { chord: 'C_dur', delay: 0.00, duration: 1.05, velocity: 0.92 },
    { chord: 'C_dur', delay: 1.10, duration: 1.05, velocity: 0.88 },
    // Takt 2: C-dur
    { chord: 'C_dur', delay: 2.20, duration: 1.05, velocity: 0.92 },
    { chord: 'C_dur', delay: 3.30, duration: 1.05, velocity: 0.88 },
    // Takt 3: C-dur do G-dur
    { chord: 'C_dur', delay: 4.40, duration: 1.05, velocity: 0.92 },
    { chord: 'G_dur', delay: 5.50, duration: 1.05, velocity: 0.94 },
    // Takt 4: C-dur wybrzmiewający
    { chord: 'C_dur', delay: 6.60, duration: 1.05, velocity: 0.92 },
    { chord: 'C_dur', delay: 7.70, duration: 2.20, velocity: 0.96 }
  ]),
  'a-0-1-01b': () => AUDIO_RECIPES['a-0-1-01-harmonia'](),

  // 3. Rytm: perkusyjny puls 4/4 (pukanie dłonią w pudło + stłumiony chuck na strunach)
  'a-0-1-01-rytm': () => window.GryfAudio.playSequence([
    // Takt 1: tap / chuck / tap / chuck
    { percussion: 'tap', delay: 0.00, velocity: 0.95 },
    { percussion: 'chuck', delay: 0.55, velocity: 0.86 },
    { percussion: 'tap', delay: 1.10, velocity: 0.90 },
    { percussion: 'chuck', delay: 1.65, velocity: 0.88 },
    // Takt 2
    { percussion: 'tap', delay: 2.20, velocity: 0.95 },
    { percussion: 'chuck', delay: 2.75, velocity: 0.86 },
    { percussion: 'tap', delay: 3.30, velocity: 0.90 },
    { percussion: 'chuck', delay: 3.85, velocity: 0.88 },
    // Takt 3
    { percussion: 'tap', delay: 4.40, velocity: 0.95 },
    { percussion: 'chuck', delay: 4.95, velocity: 0.86 },
    { percussion: 'tap', delay: 5.50, velocity: 0.90 },
    { percussion: 'chuck', delay: 6.05, velocity: 0.88 },
    // Takt 4
    { percussion: 'tap', delay: 6.60, velocity: 0.95 },
    { percussion: 'chuck', delay: 7.15, velocity: 0.86 },
    { percussion: 'tap', delay: 7.70, velocity: 0.90 },
    { percussion: 'chuck', delay: 8.25, velocity: 0.92 }
  ]),
  'a-0-1-01c': () => AUDIO_RECIPES['a-0-1-01-rytm'](),

  // 4. Wszystko razem: melodia + akordy + perkusyjny puls w pełnej harmonii
  'a-0-1-01': () => window.GryfAudio.playSequence([
    // Takt 1
    { chord: 'C_dur', delay: 0.00, duration: 1.05, velocity: 0.76 },
    { percussion: 'tap', delay: 0.00, velocity: 0.75 },
    { string: 2, fret: 1, delay: 0.00, duration: 0.50, velocity: 0.95 },
    { percussion: 'chuck', delay: 0.55, velocity: 0.65 },
    { string: 2, fret: 3, delay: 0.55, duration: 0.50, velocity: 0.95 },
    { chord: 'C_dur', delay: 1.10, duration: 1.05, velocity: 0.72 },
    { percussion: 'tap', delay: 1.10, velocity: 0.70 },
    { string: 1, fret: 0, delay: 1.10, duration: 0.50, velocity: 0.95 },
    { percussion: 'chuck', delay: 1.65, velocity: 0.65 },
    { string: 2, fret: 1, delay: 1.65, duration: 0.50, velocity: 0.95 },

    // Takt 2
    { chord: 'C_dur', delay: 2.20, duration: 1.05, velocity: 0.76 },
    { percussion: 'tap', delay: 2.20, velocity: 0.75 },
    { string: 2, fret: 1, delay: 2.20, duration: 0.50, velocity: 0.95 },
    { percussion: 'chuck', delay: 2.75, velocity: 0.65 },
    { string: 2, fret: 3, delay: 2.75, duration: 0.50, velocity: 0.95 },
    { chord: 'C_dur', delay: 3.30, duration: 1.05, velocity: 0.72 },
    { percussion: 'tap', delay: 3.30, velocity: 0.70 },
    { string: 1, fret: 0, delay: 3.30, duration: 0.50, velocity: 0.95 },
    { percussion: 'chuck', delay: 3.85, velocity: 0.65 },
    { string: 2, fret: 1, delay: 3.85, duration: 0.50, velocity: 0.95 },

    // Takt 3
    { chord: 'C_dur', delay: 4.40, duration: 1.05, velocity: 0.76 },
    { percussion: 'tap', delay: 4.40, velocity: 0.75 },
    { string: 1, fret: 0, delay: 4.40, duration: 0.50, velocity: 0.95 },
    { percussion: 'chuck', delay: 4.95, velocity: 0.65 },
    { string: 1, fret: 1, delay: 4.95, duration: 0.50, velocity: 0.95 },
    { chord: 'G_dur', delay: 5.50, duration: 1.05, velocity: 0.78 },
    { percussion: 'tap', delay: 5.50, velocity: 0.70 },
    { string: 1, fret: 3, delay: 5.50, duration: 1.05, velocity: 0.98 },
    { percussion: 'chuck', delay: 6.05, velocity: 0.65 },

    // Takt 4
    { chord: 'C_dur', delay: 6.60, duration: 1.05, velocity: 0.76 },
    { percussion: 'tap', delay: 6.60, velocity: 0.75 },
    { string: 1, fret: 0, delay: 6.60, duration: 0.50, velocity: 0.95 },
    { percussion: 'chuck', delay: 7.15, velocity: 0.65 },
    { string: 1, fret: 1, delay: 7.15, duration: 0.50, velocity: 0.95 },
    { chord: 'C_dur', delay: 7.70, duration: 2.20, velocity: 0.82 },
    { percussion: 'tap', delay: 7.70, velocity: 0.70 },
    { string: 1, fret: 3, delay: 7.70, duration: 1.40, velocity: 0.98 },
    { percussion: 'chuck', delay: 8.25, velocity: 0.65 }
  ]),
  'a-0-1-01-razem': () => AUDIO_RECIPES['a-0-1-01'](),
  'a-0-1-01d': () => AUDIO_RECIPES['a-0-1-01'](),
  'a-0-2-01': () => window.GryfAudio.playSequence([
    { string: 6, fret: 0, delay: 0.0, duration: 0.7 },
    { string: 5, fret: 0, delay: 0.7, duration: 0.7 },
    { string: 4, fret: 0, delay: 1.4, duration: 0.7 },
    { string: 3, fret: 0, delay: 2.1, duration: 0.7 },
    { string: 2, fret: 0, delay: 2.8, duration: 0.7 },
    { string: 1, fret: 0, delay: 3.5, duration: 1.2 }
  ]),

  // MODUŁ 1: DŹWIĘK I NAZWY
  'a-1-1-01': () => window.GryfAudio.playSequence([
    { string: 6, fret: 0, delay: 0.0, duration: 2.0 },
    { string: 1, fret: 0, delay: 2.0, duration: 2.0 }
  ]),
  'a-1-1-02': () => window.GryfAudio.playSequence([
    { string: 1, fret: 5, delay: 0.0, duration: 2.8 }
  ]),
  'a-1-2-01': () => window.GryfAudio.playSequence([
    { string: 5, fret: 0, delay: 0.0, duration: 1.5 },
    { string: 5, fret: 12, delay: 1.5, duration: 1.5 },
    { string: 1, fret: 5, delay: 3.0, duration: 2.2 }
  ]),
  'a-1-3-01': () => window.GryfAudio.playSequence([
    { string: 6, fret: 0, delay: 0.0, duration: 0.45 },
    { string: 6, fret: 1, delay: 0.45, duration: 0.45 },
    { string: 6, fret: 0, delay: 0.90, duration: 0.40 },
    { string: 6, fret: 1, delay: 1.30, duration: 0.40 },
    { string: 6, fret: 0, delay: 1.70, duration: 0.35 },
    { string: 6, fret: 1, delay: 2.05, duration: 0.85 }
  ]),
  'a-1-3-02': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 0.6 },
    { string: 5, fret: 5, delay: 0.6, duration: 0.6 },
    { string: 5, fret: 7, delay: 1.2, duration: 0.6 },
    { string: 5, fret: 3, delay: 1.8, duration: 0.8 }
  ]),
  'a-1-4-01': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 0.8 },
    { string: 5, fret: 4, delay: 0.8, duration: 0.8 },
    { string: 5, fret: 5, delay: 1.6, duration: 1.2 }
  ]),
  'a-1-5-01': () => window.GryfAudio.playSequence([
    { string: 5, fret: 1, delay: 0.0, duration: 1.4 },
    { string: 5, fret: 2, delay: 1.4, duration: 1.6 }
  ]),
  'a-1-6-01': () => window.GryfAudio.playSequence([
    { string: 6, fret: 0, delay: 0.0, duration: 0.4 },
    { string: 6, fret: 1, delay: 0.4, duration: 0.4 },
    { string: 6, fret: 3, delay: 0.8, duration: 0.4 },
    { string: 6, fret: 5, delay: 1.2, duration: 0.4 },
    { string: 6, fret: 7, delay: 1.6, duration: 0.4 },
    { string: 6, fret: 8, delay: 2.0, duration: 0.4 },
    { string: 6, fret: 10, delay: 2.4, duration: 0.4 },
    { string: 6, fret: 12, delay: 2.8, duration: 1.0 }
  ]),
  'a-1-6-02': () => window.GryfAudio.playSequence([
    { string: 5, fret: 0, delay: 0.0, duration: 0.4 },
    { string: 5, fret: 2, delay: 0.4, duration: 0.4 },
    { string: 5, fret: 3, delay: 0.8, duration: 0.4 },
    { string: 5, fret: 5, delay: 1.2, duration: 0.4 },
    { string: 5, fret: 7, delay: 1.6, duration: 0.4 },
    { string: 5, fret: 8, delay: 2.0, duration: 0.4 },
    { string: 5, fret: 10, delay: 2.4, duration: 0.4 },
    { string: 5, fret: 12, delay: 2.8, duration: 1.0 }
  ]),

  // MODUŁ 3: INTERWAŁY
  'a-3-1-01': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 1.4 },
    { string: 5, fret: 3, delay: 1.4, duration: 1.8 }
  ]),
  'a-3-2-01': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 0.8 },
    { string: 5, fret: 4, delay: 0.8, duration: 1.0 },
    { string: 5, fret: 3, delay: 2.0, duration: 0.8 },
    { string: 5, fret: 5, delay: 2.8, duration: 1.2 }
  ]),
  'a-3-2-02': () => window.GryfAudio.playSequence([
    { string: 5, fret: 0, delay: 0.0, duration: 1.0 },
    { string: 5, fret: 3, delay: 1.0, duration: 1.2 },
    { string: 5, fret: 3, delay: 2.4, duration: 1.0 },
    { string: 4, fret: 2, delay: 3.4, duration: 1.6 }
  ]),
  'a-3-2-03': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 1.2 },
    { string: 4, fret: 3, delay: 1.2, duration: 1.8 }
  ]),
  'a-3-2-04': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 1.0 },
    { string: 4, fret: 4, delay: 1.0, duration: 1.4 },
    { string: 5, fret: 3, delay: 2.6, duration: 1.0 },
    { string: 4, fret: 5, delay: 3.6, duration: 1.8 }
  ]),
  'a-3-2-05': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 1.0 },
    { string: 3, fret: 1, delay: 1.0, duration: 1.4 },
    { string: 5, fret: 3, delay: 2.6, duration: 1.0 },
    { string: 3, fret: 2, delay: 3.6, duration: 1.8 }
  ]),
  'a-3-2-06': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 1.0 },
    { string: 3, fret: 3, delay: 1.0, duration: 1.4 },
    { string: 5, fret: 3, delay: 2.6, duration: 1.0 },
    { string: 3, fret: 4, delay: 3.6, duration: 1.8 }
  ]),
  'a-3-2-07': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 1.2 },
    { string: 2, fret: 1, delay: 1.2, duration: 2.0 }
  ]),

  // MODUŁ 4: GAMY I TONACJA
  'a-4-1-01': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 0.4 },
    { string: 4, fret: 0, delay: 0.4, duration: 0.4 },
    { string: 4, fret: 2, delay: 0.8, duration: 0.4 },
    { string: 4, fret: 3, delay: 1.2, duration: 0.4 },
    { string: 3, fret: 0, delay: 1.6, duration: 0.4 },
    { string: 3, fret: 2, delay: 2.0, duration: 0.4 },
    { string: 2, fret: 0, delay: 2.4, duration: 0.4 },
    { string: 2, fret: 1, delay: 2.8, duration: 0.9 }
  ]),
  'a-4-2-01': () => window.GryfAudio.playSequence([
    { string: 6, fret: 8, delay: 0.0, duration: 0.4 },
    { string: 5, fret: 5, delay: 0.4, duration: 0.4 },
    { string: 5, fret: 7, delay: 0.8, duration: 0.4 },
    { string: 5, fret: 8, delay: 1.2, duration: 0.4 },
    { string: 4, fret: 5, delay: 1.6, duration: 0.4 },
    { string: 4, fret: 7, delay: 2.0, duration: 0.4 },
    { string: 3, fret: 4, delay: 2.4, duration: 0.4 },
    { string: 3, fret: 5, delay: 2.8, duration: 0.9 }
  ]),
  'a-4-3-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.4 },
    { chord: 'Dm', delay: 1.4, duration: 1.4 },
    { chord: 'Em', delay: 2.8, duration: 1.4 },
    { chord: 'F', delay: 4.2, duration: 1.4 },
    { chord: 'G', delay: 5.6, duration: 1.4 },
    { chord: 'Am', delay: 7.0, duration: 1.4 },
    { chord: 'C', delay: 8.4, duration: 2.2 }
  ]),
  'a-4-4-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.4 },
    { chord: 'G', delay: 1.4, duration: 1.4 },
    { chord: 'D', delay: 2.8, duration: 1.4 },
    { chord: 'A', delay: 4.2, duration: 1.4 },
    { chord: 'E', delay: 5.6, duration: 2.2 }
  ]),
  'a-4-5-01': () => window.GryfAudio.playSequence([
    { string: 5, fret: 0, delay: 0.0, duration: 0.4 },
    { string: 5, fret: 2, delay: 0.4, duration: 0.4 },
    { string: 5, fret: 3, delay: 0.8, duration: 0.4 },
    { string: 4, fret: 0, delay: 1.2, duration: 0.4 },
    { string: 4, fret: 2, delay: 1.6, duration: 0.4 },
    { string: 4, fret: 3, delay: 2.0, duration: 0.4 },
    { string: 3, fret: 0, delay: 2.4, duration: 0.4 },
    { string: 3, fret: 2, delay: 2.8, duration: 0.9 }
  ]),
  'a-4-7-01': () => window.GryfAudio.playSequence([
    { string: 6, fret: 5, delay: 0.0, duration: 0.4 },
    { string: 6, fret: 8, delay: 0.4, duration: 0.4 },
    { string: 5, fret: 5, delay: 0.8, duration: 0.4 },
    { string: 5, fret: 7, delay: 1.2, duration: 0.4 },
    { string: 4, fret: 5, delay: 1.6, duration: 0.4 },
    { string: 4, fret: 7, delay: 2.0, duration: 0.9 }
  ]),
  'a-4-7-02': () => window.GryfAudio.playSequence([
    { string: 5, fret: 3, delay: 0.0, duration: 0.4 },
    { string: 5, fret: 5, delay: 0.4, duration: 0.4 },
    { string: 4, fret: 2, delay: 0.8, duration: 0.4 },
    { string: 4, fret: 5, delay: 1.2, duration: 0.4 },
    { string: 3, fret: 2, delay: 1.6, duration: 0.4 },
    { string: 3, fret: 5, delay: 2.0, duration: 0.9 }
  ]),
  'a-4-8-01': () => window.GryfAudio.playSequence([
    { string: 6, fret: 5, delay: 0.0, duration: 0.4 },
    { string: 6, fret: 8, delay: 0.4, duration: 0.4 },
    { string: 5, fret: 5, delay: 0.8, duration: 0.4 },
    { string: 5, fret: 6, delay: 1.2, duration: 0.5 },
    { string: 5, fret: 7, delay: 1.7, duration: 0.4 },
    { string: 4, fret: 5, delay: 2.1, duration: 0.4 },
    { string: 4, fret: 7, delay: 2.5, duration: 0.9 }
  ]),

  // MODUŁ 5: AKORDY
  'a-5-1-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.8 },
    { chord: 'Cm', delay: 1.8, duration: 2.2 }
  ]),
  'a-5-2-01': () => window.GryfAudio.playSequence([
    { chord: 'B_dim', delay: 0.0, duration: 2.0 },
    { chord: 'C_aug', delay: 2.0, duration: 2.2 }
  ]),
  'a-5-3-01': () => window.GryfAudio.playSequence([
    { chord: 'E', delay: 0.0, duration: 1.3 },
    { chord: 'A', delay: 1.3, duration: 1.3 },
    { chord: 'D', delay: 2.6, duration: 1.3 },
    { chord: 'G', delay: 3.9, duration: 1.3 },
    { chord: 'C', delay: 5.2, duration: 2.0 }
  ]),
  'a-5-4-01': () => window.GryfAudio.playSequence([
    { chord: 'F', delay: 0.0, duration: 1.8 },
    { chord: 'B', delay: 1.8, duration: 2.2 }
  ]),
  'a-5-5-01': () => window.GryfAudio.playSequence([
    { chord: 'D', delay: 0.0, duration: 1.5 },
    { chord: 'D/F#', delay: 1.5, duration: 1.5 },
    { chord: 'G', delay: 3.0, duration: 2.2 }
  ]),
  'a-5-7-01': () => window.GryfAudio.playSequence([
    { chord: 'Cmaj7', delay: 0.0, duration: 1.6 },
    { chord: 'G7', delay: 1.6, duration: 1.6 },
    { chord: 'Am7', delay: 3.2, duration: 2.2 }
  ]),
  'a-5-8-01': () => window.GryfAudio.playSequence([
    { chord: 'D', delay: 0.0, duration: 1.2 },
    { chord: 'Dsus2', delay: 1.2, duration: 1.2 },
    { chord: 'D', delay: 2.4, duration: 1.2 },
    { chord: 'Dsus4', delay: 3.6, duration: 1.4 },
    { chord: 'D', delay: 5.0, duration: 2.2 }
  ]),
  'a-5-9-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.8 },
    { chord: 'Cadd9', delay: 1.8, duration: 2.4 }
  ]),

  // MODUŁ 6: HARMONIA FUNKCYJNA
  'a-6-1-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.2 },
    { chord: 'Dm', delay: 1.2, duration: 1.2 },
    { chord: 'Em', delay: 2.4, duration: 1.2 },
    { chord: 'F', delay: 3.6, duration: 1.2 },
    { chord: 'G', delay: 4.8, duration: 1.2 },
    { chord: 'Am', delay: 6.0, duration: 1.2 },
    { chord: 'C', delay: 7.2, duration: 2.0 }
  ]),
  'a-6-4-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.6 },
    { chord: 'F', delay: 1.6, duration: 1.6 },
    { chord: 'G', delay: 3.2, duration: 1.6 },
    { chord: 'C', delay: 4.8, duration: 2.5 }
  ]),
  'a-6-5-01': () => window.GryfAudio.playSequence([
    { chord: 'F', delay: 0.0, duration: 1.8 },
    { chord: 'C', delay: 1.8, duration: 2.5 }
  ]),
  'a-6-6-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.4 },
    { chord: 'G', delay: 1.4, duration: 1.4 },
    { chord: 'Am', delay: 2.8, duration: 1.4 },
    { chord: 'F', delay: 4.2, duration: 2.2 }
  ]),
  'a-6-7-01': () => window.GryfAudio.playSequence([
    { chord: 'Dm7', delay: 0.0, duration: 1.6 },
    { chord: 'G7', delay: 1.6, duration: 1.6 },
    { chord: 'Cmaj7', delay: 3.2, duration: 2.5 }
  ]),
  'a-6-8-01': () => window.GryfAudio.playSequence([
    { chord: 'Am', delay: 0.0, duration: 1.5 },
    { chord: 'Dm', delay: 1.5, duration: 1.5 },
    { chord: 'E7', delay: 3.0, duration: 1.8 },
    { chord: 'Am', delay: 4.8, duration: 2.4 }
  ]),
  'a-6-9-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.5 },
    { chord: 'E7', delay: 1.5, duration: 1.8 },
    { chord: 'Am', delay: 3.3, duration: 1.8 },
    { chord: 'G', delay: 5.1, duration: 2.2 }
  ]),
  'a-6-10-01': () => window.GryfAudio.playSequence([
    { chord: 'Am', delay: 0.0, duration: 1.5 },
    { chord: 'Am/G', delay: 1.5, duration: 1.5 },
    { chord: 'D/F#', delay: 3.0, duration: 1.5 },
    { chord: 'F', delay: 4.5, duration: 2.2 }
  ]),
  'a-6-11-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.4 },
    { chord: 'G', delay: 1.4, duration: 1.4 },
    { chord: 'A7', delay: 2.8, duration: 1.6 },
    { chord: 'D', delay: 4.4, duration: 1.8 },
    { chord: 'A', delay: 6.2, duration: 2.2 }
  ]),
  'a-6-12-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.4 },
    { chord: 'F', delay: 1.4, duration: 1.4 },
    { chord: 'Fm', delay: 2.8, duration: 1.8 },
    { chord: 'C', delay: 4.6, duration: 2.5 }
  ]),
  'a-6-13-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.4 },
    { chord: 'Ab_dur', delay: 1.4, duration: 1.6 },
    { chord: 'Bb_dur', delay: 3.0, duration: 1.6 },
    { chord: 'C', delay: 4.6, duration: 2.4 }
  ]),

  // MODUŁ 8: TRYBY MODALNE
  'a-8-1-01': () => window.GryfAudio.playSequence([
    { chord: 'Dm7', delay: 0.0, duration: 1.5 },
    { chord: 'G', delay: 1.5, duration: 1.5 },
    { chord: 'Dm7', delay: 3.0, duration: 1.5 },
    { chord: 'G', delay: 4.5, duration: 2.2 }
  ]),
  'a-8-5-01': () => window.GryfAudio.playSequence([
    { chord: 'Dm', delay: 0.0, duration: 1.6 },
    { chord: 'G', delay: 1.6, duration: 1.6 },
    { chord: 'Dm', delay: 3.2, duration: 1.6 },
    { chord: 'G', delay: 4.8, duration: 2.2 }
  ]),
  'a-8-6-01': () => window.GryfAudio.playSequence([
    { chord: 'G', delay: 0.0, duration: 1.4 },
    { chord: 'F', delay: 1.4, duration: 1.4 },
    { chord: 'C', delay: 2.8, duration: 1.4 },
    { chord: 'G', delay: 4.2, duration: 2.2 }
  ]),
  'a-8-7-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.8 },
    { chord: 'D', delay: 1.8, duration: 1.8 },
    { chord: 'C', delay: 3.6, duration: 2.4 }
  ]),
  'a-8-8-01': () => window.GryfAudio.playSequence([
    { chord: 'Em', delay: 0.0, duration: 1.6 },
    { chord: 'F', delay: 1.6, duration: 1.6 },
    { chord: 'Em', delay: 3.2, duration: 2.2 }
  ]),
  'a-8-9-01': () => window.GryfAudio.playSequence([
    { chord: 'Am', delay: 0.0, duration: 1.4 },
    { chord: 'F', delay: 1.4, duration: 1.4 },
    { chord: 'G', delay: 2.8, duration: 1.4 },
    { chord: 'Am', delay: 4.2, duration: 2.2 }
  ]),

  // MODUŁ 9: HARMONIA MODALNA
  'a-9-1-01': () => window.GryfAudio.playSequence([
    { chord: 'Dm', delay: 0.0, duration: 1.6 },
    { chord: 'G', delay: 1.6, duration: 1.6 },
    { chord: 'Dm', delay: 3.2, duration: 2.4 }
  ]),
  'a-9-4-01': () => window.GryfAudio.playSequence([
    { chord: 'Dm', delay: 0.0, duration: 1.5 },
    { chord: 'Em', delay: 1.5, duration: 1.5 },
    { chord: 'Dm', delay: 3.0, duration: 2.2 }
  ]),
  'a-9-5-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.5 },
    { chord: 'Fm', delay: 1.5, duration: 1.8 },
    { chord: 'C', delay: 3.3, duration: 2.4 }
  ]),

  // MODUŁ 10: SONGWRITING & PATENTY
  'a-10-10-01': () => window.GryfAudio.playPatentDemo('patent-drone'),
  'a-10-11-01': () => window.GryfAudio.playPatentDemo('patent-sus-hook'),
  'a-10-12-01': () => window.GryfAudio.playPatentDemo('patent-triads'),
  'a-10-13-01': () => window.GryfAudio.playSequence([
    { chord: 'Cadd9', delay: 0.0, duration: 1.8 },
    { chord: 'Em7', delay: 1.8, duration: 1.8 },
    { chord: 'Cadd9', delay: 3.6, duration: 2.5 }
  ]),
  'a-10-14-01': () => window.GryfAudio.playPatentDemo('patent-cliche'),
  'a-10-15-01': () => window.GryfAudio.playSequence([
    { chord: 'Am', delay: 0.0, duration: 1.4 },
    { chord: 'G', delay: 1.4, duration: 1.4 },
    { chord: 'F', delay: 2.8, duration: 1.4 },
    { chord: 'E7', delay: 4.2, duration: 2.5 }
  ]),
  'a-10-16-01': () => window.GryfAudio.playPatentDemo('patent-minor-iv'),
  'a-10-17-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.4 },
    { chord: 'A7', delay: 1.4, duration: 1.6 },
    { chord: 'Dm', delay: 3.0, duration: 1.6 },
    { chord: 'G7', delay: 4.6, duration: 2.2 }
  ]),
  'a-10-18-01': () => window.GryfAudio.playSequence([
    { chord: 'C', delay: 0.0, duration: 1.4 },
    { chord: 'C#dim7', delay: 1.4, duration: 1.6 },
    { chord: 'Dm7', delay: 3.0, duration: 1.6 },
    { chord: 'G7', delay: 4.6, duration: 2.2 }
  ]),
  'a-10-19-01': () => window.GryfAudio.playPatentDemo('patent-pedal'),
  'a-10-20-01': () => window.GryfAudio.playSequence([
    { chord: 'G', delay: 0.0, duration: 1.4 },
    { chord: 'F', delay: 1.4, duration: 1.4 },
    { chord: 'C', delay: 2.8, duration: 1.4 },
    { chord: 'G', delay: 4.2, duration: 2.2 }
  ]),
  'a-10-21-01': () => window.GryfAudio.playPatentDemo('patent-dorian-six')
};

function initReaderAudio(container) {
  const buttons = container.querySelectorAll('.reader-audio-play-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const audioId = btn.getAttribute('data-audio-id') || '';
      const cueType = btn.getAttribute('data-cue') || 'sample';
      const card = btn.closest('.reader-audio-card');
      const captionText = card ? card.querySelector('.reader-audio-caption')?.textContent || '' : '';
      const capLower = captionText.toLowerCase();

      if (!window.GryfAudio) return;
      window.GryfAudio.init();

      const playSvg = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5L4 2.5z"/></svg>';
      const stopSvg = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="1"/></svg>';

      // Jeśli aktualnie gra, zatrzymaj
      if (btn.classList.contains('is-playing')) {
        window.GryfAudio.stopAll();
        btn.classList.remove('is-playing');
        const icon = btn.querySelector('.audio-btn-icon');
        if (icon) icon.innerHTML = playSvg;
        const label = btn.querySelector('.audio-btn-label');
        if (label) label.textContent = 'Posłuchaj przykładu';
        if (btn._audioTimer) clearTimeout(btn._audioTimer);
        return;
      }

      // Zresetuj inne przyciski
      buttons.forEach(b => {
        b.classList.remove('is-playing');
        const ic = b.querySelector('.audio-btn-icon');
        if (ic) ic.innerHTML = playSvg;
        const lb = b.querySelector('.audio-btn-label');
        if (lb) lb.textContent = 'Posłuchaj przykładu';
        if (b._audioTimer) clearTimeout(b._audioTimer);
      });

      // Wyzwolenie dedykowanej sekwencji Web Audio
      let durationMs = 3200;

      if (AUDIO_RECIPES[audioId]) {
        durationMs = AUDIO_RECIPES[audioId]();
      } else if (capLower.includes('beatles') || capLower.includes('minor iv') || capLower.includes('molowy iv')) {
        durationMs = AUDIO_RECIPES['a-6-12-01']();
      } else if (capLower.includes('wonderwall') || capLower.includes('kotwic') || capLower.includes('dron')) {
        durationMs = AUDIO_RECIPES['a-10-10-01']();
      } else if (capLower.includes('andaluzyjsk') || capLower.includes('hiszpańsk')) {
        durationMs = AUDIO_RECIPES['a-10-15-01']();
      } else if (capLower.includes('ii-v-i') || capLower.includes('jazz')) {
        durationMs = AUDIO_RECIPES['a-6-7-01']();
      } else if (capLower.includes('kadencj') || capLower.includes('t-s-d') || capLower.includes('i-iv-v')) {
        durationMs = AUDIO_RECIPES['a-6-4-01']();
      } else if (capLower.includes('4 akord') || capLower.includes('cztery akordy') || capLower.includes('pop')) {
        durationMs = AUDIO_RECIPES['a-6-6-01']();
      } else if (capLower.includes('doryck')) {
        durationMs = AUDIO_RECIPES['a-8-1-01']();
      } else if (capLower.includes('miksolidyjsk')) {
        durationMs = AUDIO_RECIPES['a-8-6-01']();
      } else if (capLower.includes('frygijsk')) {
        durationMs = AUDIO_RECIPES['a-8-8-01']();
      } else if (capLower.includes('lidyjsk')) {
        durationMs = AUDIO_RECIPES['a-8-7-01']();
      } else if (capLower.includes('eolsk')) {
        durationMs = AUDIO_RECIPES['a-8-9-01']();
      } else if (capLower.includes('sus')) {
        durationMs = AUDIO_RECIPES['a-5-8-01']();
      } else if (capLower.includes('opadając') || capLower.includes('cliche') || capLower.includes('linia bas')) {
        durationMs = AUDIO_RECIPES['a-6-10-01']();
      } else if (capLower.includes('zmniejszon') || capLower.includes('dim')) {
        durationMs = AUDIO_RECIPES['a-10-18-01']();
      } else if (capLower.includes('wtrącon') || capLower.includes('secondary')) {
        durationMs = AUDIO_RECIPES['a-6-9-01']();
      } else if (capLower.includes('pedal') || capLower.includes('peda')) {
        durationMs = AUDIO_RECIPES['a-10-19-01']();
      } else if (capLower.includes('pentatonik')) {
        durationMs = AUDIO_RECIPES['a-4-7-01']();
      } else if (capLower.includes('blues')) {
        durationMs = AUDIO_RECIPES['a-4-8-01']();
      } else if (capLower.includes('gama') || capLower.includes('skal')) {
        durationMs = AUDIO_RECIPES['a-4-1-01']();
      } else if (capLower.includes('tercj') || capLower.includes('interwał')) {
        durationMs = AUDIO_RECIPES['a-3-2-02']();
      } else if (cueType === 'major-minor' || capLower.includes('moll') && capLower.includes('dur')) {
        durationMs = AUDIO_RECIPES['a-5-1-01']();
      } else {
        const ch = capLower.includes('moll') || capLower.includes('am') ? 'Am' : 'C';
        window.GryfAudio.playChord(ch, { duration: 3.0 });
        durationMs = 3000;
      }

      btn.classList.add('is-playing');
      const icon = btn.querySelector('.audio-btn-icon');
      if (icon) icon.innerHTML = stopSvg;
      const label = btn.querySelector('.audio-btn-label');
      if (label) label.textContent = 'Odtwarzanie...';

      btn._audioTimer = setTimeout(() => {
        btn.classList.remove('is-playing');
        if (icon) icon.innerHTML = playSvg;
        if (label) label.textContent = 'Posłuchaj przykładu';
      }, durationMs);
    });
  });
}

if (typeof window !== 'undefined') {
  window.openLessonReader = openLessonReader;
  window.openModuleReader = openModuleReader;
  window.closeModuleReader = closeModuleReader;
  window.toggleLessonCompleted = toggleLessonCompleted;
  window.setLessonCompleted = setLessonCompleted;
  window.getCompletedLessons = getCompletedLessons;
}
