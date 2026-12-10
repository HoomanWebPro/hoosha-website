/* main.js: منو، فیلتر گالری، پنجره جزئیات، قبل و بعد، فرم */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  /* ----- منوی همبرگری ----- */
  var burger = $('.burger'), menu = $('#menu');
  function toggleMenu(open) {
    menu.classList.toggle('open', open);                    // نمایش یا مخفی کردن پنل
    burger.setAttribute('aria-expanded', open);             // اعلام وضعیت به صفحه‌خوان
    document.body.classList.toggle('lock', open);           // قفل اسکرول پشت منو
  }
  burger.addEventListener('click', function () { toggleMenu(!menu.classList.contains('open')); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { toggleMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleMenu(false); });
  window.addEventListener('resize', function () { if (innerWidth > 860) toggleMenu(false); }); // برگشت به دسکتاپ
  /* ----- فیلتر گالری ----- */
  var fb = $$('.filters button'), works = $$('.work');
  fb.forEach(function (b) { b.addEventListener('click', function () {
    fb.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    works.forEach(function (w) { w.hidden = !(b.dataset.f === 'all' || w.dataset.cat === b.dataset.f); });
  }); });
  /* ----- پنجره جزئیات کار ----- */
  var dlg = $('#dlg');
  works.forEach(function (w) { w.addEventListener('click', function () {
    $('#dt').textContent = w.dataset.t; $('#dd').textContent = w.dataset.d;
    dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', '');
  }); });
  $('#dc').addEventListener('click', function () { dlg.close ? dlg.close() : dlg.removeAttribute('open'); });
  /* ----- اسلایدر قبل و بعد ----- */
  var ba = $('#ba');
  if (ba) $('input', ba).addEventListener('input', function (e) { ba.style.setProperty('--p', e.target.value + '%'); });
  /* ----- فرم تماس: انتخاب خدمت از آدرس و ارسال بدون بارگذاری مجدد ----- */
  var f = $('#qf');
  if (f) {
    var s = new URLSearchParams(location.search).get('service'); if (s) $('#service').value = s;
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var m = $('#msg');
      if (!f.name.value.trim() || !f.phone.value.trim()) { m.textContent = 'نام و شماره تماس را وارد کنید.'; return; }
      fetch(f.action, { method: 'POST', body: new FormData(f) }).then(function (r) { return r.json(); }).then(function (j) {
        m.textContent = j.ok ? 'درخواست شما ثبت شد. به‌زودی تماس می‌گیرم.' : 'ارسال نشد. لطفاً تماس بگیرید.';
        if (j.ok) { f.reset(); if (window.trackEvent) trackEvent('generate_lead', true); } // رویداد تبدیل گوگل ادز
      }).catch(function () { m.textContent = 'ارسال نشد. لطفاً تماس بگیرید.'; });
    });
  }
})();
