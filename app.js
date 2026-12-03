(function () {
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSeDNEdkQE_Pn29zikDhM7HK0GEUhW3vOiBtlC297rjsBY5kwA/viewform';
  var WA = 'https://wa.me/201134749496';
  var EVERY = 8; // CTA band after every 8 products

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function ctaBand() {
    var band = el('div', 'cta-band');
    band.appendChild(el('div', 'cta-title', 'اطلب دلوقتي'));
    band.appendChild(el('div', 'cta-line', 'الدفع كاش عند الاستلام · شحن لجميع المحافظات'));
    var actions = el('div', 'hero-actions');
    var a1 = el('a', 'btn btn-primary', 'فورم الطلب');
    a1.href = FORM; a1.target = '_blank'; a1.rel = 'noopener';
    var a2 = el('a', 'btn btn-wa', 'واتساب: 01134749496');
    a2.href = WA; a2.target = '_blank'; a2.rel = 'noopener';
    actions.appendChild(a1); actions.appendChild(a2);
    band.appendChild(actions);
    return band;
  }

  function itemRow(p, num) {
    var row = el('div', 'item');
    var top = el('div', 'item-top');
    top.appendChild(el('span', 'num', String(num)));
    var meta = el('div', 'meta');
    meta.appendChild(el('div', 'name', p.name));
    meta.appendChild(el('div', 'code', 'كود ' + p.code));
    top.appendChild(meta);
    top.appendChild(el('span', 'price', p.price + ' جنيه'));
    row.appendChild(top);
    if (p.mat && p.mat.length) row.appendChild(el('div', 'det', '🧵 الخامة: ' + p.mat.join('، ')));
    if (p.sizes) row.appendChild(el('div', 'det', '📏 المقاسات المتاحة: ' + p.sizes));
    if (p.colors && p.colors.length) row.appendChild(el('div', 'det', '🎨 الألوان: ' + p.colors.join('، ')));
    if (p.imgs && p.imgs.length) {
      var grid = el('div', 'grid2');
      p.imgs.slice(0, 2).forEach(function (n, i) {
        var img = document.createElement('img');
        img.src = n;
        img.alt = p.name + ' - صورة ' + (i + 1);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.setAttribute('data-i', i);
        grid.appendChild(img);
      });
      grid.addEventListener('click', function (ev) {
        var t = ev.target;
        if (t && t.tagName === 'IMG') openViewer(p, parseInt(t.getAttribute('data-i'), 10) || 0);
      });
      row.appendChild(grid);
      var strip = el('div', 'strip');
      p.imgs.slice(2).forEach(function (n, i2) {
        var i = i2 + 2;
        var img = document.createElement('img');
        img.src = n;
        img.alt = p.name + ' - صورة ' + (i + 1);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 140; img.height = 175;
        img.setAttribute('data-i', i);
        strip.appendChild(img);
      });
      strip.addEventListener('click', function (ev) {
        var t = ev.target;
        if (t && t.tagName === 'IMG') openViewer(p, parseInt(t.getAttribute('data-i'), 10) || 0);
      });
      row.appendChild(strip);
    }
    return row;
  }


  // ---- Lightbox viewer ----
  var vw = null, track = null, counter = null, vtitle = null, cur = 0, total = 0, lastFocus = null;
  function buildViewer() {
    vw = el('div', 'viewer');
    vw.setAttribute('role', 'dialog'); vw.setAttribute('aria-modal', 'true');
    vw.hidden = true;
    var bar = el('div', 'v-bar');
    var close = el('button', 'v-close', '\u2715');
    close.type = 'button'; close.setAttribute('aria-label', 'إغلاق');
    close.addEventListener('click', closeViewer);
    vtitle = el('div', 'v-title');
    counter = el('div', 'v-count');
    bar.appendChild(close); bar.appendChild(vtitle); bar.appendChild(counter);
    track = el('div', 'v-track');
    track.addEventListener('scroll', function () {
      var i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== cur && i >= 0 && i < total) { cur = i; upd(); }
    }, { passive: true });
    var prev = el('button', 'v-nav v-prev', '\u2039'); prev.type = 'button'; prev.setAttribute('aria-label', 'السابقة');
    var next = el('button', 'v-nav v-next', '\u203A'); next.type = 'button'; next.setAttribute('aria-label', 'التالية');
    prev.addEventListener('click', function () { go(cur - 1); });
    next.addEventListener('click', function () { go(cur + 1); });
    vw.addEventListener('click', function (e) { if (e.target === track || e.target === vw) closeViewer(); });
    vw.appendChild(bar); vw.appendChild(track); vw.appendChild(prev); vw.appendChild(next);
    document.body.appendChild(vw);
    document.addEventListener('keydown', function (e) {
      if (vw.hidden) return;
      if (e.key === 'Escape') closeViewer();
      else if (e.key === 'ArrowLeft') go(cur - 1);
      else if (e.key === 'ArrowRight') go(cur + 1);
    });
    window.addEventListener('popstate', function () { if (!vw.hidden) hideViewer(); });
  }
  function upd() { counter.textContent = (cur + 1) + ' / ' + total; }
  function go(i) {
    if (i < 0 || i >= total) return;
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  }
  function openViewer(p, idx) {
    if (!vw) buildViewer();
    lastFocus = document.activeElement;
    track.textContent = '';
    total = p.imgs.length; cur = idx;
    vtitle.textContent = p.name + ' · ' + p.price + ' جنيه';
    p.imgs.forEach(function (n, i) {
      var slide = el('div', 'v-slide');
      var im = document.createElement('img');
      im.src = n; im.alt = p.name + ' - صورة ' + (i + 1);
      im.decoding = 'async';
      if (Math.abs(i - idx) > 1) im.loading = 'lazy';
      slide.appendChild(im); track.appendChild(slide);
    });
    vw.hidden = false;
    document.documentElement.classList.add('v-open');
    track.scrollLeft = idx * track.clientWidth;
    upd();
    try { history.pushState({ v: 1 }, ''); } catch (e) {}
  }
  function hideViewer() {
    vw.hidden = true;
    document.documentElement.classList.remove('v-open');
    track.textContent = '';
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {}
  }
  function closeViewer() {
    if (history.state && history.state.v) history.back(); else hideViewer();
  }

  var main = document.getElementById('catalog');
  var num = 0;
  DATA.sections.forEach(function (section) {
    var h = el('h2', 'section-title', section.label);
    main.appendChild(h);
    section.items.forEach(function (p, i) {
      num += 1;
      main.appendChild(itemRow(p, num));
      if (i < section.items.length - 1 && (i + 1) % EVERY === 0) {
        main.appendChild(ctaBand());
      }
    });
    main.appendChild(ctaBand());
  });
})();
