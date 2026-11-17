/* ==========================================================================
   reviews_scripts.js — отзывы
   - «Случайный отзыв» в спойлере
   - сетка из всех отзывов (картинки грузятся лениво)
   - кнопка «Смотреть все отзывы»
   ========================================================================== */

(function () {
  'use strict';

  var REVIEWS_COUNT = 36;
  var reviewsPath = function (i) { return '/img/reviews/' + i + '.jpg'; };

  function randomReviewNumber() {
    return Math.floor(Math.random() * REVIEWS_COUNT) + 1;
  }

  /* ------------------------- Сетка всех отзывов ------------------------ */

  function generateReviewsGrid() {
    var grid = document.getElementById('reviewsGrid');
    if (!grid) return;

    var fragment = document.createDocumentFragment();

    for (var i = 1; i <= REVIEWS_COUNT; i++) {
      var card = document.createElement('div');
      card.className = 'service-card fade-in';

      var link = document.createElement('a');
      link.href = reviewsPath(i);
      link.setAttribute('data-fancybox', 'reviews-gallery');
      link.setAttribute('data-caption', 'Отзыв клиента №' + i);

      var img = document.createElement('img');
      img.src = reviewsPath(i);
      img.alt = 'Отзыв клиента №' + i + ' о раскладе Таро';
      img.className = 'tarot-card-img review-img';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 960;
      img.height = 1280;

      link.appendChild(img);
      card.appendChild(link);
      fragment.appendChild(card);
    }

    grid.appendChild(fragment);

    // Подключаем анимацию появления, если observer уже создан
    if (window.siteRevealObserver) {
      grid.querySelectorAll('.fade-in').forEach(function (el) {
        window.siteRevealObserver.observe(el);
      });
    } else {
      grid.querySelectorAll('.fade-in').forEach(function (el) {
        el.classList.add('visible');
      });
    }
  }

  /* --------------------------- Случайный отзыв ------------------------- */

  function showRandomReview() {
    var image = document.getElementById('reviewImage');
    var link = document.getElementById('reviewLink');
    if (!image || !link) return;

    var number = randomReviewNumber();
    var path = reviewsPath(number);

    image.src = path;
    image.alt = 'Отзыв клиента №' + number + ' о раскладе Таро';
    link.href = path;
    link.setAttribute('data-caption', 'Отзыв клиента №' + number);
  }

  /* ------------------------------ Спойлер ------------------------------ */

  function initReviewSpoiler() {
    var content = document.getElementById('reviewSpoilerContent');
    var toggle = document.getElementById('reviewSpoilerToggle');
    if (!content || !toggle) return;

    toggle.addEventListener('click', function () {
      var open = !content.classList.contains('open');
      content.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) showRandomReview();
    });
  }

  /* --------------------- Кнопка «все отзывы» -------------------------- */

  function initReviewsPanel() {
    var panel = document.getElementById('reviewsPanel');
    var button = document.getElementById('reviewsToggleBtn');
    var title = document.getElementById('reviewsToggle');
    if (!panel || !button) return;

    button.addEventListener('click', function () {
      var open = !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (title) title.classList.toggle('is-open', open);
      button.textContent = open ? '✕ Закрыть отзывы' : '✨ Смотреть все отзывы';

      if (open) {
        setTimeout(function () {
          panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 250);
      }
    });
  }

  function init() {
    initReviewSpoiler();
    initReviewsPanel();
    showRandomReview();
    generateReviewsGrid();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
