(function () {
  /* All visible strings come from the language file, injected by the build as window.SITE_COPY. */
  var T = (window.SITE_COPY && window.SITE_COPY.ui) || {};
  var toastEl = document.getElementById('toast'), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  /* Mobile menu */
  var btn = document.getElementById('menu-btn'), links = document.getElementById('nav-links');
  function setMenu(open) { links.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? T.menuClose : T.menuOpen); }
  btn.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* Light / dark mode: follows the device until the visitor picks one, then remembers it */
  var root = document.documentElement, themeBtn = document.getElementById('theme-btn');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function isDark() { var a = root.getAttribute('data-theme'); return a ? a === 'dark' : mq.matches; }
  function syncTheme() {
    var d = isDark();
    themeBtn.setAttribute('aria-label', d ? T.themeToLight : T.themeToDark);
    themeBtn.title = themeBtn.getAttribute('aria-label');
    themeBtn.setAttribute('aria-pressed', String(d));
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = d ? '#0d1614' : '#0b5f55';
  }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.classList.add('theme-fade'); root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncTheme(); setTimeout(function () { root.classList.remove('theme-fade'); }, 400);
  });
  if (mq.addEventListener) mq.addEventListener('change', syncTheme);
  syncTheme();

  /* Header border + active section */
  var header = document.querySelector('.site-header');
  var navAs = Array.prototype.slice.call(links.querySelectorAll('a'));
  var secs = navAs.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
    var y = window.scrollY + 120, cur = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = secs.length - 1;
    navAs.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Sections fade in once as they scroll into view */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var blocks = document.querySelectorAll('section.block');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });
    blocks.forEach(function (b) { io.observe(b); });
    document.documentElement.classList.add('js-reveal');
  }

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reading progress bar */
  var bar = document.getElementById('progress');
  function onProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
  }
  window.addEventListener('scroll', onProgress, { passive: true }); window.addEventListener('resize', onProgress); onProgress();

  /* Hero counters count up once */
  if (!calm) document.querySelectorAll('[data-count]').forEach(function (el) {
    var end = parseInt(el.getAttribute('data-count'), 10); if (!(end > 0)) return;
    var t0 = null; el.textContent = '0';
    function step(ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 1100); el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); }
    setTimeout(function () { requestAnimationFrame(step); }, 350);
  });

  /* Rotating research topics in the hero */
  var rot = document.querySelector('.rotator');
  if (rot && !calm) {
    var words = JSON.parse(rot.getAttribute('data-words')), wi = 0, wEl = rot.querySelector('.rot-word');
    setInterval(function () {
      wEl.classList.add('out');
      setTimeout(function () { wi = (wi + 1) % words.length; wEl.textContent = words[wi]; wEl.classList.remove('out'); wEl.classList.add('in'); requestAnimationFrame(function () { requestAnimationFrame(function () { wEl.classList.remove('in'); }); }); }, 320);
    }, 2600);
  }

  /* Portrait tilts toward the pointer */
  var scope = document.querySelector('.scope');
  if (scope && !calm && window.matchMedia('(hover: hover)').matches) {
    scope.addEventListener('pointermove', function (e) {
      var r = scope.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      scope.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg'); scope.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg');
    });
    scope.addEventListener('pointerleave', function () { scope.style.setProperty('--rx', '0deg'); scope.style.setProperty('--ry', '0deg'); });
  }

  /* Cards light up where the pointer is */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.pub, .interest, .study, .conf, .course, .contact-row').forEach(function (c) {
      c.classList.add('spot');
      c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });
  }

  /* Floating back-to-top button */
  var topBtn = document.getElementById('to-top');
  topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); document.querySelector('.brand').focus({ preventScroll: true }); });
  function onTop() { topBtn.classList.toggle('show', window.scrollY > window.innerHeight * 0.9); }
  window.addEventListener('scroll', onTop, { passive: true }); onTop();

  /* Publication topic filters */
  var pfs = document.querySelectorAll('.pf'), pubs = document.querySelectorAll('.pub[data-topics]'), countEl = document.getElementById('pub-count');
  pfs.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter'), n = 0;
      pfs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      pubs.forEach(function (p) {
        var show = f === 'all' || (' ' + p.getAttribute('data-topics') + ' ').indexOf(' ' + f + ' ') > -1;
        if (show) n++;
        if (show && p.hidden) { p.hidden = false; p.classList.add('pub-in'); setTimeout(function () { p.classList.remove('pub-in'); }, 450); }
        else if (!show) p.hidden = true;
      });
      countEl.textContent = countEl.getAttribute('data-tpl').replace('{n}', n).replace('{total}', pubs.length);
    });
  });

  /* Copy buttons */
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      function fallback() {
        var el = b.parentElement.querySelector('a, .val');
        var r = document.createRange(); r.selectNodeContents(el);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        toast(T.copySelected);
      }
      try {
        navigator.clipboard.writeText(text).then(function () { b.textContent = T.copied; toast(T.copiedToast.replace('{value}', text)); setTimeout(function () { b.textContent = T.copy; }, 1800); }, fallback);
      } catch (e) { fallback(); }
    });
  });

  /* CV download: uses the viewer's download capability when hosted on Claude,
     otherwise the plain download link works as is. */
  var cvBtn = document.getElementById('cv-btn'), dl = null;
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then(function (d) { dl = d; }, function () {});
  }
  cvBtn.addEventListener('click', function (e) {
    if (!dl) return;
    e.preventDefault();
    fetch(cvBtn.getAttribute('href')).then(function (r) { if (!r.ok) throw new Error(); return r.blob(); })
      .then(function (blob) { return dl.save({ filename: 'Danisha-Sultana-CV.pdf', data: blob }); })
      .then(function () { toast(T.cvSaved); })
      .catch(function (err) {
        if (err && err.code === 'declined') return;
        if (err && err.code === 'rate_limited') { toast(T.cvBusy); return; }
        toast(T.cvError);
      });
  });

  /* Gallery lightbox */
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lb-img'), lbCap = document.getElementById('lb-cap'), lbClose = document.getElementById('lb-close'), lastBtn = null;
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; if (lastBtn) lastBtn.focus(); }
  document.querySelectorAll('.shot-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      lastBtn = b; var img = b.querySelector('img');
      lbImg.src = b.getAttribute('data-full'); lbImg.alt = img.alt;
      lbCap.textContent = b.parentElement.querySelector('figcaption').lastChild.textContent;
      lb.hidden = false; document.body.style.overflow = 'hidden'; lbClose.focus();
    });
  });
  lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if (e.key === 'Tab' && !lb.hidden) { e.preventDefault(); lbClose.focus(); } });
})();
