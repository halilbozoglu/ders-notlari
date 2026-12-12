(function () {
  const THEME_KEY = 'site-theme';
  const root = document.documentElement;
  const themeBtn = document.getElementById('toggle-theme');
  const grid = document.getElementById('course-grid');
  const searchInput = document.getElementById('course-search');
  const countEl = document.getElementById('course-count');

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    if (themeBtn) {
      themeBtn.textContent = next === 'dark' ? '☀️ Açık Tema' : '🌙 Koyu Tema';
    }
  }

  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem(THEME_KEY) || 'dark'; } catch (e) {}
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  const courses = Array.isArray(window.COURSES_DATA) ? window.COURSES_DATA : [];

  function render(query) {
    if (!grid) return;
    const q = (query || '').trim().toLowerCase();
    const filtered = courses.filter((c) => {
      if (!q) return true;
      const hay = `${c.code} ${c.title} ${c.summary} ${(c.tags || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} aktif ders`;
    }

    grid.innerHTML = '';

    filtered.forEach((c) => {
      const card = document.createElement('a');
      card.className = 'course-card';
      card.href = c.url;

      const tagsHtml = (c.tags || [])
        .map((t) => `<span class="course-tag">${t}</span>`)
        .join('');

      card.innerHTML = `
        <div class="course-card-top">
          <span class="course-icon">${c.icon || '📘'}</span>
          <span class="course-code">${c.code}</span>
        </div>
        <h2 class="course-title">${c.title}</h2>
        <p class="course-summary">${c.summary}</p>
        <div class="course-tags">${tagsHtml}</div>
        <div class="course-meta">
          <span>📚 ${c.chapters} Bölüm</span>
          <span>🖼️ ${c.figures} Şekil &amp; Grafik</span>
          <span class="course-cta">Notta Aç →</span>
        </div>
      `;
      grid.appendChild(card);
    });

    if (!q) {
      const upcoming = document.createElement('div');
      upcoming.className = 'course-card course-card-upcoming';
      upcoming.innerHTML = `
        <div class="course-card-top">
          <span class="course-icon">➕</span>
          <span class="course-code">YAKINDA</span>
        </div>
        <h2 class="course-title">Yeni Dersler Eklenecek</h2>
        <p class="course-summary">Diğer mühendislik derslerinin konu anlatımlı notları hazırlandıkça bu ekrana yeni ders kartları olarak eklenecektir.</p>
        <div class="course-meta">
          <span>Hazırlık Aşamasında</span>
        </div>
      `;
      grid.appendChild(upcoming);
    } else if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = `"${query}" aramasıyla eşleşen bir ders bulunamadı.`;
      grid.appendChild(empty);
    }
  }

  render('');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => render(e.target.value));
  }
})();
