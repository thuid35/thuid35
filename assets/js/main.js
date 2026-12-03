(function () {
  'use strict';
  var events = window.THUID_EVENTS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- reveal (fade-up) ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- index tabs + preview ---------- */
  var tabs = $$('.index-list [role="tab"]');
  var panel = $('#index-panel');
  var current = 0;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderPanel(i) {
    var ev = events[i];
    if (!ev || !panel) return;
    panel.style.setProperty('--c', ev.color);
    panel.setAttribute('data-year', ev.id);
    panel.setAttribute('aria-labelledby', 'tab-' + ev.id);
    panel.innerHTML =
      '<div class="preview-media">' +
        '<img src="' + esc(ev.image) + '" alt="" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">' +
        '<div class="fallback" hidden>' + esc(ev.title) + '</div>' +
      '</div>' +
      '<div class="preview-body">' +
        '<p class="mono">' + esc(ev.id) + ' / ' + esc(ev.type) + ' <span class="px" aria-hidden="true"></span></p>' +
        '<h3 class="preview-title">' + esc(ev.title) + '</h3>' +
        '<p class="muted">' + esc(ev.subtitle) + ' · ' + esc(ev.typeZh) + '</p>' +
        '<p class="muted">' + esc(ev.slogan) + '</p>' +
        '<p class="mono small">' + esc(ev.dateText) + ' / ' + esc(ev.venue) + '</p>' +
      '</div>' +
      '<div class="preview-actions">' +
        '<button type="button" class="btn btn-secondary" data-step="-1"><span>← prev</span></button>' +
        '<button type="button" class="btn btn-secondary" data-step="1"><span>Next →</span></button>' +
        '<a class="btn btn-primary" href="' + esc(ev.url) + '" target="_blank" rel="noopener"><span>' + esc(ev.host) + '</span><span class="arrow" aria-hidden="true">↗</span></a>' +
      '</div>';
    $$('[data-step]', panel).forEach(function (b) {
      b.addEventListener('click', function () { select(current + parseInt(b.getAttribute('data-step'), 10), false); });
    });
  }

  function select(i, focusTab) {
    var n = tabs.length;
    if (!n) return;
    i = (i + n) % n;
    current = i;
    tabs.forEach(function (t, k) {
      var on = k === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    renderPanel(i);
    if (focusTab) tabs[i].focus();
  }

  if (tabs.length && panel && events.length) {
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { select(k, false); });
      t.addEventListener('keydown', function (e) {
        var key = e.key;
        if (key === 'ArrowRight' || key === 'ArrowDown') { e.preventDefault(); select(k + 1, true); }
        else if (key === 'ArrowLeft' || key === 'ArrowUp') { e.preventDefault(); select(k - 1, true); }
        else if (key === 'Home') { e.preventDefault(); select(0, true); }
        else if (key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
      });
    });
    panel.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('a')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); select(current + 1, false); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); select(current - 1, false); }
    });
    select(0, false);
  }

  /* ---------- subnav highlight ---------- */
  var links = $$('.subnav a[href^="#"]');
  var desktop = window.matchMedia('(min-width: 1100px)');
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var ratios = {};

  function setActive() {
    var best = null, bestR = 0;
    targets.forEach(function (t) {
      if (!t) return;
      var r = ratios[t.id] || 0;
      if (r > bestR) { best = t; bestR = r; }
    });
    var id = best ? best.id : null;
    if (id && /^card-/.test(id) && desktop.matches) id = null; /* all four cards visible at once */
    links.forEach(function (a) {
      var on = id && a.getAttribute('href') === '#' + id;
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window && links.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { ratios[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0; });
      setActive();
    }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1], rootMargin: '-120px 0px -30% 0px' });
    targets.forEach(function (t) { if (t) so.observe(t); });
    if (desktop.addEventListener) desktop.addEventListener('change', setActive);
  }
})();
