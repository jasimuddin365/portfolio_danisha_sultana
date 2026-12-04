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

  /* Drifting microplastic fragments around the lens */
  var cv = document.getElementById('particles'), ctx = cv.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var parts = [], W = 0, H = 0, raf = 0, colors = [];
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    colors = ['--particle-a', '--particle-b', '--particle-c', '--accent'].map(function (k) { return cs.getPropertyValue(k).trim(); });
  }
  function size() {
    var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function seed() {
    parts = [];
    for (var i = 0; i < 34; i++) {
      var a = Math.random() * Math.PI * 2, rr = 0.40 + Math.random() * 0.10;
      parts.push({ a: a, r: rr, s: (Math.random() * 0.0016 + 0.0005) * (Math.random() < .5 ? -1 : 1),
        kind: Math.random() < 0.35 ? 'fiber' : (Math.random() < 0.5 ? 'frag' : 'bead'),
        size: 2 + Math.random() * 4.5, rot: Math.random() * Math.PI, vr: (Math.random() - .5) * 0.01,
        c: Math.floor(Math.random() * 4), wob: Math.random() * 6.28 });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    var cx = W / 2, cy = H / 2, R = Math.min(W, H);
    parts.forEach(function (p) {
      var rad = R * (p.r + Math.sin(p.wob) * 0.008);
      var x = cx + Math.cos(p.a) * rad, y = cy + Math.sin(p.a) * rad;
      ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot);
      ctx.fillStyle = colors[p.c]; ctx.strokeStyle = colors[p.c]; ctx.globalAlpha = 0.8;
      if (p.kind === 'fiber') {
        ctx.lineWidth = 1.4; ctx.lineCap = 'round'; ctx.beginPath();
        ctx.moveTo(-p.size * 2.2, 0); ctx.quadraticCurveTo(0, p.size * 1.2, p.size * 2.2, -p.size * 0.3); ctx.stroke();
      } else if (p.kind === 'frag') {
        ctx.beginPath(); ctx.moveTo(-p.size, -p.size * .6); ctx.lineTo(p.size * .9, -p.size * .8); ctx.lineTo(p.size * .6, p.size * .7); ctx.lineTo(-p.size * .7, p.size * .5); ctx.closePath(); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, p.size * .55, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });
  }
  function step() {
    parts.forEach(function (p) { p.a += p.s; p.rot += p.vr; p.wob += 0.02; });
    draw(); raf = requestAnimationFrame(step);
  }
  function start() { cancelAnimationFrame(raf); readColors(); size(); draw(); if (!reduce.matches && !document.hidden) raf = requestAnimationFrame(step); }
  seed(); start();
  window.addEventListener('resize', start);
  document.addEventListener('visibilitychange', start);
  if (reduce.addEventListener) reduce.addEventListener('change', start);
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  if (mq.addEventListener) mq.addEventListener('change', function () { readColors(); draw(); });
  new MutationObserver(function () { readColors(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
