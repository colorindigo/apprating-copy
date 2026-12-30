// E22: второй вариант первого экрана. Метка на <html> переключает сцену телефонов (phone3d/scene.js) на «пара целиком, тень на полу».
(function () {
  window.LMEdit = window.LMEdit || {};
  function refit() { requestAnimationFrame(function () { requestAnimationFrame(function () { if (window.__ar3d) window.__ar3d.resize(); }); }); }
  window.LMEdit.E22 = {
    early: true,   // только метка на <html>, до запуска React можно
    on: function () { if (document.documentElement.dataset.lmPage !== 'home') return; document.documentElement.dataset.arHero = 'split'; refit(); },
    off: function () { delete document.documentElement.dataset.arHero; refit(); }
  };
})();
