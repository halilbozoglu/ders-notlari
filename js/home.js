(function () {
  const grid = document.getElementById('course-grid');
  const searchInput = document.getElementById('course-search');
  const countEl = document.getElementById('course-count');
  const statsEl = document.getElementById('hero-stats');
  const wavesEl = document.getElementById('hero-waves');

  const courses = Array.isArray(window.COURSES_DATA) ? window.COURSES_DATA : [];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  // Üç fazlı sinüs dalgaları (R-S-T, 120° faz farkı) — hero arka planı
  if (wavesEl) {
    const W = 2400;
    const H = 120;
    const period = 240;
    const amp = 30;
    const mid = H / 2;
    const mk = (phase) => {
      let d = '';
      for (let x = 0; x <= W; x += 6) {
        const y = mid - amp * Math.sin((2 * Math.PI * x) / period + phase);
        d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`;
      }
      return d;
    };
    wavesEl.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
      <path class="w1" d="${mk(0)}"/>
      <path class="w2" d="${mk((2 * Math.PI) / 3)}"/>
      <path class="w3" d="${mk((4 * Math.PI) / 3)}"/>
    </svg>`;
  }

  // İstatistikler
  if (statsEl) {
    const totalCh = courses.reduce((s, c) => s + (Number(c.chapters) || 0), 0);
    const totalFig = courses.reduce((s, c) => s + (Number(c.figures) || 0), 0);
    statsEl.innerHTML = [
      [courses.length, 'aktif ders'],
      [totalCh, 'bölüm'],
      [totalFig, 'şekil & grafik']
    ].map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join('');
  }

  function readPos(id) {
    try {
      const p = JSON.parse(localStorage.getItem(`read-pos:${id}`) || 'null');
      return p && p.id ? p : null;
    } catch (e) { return null; }
  }

  function render(query) {
    if (!grid) return;
    const q = (query || '').trim().toLocaleLowerCase('tr-TR');
    const filtered = courses.filter((c) => {
      if (!q) return true;
      const hay = `${c.code} ${c.title} ${c.summary} ${(c.tags || []).join(' ')}`.toLocaleLowerCase('tr-TR');
      return hay.includes(q);
    });

    if (countEl) {
      countEl.textContent = q ? `${filtered.length} sonuç` : `${filtered.length} aktif ders`;
    }

    grid.innerHTML = '';

    filtered.forEach((c) => {
      const idx = courses.indexOf(c);
      const card = document.createElement('a');
      card.className = 'course-card';
      card.style.setProperty('--c', `var(--phase-${(idx % 3) + 1})`);

      const pos = readPos(c.id);
      card.href = pos ? `${c.url}#${encodeURIComponent(pos.id)}` : c.url;

      const tagsHtml = (c.tags || []).map((t) => `<span class="course-tag">${esc(t)}</span>`).join('');
      const progressHtml = pos
        ? `<div class="course-progress">
             <div class="course-progress-row"><span class="where">📍 ${esc(pos.title || 'Son okunan bölüm')}</span><span class="pct">%${Number(pos.pct) || 0}</span></div>
             <div class="progress-track"><span style="width:${Math.min(100, Math.max(2, Number(pos.pct) || 0))}%"></span></div>
           </div>`
        : '';

      card.innerHTML = `
        <div class="course-card-top">
          <span class="course-icon">${esc(c.icon || '📘')}</span>
          <span class="course-code">${esc(c.code)}</span>
        </div>
        <h2 class="course-title">${esc(c.title)}</h2>
        <p class="course-summary">${esc(c.summary)}</p>
        <div class="course-tags">${tagsHtml}</div>
        ${progressHtml}
        <div class="course-meta">
          <span>📚 ${esc(c.chapters)} bölüm</span>
          <span>🖼️ ${esc(c.figures)} şekil</span>
          <span class="course-cta">${pos ? 'Devam et →' : 'Okumaya başla →'}</span>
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
        <h2 class="course-title">Yeni dersler yolda</h2>
        <p class="course-summary">Diğer derslerin konu anlatımlı notları hazırlandıkça buraya yeni kartlar olarak eklenecek.</p>
        <div class="course-meta"><span>Hazırlık aşamasında</span></div>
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
    document.addEventListener('keydown', (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInput) {
        searchInput.value = '';
        render('');
        searchInput.blur();
      }
    });
  }

  // Geri tuşuyla dönüldüğünde ilerleme bilgisini tazele
  window.addEventListener('pageshow', (e) => { if (e.persisted) render(searchInput ? searchInput.value : ''); });
})();
