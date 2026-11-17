/* ==========================================================================
   fancybox-init.js — инициализация галереи.
   Скрипт терпит, если Fancybox не загрузился (CDN недоступен, офлайн):
   тогда ссылки на картинки просто открываются как обычные ссылки.
   ========================================================================== */

(function () {
  'use strict';

  function init() {
    if (typeof Fancybox === 'undefined') return;

    Fancybox.bind('[data-fancybox]', {
      // На мобильных листаем свайпом, на десктопе — стрелками
      dragToClose: true,
      Images: {
        zoomable: true
      },
      Toolbar: {
        display: {
          left: ['infobar'],
          middle: [],
          right: ['zoomIn', 'zoomOut', 'toggle1to1', 'rotateCCW', 'rotateCW', 'flipX', 'flipY', 'close']
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
