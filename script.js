// ===== النخيل — سكربت بسيط =====
document.addEventListener('DOMContentLoaded', function () {
  // قائمة الموبايل
  var burger = document.querySelector('.burger');
  var mobile = document.querySelector('.mobile-menu');
  if (burger && mobile) {
    burger.addEventListener('click', function () {
      var open = mobile.style.display === 'block';
      mobile.style.display = open ? 'none' : 'block';
    });
    mobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { mobile.style.display = 'none'; });
    });
  }

  // تابات المنيو
  var tabs = document.querySelectorAll('.menu-tabs button');
  var panels = document.querySelectorAll('.menu-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
      tab.setAttribute('aria-selected', 'true');
      panels.forEach(function (p) { p.hidden = p.dataset.cat !== tab.dataset.cat; });
    });
  });

  // ظهور تدريجي
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // السنة في الفوتر
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }
});
