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

  // 6.9 Convert questions, worked examples & conceptual Q&A banks into clean cards with two-box collapsed solutions
  function makeSolutionDetails(nodes, closedLabel, openLabel, compact, extraClass) {
    const details = document.createElement('details');
    const classes = ['q-solution'];
    if (compact) classes.push('q-solution-compact');
    if (extraClass) extraClass.split(/\s+/).filter(Boolean).forEach((c) => classes.push(c));
    details.className = classes.join(' ');

    const summary = document.createElement('summary');
    summary.className = 'q-solution-toggle';

    const chev = document.createElement('span');
    chev.className = 'q-sol-chevron';
    chev.setAttribute('aria-hidden', 'true');
    chev.textContent = '▸';

    const closedSpan = document.createElement('span');
    closedSpan.className = 'q-sol-label-closed';
    closedSpan.textContent = closedLabel;

    const openSpan = document.createElement('span');
    openSpan.className = 'q-sol-label-open';
    openSpan.textContent = openLabel;

    summary.appendChild(chev);
    summary.appendChild(closedSpan);
    summary.appendChild(openSpan);

    const body = document.createElement('div');
    body.className = 'q-solution-body';
    nodes.forEach((n) => body.appendChild(n));

    details.appendChild(summary);
    details.appendChild(body);

    details.addEventListener('toggle', () => {
      if (details.open) {
        requestAnimationFrame(() => {
          syncScrollHints();
          constrainWideInlineMath();
        });
      }
    });

    return details;
  }

  function hasTextBeforeFirstElem(el) {
    for (const ch of el.childNodes) {
      if (ch.nodeType === 1) return false;
      if (ch.nodeType === 3 && ch.nodeValue.trim() !== '') return true;
    }
    return false;
  }

  function trimLeadingText(parent) {
    while (parent.firstChild && parent.firstChild.nodeType === 3) {
      const cleaned = parent.firstChild.nodeValue.replace(/^\s+/, '');
      if (cleaned === '') {
        parent.firstChild.remove();
      } else {
        parent.firstChild.nodeValue = cleaned;
        break;
      }
    }
  }

  function stripLeadingPin(el) {
    for (const ch of el.childNodes) {
      if (ch.nodeType === 3) {
        if (ch.nodeValue.trim() === '') continue;
        ch.nodeValue = ch.nodeValue.replace(/^\s*📌\s*/, '');
        return;
      }
      if (ch.nodeType === 1) {
        if (ch.classList && ch.classList.contains('katex')) return;
        stripLeadingPin(ch);
        return;
      }
    }
  }

  function getCleanNodeText(el) {
    const clone = el.cloneNode(true);
    clone.querySelectorAll('.katex-mathml').forEach((n) => n.remove());
    return clone.textContent.replace(/\s+/g, ' ').trim();
  }

  function hasTrailingContentAfter(firstEl) {
    for (let sib = firstEl.nextSibling; sib; sib = sib.nextSibling) {
      if (sib.nodeType === 1) return true;
      if (sib.nodeType === 3 && sib.nodeValue.replace(/[:\s]+/g, '') !== '') return true;
    }
    return false;
  }

  function isSimpleSolutionStartNode(el) {
    if (!el || el.nodeType !== 1) return null;
    if (el.tagName === 'H5' && /Basit\s+Çözüm/i.test(el.textContent)) {
      return { mode: 'drop' };
    }
    if (el.tagName === 'P') {
      const firstEl = el.firstElementChild;
      if (!firstEl || firstEl.tagName !== 'STRONG' || hasTextBeforeFirstElem(el)) return null;
      const st = firstEl.textContent.trim();
      if (!/^Basit\s+Çözüm\s*:?$/i.test(st)) return null;
      return { mode: hasTrailingContentAfter(firstEl) ? 'strip-prefix' : 'drop' };
    }
    return null;
  }

  function isSolutionStartNode(el, allowExtraPatterns) {
    if (!el || el.nodeType !== 1) return null;
    if (isSimpleSolutionStartNode(el)) return null;
    if (el.tagName === 'H5' && /Çözüm/i.test(el.textContent)) {
      const m = el.textContent.match(/\(([^)]+)\)/);
      return { mode: 'drop', suffix: m ? ` (${m[1]})` : '' };
    }
    if (el.tagName === 'P') {
      const firstEl = el.firstElementChild;
      if (!firstEl || firstEl.tagName !== 'STRONG' || hasTextBeforeFirstElem(el)) return null;
      const st = firstEl.textContent.trim();
      const pattern = allowExtraPatterns
        ? /^(?:Konu\s+Anlatımlı\s+Çözüm(?:\s*\([^)]*\))?|Çözüm(?:\s*\([^)]*\))?|Adım Adım Çözüm|Adım\s*1\b|Cevap|Ortak Güç Hesabı|Örnek Eleman Hesabı)/i
        : /^(?:Konu\s+Anlatımlı\s+Çözüm(?:\s*\([^)]*\))?|Çözüm(?:\s*\([^)]*\))?|Adım Adım Çözüm|Adım\s*1\b|Cevap|Ortak Güç Hesabı)/i;
      if (!pattern.test(st)) return null;

      const hasTrailing = hasTrailingContentAfter(firstEl);
      if (!hasTrailing && /^(?:Konu\s+Anlatımlı\s+Çözüm|Çözüm|Adım Adım Çözüm|Cevap)\s*:?$/i.test(st)) {
        return { mode: 'drop', suffix: '' };
      }
      if (/^(?:Konu\s+Anlatımlı\s+Çözüm|Çözüm|Cevap)\s*:?$/i.test(st)) {
        return { mode: 'strip-prefix', suffix: '' };
      }
      return { mode: 'keep', suffix: '' };
    }
    return null;
  }

  function applySolMode(solNodes, mode) {
    if (solNodes.length === 0) return;
    if (mode === 'drop') {
      const dropped = solNodes.shift();
      if (dropped) dropped.remove();
    } else if (mode === 'strip-prefix') {
      const firstP = solNodes[0];
      if (firstP && firstP.firstElementChild) {
        firstP.firstElementChild.remove();
        trimLeadingText(firstP);
        if (firstP.firstChild && firstP.firstChild.nodeType === 3) {
          firstP.firstChild.nodeValue = firstP.firstChild.nodeValue.replace(/^:\s*/, '');
        }
      }
    }
  }

  function splitSolutions(nodes, allowExtraPatterns) {
    let simpleIdx = -1;
    let simpleMatch = null;
    let detailedIdx = -1;
    let detailedMatch = null;

    for (let i = 0; i < nodes.length; i++) {
      if (simpleIdx === -1) {
        const sm = isSimpleSolutionStartNode(nodes[i]);
        if (sm) {
          simpleIdx = i;
          simpleMatch = sm;
          continue;
        }
      }
      if (detailedIdx === -1) {
        const dm = isSolutionStartNode(nodes[i], allowExtraPatterns);
        if (dm) {
          detailedIdx = i;
          detailedMatch = dm;
        }
      }
    }

    if (simpleIdx === -1 && detailedIdx === -1) {
      return { prompt: nodes, simple: null, detailed: null, suffix: '' };
    }

    const suffix = detailedMatch ? detailedMatch.suffix : '';
    if (simpleIdx === -1) {
      const prompt = nodes.slice(0, detailedIdx);
      const detailed = nodes.slice(detailedIdx);
      applySolMode(detailed, detailedMatch.mode);
      return { prompt, simple: [], detailed, suffix };
    }
    if (detailedIdx === -1) {
      const prompt = nodes.slice(0, simpleIdx);
      const simple = nodes.slice(simpleIdx);
      applySolMode(simple, simpleMatch.mode);
      return { prompt, simple, detailed: [], suffix: '' };
    }
    if (simpleIdx < detailedIdx) {
      const prompt = nodes.slice(0, simpleIdx);
      const simple = nodes.slice(simpleIdx, detailedIdx);
      const detailed = nodes.slice(detailedIdx);
      applySolMode(simple, simpleMatch.mode);
      applySolMode(detailed, detailedMatch.mode);
      return { prompt, simple, detailed, suffix };
    } else {
      const prompt = nodes.slice(0, detailedIdx);
      const detailed = nodes.slice(detailedIdx, simpleIdx);
      const simple = nodes.slice(simpleIdx);
      applySolMode(detailed, detailedMatch.mode);
      applySolMode(simple, simpleMatch.mode);
      return { prompt, simple, detailed, suffix };
    }
  }

  function appendTwoSolutions(card, simpleNodes, detailedNodes, suffix) {
    const stack = document.createElement('div');
    stack.className = 'q-solutions-stack';

    const hasSimple = simpleNodes && simpleNodes.length > 0;
    if (hasSimple) {
      stack.appendChild(
        makeSolutionDetails(
          simpleNodes,
          `Basit Çözüm${suffix}`,
          `Basit Çözümü Gizle${suffix}`,
          false,
          'q-solution-simple'
        )
      );
    } else {
      const emptyP = document.createElement('p');
      emptyP.className = 'q-solution-empty';
      emptyP.textContent = 'Basit çözüm henüz eklenmedi.';
      stack.appendChild(
        makeSolutionDetails(
          [emptyP],
          `Basit Çözüm${suffix}`,
          `Basit Çözümü Gizle${suffix}`,
          false,
          'q-solution-simple is-empty'
        )
      );
    }

    if (detailedNodes && detailedNodes.length > 0) {
      stack.appendChild(
        makeSolutionDetails(
          detailedNodes,
          `Konu Anlatımlı Çözüm${suffix}`,
          `Konu Anlatımlı Çözümü Gizle${suffix}`,
          false,
          'q-solution-detailed'
        )
      );
    }

    card.appendChild(stack);
  }

  // Pattern A: Heading-based questions and worked examples (h4)
  Array.from(container.querySelectorAll('h4')).forEach((h4) => {
    if (h4.closest('.question-card')) return;
    const rawClean = getCleanNodeText(h4);
    if (!/^(?:📌\s*)?(?:Uygulama Örneği|Çözümlü Örnek|Soru\b)/i.test(rawClean)) return;

    const noPinText = rawClean.replace(/^📌\s*/, '');
    const badgeLabel = /^Soru\b/i.test(noPinText) ? 'SORU' : 'ÖRNEK';

    const siblings = [];
    let sib = h4.nextElementSibling;
    while (sib) {
      const tag = sib.tagName;
      if (tag === 'H1' || tag === 'H2' || tag === 'H3' || tag === 'H4') break;
      if (sib.classList.contains('topic-divider') || sib.classList.contains('lms-extra-region')) break;
      if (tag === 'HR') {
        if (sib.nextElementSibling && sib.nextElementSibling.tagName === 'H5') {
          siblings.push(sib);
          sib = sib.nextElementSibling;
          continue;
        }
        break;
      }
      siblings.push(sib);
      sib = sib.nextElementSibling;
    }

    const res = splitSolutions(siblings, false);

    const card = document.createElement('section');
    card.className = 'question-card';
    h4.parentNode.insertBefore(card, h4);

    h4.classList.add('q-card-title');
    stripLeadingPin(h4);
    trimLeadingText(h4);
    const titleText = document.createElement('span');
    titleText.className = 'q-title-text';
    while (h4.firstChild) titleText.appendChild(h4.firstChild);

    const badge = document.createElement('span');
    badge.className = 'q-badge';
    badge.textContent = badgeLabel;
    h4.appendChild(badge);
    h4.appendChild(titleText);
    card.appendChild(h4);

    res.prompt.forEach((n) => {
      if (n.tagName === 'BLOCKQUOTE' && /^Sınav Etiketi:/i.test(n.textContent.trim())) {
        n.classList.add('q-exam-tag');
      }
    });

    if (res.prompt.length > 0) {
      const promptWrap = document.createElement('div');
      promptWrap.className = 'q-prompt';
      res.prompt.forEach((n) => promptWrap.appendChild(n));
      card.appendChild(promptWrap);
    }

    if (res.simple !== null || res.detailed !== null) {
      appendTwoSolutions(card, res.simple, res.detailed, res.suffix);
    }
  });

  // Pattern B: Blockquote-based worked examples (> **📌 Çözümlü Örnek ...**)
  Array.from(container.querySelectorAll('blockquote')).forEach((bq) => {
    if (bq.closest('.question-card')) return;
    const firstP = bq.firstElementChild;
    if (!firstP || firstP.tagName !== 'P') return;
    const titleClean = getCleanNodeText(firstP);
    if (!/^📌\s*(?:Çözümlü\s+Örnek|Uygulama\s+Örneği)/i.test(titleClean)) return;

    const card = document.createElement('section');
    card.className = 'question-card';

    const h4 = document.createElement('h4');
    h4.className = 'q-card-title';
    const badge = document.createElement('span');
    badge.className = 'q-badge';
    badge.textContent = 'ÖRNEK';

    const titleText = document.createElement('span');
    titleText.className = 'q-title-text';

    const onlyEl = firstP.children.length === 1 && firstP.firstElementChild.tagName === 'STRONG' && !hasTextBeforeFirstElem(firstP);
    let hasAfterStrong = false;
    if (onlyEl) {
      for (let s = firstP.firstElementChild.nextSibling; s; s = s.nextSibling) {
        if (s.nodeType === 1 || (s.nodeType === 3 && s.nodeValue.trim() !== '')) { hasAfterStrong = true; break; }
      }
    }
    if (onlyEl && !hasAfterStrong) {
      const strong = firstP.firstElementChild;
      while (strong.firstChild) titleText.appendChild(strong.firstChild);
    } else if (onlyEl && hasAfterStrong && firstP.firstElementChild.nextSibling && firstP.firstElementChild.nextSibling.tagName === 'BR') {
      const strong = firstP.firstElementChild;
      const br = strong.nextSibling;
      while (strong.firstChild) titleText.appendChild(strong.firstChild);
      strong.remove();
      br.remove();
      trimLeadingText(firstP);
    } else {
      while (firstP.firstChild) titleText.appendChild(firstP.firstChild);
    }

    stripLeadingPin(titleText);
    trimLeadingText(titleText);

    h4.appendChild(badge);
    h4.appendChild(titleText);
    card.appendChild(h4);

    if (firstP.childNodes.length === 0) {
      firstP.remove();
    } else if (firstP.textContent.trim() === '' && firstP.querySelectorAll('img,.katex').length === 0) {
      firstP.remove();
    }

    const rest = Array.from(bq.children);
    const res = splitSolutions(rest, true);

    if (res.simple !== null || res.detailed !== null) {
      if (res.prompt.length > 0) {
        const promptWrap = document.createElement('div');
        promptWrap.className = 'q-prompt';
        res.prompt.forEach((n) => promptWrap.appendChild(n));
        card.appendChild(promptWrap);
      }
      appendTwoSolutions(card, res.simple, res.detailed, res.suffix);
    } else if (rest.length > 0) {
      appendTwoSolutions(card, [], rest, '');
    }

    bq.replaceWith(card);
  });

  // Pattern C: Ordered-list conceptual / verbal Q&A banks
  Array.from(container.querySelectorAll('ol > li')).forEach((li) => {
    if (li.closest('.question-card')) return;
    const ul = Array.from(li.children).find((ch) => ch.tagName === 'UL');
    if (!ul) return;
    const firstSubLi = ul.firstElementChild;
    if (!firstSubLi || firstSubLi.tagName !== 'LI') return;

    const host = (firstSubLi.firstElementChild && firstSubLi.firstElementChild.tagName === 'P' && !hasTextBeforeFirstElem(firstSubLi))
      ? firstSubLi.firstElementChild
      : firstSubLi;
    const lead = host.firstElementChild;
    if (!lead || (lead.tagName !== 'EM' && lead.tagName !== 'STRONG') || hasTextBeforeFirstElem(host)) return;
    if (!/^(?:Cevap|Çözüm)\s*:?$/i.test(lead.textContent.trim())) return;

    lead.remove();
    trimLeadingText(host);
    if (host.firstChild && host.firstChild.nodeType === 3) {
      host.firstChild.nodeValue = host.firstChild.nodeValue.replace(/^:\s*/, '');
    }

    const parentOl = li.parentElement;
    if (parentOl && parentOl.tagName === 'OL') parentOl.classList.add('qa-list');
    li.classList.add('qa-item');

    let solNodes = [];
    if (ul.children.length === 1) {
      if (host === firstSubLi) {
        const p = document.createElement('p');
        while (firstSubLi.firstChild) p.appendChild(firstSubLi.firstChild);
        solNodes = [p];
      } else {
        solNodes = Array.from(firstSubLi.childNodes);
      }
    } else {
      solNodes = [ul];
    }

    const marker = document.createComment('qa-sol');
    ul.parentNode.insertBefore(marker, ul);
    const details = makeSolutionDetails(solNodes, 'Cevabı Göster', 'Cevabı Gizle', true);
    marker.replaceWith(details);
    if (ul.parentNode === li) ul.remove();
  });

  // Ensure any remaining <li> inside a .qa-list keeps card styling & collapsed answer
  Array.from(container.querySelectorAll('ol.qa-list > li:not(.qa-item)')).forEach((li) => {
    li.classList.add('qa-item');
    const ul = Array.from(li.children).find((ch) => ch.tagName === 'UL');
    if (ul) {
      const marker = document.createComment('qa-sol');
      ul.parentNode.insertBefore(marker, ul);
      const details = makeSolutionDetails([ul], 'Cevabı Göster', 'Cevabı Gizle', true);
      marker.replaceWith(details);
    }
  });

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
    const allSols = Array.from(container.querySelectorAll('details.q-solution:not(.is-empty)'));
    if (allSols.length > 0) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'doc-meta-btn';
      btn.id = 'toggle-all-solutions';
      const syncBtn = () => {
        const anyClosed = allSols.some((d) => !d.open);
        btn.textContent = anyClosed
          ? `👁️ Tüm çözümleri aç (${allSols.length})`
          : `🙈 Tüm çözümleri kapat (${allSols.length})`;
      };
      syncBtn();
      btn.addEventListener('click', () => {
        const openAll = allSols.some((d) => !d.open);
        allSols.forEach((d) => { d.open = openAll; });
        syncBtn();
        requestAnimationFrame(() => {
          syncScrollHints();
          constrainWideInlineMath();
        });
      });
      allSols.forEach((d) => d.addEventListener('toggle', syncBtn));
      meta.appendChild(btn);
    }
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
