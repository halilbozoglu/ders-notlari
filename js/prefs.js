/* Görünüm tercihleri: tema, yazı boyutu, yazı tipi, satır genişliği.
   <head> içinde erken yüklenir; sayfa açılırken tema "flaşı" oluşmaz. */
(function () {
  const KEY = 'site-prefs-v2';
  const OLD_THEME_KEY = 'site-theme';
  const root = document.documentElement;
  const SIZE_MIN = 14;
  const SIZE_MAX = 22;

  function systemTheme() {
    try { return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'; } catch (e) { return 'dark'; }
  }

  const defaults = { theme: systemTheme(), size: 17, font: 'sans', width: 'normal' };
  let prefs = Object.assign({}, defaults);
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') prefs = Object.assign(prefs, saved);
    else {
      const old = localStorage.getItem(OLD_THEME_KEY);
      if (old === 'light' || old === 'dark') prefs.theme = old;
    }
  } catch (e) {}

  function sanitize(p) {
    if (!['dark', 'light', 'sepia'].includes(p.theme)) p.theme = 'dark';
    if (!['sans', 'serif'].includes(p.font)) p.font = 'sans';
    if (!['narrow', 'normal', 'wide'].includes(p.width)) p.width = 'normal';
    p.size = Math.min(SIZE_MAX, Math.max(SIZE_MIN, Number(p.size) || 17));
    return p;
  }

  function apply() {
    sanitize(prefs);
    root.setAttribute('data-theme', prefs.theme);
    root.setAttribute('data-font', prefs.font);
    root.setAttribute('data-width', prefs.width);
    root.style.setProperty('--reader-fs', `${prefs.size}px`);
  }
  apply();

  const listeners = [];
  function set(partial) {
    const prevTheme = prefs.theme;
    prefs = sanitize(Object.assign({}, prefs, partial));
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
      localStorage.setItem(OLD_THEME_KEY, prefs.theme === 'dark' ? 'dark' : 'light');
    } catch (e) {}
    apply();
    syncPanel();
    listeners.forEach((fn) => { try { fn(Object.assign({}, prefs), prevTheme !== prefs.theme); } catch (e) {} });
  }

  window.SitePrefs = {
    get: () => Object.assign({}, prefs),
    set,
    onChange: (fn) => listeners.push(fn)
  };

  // ---------- Panel UI ----------
  let panel = null;
  let openBtn = null;

  function buildPanel() {
    panel = document.createElement('div');
    panel.className = 'prefs-panel';
    panel.id = 'prefs-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Görünüm ayarları');
    panel.innerHTML = `
      <div class="prefs-head"><span>Görünüm</span><button class="prefs-close" type="button" aria-label="Kapat">✕</button></div>
      <div class="prefs-row">
        <span class="prefs-label">Tema</span>
        <div class="seg" data-key="theme">
          <button type="button" data-val="dark"><span class="swatch swatch-dark"></span>Gece</button>
          <button type="button" data-val="light"><span class="swatch swatch-light"></span>Gündüz</button>
          <button type="button" data-val="sepia"><span class="swatch swatch-sepia"></span>Sepya</button>
        </div>
      </div>
      <div class="prefs-row prefs-reader-only">
        <span class="prefs-label">Yazı boyutu</span>
        <div class="size-ctrl">
          <button type="button" data-size="-1" aria-label="Yazıyı küçült">A−</button>
          <output id="prefs-size-out">17 px</output>
          <button type="button" data-size="1" aria-label="Yazıyı büyüt">A+</button>
        </div>
      </div>
      <div class="prefs-row prefs-reader-only">
        <span class="prefs-label">Yazı tipi</span>
        <div class="seg" data-key="font">
          <button type="button" data-val="sans">Sans</button>
          <button type="button" data-val="serif" class="font-serif-sample">Serif</button>
        </div>
      </div>
      <div class="prefs-row prefs-reader-only">
        <span class="prefs-label">Satır genişliği</span>
        <div class="seg" data-key="width">
          <button type="button" data-val="narrow">Dar</button>
          <button type="button" data-val="normal">Normal</button>
          <button type="button" data-val="wide">Geniş</button>
        </div>
      </div>
      <div class="prefs-foot"><span>Tercihler bu cihazda saklanır</span><button type="button" class="prefs-reset">Varsayılana dön</button></div>
    `;
    document.body.appendChild(panel);

    panel.querySelectorAll('.seg').forEach((seg) => {
      seg.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-val]');
        if (!b) return;
        set({ [seg.dataset.key]: b.dataset.val });
      });
    });
    panel.querySelectorAll('[data-size]').forEach((b) => {
      b.addEventListener('click', () => set({ size: prefs.size + Number(b.dataset.size) }));
    });
    panel.querySelector('.prefs-close').addEventListener('click', () => toggle(false));
    panel.querySelector('.prefs-reset').addEventListener('click', () => set({ size: 17, font: 'sans', width: 'normal', theme: systemTheme() }));
    syncPanel();
  }

  function syncPanel() {
    if (!panel) return;
    panel.querySelectorAll('.seg').forEach((seg) => {
      const key = seg.dataset.key;
      seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.val === prefs[key])));
    });
    const out = panel.querySelector('#prefs-size-out');
    if (out) out.textContent = `${prefs.size} px`;
    const minus = panel.querySelector('[data-size="-1"]');
    const plus = panel.querySelector('[data-size="1"]');
    if (minus) minus.disabled = prefs.size <= SIZE_MIN;
    if (plus) plus.disabled = prefs.size >= SIZE_MAX;
  }

  function toggle(force) {
    if (!panel) return;
    const open = typeof force === 'boolean' ? force : !panel.classList.contains('open');
    if (open) {
      const header = document.querySelector('.vscode-header');
      const top = header ? header.getBoundingClientRect().bottom : 56;
      panel.style.top = `${Math.max(8, top + 8)}px`;
    }
    panel.classList.toggle('open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
  }

  function init() {
    buildPanel();
    openBtn = document.getElementById('open-prefs');
    if (openBtn) {
      openBtn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
    }
    document.addEventListener('click', (e) => {
      if (panel.classList.contains('open') && !panel.contains(e.target) && e.target !== openBtn) toggle(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggle(false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
