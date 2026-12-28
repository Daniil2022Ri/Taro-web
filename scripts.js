/* ==========================================================================
   scripts.js — общий скрипт сайта
   - фон со звёздами (с учётом prefers-reduced-motion)
   - мобильное меню
   - появление блоков при скролле
   - переход в Telegram с готовым сообщением
   - случайная карта дня
   - случайный отзыв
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

    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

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

  /* --------------------- Общая логика для картинок --------------------- */

  function checkImage(url) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(true); };
      img.onerror = function () { resolve(false); };
      img.src = url;
    });
  }

  /**
   * Ищем существующие файлы по шаблону.
   * @param {string} basePath — папка, например '/img/day_card/'
   * @param {string} prefix   — префикс имени, например 'Card_' или ''
   * @param {string} ext      — расширение, например '.jpg'
   * @param {number} max      — максимум проверяемых номеров
   * @param {boolean} stopOnGap — остановиться после двух пропусков подряд
   */
  async function findAvailableFiles(basePath, prefix, ext, max, stopOnGap) {
    var available = [];

    for (var i = 1; i <= max; i++) {
      var url = basePath + prefix + i + ext;
      var exists = await checkImage(url);

      if (exists) {
        available.push(url);
      } else if (stopOnGap) {
        var nextUrl = basePath + prefix + (i + 1) + ext;
        var nextExists = await checkImage(nextUrl);
        if (!nextExists) break;
      }
    }

    return available;
  }

  function applyRandomFile(files, linkId, imgId, fallback) {
    var url = files.length
      ? files[Math.floor(Math.random() * files.length)]
      : fallback;

    if (!url) return;

    var link = document.getElementById(linkId);
    var img = document.getElementById(imgId);

    if (link) link.setAttribute('href', url);
    if (img) img.setAttribute('src', url);
  }

  /* --------------------------- Карта дня ------------------------------- */

  async function initDayCard() {
    var cards = await findAvailableFiles('/img/day_card/', 'Card_', '.jpg', 68, false);
    applyRandomFile(cards, 'link-to-card', 'cardImage', '/img/day_card/Card_1.jpg');
  }

  /* ----------------------------- Отзывы -------------------------------- */

 var reviewsCache = null;

  async function loadReviews() {
    if (reviewsCache) return reviewsCache;
    reviewsCache = await findAvailableFiles('/img/reviews/', '', '.jpg', 84);
    return reviewsCache;
  }

  async function initRandomReview() {
    var reviews = await loadReviews();
    applyRandomFile(reviews, 'reviewLink', 'reviewImage', '/img/reviews/1.jpg');
  }

  async function initReviewsPanel() {
    var btn = document.getElementById('reviewsToggleBtn');
    if (!btn) return;

    var panelId = btn.getAttribute('aria-controls') || 'reviewsPanel';
    var panel = document.getElementById(panelId);

    if (!panel) {
      panel = document.createElement('div');
      panel.id = panelId;
      panel.className = 'reviews-panel';
      panel.hidden = true;
      btn.parentNode.insertAdjacentElement('afterend', panel);
    }

    var built = false;

    function buildPanel(reviews) {
      if (built) return;
      built = true;

      panel.innerHTML = '';
      var grid = document.createElement('div');
      grid.className = 'reviews-grid';

      reviews.forEach(function (url, idx) {
        var a = document.createElement('a');
        a.href = url;
        a.className = 'review-link';
        a.setAttribute('data-fancybox', 'reviews-all');
        a.setAttribute('data-caption', 'Отзыв клиента #' + (idx + 1));

        var img = document.createElement('img');
        img.src = url;
        img.alt = 'Отзыв клиента о раскладе Таро';
        img.className = 'review-img';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 960;
        img.height = 1280;

        a.appendChild(img);
        grid.appendChild(a);
      });

      panel.appendChild(grid);
    }

    btn.addEventListener('click', async function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        btn.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
        return;
      }

      btn.setAttribute('aria-expanded', 'true');

      if (!built) {
        btn.disabled = true;
        var reviews = await loadReviews();
        buildPanel(reviews);
        btn.disabled = false;
      }

      panel.hidden = false;
    });
  }


  /* ------------------------------ Запуск ------------------------------- */

  function init() {
    createStars();
    initNav();
    initReveal();
    initDayCard();
    initRandomReview();
    initReviewsPanel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
