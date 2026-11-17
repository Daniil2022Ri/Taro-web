/* ==========================================================================
   dayCard.js — «Карта дня»
   Карта выбирается детерминированно по дате: в течение дня она не меняется,
   даже если закрыть и снова открыть блок или перезагрузить страницу.
   ========================================================================== */

(function () {
  'use strict';

  var CARDS_COUNT = 36;

  function dayNumber(date) {
    var start = new Date(date.getFullYear(), 0, 0);
    return Math.floor((date - start) / 86400000);
  }

  /** Стабильный номер карты дня: 1..CARDS_COUNT */
  function getDailyCardNumber() {
    var now = new Date();
    var seed = dayNumber(now) + now.getFullYear() * 3;
    // Простое перемешивание, чтобы карты не шли строго по порядку
    var index = (seed * 7 + 13) % CARDS_COUNT;
    return index + 1;
  }

  function cardPath(number) {
    return '/img/day_card/Card_' + number + '.jpg';
  }

  function initCardOfDay() {
    var spoiler = document.getElementById('cardSpoiler');
    var toggle = document.getElementById('cardSpoilerToggle');
    var image = document.getElementById('cardImage');
    var link = document.getElementById('link-to-card');
    if (!spoiler || !toggle || !image || !link) return;

    var number = getDailyCardNumber();
    var path = cardPath(number);

    // Карта показывается сразу — без пустого src и битой картинки
    image.src = path;
    image.alt = 'Карта дня Таро — выпуск на ' + new Date().toLocaleDateString('ru-RU');
    link.href = path;

    // Заранее подгружаем большую версию для галереи
    var preload = new Image();
    preload.src = path;

    function setOpen(open) {
      spoiler.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', function () {
      setOpen(!spoiler.classList.contains('open'));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCardOfDay);
  } else {
    initCardOfDay();
  }
})();
