/* ==========================================================================
   filter.js — сворачиваемые секции «Расклады» и «Ритуалы»,
   поиск по названию/описанию и фильтры по категориям.
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Универсальная связка «заголовок — панель».
   * Заголовок получает role=button/tabindex/aria-expanded и работает с клавиатуры.
   */
  function initCollapsible(config) {
    var toggle = document.getElementById(config.toggleId);
    var panel = document.getElementById(config.panelId);
    var search = document.getElementById(config.searchId);
    if (!toggle || !panel) return;

    toggle.setAttribute('role', 'button');
    toggle.setAttribute('tabindex', '0');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', config.panelId);

    function setOpen(open) {
      toggle.classList.toggle('is-open', open);
      panel.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && search) {
        setTimeout(function () { search.focus(); }, 350);
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!panel.classList.contains('is-open'));
    });

    toggle.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setOpen(!panel.classList.contains('is-open'));
      }
    });
  }

  /**
   * Поиск + фильтр по категориям.
   * Карточки с категорией «all» (общие расклады) остаются видимыми
   * при любом выбранном фильтре — раньше они из выдачи пропадали.
   */
  function initFilter(config) {
    var grid = document.getElementById(config.gridId);
    var search = document.getElementById(config.searchId);
    if (!grid) return;

    var cards = grid.querySelectorAll('.service-card');
    var buttons = document.querySelectorAll(config.buttonSelector);
    var category = 'all';
    var query = '';

    function cardCategory(card) {
      return card.dataset[config.dataKey] || 'all';
    }

    function apply() {
      var q = query.toLowerCase().trim();

      cards.forEach(function (card) {
        var cat = cardCategory(card);
        var nameEl = card.querySelector('.service-name');
        var descEl = card.querySelector('.service-desc');
        var name = nameEl ? nameEl.textContent.toLowerCase() : '';
        var desc = descEl ? descEl.textContent.toLowerCase() : '';

        var matchCategory = category === 'all' ||
          (' ' + cat + ' ').indexOf(' ' + category + ' ') !== -1;
        var matchQuery = !q || name.indexOf(q) !== -1 || desc.indexOf(q) !== -1;

        card.classList.toggle('hidden', !(matchCategory && matchQuery));
      });
    }

    if (search) {
      search.addEventListener('input', function (event) {
        query = event.target.value;
        apply();
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var next = button.dataset[config.categoryKey];
        var isActive = button.classList.contains('active');

        buttons.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });

        if (isActive && next !== 'all') {
          category = 'all';
          var allButton = document.querySelector(config.buttonSelector + '[data-' +
            config.categoryAttr + '="all"]');
          if (allButton) {
            allButton.classList.add('active');
            allButton.setAttribute('aria-pressed', 'true');
          }
        } else {
          category = next;
          button.classList.add('active');
          button.setAttribute('aria-pressed', 'true');
        }

        apply();
      });
    });

    apply();
  }

  function init() {
    initCollapsible({
      toggleId: 'raskladiToggle',
      panelId: 'raskladiPanel',
      searchId: 'orderSearch'
    });
    initCollapsible({
      toggleId: 'ritualiToggle',
      panelId: 'ritualiPanel',
      searchId: 'ritualiSearch'
    });

    initFilter({
      gridId: 'servicesGrid',
      searchId: 'orderSearch',
      buttonSelector: '.filter-btn[data-category]',
      categoryAttr: 'category',
      categoryKey: 'category',
      dataKey: 'category'
    });

    initFilter({
      gridId: 'ritualiGrid',
      searchId: 'ritualiSearch',
      buttonSelector: '.filter-btn[data-ritual-category]',
      categoryAttr: 'ritual-category',
      categoryKey: 'ritualCategory',
      dataKey: 'ritualCategory'
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
