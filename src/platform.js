(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.StarTrail = root.StarTrail || {};
    root.StarTrail.platform = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var hasTT = typeof tt !== 'undefined' && tt && typeof tt.createCanvas === 'function';
  var lastShow = null;
  var sidebarSupported = false;

  function track(event, data) {
    try {
      if (hasTT && typeof tt.reportAnalytics === 'function') {
        tt.reportAnalytics(event, data || {});
      }
    } catch (e) { /* 埋点失败不影响游戏 */ }
  }

  if (hasTT) {
    // 崩溃/未处理异常上报到抖音数据分析（有则报，没有则只打 console）。
    if (typeof tt.onError === 'function') {
      tt.onError(function (err) {
        var msg = String((err && err.message) || err || '').slice(0, 200);
        console.error('[STAR_TRAIL_ERROR]', msg, err);
        track('js_error', { message: msg });
      });
    }
    if (typeof tt.onUnhandledRejection === 'function') {
      tt.onUnhandledRejection(function (res) {
        var msg = String((res && res.reason && res.reason.message) || res && res.reason || '').slice(0, 200);
        console.error('[STAR_TRAIL_REJECTION]', msg);
        track('js_rejection', { message: msg });
      });
    }
    // 侧边栏复访是抖音小游戏必接能力：启动时就注册 onShow，避免热启动丢失回调。
    if (typeof tt.onShow === 'function') {
      tt.onShow(function (res) { lastShow = res || {}; });
    }
    if (typeof tt.checkScene === 'function') {
      tt.checkScene({
        scene: 'sidebar',
        success: function (res) { sidebarSupported = !!(res && res.isExist); },
        fail: function () { sidebarSupported = false; }
      });
    }
  }

  function canUseSidebar() {
    return hasTT && sidebarSupported !== false;
  }

  function isFromSidebar() {
    var s = lastShow || {};
    return s.scene === 'sidebar' || s.launchFrom === 'sidebar' || s.from === 'sidebar';
  }

  function openSidebar() {
    if (!hasTT || typeof tt.navigateToScene !== 'function') return false;
    try {
      track('sidebar_open', {});
      tt.navigateToScene({
        scene: 'sidebar',
        fail: function () { /* 用户取消或宿主不支持，静默 */ }
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  function getSize() {
    if (hasTT) {
      var s = tt.getSystemInfoSync();
      return { width: s.windowWidth, height: s.windowHeight, dpr: s.pixelRatio || 1 };
    }
    return {
      width: window.innerWidth,
      height: window.innerHeight,
      dpr: window.devicePixelRatio || 1
    };
  }

  function createCanvas() {
    if (hasTT) {
      var c = tt.createCanvas();
      var s = getSize();
      c.width = Math.floor(s.width * s.dpr);
      c.height = Math.floor(s.height * s.dpr);
      return c;
    }
    var el = document.getElementById('game');
    if (!el) throw new Error('找不到 #game canvas');
    return el;
  }

  function onPointer(handler) {
    if (hasTT) {
      tt.onTouchStart(function (e) {
        var t = e.touches && e.touches[0];
        if (t) handler({ type: 'down', x: t.clientX, y: t.clientY });
      });
      tt.onTouchMove(function (e) {
        var t = e.touches && e.touches[0];
        if (t) handler({ type: 'move', x: t.clientX, y: t.clientY });
      });
      tt.onTouchEnd(function (e) {
        var t = e.changedTouches && e.changedTouches[0];
        handler({ type: 'up', x: t ? t.clientX : 0, y: t ? t.clientY : 0 });
      });
      return;
    }

    var canvas = createCanvas();
    var dragging = false;
    function point(e) {
      var r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      var p = point(e);
      handler({ type: 'down', x: p.x, y: p.y });
      try { if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic events */ }
      e.preventDefault();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var p = point(e);
      handler({ type: 'move', x: p.x, y: p.y });
      e.preventDefault();
    });
    canvas.addEventListener('pointerup', function (e) {
      dragging = false;
      var p = point(e);
      handler({ type: 'up', x: p.x, y: p.y });
      e.preventDefault();
    });
    canvas.addEventListener('pointercancel', function () { dragging = false; });
  }

  function getItem(key) {
    try {
      if (hasTT) return tt.getStorageSync(key) || null;
      return window.localStorage.getItem(key);
    } catch (e) { return null; }
  }

  function setItem(key, value) {
    try {
      if (hasTT) { tt.setStorageSync(key, value); return true; }
      window.localStorage.setItem(key, value);
      return true;
    } catch (e) { return false; }
  }

  function share(title) {
    try {
      if (hasTT && typeof tt.shareAppMessage === 'function') {
        tt.shareAppMessage({ title: title });
        return true;
      }
    } catch (e) { /* ignore */ }
    return false;
  }

  function raf(cb) {
    if (typeof requestAnimationFrame === 'function') return requestAnimationFrame(cb);
    return setTimeout(function () { cb(Date.now()); }, 16);
  }

  return {
    isDouyin: hasTT,
    track: track,
    canUseSidebar: canUseSidebar,
    isFromSidebar: isFromSidebar,
    openSidebar: openSidebar,
    getSize: getSize,
    createCanvas: createCanvas,
    onPointer: onPointer,
    getItem: getItem,
    setItem: setItem,
    share: share,
    raf: raf
  };
});
