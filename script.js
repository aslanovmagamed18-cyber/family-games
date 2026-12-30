(function () {
  'use strict';

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.guide-tab'));
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-guide-tab]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-guide-panel]'));
  var guideSection = document.getElementById('guide');

  function activate(game, shouldScroll) {
    if (!game) return;
    var exists = panels.some(function (panel) { return panel.getAttribute('data-guide-panel') === game; });
    if (!exists) return;

    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-guide-panel') !== game;
    });

    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-guide-tab') === game;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
    });

    document.body.setAttribute('data-game', game);

    if (shouldScroll && guideSection && typeof guideSection.scrollIntoView === 'function') {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      guideSection.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var isTab = trigger.classList.contains('guide-tab');
      activate(trigger.getAttribute('data-guide-tab'), !isTab);
      if (isTab) trigger.focus();
    });
  });

  tabs.forEach(function (tab, index) {
    tab.addEventListener('keydown', function (event) {
      var nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      var nextTab = tabs[nextIndex];
      activate(nextTab.getAttribute('data-guide-tab'), false);
      nextTab.focus();
    });
  });

  var initial = document.body.getAttribute('data-game') || 'owl';
  activate(initial, false);
})();
