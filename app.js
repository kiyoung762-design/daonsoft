/* DAONSOFT official website — interactions
   - KO/EN language toggle
   - App showcase category tabs + search
   - Email copy
   - Sticky header state + mobile navigation
*/
(function () {
  'use strict';

  var STORAGE_KEY = 'daonsoft-lang';
  var EMAIL = 'kiyoung762@gmail.com';
  // Dedicated entry pages set data-page-lang on <html>:
  //   /en/index.html -> "en" (always opens in English; KO goes back to ../)
  var PAGE_LANG = document.documentElement.getAttribute('data-page-lang');
  var state = { lang: 'ko', cat: 'all', query: '', focus: null, focusName: null };

  var L = {
    ko: {
      count: function (n) { return n.toLocaleString('ko-KR') + '개 앱'; },
      copied: '복사됨',
      copy: '복사',
      copyOk: '이메일 주소가 복사되었습니다.',
      copyFail: '복사에 실패했습니다. 주소를 직접 선택해 복사해 주세요.',
      menuOpen: '메뉴 열기',
      menuClose: '메뉴 닫기'
    },
    en: {
      count: function (n) { return n.toLocaleString('en-US') + (n === 1 ? ' app' : ' apps'); },
      copied: 'Copied',
      copy: 'Copy',
      copyOk: 'Email address copied.',
      copyFail: 'Copy failed. Please select the address and copy it manually.',
      menuOpen: 'Open menu',
      menuClose: 'Close menu'
    }
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ── Language ─────────────────────────────────────────── */
  function readSavedLang() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v === 'ko' || v === 'en') return v;
    } catch (e) { /* ignore */ }
    return null;
  }

  function queryLang() {
    try {
      var m = /[?&]lang=(ko|en)(?:&|#|$)/.exec(window.location.search);
      return m ? m[1] : null;
    } catch (e) {
      return null;
    }
  }

  function applyLanguage(lang, persist) {
    state.lang = lang === 'en' ? 'en' : 'ko';
    var l = state.lang;
    document.documentElement.lang = l;

    $all('[data-ko]').forEach(function (el) {
      var val = el.getAttribute('data-' + l);
      if (val === null) return;
      if (el.tagName === 'META') {
        el.setAttribute('content', val);
      } else if (el.tagName === 'TITLE') {
        el.textContent = val;
      } else {
        el.textContent = val;
      }
    });
    $all('[data-ph-ko]').forEach(function (el) {
      var val = el.getAttribute('data-ph-' + l);
      if (val !== null) el.setAttribute('placeholder', val);
    });
    $all('[data-aria-ko]').forEach(function (el) {
      var val = el.getAttribute('data-aria-' + l);
      if (val !== null) el.setAttribute('aria-label', val);
    });
    $all('[data-alt-ko]').forEach(function (el) {
      var val = el.getAttribute('data-alt-' + l);
      if (val !== null) el.setAttribute('alt', val);
    });
    var heroLogo = document.getElementById('heroLogo');
    if (heroLogo) {
      var logoSrc = heroLogo.getAttribute('data-src-' + l);
      if (logoSrc && heroLogo.getAttribute('src') !== logoSrc) heroLogo.setAttribute('src', logoSrc);
    }

    $all('.lang-switch button').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === l;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (persist !== false && !PAGE_LANG) {
      try { localStorage.setItem(STORAGE_KEY, l); } catch (e) { /* ignore */ }
    }

    updateCopyLabel();
    updateMenuLabel();
    refreshFilter();
    if (window.requestAnimationFrame) window.requestAnimationFrame(drawEcoLines);
    if (statusTimer && copyStatusEl.textContent) {
      copyStatusEl.textContent = l === 'en' ? L.en.copyOk : L.ko.copyOk;
    }
  }

  /* ── Mobile nav ───────────────────────────────────────── */
  var headerEl = $('.site-header');
  var menuBtn = $('#menuBtn');
  var navEl = $('#siteNav');

  function updateMenuLabel() {
    if (!menuBtn) return;
    var open = headerEl.classList.contains('nav-open');
    menuBtn.setAttribute('aria-label', open ? L[state.lang].menuClose : L[state.lang].menuOpen);
  }
  function setNavOpen(open) {
    headerEl.classList.toggle('nav-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    updateMenuLabel();
  }
  if (menuBtn && headerEl) {
    menuBtn.addEventListener('click', function () {
      setNavOpen(!headerEl.classList.contains('nav-open'));
    });
    if (navEl) {
      $all('a', navEl).forEach(function (a) {
        a.addEventListener('click', function () { setNavOpen(false); });
      });
    }
    document.addEventListener('click', function (ev) {
      if (!headerEl.classList.contains('nav-open')) return;
      if (headerEl.contains(ev.target)) return;
      setNavOpen(false);
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && headerEl.classList.contains('nav-open')) {
        setNavOpen(false);
        menuBtn.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000 && headerEl.classList.contains('nav-open')) setNavOpen(false);
    });
  }

  /* ── Sticky header shadow ─────────────────────────────── */
  function onScroll() {
    if (!headerEl) return;
    headerEl.classList.toggle('is-scrolled', window.scrollY > 6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── App showcase filter ──────────────────────────────── */
  var cards = $all('.app-card');
  var groups = $all('.app-group');
  var tabs = $all('.tab');
  var searchInput = $('#appSearch');
  var searchClear = $('#searchClear');
  var resultCount = $('#resultCount');
  var emptyState = $('#emptyState');
  var resetBtn = $('#resetFilter');

  var ecoBar = $('#ecoFilterBar');
  var ecoName = $('#ecoFilterName');
  var ecoCount = $('#ecoFilterCount');
  var ecoClear = $('#ecoFilterClear');
  var clusters = $all('.eco-cluster');

  function matches(card) {
    if (state.focus) return state.focus.indexOf(card.getAttribute('data-id')) !== -1;
    var cat = card.getAttribute('data-cat');
    if (state.cat !== 'all' && cat !== state.cat) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    var hay = card.getAttribute('data-search') || '';
    var tokens = q.split(/\s+/);
    for (var i = 0; i < tokens.length; i++) {
      if (hay.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function refreshFilter() {
    var visible = 0;
    var shownByCat = {};
    cards.forEach(function (card) {
      var ok = matches(card);
      card.hidden = !ok;
      if (ok) {
        visible++;
        var cat = card.getAttribute('data-cat');
        shownByCat[cat] = (shownByCat[cat] || 0) + 1;
      }
    });
    // Hide a whole category block when nothing inside it matches
    groups.forEach(function (group) {
      var key = group.getAttribute('data-group');
      group.hidden = !shownByCat[key];
    });
    if (resultCount) resultCount.textContent = L[state.lang].count(visible);
    if (emptyState) emptyState.hidden = visible !== 0;
    if (searchClear) searchClear.hidden = state.query.length === 0;
    if (ecoBar) {
      var on = !!state.focus;
      ecoBar.hidden = !on;
      if (on) {
        var nm = state.focusName ? (state.focusName[state.lang] || state.focusName.ko) : '';
        if (ecoName) ecoName.textContent = nm;
        if (ecoCount) ecoCount.textContent = L[state.lang].count(visible);
      }
    }
    var focusKey = state.focus ? state.focus.join(',') : '';
    clusters.forEach(function (c) {
      c.classList.toggle('is-focus', !!focusKey && c.getAttribute('data-focus') === focusKey);
    });
  }

  function clearFocus() {
    state.focus = null;
    state.focusName = null;
  }

  function setTab(cat) {
    state.cat = cat;
    tabs.forEach(function (t) {
      var active = t.getAttribute('data-cat') === cat;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.tabIndex = active ? 0 : -1;
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      // Choosing a category clears a search that would hide its results
      if (state.query) {
        state.query = '';
        if (searchInput) searchInput.value = '';
      }
      clearFocus();
      setTab(t.getAttribute('data-cat'));
      refreshFilter();
    });
    t.addEventListener('keydown', function (ev) {
      var idx = tabs.indexOf(t);
      var next = -1;
      if (ev.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      if (ev.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (next >= 0) {
        ev.preventDefault();
        tabs[next].focus();
        tabs[next].click();
      }
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      if (state.query.trim()) {
        // Search across all apps regardless of the current tab
        clearFocus();
        if (state.cat !== 'all') setTab('all');
      }
      refreshFilter();
    });
    searchInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && searchInput.value) {
        searchInput.value = '';
        state.query = '';
        refreshFilter();
      }
    });
  }
  if (searchClear && searchInput) {
    searchClear.addEventListener('click', function () {
      searchInput.value = '';
      state.query = '';
      clearFocus();
      refreshFilter();
      searchInput.focus();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.query = '';
      if (searchInput) searchInput.value = '';
      clearFocus();
      setTab('all');
      refreshFilter();
    });
  }

  /* ── Ecosystem hub map: cluster filter + connector lines ── */
  var ecoMap = document.getElementById('ecoMap');
  var ecoSvg = document.getElementById('ecoLines');
  var ecoCore = ecoMap ? $('.eco-core', ecoMap) : null;

  function fx(n) { return Math.round(n * 10) / 10; }

  function drawEcoLines() {
    if (!ecoMap || !ecoSvg || !ecoCore) return;
    var mr = ecoMap.getBoundingClientRect();
    var w = ecoMap.clientWidth;
    var h = ecoMap.clientHeight;
    if (w < 10 || h < 10) return;
    ecoSvg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    var cr = ecoCore.getBoundingClientRect();
    var cx = cr.left - mr.left + cr.width / 2;
    var cy = cr.top - mr.top + cr.height / 2;
    var r = cr.width / 2;
    var mobile = window.matchMedia('(max-width: 900px)').matches;
    var parts = [];

    if (!mobile) {
      clusters.forEach(function (c) {
        var b = c.getBoundingClientRect();
        var leftSide = c.classList.contains('eco-cluster--left');
        var x1 = leftSide ? cx - r : cx + r;
        var y1 = cy;
        var x2 = leftSide ? (b.right - mr.left) : (b.left - mr.left);
        var y2 = b.top - mr.top + b.height / 2;
        var adx = Math.abs(x2 - x1) * 0.5;
        var c1x = leftSide ? x1 - adx : x1 + adx;
        var c2x = leftSide ? x2 + adx : x2 - adx;
        parts.push('<path d="M' + fx(x1) + ' ' + fx(y1) + ' C' + fx(c1x) + ' ' + fx(y1) + ' ' + fx(c2x) + ' ' + fx(y2) + ' ' + fx(x2) + ' ' + fx(y2) + '"/>');
        parts.push('<circle cx="' + fx(x2) + '" cy="' + fx(y2) + '" r="3"/>');
      });
    } else {
      var spineX = 15;
      var coreBottom = cr.bottom - mr.top;
      var pts = clusters.map(function (c) {
        var b = c.getBoundingClientRect();
        return { y: b.top - mr.top + b.height / 2, left: b.left - mr.left };
      });
      var lastY = pts.length ? pts[pts.length - 1].y : coreBottom;
      var elbowY = coreBottom + 14;
      parts.push('<path d="M' + fx(cx) + ' ' + fx(coreBottom) + ' V' + fx(elbowY) + ' H' + spineX + ' V' + fx(lastY) + '"/>');
      pts.forEach(function (o) {
        parts.push('<circle cx="' + spineX + '" cy="' + fx(o.y) + '" r="3"/>');
        parts.push('<path d="M' + spineX + ' ' + fx(o.y) + ' H' + fx(o.left) + '"/>');
      });
      parts.push('<circle cx="' + fx(cx) + '" cy="' + fx(coreBottom) + '" r="3"/>');
    }
    ecoSvg.innerHTML = parts.join('');
  }

  function scrollToApps() {
    var apps = document.getElementById('apps');
    if (!apps) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    apps.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  clusters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var ids = (btn.getAttribute('data-focus') || '').split(',').filter(Boolean);
      if (!ids.length) return;
      state.focus = ids;
      state.focusName = { ko: btn.getAttribute('data-name-ko') || '', en: btn.getAttribute('data-name-en') || '' };
      state.query = '';
      if (searchInput) searchInput.value = '';
      setTab('all');
      refreshFilter();
      scrollToApps();
    });
  });
  if (ecoClear) {
    ecoClear.addEventListener('click', function () {
      clearFocus();
      refreshFilter();
      scrollToApps();
    });
  }

  var ecoResizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(ecoResizeTimer);
    ecoResizeTimer = window.setTimeout(drawEcoLines, 120);
  });
  window.addEventListener('load', drawEcoLines);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { drawEcoLines(); }).catch(function () {});
  }
  drawEcoLines();

  /* ── Email copy ───────────────────────────────────────── */
  var copyBtn = $('#copyEmail');
  var copyLabelEl = copyBtn ? $('.copy-label', copyBtn) : null;
  var copyStatusEl = $('#copyStatus');
  var copied = false;
  var statusTimer = null;
  var copiedTimer = null;

  function updateCopyLabel() {
    if (!copyLabelEl) return;
    copyLabelEl.textContent = copied ? L[state.lang].copied : L[state.lang].copy;
    if (copyBtn) copyBtn.setAttribute('aria-label', copied ? L[state.lang].copied : (state.lang === 'en' ? 'Copy email address' : '이메일 주소 복사'));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function reportCopy(ok) {
    if (!copyBtn) return;
    var l = L[state.lang];
    if (ok) {
      copied = true;
      copyBtn.classList.add('is-copied');
      updateCopyLabel();
      if (copyStatusEl) copyStatusEl.textContent = l.copyOk;
      window.clearTimeout(copiedTimer);
      copiedTimer = window.setTimeout(function () {
        copied = false;
        copyBtn.classList.remove('is-copied');
        updateCopyLabel();
      }, 2200);
    } else {
      if (copyStatusEl) copyStatusEl.textContent = l.copyFail;
    }
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(function () {
      if (copyStatusEl) copyStatusEl.textContent = '';
    }, 4000);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(function () {
          reportCopy(true);
        }).catch(function () {
          reportCopy(legacyCopy(EMAIL));
        });
      } else {
        reportCopy(legacyCopy(EMAIL));
      }
    });
  }

  /* ── Language switch buttons ──────────────────────────── */
  $all('.lang-switch button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-lang');
      if (PAGE_LANG) {
        // On a dedicated entry page the other language is its own URL:
        //   /en/  --KO-->  ../     (and / --EN--> stays an in-page toggle)
        if (target === PAGE_LANG) return;
        try { localStorage.setItem(STORAGE_KEY, target); } catch (e) { /* ignore */ }
        window.location.href = target === 'en' ? 'en/' : '../';
        return;
      }
      applyLanguage(target);
    });
  });

  /* ── Init ─────────────────────────────────────────────── */
  setTab('all');
  if (PAGE_LANG === 'en' || PAGE_LANG === 'ko') {
    applyLanguage(PAGE_LANG, false);
  } else {
    var qLang = queryLang();
    if (qLang) applyLanguage(qLang, false);
    else applyLanguage(readSavedLang() || 'ko');
  }
})();
