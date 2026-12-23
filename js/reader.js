(function () {
  const THEME_KEY = 'site-theme';
  const rawScript = document.getElementById('md-source');
  let mdText = (rawScript ? rawScript.textContent : '').replace(/<\\\/script/gi, '</script');

  // 1. Protect code blocks, inline code and Markdown images before math extraction
  const codeBlocks = [];
  mdText = mdText.replace(/```[\s\S]*?```/g, (m) => {
    const idx = codeBlocks.length;
    codeBlocks.push(m);
    return `@@CODE_BLOCK_${idx}@@`;
  });

  const inlineCodes = [];
  mdText = mdText.replace(/`[^`\n]+`/g, (m) => {
    const idx = inlineCodes.length;
    inlineCodes.push(m);
    return `@@INLINE_CODE_${idx}@@`;
  });

  const imgTokens = [];
  mdText = mdText.replace(/!\[[^\]]*\]\([^)\n]+\)/g, (m) => {
    const idx = imgTokens.length;
    imgTokens.push(m);
    return `@@IMG_TOKEN_${idx}@@`;
  });

  // 2. Extract $$...$$ and $...$ math
  const mathBlocks = [];
  mdText = mdText.replace(/^([ \t]*>[ \t]*)\$\$([^\n]+?)\$\$/gm, (_, quotePrefix, expr) => {
    const idx = mathBlocks.length;
    mathBlocks.push(expr.trim());
    return `${quotePrefix}@@MATH_BLOCK_${idx}@@`;
  });
  mdText = mdText.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) => {
    const idx = mathBlocks.length;
    mathBlocks.push(expr.trim());
    return `\n\n@@MATH_BLOCK_${idx}@@\n\n`;
  });

  const mathInlines = [];
  mdText = mdText.replace(/(^|[^\\])\$([^\$\n]+?)\$/g, (full, prefix, expr) => {
    const idx = mathInlines.length;
    mathInlines.push(expr.trim());
    return `${prefix}@@MATH_INLINE_${idx}@@`;
  });

  // Restore protected tokens before marked.parse
  mdText = mdText.replace(/@@IMG_TOKEN_(\d+)@@/g, (_, i) => imgTokens[Number(i)]);
  mdText = mdText.replace(/@@INLINE_CODE_(\d+)@@/g, (_, i) => inlineCodes[Number(i)]);
  mdText = mdText.replace(/@@CODE_BLOCK_(\d+)@@/g, (_, i) => codeBlocks[Number(i)]);

  // 3. Parse Markdown
  marked.setOptions({ gfm: true, breaks: false });
  let html = marked.parse(mdText);

  // 4. Restore math via KaTeX
  html = html.replace(/(?:<p>)?@@MATH_BLOCK_(\d+)@@(?:<\/p>)?/g, (_, i) => {
    const tex = mathBlocks[Number(i)];
    try {
      return `<div class="katex-block">${katex.renderToString(tex, { displayMode: true, throwOnError: false })}</div>`;
    } catch (e) {
      return `<div class="katex-block"><code>${tex}</code></div>`;
    }
  });

  html = html.replace(/@@MATH_INLINE_(\d+)@@/g, (_, i) => {
    const tex = mathInlines[Number(i)];
    try {
      return katex.renderToString(tex, { displayMode: false, throwOnError: false });
    } catch (e) {
      return `<code>${tex}</code>`;
    }
  });

  const container = document.getElementById('content');
  container.innerHTML = html;

  // 5. Convert GitHub Alerts
  const alertMeta = {
    NOTE: { cls: 'note', icon: 'ℹ️', label: 'Not' },
    TIP: { cls: 'tip', icon: '💡', label: 'İpucu' },
    IMPORTANT: { cls: 'important', icon: '📌', label: 'Önemli' },
    WARNING: { cls: 'warning', icon: '⚠️', label: 'Uyarı' },
    CAUTION: { cls: 'caution', icon: '🛑', label: 'Dikkat' },
    EXTRA: { cls: 'extra', icon: '✈️', label: 'Telegram Arşivi Ek İçeriği (LMS Dışı)' }
  };

  container.querySelectorAll('blockquote').forEach((bq) => {
    const firstP = bq.querySelector('p');
    if (!firstP) return;
    const match = firstP.innerHTML.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION|EXTRA)\]\s*(?:<br\s*\/?>)?\s*/i);
    if (!match) return;
    const type = match[1].toUpperCase();
    const meta = alertMeta[type];
    firstP.innerHTML = firstP.innerHTML.replace(match[0], '');
    if (!firstP.innerHTML.trim()) firstP.remove();

    const wrapper = document.createElement('div');
    wrapper.className = `markdown-alert markdown-alert-${meta.cls}`;
    wrapper.innerHTML = `<div class="markdown-alert-title"><span>${meta.icon}</span><span>${meta.label}</span></div><div class="markdown-alert-body"></div>`;
    const body = wrapper.querySelector('.markdown-alert-body');
    while (bq.firstChild) body.appendChild(bq.firstChild);
    bq.replaceWith(wrapper);
  });

  // 6. Wrap standalone images in figure cards + enable lazy loading
  container.querySelectorAll('img').forEach((im) => {
    im.setAttribute('loading', 'lazy');
  });

  container.querySelectorAll('p').forEach((p) => {
    const imgs = p.querySelectorAll('img');
    if (imgs.length === 1 && p.textContent.trim() === '') {
      const img = imgs[0];
      const fig = document.createElement('figure');
      fig.className = 'figure-box';
      const clone = img.cloneNode(true);
      clone.setAttribute('loading', 'lazy');
      fig.appendChild(clone);
      if (img.alt) {
        const cap = document.createElement('figcaption');
        cap.className = 'figure-caption';
        cap.textContent = img.alt;
        fig.appendChild(cap);
      }
      p.replaceWith(fig);
    }
  });

  // 6.5 Wrap tables in scrollable container for mobile
  container.querySelectorAll('table').forEach((tbl) => {
    if (tbl.parentElement && tbl.parentElement.classList.contains('table-wrap')) return;
    const firstRow = tbl.querySelector('tr');
    const colCount = firstRow ? firstRow.querySelectorAll('th, td').length : 0;
    if (colCount > 0) tbl.dataset.cols = String(colCount);
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    tbl.parentNode.insertBefore(wrap, tbl);
    wrap.appendChild(tbl);
    const hint = document.createElement('div');
    hint.className = 'scroll-hint';
    hint.textContent = '↔ Tabloyu yatay kaydırabilirsiniz';
    wrap.insertAdjacentElement('afterend', hint);
  });

  // 6.6 Keep any wide inline KaTeX formula scrollable so it never widens mobile viewport
  function constrainWideInlineMath() {
    const maxW = Math.max(container.clientWidth - 24, 240);
    container.querySelectorAll('.katex').forEach((el) => {
      if (el.closest('.katex-block') || el.closest('table')) return;
      el.classList.remove('katex-inline-scroll');
      if (window.innerWidth <= 768 && el.scrollWidth > maxW) {
        el.classList.add('katex-inline-scroll');
      }
    });
  }
  constrainWideInlineMath();
  window.addEventListener('resize', constrainWideInlineMath);

  // 6.7 Render major topic divider banners from <!-- TOPIC_DIVIDER: num | icon | title | subtitle -->
  function extractTopicDivider(node) {
    if (!node) return null;
    const raw = node.nodeType === 8
      ? node.nodeValue
      : (node.nodeType === 1 && node.tagName === 'P' && node.childNodes.length === 1 && node.firstChild.nodeType === 8 ? node.firstChild.nodeValue : null);
    if (!raw) return null;
    const m = raw.match(/^\s*TOPIC_DIVIDER:\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*(.+?)\s*$/);
    return m ? { num: m[1], icon: m[2], title: m[3], subtitle: m[4] } : null;
  }

  Array.from(container.childNodes).forEach((node) => {
    const info = extractTopicDivider(node);
    if (!info) return;
    const div = document.createElement('div');
    div.className = `topic-divider topic-divider-${info.num}`;
    div.setAttribute('role', 'separator');
    div.setAttribute('aria-label', `Ana Konu ${info.num}: ${info.title}`);

    const kicker = document.createElement('div');
    kicker.className = 'topic-divider-kicker';
    const iconSpan = document.createElement('span');
    iconSpan.className = 'topic-divider-icon';
    iconSpan.textContent = info.icon;
    const kickerText = document.createElement('span');
    kickerText.textContent = `ANA KONU ${info.num} • YENİ ÜNİTE GEÇİŞİ`;
    kicker.appendChild(iconSpan);
    kicker.appendChild(kickerText);

    const titleEl = document.createElement('div');
    titleEl.className = 'topic-divider-title';
    titleEl.textContent = info.title;

    const subEl = document.createElement('div');
    subEl.className = 'topic-divider-sub';
    subEl.textContent = info.subtitle;

    div.appendChild(kicker);
    div.appendChild(titleEl);
    div.appendChild(subEl);
    node.replaceWith(div);
  });

  // 6.8 Wrap LMS_EXTRA_START .. LMS_EXTRA_END regions with clear start/end frames
  function extractLmsMarker(node) {
    if (!node) return null;
    if (node.nodeType === 8) {
      const m = node.nodeValue.match(/^\s*LMS_EXTRA_(START|END):\s*(.+?)\s*$/);
      return m ? { type: m[1], label: m[2] } : null;
    }
    if (node.nodeType === 1 && node.tagName === 'P' && node.childNodes.length === 1 && node.firstChild.nodeType === 8) {
      const m = node.firstChild.nodeValue.match(/^\s*LMS_EXTRA_(START|END):\s*(.+?)\s*$/);
      return m ? { type: m[1], label: m[2] } : null;
    }
    return null;
  }

  const rootNodes = Array.from(container.childNodes);
  for (let i = 0; i < rootNodes.length; i++) {
    const startInfo = extractLmsMarker(rootNodes[i]);
    if (!startInfo || startInfo.type !== 'START') continue;

    let endIdx = -1;
    let endInfo = null;
    for (let j = i + 1; j < rootNodes.length; j++) {
      const candidate = extractLmsMarker(rootNodes[j]);
      if (candidate && candidate.type === 'END') {
        endIdx = j;
        endInfo = candidate;
        break;
      }
    }
    if (endIdx === -1) continue;

    const section = document.createElement('section');
    section.className = 'lms-extra-region';

    const startBanner = document.createElement('div');
    startBanner.className = 'lms-extra-boundary lms-extra-start';
    const startArrow = document.createElement('span');
    startArrow.className = 'lms-extra-arrow';
    startArrow.textContent = '▼';
    const startText = document.createElement('span');
    startText.textContent = `📚 LMS Dışı • Telegram Arşivi Başlangıcı — ${startInfo.label}`;
    startBanner.appendChild(startArrow);
    startBanner.appendChild(startText);

    const bodyWrap = document.createElement('div');
    bodyWrap.className = 'lms-extra-content';
    for (let k = i + 1; k < endIdx; k++) {
      bodyWrap.appendChild(rootNodes[k]);
    }

    const endBanner = document.createElement('div');
    endBanner.className = 'lms-extra-boundary lms-extra-end';
    const endArrow = document.createElement('span');
    endArrow.className = 'lms-extra-arrow';
    endArrow.textContent = '▲';
    const endText = document.createElement('span');
    endText.textContent = `✅ LMS Dışı • Telegram Arşivi Bitişi — ${endInfo.label}`;
    endBanner.appendChild(endArrow);
    endBanner.appendChild(endText);

    section.appendChild(startBanner);
    section.appendChild(bodyWrap);
    section.appendChild(endBanner);

    container.insertBefore(section, rootNodes[i]);
    rootNodes[i].remove();
    rootNodes[endIdx].remove();
    i = endIdx;
  }

  // 7. Assign heading IDs and build TOC sidebar
  const usedIds = new Set();
  function getCleanHeadingText(el) {
    const clone = el.cloneNode(true);
    clone.querySelectorAll('.katex-mathml').forEach((n) => n.remove());
    return clone.textContent.replace(/\s+/g, ' ').trim();
  }

  function slugify(text) {
    let s = text.replace(/İ/g, 'i').toLowerCase().trim()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .replace(/\s+/g, '-');
    if (!s) s = 'bolum';
    let unique = s;
    let n = 2;
    while (usedIds.has(unique)) {
      unique = `${s}-${n++}`;
    }
    usedIds.add(unique);
    return unique;
  }

  const tocList = document.getElementById('toc-list');
  const headings = container.querySelectorAll('h1, h2, h3');
  headings.forEach((h) => {
    const cleanText = getCleanHeadingText(h);
    if (!h.id) h.id = slugify(cleanText);
    if (h.tagName === 'H2' || h.tagName === 'H3') {
      if (cleanText.includes('İçindekiler')) return;
      const li = document.createElement('li');
      li.className = `toc-item toc-level-${h.tagName === 'H2' ? 2 : 3}`;
      const a = document.createElement('a');
      a.href = `#${h.id}`;
      a.textContent = cleanText;
      li.appendChild(a);
      tocList.appendChild(li);
    }
    if (h.tagName === 'H2') {
      const chMatch = cleanText.match(/^(Bölüm\s+\d+)\s*:\s*(.+)$/i);
      if (chMatch) {
        h.classList.add('chapter-banner');
        h.textContent = '';
        const kicker = document.createElement('span');
        kicker.className = 'chapter-kicker';
        kicker.textContent = chMatch[1].toUpperCase();
        const titleSpan = document.createElement('span');
        titleSpan.className = 'chapter-heading-text';
        titleSpan.textContent = chMatch[2];
        h.appendChild(kicker);
        h.appendChild(titleSpan);
        if (h.previousElementSibling && h.previousElementSibling.tagName === 'HR') {
          h.previousElementSibling.classList.add('chapter-hr-hidden');
        }
      }
    }
  });

  // 8. Prepare Mermaid diagrams
  const mermaidBlocks = [];
  container.querySelectorAll('pre > code.language-mermaid').forEach((codeEl) => {
    const pre = codeEl.parentElement;
    const src = codeEl.textContent;
    const wrapper = document.createElement('div');
    wrapper.className = 'mermaid-wrapper';
    const mPre = document.createElement('pre');
    mPre.className = 'mermaid';
    mPre.textContent = src;
    mPre.dataset.source = src;
    wrapper.appendChild(mPre);
    pre.replaceWith(wrapper);
    const hint = document.createElement('div');
    hint.className = 'scroll-hint';
    hint.textContent = '↔ Diyagramı yatay kaydırabilirsiniz';
    wrapper.insertAdjacentElement('afterend', hint);
    mermaidBlocks.push(mPre);
  });

  function syncScrollHints() {
    container.querySelectorAll('.table-wrap').forEach((wrap) => {
      const hint = wrap.nextElementSibling;
      if (hint && hint.classList.contains('scroll-hint')) {
        hint.classList.toggle('visible', wrap.scrollWidth > wrap.clientWidth + 4);
      }
    });
  }

  function syncMermaidSizing() {
    const isNarrow = window.innerWidth <= 768;
    mermaidBlocks.forEach((el) => {
      const wrapper = el.closest('.mermaid-wrapper');
      const svg = el.querySelector('svg');
      if (!wrapper || !svg) return;
      const vbW = Number(svg.dataset.vbWidth) || 0;
      const hint = wrapper.nextElementSibling;
      const hasHint = hint && hint.classList.contains('scroll-hint');
      if (isNarrow && vbW > 0) {
        const targetW = Math.min(vbW, Math.max(Math.round(vbW * 0.82), Math.min(vbW, 680)));
        if (targetW > wrapper.clientWidth - 16) {
          svg.style.width = `${targetW}px`;
          svg.style.minWidth = `${targetW}px`;
          svg.style.maxWidth = 'none';
          svg.style.height = 'auto';
          wrapper.classList.add('is-scrollable');
          if (hasHint) hint.classList.add('visible');
        } else {
          svg.style.width = '100%';
          svg.style.minWidth = '';
          svg.style.maxWidth = '100%';
          svg.style.height = 'auto';
          wrapper.classList.remove('is-scrollable');
          if (hasHint) hint.classList.remove('visible');
        }
      } else {
        svg.style.width = '100%';
        svg.style.minWidth = '';
        svg.style.maxWidth = vbW > 0 ? `${Math.max(vbW, 320)}px` : '100%';
        svg.style.height = 'auto';
        wrapper.classList.remove('is-scrollable');
        if (hasHint) hint.classList.remove('visible');
      }
    });
  }

  async function renderMermaid(theme) {
    if (!window.mermaid || mermaidBlocks.length === 0) return;
    mermaidBlocks.forEach((el) => {
      el.removeAttribute('data-processed');
      el.textContent = el.dataset.source;
    });
    const isDark = theme === 'dark';
    const isSepia = theme === 'sepia';
    const lightVars = isSepia
      ? {
          background: '#f9f2e3',
          primaryColor: '#fbf6ea',
          primaryBorderColor: '#9c5320',
          primaryTextColor: '#2a1e10',
          secondaryColor: '#f3ead7',
          secondaryBorderColor: '#b8a27e',
          secondaryTextColor: '#40321f',
          tertiaryColor: '#efe4cc',
          tertiaryBorderColor: '#c9b38a',
          tertiaryTextColor: '#40321f',
          lineColor: '#7b6750',
          textColor: '#2a1e10',
          mainBkg: '#fbf6ea',
          nodeBorder: '#9c5320',
          clusterBkg: '#f3ead7',
          clusterBorder: '#ddd0b2',
          edgeLabelBackground: '#f9f2e3',
          fontFamily: 'Inter, Segoe UI, sans-serif'
        }
      : null;
    window.mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      securityLevel: 'loose',
      flowchart: {
        curve: 'basis',
        padding: 14
      },
      themeVariables: isDark
        ? {
            background: '#181b21',
            primaryColor: '#21252d',
            primaryBorderColor: '#6fa8ef',
            primaryTextColor: '#eef0f3',
            secondaryColor: '#181b21',
            secondaryBorderColor: '#5c6472',
            secondaryTextColor: '#cfd3da',
            tertiaryColor: '#1c2027',
            tertiaryBorderColor: '#3a404b',
            tertiaryTextColor: '#cfd3da',
            lineColor: '#8f97a5',
            textColor: '#cfd3da',
            mainBkg: '#21252d',
            nodeBorder: '#6fa8ef',
            clusterBkg: '#14161b',
            clusterBorder: '#2a2e37',
            edgeLabelBackground: '#181b21',
            fontFamily: 'Inter, Segoe UI, sans-serif'
          }
        : lightVars || {
            background: '#ffffff',
            primaryColor: '#ffffff',
            primaryBorderColor: '#2563eb',
            primaryTextColor: '#0f172a',
            secondaryColor: '#f8fafc',
            secondaryBorderColor: '#94a3b8',
            secondaryTextColor: '#1e293b',
            tertiaryColor: '#eff6ff',
            tertiaryBorderColor: '#93c5fd',
            tertiaryTextColor: '#1e293b',
            lineColor: '#475569',
            textColor: '#0f172a',
            mainBkg: '#ffffff',
            nodeBorder: '#2563eb',
            clusterBkg: '#f8fafc',
            clusterBorder: '#cbd5e1',
            edgeLabelBackground: '#f8fafc',
            fontFamily: 'Inter, Segoe UI, sans-serif'
          }
    });
    try {
      await window.mermaid.run({ nodes: mermaidBlocks });
      mermaidBlocks.forEach((el) => {
        const svg = el.querySelector('svg');
        if (svg) {
          const vb = svg.viewBox && svg.viewBox.baseVal;
          const vbW = (vb && vb.width > 0) ? vb.width : (svg.getBoundingClientRect().width || 600);
          svg.dataset.vbWidth = String(Math.round(vbW));
          svg.removeAttribute('width');
          svg.removeAttribute('height');
        }
      });
      syncMermaidSizing();
      syncScrollHints();
    } catch (err) {
      console.warn('Mermaid render warning:', err);
    }
  }

  // 9. Controls, Theme & Mobile Responsiveness
  const headerEl = document.querySelector('.vscode-header');
  function syncHeaderHeight() {
    if (!headerEl) return;
    document.documentElement.style.setProperty('--header-h', `${headerEl.offsetHeight}px`);
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);

  const isMobile = () => window.innerWidth <= 1024;
  const pageLayout = document.querySelector('.page-layout');
  const tocSidebar = document.getElementById('toc-sidebar');
  const tocBackdrop = document.getElementById('toc-backdrop');

  function setTocOpen(open) {
    if (!tocSidebar) return;
    if (open) {
      tocSidebar.classList.remove('collapsed');
      if (pageLayout) pageLayout.classList.remove('toc-collapsed');
      if (isMobile() && tocBackdrop) tocBackdrop.classList.add('visible');
    } else {
      tocSidebar.classList.add('collapsed');
      if (pageLayout) pageLayout.classList.add('toc-collapsed');
      if (tocBackdrop) tocBackdrop.classList.remove('visible');
    }
  }

  if (isMobile()) setTocOpen(false);

  const toggleTocBtn = document.getElementById('toggle-toc');
  if (toggleTocBtn) {
    toggleTocBtn.addEventListener('click', () => {
      setTocOpen(tocSidebar.classList.contains('collapsed'));
    });
  }
  if (tocBackdrop) tocBackdrop.addEventListener('click', () => setTocOpen(false));
  if (tocList) {
    tocList.addEventListener('click', (e) => {
      if (e.target && e.target.tagName === 'A' && isMobile()) {
        setTocOpen(false);
      }
    });
  }
  window.addEventListener('resize', () => {
    if (!isMobile() && tocBackdrop) tocBackdrop.classList.remove('visible');
    syncMermaidSizing();
    syncScrollHints();
  });
  requestAnimationFrame(syncScrollHints);

  // Image Lightbox
  const lightbox = document.getElementById('img-lightbox');
  const lightboxImg = document.getElementById('img-lightbox-img');
  const lightboxCap = document.getElementById('img-lightbox-caption');
  const lightboxClose = document.getElementById('img-lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
  }

  container.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.tagName === 'IMG' && target.closest('.figure-box')) {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = target.src;
      lightboxImg.alt = target.alt || '';
      if (lightboxCap) lightboxCap.textContent = target.alt || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    }
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Reading meta strip (approx. reading time, chapters, figures)
  (function addDocMeta() {
    const h1 = container.querySelector('h1');
    if (!h1) return;
    const words = (container.textContent || '').split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 180));
    const timeText = mins >= 60 ? `${Math.floor(mins / 60)} sa ${mins % 60} dk` : `${mins} dk`;
    const chapterCount = container.querySelectorAll('h2.chapter-banner').length;
    const figCount = container.querySelectorAll('.figure-box').length;
    const meta = document.createElement('div');
    meta.className = 'doc-meta';
    const items = [`⏱️ ≈ ${timeText} okuma`];
    if (chapterCount) items.push(`📚 ${chapterCount} bölüm`);
    if (figCount) items.push(`🖼️ ${figCount} şekil`);
    items.push(`📝 ${words.toLocaleString('tr-TR')} kelime`);
    items.forEach((t) => {
      const s = document.createElement('span');
      s.textContent = t;
      meta.appendChild(s);
    });
    h1.insertAdjacentElement('afterend', meta);
  })();

  // Reading progress bar inside sticky header
  let progressFill = null;
  if (headerEl) {
    const bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    progressFill = document.createElement('span');
    bar.appendChild(progressFill);
    headerEl.appendChild(bar);
  }
  function scrollPct() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }

  // Remember reading position per course ("Kaldığın yerden devam et")
  const courseMatch = location.pathname.match(/dersler\/([^/]+)\//);
  const POS_KEY = courseMatch ? `read-pos:${courseMatch[1]}` : null;
  let currentHeadingId = null;
  let saveTimer = null;
  function savePosition() {
    if (!POS_KEY || !currentHeadingId || window.scrollY < 300) return;
    const a = tocAnchorMapRef().get(currentHeadingId);
    const data = {
      id: currentHeadingId,
      title: a ? a.textContent : '',
      pct: Math.round(scrollPct() * 100),
      t: Date.now()
    };
    try { localStorage.setItem(POS_KEY, JSON.stringify(data)); } catch (e) {}
  }
  function queueSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(savePosition, 700);
  }

  function showResumeToast() {
    if (!POS_KEY || location.hash) return;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null'); } catch (e) {}
    if (!saved || !saved.id || (saved.pct || 0) < 2) return;
    const target = document.getElementById(saved.id);
    if (!target) return;
    const toast = document.createElement('div');
    toast.className = 'resume-toast';
    toast.setAttribute('role', 'status');
    const text = document.createElement('div');
    text.className = 'resume-text';
    const small = document.createElement('small');
    small.textContent = `📍 Kaldığın yer • %${saved.pct}`;
    const b = document.createElement('b');
    b.textContent = saved.title || 'Son okunan bölüm';
    text.appendChild(small);
    text.appendChild(b);
    const go = document.createElement('button');
    go.type = 'button';
    go.className = 'resume-go';
    go.textContent = 'Devam et →';
    const x = document.createElement('button');
    x.type = 'button';
    x.className = 'resume-x';
    x.setAttribute('aria-label', 'Kapat');
    x.textContent = '✕';
    toast.appendChild(text);
    toast.appendChild(go);
    toast.appendChild(x);
    document.body.appendChild(toast);
    const close = () => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 250);
    };
    go.addEventListener('click', () => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      close();
    });
    x.addEventListener('click', close);
    setTimeout(close, 15000);
  }

  // Back to Top + Active TOC Highlight
  const backToTopBtn = document.getElementById('back-to-top');
  const tocAnchors = tocList ? Array.from(tocList.querySelectorAll('a')) : [];
  const tocAnchorMap = new Map(tocAnchors.map((a) => [a.getAttribute('href').slice(1), a]));
  function tocAnchorMapRef() { return tocAnchorMap; }

  function setActiveToc(id) {
    if (!id || !tocAnchorMap.has(id)) return;
    if (currentHeadingId !== id) {
      currentHeadingId = id;
      queueSave();
    }
    tocAnchors.forEach((a) => a.classList.remove('active'));
    const activeLink = tocAnchorMap.get(id);
    activeLink.classList.add('active');
    if (tocSidebar && !tocSidebar.classList.contains('collapsed') && !isMobile()) {
      const linkRect = activeLink.getBoundingClientRect();
      const sideRect = tocSidebar.getBoundingClientRect();
      if (linkRect.top < sideRect.top + 32 || linkRect.bottom > sideRect.bottom - 32) {
        activeLink.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  const observedHeadings = Array.from(headings).filter((h) => (h.tagName === 'H2' || h.tagName === 'H3') && tocAnchorMap.has(h.id));
  if ('IntersectionObserver' in window && observedHeadings.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((en) => en.isIntersecting);
      if (visible.length > 0) {
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        setActiveToc(visible[0].target.id);
      }
    }, { rootMargin: '-70px 0px -68% 0px', threshold: 0 });
    observedHeadings.forEach((h) => observer.observe(h));
  }

  let progressRaf = 0;
  function onScrollUpdate() {
    if (progressFill && !progressRaf) {
      progressRaf = requestAnimationFrame(() => {
        progressRaf = 0;
        progressFill.style.transform = `scaleX(${scrollPct()})`;
      });
    }
    if (currentHeadingId) queueSave();
    if (backToTopBtn) {
      if (window.scrollY > 400) backToTopBtn.classList.add('visible');
      else backToTopBtn.classList.remove('visible');
    }
    if (!('IntersectionObserver' in window) && observedHeadings.length > 0) {
      const offset = (headerEl ? headerEl.offsetHeight : 50) + 24;
      let currentId = observedHeadings[0].id;
      for (const h of observedHeadings) {
        if (h.getBoundingClientRect().top <= offset) currentId = h.id;
      }
      setActiveToc(currentId);
    }
  }

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  showResumeToast();

  // Content is rendered by JS, so jump to an initial #hash manually
  if (location.hash.length > 1) {
    let hashId = location.hash.slice(1);
    try { hashId = decodeURIComponent(hashId); } catch (e) {}
    const hashTarget = document.getElementById(hashId);
    if (hashTarget) {
      requestAnimationFrame(() => hashTarget.scrollIntoView({ block: 'start' }));
    }
  }

  // Theme / appearance preferences (managed by js/prefs.js)
  const root = document.documentElement;
  function currentTheme() {
    if (window.SitePrefs) return window.SitePrefs.get().theme;
    return root.getAttribute('data-theme') || 'dark';
  }
  renderMermaid(currentTheme());

  if (window.SitePrefs) {
    window.SitePrefs.onChange((p, themeChanged) => {
      if (themeChanged) renderMermaid(p.theme);
      constrainWideInlineMath();
      syncMermaidSizing();
      syncScrollHints();
      onScrollUpdate();
    });
  } else {
    // Fallback: legacy single theme toggle
    const themeBtn = document.getElementById('toggle-theme');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
        renderMermaid(next);
      });
    }
  }
})();
