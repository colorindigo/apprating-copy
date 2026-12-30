// E16: включает сцену двух 3D-телефонов (phone3d/scene.js) на первом экране. Плоский телефон остаётся на месте, пока сцена не
// нарисовала первый кадр, и возвращается при выключении правки или если WebGL недоступен.
(function () {
  window.LMEdit = window.LMEdit || {};
  var src = document.currentScript && document.currentScript.src;
  var SCENE = new URL('phone3d/scene.js', src || location.href).href;
  var view = null, run = 0;
  function on() {
    if (document.documentElement.dataset.lmPage !== 'home') return;
    var stage = document.querySelector('.ar-stage .ar-scene'); if (!stage || stage.classList.contains('ar3d-on')) return;
    var my = ++run; stage.classList.remove('ar3d-no');
    import(SCENE).then(function (m) { return m.mount(stage, { cancelled: function () { return my !== run; } }); })
      .then(function (v) { if (!v) return; if (my !== run) { v.destroy(); return; } view = v; window.__ar3d = v; })
      .catch(function (e) { stage.classList.add('ar3d-no'); console.warn('E16', e); });   // WebGL нет — остаётся прежний вид с плашками
  }
  // сцена встаёт, как только React оживил первый экран: раньше нельзя — он сотрёт чужие узлы
  function ready(fn) {
    var n = 0, id = setInterval(function () {
      var s = document.querySelector('.ar-stage .ar-scene');
      if ((s && Object.keys(s).some(function (k) { return k.indexOf('__reactFiber') === 0; })) || ++n > 160) { clearInterval(id); setTimeout(fn, 120); }
    }, 50);
  }
  function off() { run++; if (view) { view.destroy(); view = null; window.__ar3d = null; } }
  window.LMEdit.E16 = {
    on: function () { ready(on); },
    off: off
  };
})();
