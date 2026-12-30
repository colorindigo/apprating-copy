// E24: поза телефонов с картинки. Метка на <html> переключает набор поз в phone3d/scene.js.
(function () {
  window.LMEdit = window.LMEdit || {};
  function refit() { requestAnimationFrame(function () { requestAnimationFrame(function () { if (window.__ar3d) window.__ar3d.resize(); }); }); }
  window.LMEdit.E24 = {
    early: true,   // только метка на <html>, до запуска React можно
    on: function () { if (document.documentElement.dataset.lmPage !== 'home') return; document.documentElement.dataset.arPhones = 'ref'; refit(); },
    off: function () { delete document.documentElement.dataset.arPhones; refit(); }
  };
})();
