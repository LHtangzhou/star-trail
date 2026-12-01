(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./platform.js'), require('./levels.js'), require('./engine.js'), require('./render.js'));
  } else {
    root.StarTrail = root.StarTrail || {};
    root.StarTrail.main = factory(root.StarTrail.platform, root.StarTrail.levels, root.StarTrail.engine, root.StarTrail.render);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (platform, levels, engine, render) {
  'use strict';

  var LEVELS = levels.LEVELS;
  var KEY = 'starTrailProgress.v1';

  function loadProgress() {
    var raw = platform.getItem(KEY);
    var data = null;
    try { data = raw ? JSON.parse(raw) : null; } catch (e) { data = null; }
    if (!data || typeof data !== 'object') data = {};
    return {
      unlocked: Math.max(1, Math.min(LEVELS.length, data.unlocked || 1)),
      stars: data.stars && typeof data.stars === 'object' ? data.stars : {}
    };
  }

  function saveProgress(p) {
    platform.setItem(KEY, JSON.stringify(p));
  }

  function start() {
    var canvas = platform.createCanvas();
    var renderer = render.createRenderer(canvas, platform);
    var progress = loadProgress();
    var index = 0;
    var game = engine.createGame(LEVELS[index]);
    var dragging = false;
    var lastNode = -1;
    var messageTimer = null;
    var hintTimer = null;
    var launch = (typeof tt !== 'undefined' && typeof tt.getLaunchOptionsSync === 'function')
      ? tt.getLaunchOptionsSync()
      : null;
    var DEBUG = !!(launch && launch.query && launch.query.debug === '1');
    var ui = {
      screen: 'play',
      message: '',
      hint: null,
      progress: progress,
      levels: LEVELS
    };

    function message(text) {
      ui.message = text || '';
      if (messageTimer) clearTimeout(messageTimer);
      if (text) {
        messageTimer = setTimeout(function () { ui.message = ''; }, 1600);
      }
    }

    function clearHint() {
      ui.hint = null;
      if (hintTimer) { clearTimeout(hintTimer); hintTimer = null; }
    }

    function loadLevel(i) {
      index = Math.max(0, Math.min(LEVELS.length - 1, i));
      game = engine.createGame(LEVELS[index]);
      ui.screen = 'play';
      ui.message = '';
      clearHint();
      lastNode = -1;
      dragging = false;
      renderer.clearDrag();
      platform.track('level_start', { level: LEVELS[index].id });
    }

    function complete() {
      var id = game.level.id;
      var stars = game.stars();
      // 先切到领奖层，再写进度：存储异常也不能让“画着领奖页、点击还当游戏页”的状态出现。
      ui.screen = 'win';
      progress.stars[id] = Math.max(progress.stars[id] || 0, stars);
      progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, id + 1));
      saveProgress(progress);
      ui.hint = null;
      dragging = false;
      lastNode = -1;
      renderer.clearDrag();
      platform.track('level_complete', {
        level: id,
        stars: stars,
        mistakes: game.mistakes,
        steps: Math.max(0, game.path.length - 1)
      });
    }

    function reasonText(reason) {
      if (reason === 'used') return '这条线已经连过了';
      if (reason === 'not-adjacent') return '只能连到相邻的星星';
      if (reason === 'invalid-start') return '从闪金圈的星星开始';
      if (reason === 'same') return '换一颗星星';
      return '这一步不行';
    }

    function emitState(label) {
      try {
        console.info('[STARTRAIL] ' + label + ' level=' + game.level.id + ' path=' + (game.path || []).join('-') +
          ' status=' + game.status + ' mistakes=' + game.mistakes +
          ' used=' + game.usedCount + '/' + game.totalEdges);
      } catch (e) { /* console is optional */ }
    }

    function tryMove(node) {
      if (node < 0) return false;
      if (game.status === 'idle') {
        var s = game.start(node);
        if (!s.ok) message(reasonText(s.reason));
        emitState(s.ok ? 'start' : 'start-reject');
        return s.ok;
      }
      var r = game.move(node);
      if (!r.ok) {
        message(reasonText(r.reason));
      } else if (r.won) {
        complete();
      }
      emitState(r.ok ? 'move' : 'move-reject');
      return r.ok;
    }

    function act(id) {
      if (id === 'undo') {
        game.undo();
        message('');
        clearHint();
      } else if (id === 'reset') {
        game.reset();
        message('');
        clearHint();
      } else if (id === 'hint') {
        var h = game.hint();
        if (h) {
          ui.hint = h;
          message('提示：走闪黄的那条线');
          if (hintTimer) clearTimeout(hintTimer);
          hintTimer = setTimeout(clearHint, 2200);
        } else {
          message('这一步已经没有可走的提示了');
        }
      } else if (id === 'select') {
        renderer.clearDrag();
        ui.screen = 'levels';
        console.info('[UI] screen=levels');
      } else if (id === 'sidebar') {
        platform.openSidebar();
      } else if (id === 'back') {
        renderer.clearDrag();
        // 从选关页返回时，若本关已经赢了，必须回到领奖层；
        // 否则 status='won' 会把游戏页点击全部吞掉。
        ui.screen = game.status === 'won' ? 'win' : 'play';
        console.info('[UI] screen=' + ui.screen);
      } else if (id === 'next') {
        if (index >= LEVELS.length - 1) {
          ui.screen = 'levels';
        } else {
          loadLevel(index + 1);
        }
      } else if (id === 'selectWin') {
        ui.screen = 'levels';
      }
    }

    function onPointer(e) {
      if (ui.screen === 'levels') {
        renderer.clearDrag();
        if (e.type === 'down') {
          // 选关页右上角是“返回”，与游戏页“选关”共用同一块区域。
          var b = renderer.hitButton(e.x, e.y);
          if (b === 'back' || b === 'select') { act('back'); return; }
          var card = renderer.hitLevelCard(e.x, e.y);
          if (card >= 0 && card + 1 <= progress.unlocked) loadLevel(card);
        }
        return;
      }

      if (ui.screen === 'win' || game.status === 'won') {
        renderer.clearDrag();
        if (e.type === 'down') {
          var wb = renderer.hitButton(e.x, e.y);
          if (DEBUG) {
            console.info('[UI] win tap x=' + Math.round(e.x) + ' y=' + Math.round(e.y) + ' hit=' + wb + ' screen=' + ui.screen + ' status=' + game.status);
            if (typeof tt !== 'undefined' && typeof tt.showToast === 'function') {
              tt.showToast({ title: 'tap ' + Math.round(e.x) + ',' + Math.round(e.y) + ' → ' + wb, icon: 'none' });
            }
          }
          if (wb === 'next' || wb === 'selectWin') act(wb);
        }
        return;
      }

      if (e.type === 'down') {
        var btn = renderer.hitButton(e.x, e.y);
        // “下一关/返回选关”只在结算层生效，避免压住关卡底部的星。
        if (btn === 'next' || btn === 'selectWin') btn = null;
        if (btn) { renderer.clearDrag(); act(btn); return; }
        var n = renderer.hitNode(game.level, e.x, e.y);
        if (n >= 0) {
          dragging = true;
          lastNode = n;
          renderer.setDrag(n, e.x, e.y);
          tryMove(n);
          if (ui.screen !== 'play' || game.status === 'won') renderer.clearDrag();
        }
        return;
      }

      if (e.type === 'move' && dragging) {
        var m = renderer.hitNode(game.level, e.x, e.y);
        if (m >= 0 && m !== lastNode) {
          if (tryMove(m)) lastNode = m;
        }
        if (ui.screen === 'play' && game.status !== 'won') {
          renderer.setDrag(lastNode, e.x, e.y);
        } else {
          renderer.clearDrag();
        }
        return;
      }

      if (e.type === 'up') {
        dragging = false;
        lastNode = -1;
        renderer.clearDrag();
      }
    }

    renderer.resize();
    platform.onPointer(onPointer);
    platform.track('game_start', { level: game.level.id });
    if (globalThis.__STAR_TRAIL_BOOT_AT__) {
      console.info('[PERF] startup_ms=' + (Date.now() - globalThis.__STAR_TRAIL_BOOT_AT__));
    }

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('resize', function () { renderer.resize(); });
    }

    globalThis.__starTrail = {
      get game() { return game; },
      get ui() { return ui; },
      get progress() { return progress; },
      get canvas() { return canvas; },
      get view() { return renderer.getView(); },
      loadLevel: loadLevel,
      act: act,
      screenPos: function (i) {
        var v = renderer.getView();
        var n = game.level.nodes[i];
        return {
          x: (75 + (n[0] / 100) * 600) * v.scale + v.ox,
          y: (250 + (n[1] / 100) * 720) * v.scale + v.oy
        };
      }
    };

    var perf = { start: 0, frames: 0, logged: false };
    function loop(time) {
      var now = time || Date.now();
      if (!perf.start) perf.start = now;
      perf.frames++;
      if (!perf.logged && now - perf.start >= 3000) {
        var fps = Math.round(perf.frames * 1000 / (now - perf.start));
        console.info('[PERF] fps=' + fps);
        platform.track('fps_sample', { fps: fps });
        perf.logged = true;
      }
      try {
        renderer.draw(game, ui, now);
      } catch (e) {
        // 单帧绘制失败不能停掉 raf 循环；否则画面静止、看起来像死机。
        try { console.error('[RENDER] frame failed:', e && e.message ? e.message : e); } catch (ignored) { /* console optional */ }
        ui.message = '渲染异常，请重试';
      }
      platform.raf(loop);
    }
    platform.raf(loop);  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start);
    } else {
      start();
    }
  } else {
    start();
  }

  return { start: start };
});
