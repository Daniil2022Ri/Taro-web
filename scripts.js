/* ==========================================================================
   scripts.js — общий скрипт сайта
   - фон со звёздами (с учётом prefers-reduced-motion)
   - мобильное меню
   - появление блоков при скролле
   - переход в Telegram с готовым сообщением
   ========================================================================== */

(function () {
  'use strict';

  var TELEGRAM_USERNAME = 'ValeriaGadanie';

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------- Фон: звёзды ---------------------------- */

  function createStars() {
    var container = document.getElementById('starsBg');
    if (!container) return;

    // На мобильных и при reduced-motion анимация звёзд только мешает
    if (prefersReducedMotion) return;

    var isMobile = window.matchMedia('(max-width: 720px)').matches;
    var count = isMobile ? 35 : 70;
    var fragment = document.createDocumentFragment();

    for (var i = 0; i < count; i++) {
      var star = document.createElement('div');
      var size = Math.random() * 3 + 1;
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
      star.style.setProperty('--max-opacity', (Math.random() * 0.7 + 0.2).toFixed(2));
      star.style.animationDelay = (Math.random() * 5).toFixed(2) + 's';
      fragment.appendChild(star);
    }

    container.appendChild(fragment);
  }

  /* --------------------------- Мобильное меню -------------------------- */

  function initNav() {
    var burger = document.getElementById('navBurger');
    var links = document.getElementById('navLinks');
    if (!burger || !links) return;

    function setOpen(open) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      links.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    }

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    // Закрываем меню по клику на ссылку
    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    // Закрываем по Escape и при переходе на десктопную ширину
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  /* -------------------- Появление блоков при скролле -------------------- */

  function initReveal() {
    var elements = document.querySelectorAll('.fade-in');

    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function (el) { observer.observe(el); });

    // другие скрипты (отзывы) добавляют карточки позже — отдаём observer наружу
    window.siteRevealObserver = observer;
  }

  /* ----------------------------- Telegram ------------------------------ */

  function openTelegram(serviceName) {
    var hour = new Date().getHours();
    var greeting = 'Добрый день';
    if (hour >= 18 || hour < 5) greeting = 'Добрый вечер';
    else if (hour < 12) greeting = 'Доброе утро';

    var name = serviceName || 'Консультация';
    var type = name.indexOf('Ритуал') !== -1 ? 'ритуал' : 'расклад';
    var message = greeting + ', интересует ' + type + ' — ' + name;

    window.open(
      'https://t.me/' + TELEGRAM_USERNAME + '?text=' + encodeURIComponent(message),
      '_blank',
      'noopener'
    );
  }

  window.openTelegram = openTelegram;

  /* ------------------------------ Запуск ------------------------------- */

  function init() {
    createStars();
    initNav();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
