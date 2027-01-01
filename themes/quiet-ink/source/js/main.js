/* quiet-ink 前端：加载条 + PJAX 转场、搜索、目录高亮、阅读进度、
   续读提示、深色/字号、图片放大。无第三方依赖，无 JS 时站点照常可用。 */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var main = document.getElementById('main');
  var loadbar = document.getElementById('loadbar');
  var loadFill = loadbar ? loadbar.querySelector('span') : null;
  var progress = document.getElementById('read-progress');
  var progressFill = progress ? progress.querySelector('span') : null;
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function toast(msg, actionLabel, actionFn) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    if (actionLabel && actionFn) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = actionLabel;
      btn.addEventListener('click', function () { hideToast(); actionFn(); });
      toastEl.appendChild(btn);
      toastEl.style.pointerEvents = 'auto';
    } else {
      toastEl.style.pointerEvents = 'none';
    }
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add('is-show'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, actionLabel ? 7000 : 2600);
  }
  function hideToast() {
    if (!toastEl) return;
    toastEl.classList.remove('is-show');
    setTimeout(function () { toastEl.hidden = true; }, 320);
  }

  /* ---------- 加载条 ---------- */
  var loadTimer = null, loadValue = 0;
  function loadStart() {
    if (!loadbar) return;
    loadValue = 8;
    loadbar.classList.add('is-active');
    loadFill.style.width = loadValue + '%';
    clearInterval(loadTimer);
    loadTimer = setInterval(function () {
      loadValue += (88 - loadValue) * 0.12;
      loadFill.style.width = loadValue + '%';
    }, 160);
  }
  function loadDone() {
    if (!loadbar) return;
    clearInterval(loadTimer);
    loadFill.style.width = '100%';
    setTimeout(function () {
      loadbar.classList.remove('is-active');
      setTimeout(function () { loadFill.style.width = '0'; }, 260);
    }, 220);
  }

  /* ---------- 页眉 / 回到顶部 / 阅读进度 / 续读 ---------- */
  var header = document.getElementById('site-header');
  var backTop = document.getElementById('back-top');
  var saveTick = 0;
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (backTop) backTop.hidden = y < 640;
    var article = document.querySelector('.article-body');
    if (progressFill) {
      if (article && document.body.classList.contains('is-post')) {
        var rect = article.getBoundingClientRect();
        var total = article.offsetHeight - window.innerHeight * 0.6;
        var done = Math.min(1, Math.max(0, -rect.top / Math.max(1, total)));
        progressFill.style.width = (done * 100).toFixed(2) + '%';
        var now = Date.now();
        if (now - saveTick > 600) {
          saveTick = now;
          try {
            if (done > 0.03 && done < 0.97) localStorage.setItem('qi-pos:' + location.pathname, String(done));
            else localStorage.removeItem('qi-pos:' + location.pathname);
          } catch (e) {}
        }
      } else {
        progressFill.style.width = '0';
      }
    }
    spyToc();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  if (backTop) backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });

  function offerResume() {
    if (!document.body.classList.contains('is-post')) return;
    var saved = null;
    try { saved = parseFloat(localStorage.getItem('qi-pos:' + location.pathname)); } catch (e) {}
    if (!saved || saved < 0.08 || saved > 0.92 || window.scrollY > 40) return;
    toast('上次读到约 ' + Math.round(saved * 100) + '%', '继续阅读', function () {
      var article = document.querySelector('.article-body');
      if (!article) return;
      var total = article.offsetHeight - window.innerHeight * 0.6;
      var top = article.getBoundingClientRect().top + window.scrollY + saved * total;
      window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 目录高亮 ---------- */
  var tocLinks = [], tocTargets = [];
  function collectToc() {
    tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-box .toc-link'));
    tocTargets = tocLinks.map(function (a) {
      var id = decodeURIComponent((a.getAttribute('href') || '').slice(1));
      return document.getElementById(id);
    });
  }
  function spyToc() {
    if (!tocLinks.length) return;
    var line = window.scrollY + 140, current = -1;
    tocTargets.forEach(function (el, i) {
      if (el && el.getBoundingClientRect().top + window.scrollY <= line) current = i;
    });
    tocLinks.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
  }

  /* ---------- 进入视口淡入 ---------- */
  var revealObserver = ('IntersectionObserver' in window && !reduced)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-visible'); revealObserver.unobserve(en.target); }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' })
    : null;
  function initReveal(scope) {
    var els = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (!revealObserver) { els.forEach(function (el) { el.classList.add('is-visible'); }); return; }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- 正文增强：表格滚动、标题锚点、代码复制、复制链接 ---------- */
  function enhanceArticle(scope) {
    scope.querySelectorAll('.article-body table').forEach(function (table) {
      if (table.parentElement.classList.contains('table-wrap')) return;
      if (table.closest('figure.highlight')) return;
      var wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
    scope.querySelectorAll('.article-body h2[id], .article-body h3[id]').forEach(function (h) {
      if (h.querySelector('.heading-anchor')) return;
      var a = document.createElement('a');
      a.className = 'heading-anchor';
      a.href = '#' + h.id;
      a.textContent = '#';
      a.setAttribute('aria-label', '链接到本节');
      h.appendChild(a);
    });
    scope.querySelectorAll('.article-body pre, .article-body figure.highlight').forEach(function (block) {
      if (block.querySelector('.code-copy')) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy';
      btn.textContent = '复制';
      btn.addEventListener('click', function () {
        var code = block.querySelector('code') || block;
        copyText(code.innerText.replace(/\n复制$/, '')).then(function () { toast('代码已复制'); });
      });
      block.appendChild(btn);
    });
    var copyBtn = scope.querySelector('#copy-link');
    if (copyBtn && !copyBtn.dataset.bound) {
      copyBtn.dataset.bound = '1';
      copyBtn.addEventListener('click', function () {
        copyText(location.href).then(function () { toast('链接已复制，去分享吧'); });
      });
    }
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove(); resolve();
    });
  }

  /* ---------- 图片放大（事件委托，PJAX 后依然有效） ---------- */
  document.addEventListener('click', function (e) {
    var img = e.target.closest('.article-body img, .article-cover img');
    if (!img || img.closest('a')) return;
    var fig = img.closest('figure');
    var caption = fig ? fig.querySelector('figcaption') : null;
    var box = document.createElement('figure');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', '图片放大查看，点击关闭');
    var big = document.createElement('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    box.appendChild(big);
    if (caption) {
      var cap = document.createElement('figcaption');
      cap.textContent = caption.textContent;
      box.appendChild(cap);
    }
    document.body.appendChild(box);
    document.body.style.overflow = 'hidden';
    function close() { box.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    box.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  });

  /* ---------- 深色模式 / 字号 / 移动菜单 ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var root = document.documentElement;
    var dark = root.dataset.theme === 'dark' ||
      (!root.dataset.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var next = dark ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('qi-theme', next); } catch (e) {}
    toast(next === 'dark' ? '已切换深色模式' : '已切换浅色模式');
  });
  var fontBtn = document.getElementById('font-toggle');
  var fontSteps = ['small', '', 'large'];
  var fontNames = { small: '小字号', '': '标准字号', large: '大字号' };
  if (fontBtn) fontBtn.addEventListener('click', function () {
    var cur = document.documentElement.dataset.font || '';
    var next = fontSteps[(fontSteps.indexOf(cur) + 1) % fontSteps.length];
    if (next) document.documentElement.dataset.font = next;
    else delete document.documentElement.dataset.font;
    try { localStorage.setItem('qi-font', next); } catch (e) {}
    toast('阅读字号：' + fontNames[next]);
  });
  var navToggle = document.getElementById('nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  if (navToggle && mobileNav) navToggle.addEventListener('click', function () {
    var open = mobileNav.hidden;
    mobileNav.hidden = !open;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  });

  /* ---------- 本地搜索 ---------- */
  var overlay = document.getElementById('search-overlay');
  var searchInput = document.getElementById('search-input');
  var searchResults = document.getElementById('search-results');
  var searchData = null, searchLoading = null, selectedIdx = -1;
  function loadSearch() {
    if (searchData) return Promise.resolve(searchData);
    if (!searchLoading) {
      searchLoading = fetch((window.__SITE_ROOT__ || '/') + 'search.json')
        .then(function (r) { return r.json(); })
        .then(function (d) { searchData = d.posts || []; return searchData; })
        .catch(function () { searchData = []; return searchData; });
    }
    return searchLoading;
  }
  function openSearch() {
    if (!overlay) return;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    loadSearch();
    setTimeout(function () { searchInput.focus(); searchInput.select(); }, 30);
  }
  function closeSearch() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.style.overflow = '';
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function highlight(text, terms) {
    var out = escapeHtml(text);
    terms.forEach(function (t) {
      if (!t) return;
      out = out.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
    });
    return out;
  }
  function runSearch(q) {
    var terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    selectedIdx = -1;
    if (!terms.length) {
      searchResults.innerHTML = '<p class="search-hint">输入关键词开始搜索。试试「芯片」「卫星」「铜」。</p>';
      return;
    }
    loadSearch().then(function (posts) {
      var scored = posts.map(function (p) {
        var hayTitle = p.title.toLowerCase();
        var hayMeta = (p.tags.join(' ') + ' ' + p.categories.join(' ') + ' ' + p.kicker).toLowerCase();
        var hayBody = (p.description + ' ' + p.text).toLowerCase();
        var score = 0;
        for (var i = 0; i < terms.length; i++) {
          var t = terms[i];
          if (hayTitle.indexOf(t) > -1) score += 10;
          else if (hayMeta.indexOf(t) > -1) score += 5;
          else if (hayBody.indexOf(t) > -1) score += 1;
          else return null;
        }
        return { p: p, score: score };
      }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 12);
      if (!scored.length) {
        searchResults.innerHTML = '<p class="search-hint">没有找到与「' + escapeHtml(q) + '」相关的文章。</p>';
        return;
      }
      searchResults.innerHTML = scored.map(function (x) {
        return '<a class="search-item" href="' + x.p.url + '">' +
          '<span class="search-item-title">' + highlight(x.p.title, terms) + '</span>' +
          '<span class="search-item-meta">' + x.p.date + (x.p.kicker ? ' · ' + escapeHtml(x.p.kicker) : '') +
          (x.p.tags.length ? ' · ' + x.p.tags.map(function (t) { return '#' + escapeHtml(t); }).join(' ') : '') + '</span></a>';
      }).join('');
    });
  }
  var searchOpenBtn = document.getElementById('search-open');
  if (searchOpenBtn) searchOpenBtn.addEventListener('click', openSearch);
  var searchCloseBtn = document.getElementById('search-close');
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSearch(); });
  if (searchInput) {
    searchInput.addEventListener('input', function () { runSearch(searchInput.value); });
    searchInput.addEventListener('keydown', function (e) {
      var items = searchResults.querySelectorAll('.search-item');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        selectedIdx = e.key === 'ArrowDown'
          ? Math.min(items.length - 1, selectedIdx + 1)
          : Math.max(0, selectedIdx - 1);
        items.forEach(function (el, i) { el.classList.toggle('is-selected', i === selectedIdx); });
        items[selectedIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && selectedIdx >= 0 && items[selectedIdx]) {
        e.preventDefault();
        closeSearch();
        navigate(items[selectedIdx].getAttribute('href'));
      }
    });
  }
  document.addEventListener('keydown', function (e) {
    var typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName || '');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    else if (e.key === '/' && !typing) { e.preventDefault(); openSearch(); }
    else if (e.key === 'Escape') { closeSearch(); hideToast(); }
  });

  /* ---------- PJAX：加载条 + 转场动画 ---------- */
  var pageCache = new Map();
  function fetchPage(url) {
    if (pageCache.has(url)) return pageCache.get(url);
    var promise = fetch(url, { headers: { 'X-PJAX': '1' } }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    });
    pageCache.set(url, promise);
    if (pageCache.size > 24) pageCache.delete(pageCache.keys().next().value);
    promise.catch(function () { pageCache.delete(url); });
    return promise;
  }
  function isInternalPage(url) {
    return url.origin === location.origin &&
      !/\.(xml|json|txt|svg|png|jpe?g|webp|gif|pdf|zip)$/i.test(url.pathname);
  }
  var navigating = false;
  function navigate(href, opts) {
    opts = opts || {};
    var url = new URL(href, location.href);
    if (!isInternalPage(url)) { location.href = href; return; }
    if (url.pathname === location.pathname && url.hash && !opts.pop) {
      var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (target) { target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); history.pushState({}, '', url); }
      return;
    }
    if (navigating) return;
    navigating = true;
    loadStart();
    if (!reduced) main.classList.add('is-leaving');
    var swapAt = Date.now();
    fetchPage(url.pathname + url.search).then(function (html) {
      var wait = Math.max(0, (reduced ? 0 : 190) - (Date.now() - swapAt));
      setTimeout(function () {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var newMain = doc.getElementById('main');
        if (!newMain) throw new Error('no main');
        document.title = doc.title;
        document.body.className = doc.body.className;
        main.innerHTML = newMain.innerHTML;
        main.classList.remove('is-leaving');
        if (!opts.pop) history.pushState({ scroll: 0 }, '', url.pathname + url.search + url.hash);
        if (mobileNav) { mobileNav.hidden = true; if (navToggle) navToggle.setAttribute('aria-expanded', 'false'); }
        updateNavActive(url.pathname);
        initPage();
        if (opts.restoreScroll != null) window.scrollTo(0, opts.restoreScroll);
        else if (url.hash) {
          var t = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (t) t.scrollIntoView(); else window.scrollTo(0, 0);
        } else window.scrollTo(0, 0);
        if (!reduced) {
          main.classList.remove('is-entering');
          void main.offsetWidth;
          main.classList.add('is-entering');
        }
        loadDone();
        navigating = false;
        onScroll();
        offerResume();
      }, wait);
    }).catch(function () {
      navigating = false;
      loadDone();
      location.href = href;
    });
  }
  function updateNavActive(pathname) {
    document.querySelectorAll('.site-nav a').forEach(function (a) {
      var href = a.getAttribute('href');
      var active = href === '/' ? pathname === '/' : pathname.indexOf(href) === 0;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;
    var url;
    try { url = new URL(href, location.href); } catch (err) { return; }
    if (!isInternalPage(url)) return;
    e.preventDefault();
    closeSearch();
    navigate(url.pathname + url.search + url.hash);
  });
  /* 悬停预取，跳转近乎无等待 */
  document.addEventListener('mouseover', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    try {
      var url = new URL(a.getAttribute('href'), location.href);
      if (isInternalPage(url) && url.pathname !== location.pathname) fetchPage(url.pathname + url.search);
    } catch (err) {}
  }, { passive: true });
  window.addEventListener('popstate', function (e) {
    navigate(location.pathname + location.search + location.hash, {
      pop: true,
      restoreScroll: e.state && typeof e.state.scroll === 'number' ? e.state.scroll : 0
    });
  });
  var scrollSaveTick = 0;
  window.addEventListener('scroll', function () {
    var now = Date.now();
    if (now - scrollSaveTick < 400) return;
    scrollSaveTick = now;
    try { history.replaceState({ scroll: window.scrollY }, '', location.href); } catch (e) {}
  }, { passive: true });

  function initPage() {
    collectToc();
    enhanceArticle(main);
    initReveal(main);
  }
  initPage();
  onScroll();
  /* 首屏加载条：给一次轻微的完成感，不拖沓 */
  if (loadbar && !reduced) {
    loadStart();
    window.addEventListener('load', loadDone);
    setTimeout(loadDone, 900);
  }
  setTimeout(offerResume, 650);
})();
