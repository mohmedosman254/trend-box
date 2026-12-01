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
    band.appendChild(el('div', 'cta-line', 'الدفع كاش عند الاستلام · يوجد شحن لجميع المحافظات · التوصيل من 3 لـ 5 أيام'));
    var actions = el('div', 'hero-actions');
    var a1 = el('a', 'btn btn-primary', 'فورم الطلب');
    a1.href = FORM; a1.target = '_blank'; a1.rel = 'noopener';
    var a2 = el('a', 'btn btn-wa', 'واتساب');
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
    if (p.imgs && p.imgs.length) {
      var strip = el('div', 'strip');
      p.imgs.forEach(function (n, i) {
        var img = document.createElement('img');
        img.src = n;
        img.alt = p.name + ' - صورة ' + (i + 1);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 140; img.height = 175;
        strip.appendChild(img);
      });
      row.appendChild(strip);
    }
    return row;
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
