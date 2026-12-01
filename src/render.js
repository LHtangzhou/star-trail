(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.StarTrail = root.StarTrail || {};
    root.StarTrail.render = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var W = 750;
  var H = 1334;
  var NODE_R = 26;
  var AREA = { x: 75, y: 250, w: 600, h: 720 };

  var COLORS = {
    cyan: '#5eead4',
    amber: '#fbbf24',
    blue: '#7aa7ff',
    pink: '#f472b6',
    text: '#eaf2ff',
    muted: '#93a4bd'
  };

  function roundRect(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function createRenderer(canvas, platform) {
    var ctx = canvas.getContext('2d');
    var view = { w: 0, h: 0, dpr: 1, scale: 1, ox: 0, oy: 0 };
    var stars = makeStars(90);
    var dragState = null;

    function makeStars(n) {
      var out = [];
      var seed = 7;
      function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
      for (var i = 0; i < n; i++) {
        out.push({
          x: rnd() * W,
          y: rnd() * H,
          r: 0.7 + rnd() * 1.8,
          a: 0.25 + rnd() * 0.65,
          p: rnd() * Math.PI * 2
        });
      }
      return out;
    }

    function resize() {
      var s = platform.getSize();
      view.w = s.width;
      view.h = s.height;
      view.dpr = s.dpr || 1;
      canvas.width = Math.floor(s.width * view.dpr);
      canvas.height = Math.floor(s.height * view.dpr);
      if (typeof document !== 'undefined' && canvas.style) {
        canvas.style.width = s.width + 'px';
        canvas.style.height = s.height + 'px';
      }
      view.scale = Math.min(s.width / W, s.height / H);
      view.ox = (s.width - W * view.scale) / 2;
      view.oy = (s.height - H * view.scale) / 2;
    }

    function apply() {
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
      ctx.translate(view.ox, view.oy);
      ctx.scale(view.scale, view.scale);
    }

    function toLogical(px, py) {
      return { x: (px - view.ox) / view.scale, y: (py - view.oy) / view.scale };
    }

    function nodePos(level, i) {
      var n = level.nodes[i];
      return {
        x: AREA.x + (n[0] / 100) * AREA.w,
        y: AREA.y + (n[1] / 100) * AREA.h
      };
    }

    function hitNode(level, px, py) {
      var p = toLogical(px, py);
      for (var i = 0; i < level.nodes.length; i++) {
        var q = nodePos(level, i);
        var dx = p.x - q.x;
        var dy = p.y - q.y;
        if (dx * dx + dy * dy <= (NODE_R + 16) * (NODE_R + 16)) return i;
      }
      return -1;
    }

    var buttons = {
      select: { x: 560, y: 48, w: 142, h: 48, label: '选关' },
      sidebar: { x: 560, y: 110, w: 142, h: 48, label: '侧边栏' },
      undo: { x: 55, y: 1118, w: 190, h: 70, label: '↶ 撤销' },
      reset: { x: 280, y: 1118, w: 190, h: 70, label: '⟳ 重来' },
      hint: { x: 505, y: 1118, w: 190, h: 70, label: '? 提示' },
      back: { x: 560, y: 48, w: 142, h: 48, label: '返回' },
      next: { x: 180, y: 820, w: 390, h: 78, label: '下一关' },
      selectWin: { x: 180, y: 918, w: 390, h: 62, label: '返回选关' }
    };

    function hitButton(px, py) {
      var p = toLogical(px, py);
      var ids = ['select', 'sidebar', 'back', 'undo', 'reset', 'hint', 'next', 'selectWin'];
      for (var i = 0; i < ids.length; i++) {
        var b = buttons[ids[i]];
        if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return ids[i];
      }
      return null;
    }

    function levelCards() {
      var out = [];
      for (var i = 0; i < 12; i++) {
        var col = i % 3;
        var row = Math.floor(i / 3);
        out.push({ i: i, x: 55 + col * 215, y: 330 + row * 185, w: 195, h: 155 });
      }
      return out;
    }

    function hitLevelCard(px, py) {
      var p = toLogical(px, py);
      var cards = levelCards();
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        if (p.x >= c.x && p.x <= c.x + c.w && p.y >= c.y && p.y <= c.y + c.h) return c.i;
      }
      return -1;
    }

    function drawBackground(time) {
      var g = ctx.createLinearGradient(0, 0, 0, view.h);
      g.addColorStop(0, '#050816');
      g.addColorStop(0.55, '#0a1226');
      g.addColorStop(1, '#111b36');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, view.w, view.h);

      var n1 = ctx.createRadialGradient(view.w * 0.2, view.h * 0.2, 0, view.w * 0.2, view.h * 0.2, view.w * 0.8);
      n1.addColorStop(0, 'rgba(94,234,212,0.10)');
      n1.addColorStop(1, 'rgba(94,234,212,0)');
      ctx.fillStyle = n1;
      ctx.fillRect(0, 0, view.w, view.h);

      var n2 = ctx.createRadialGradient(view.w * 0.9, view.h * 0.75, 0, view.w * 0.9, view.h * 0.75, view.w * 0.9);
      n2.addColorStop(0, 'rgba(244,114,182,0.08)');
      n2.addColorStop(1, 'rgba(244,114,182,0)');
      ctx.fillStyle = n2;
      ctx.fillRect(0, 0, view.w, view.h);
    }

    function drawStars(time) {
      stars.forEach(function (s) {
        var tw = 0.55 + 0.45 * Math.sin(time / 900 + s.p);
        ctx.globalAlpha = s.a * tw;
        ctx.fillStyle = '#dbeafe';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    function drawHeader(game) {
      var level = game.level;
      ctx.fillStyle = COLORS.muted;
      ctx.font = '24px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('第 ' + level.id + ' 关 / 12', 48, 74);

      ctx.fillStyle = COLORS.text;
      ctx.font = 'bold 46px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.fillText(level.name, 46, 126);

      ctx.fillStyle = COLORS.muted;
      ctx.font = '20px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('已连 ' + game.usedCount + '/' + game.totalEdges, 548, 128);

      // 选关按钮
      var b = buttons.select;
      ctx.fillStyle = 'rgba(20,33,56,0.9)';
      roundRect(ctx, b.x, b.y, b.w, b.h, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(122,167,255,0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = COLORS.text;
      ctx.font = '22px "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);

      // 抖音必接：侧边栏复访入口
      if (platform && platform.isDouyin) {
        drawButton(buttons.sidebar, true, false);
      }

      // 进度条
      var x = 48, y = 155, w = 654, h = 10;
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      roundRect(ctx, x, y, w, h, 5);
      ctx.fill();
      var ratio = game.totalEdges ? game.usedCount / game.totalEdges : 0;
      if (ratio > 0) {
        ctx.fillStyle = COLORS.cyan;
        roundRect(ctx, x, y, Math.max(6, w * ratio), h, 5);
        ctx.fill();
      }
      ctx.textBaseline = 'alphabetic';
    }

    function drawConstellation(game, ui) {
      var level = game.level;
      var path = game.path;
      var usedNodes = {};
      path.forEach(function (n) { usedNodes[n] = true; });

      // 未用边
      level.edges.forEach(function (e) {
        if (game.isUsed(e[0], e[1])) return;
        var a = nodePos(level, e[0]);
        var b = nodePos(level, e[1]);
        ctx.strokeStyle = 'rgba(122,167,255,0.20)';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      // 已用边
      level.edges.forEach(function (e) {
        if (!game.isUsed(e[0], e[1])) return;
        var a = nodePos(level, e[0]);
        var b = nodePos(level, e[1]);
        ctx.save();
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(94,234,212,0.8)';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      var odd = level.nodes.map(function (_, i) { return i; }).filter(function (i) {
        return game.validStarts.indexOf(i) !== -1;
      });
      var highlightStarts = game.status === 'idle' && odd.length === 2;

      // 提示边：低端机安全的实线高亮；不用 shadowBlur/虚线动画。
      if (ui && ui.hint) {
        try {
          var ha = nodePos(level, ui.hint.a);
          var hb = nodePos(level, ui.hint.b);
          ctx.save();
          ctx.strokeStyle = 'rgba(251,191,36,0.22)';
          ctx.lineWidth = 16;
          ctx.beginPath();
          ctx.moveTo(ha.x, ha.y);
          ctx.lineTo(hb.x, hb.y);
          ctx.stroke();
          ctx.strokeStyle = COLORS.amber;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(ha.x, ha.y);
          ctx.lineTo(hb.x, hb.y);
          ctx.stroke();
          ctx.restore();
        } catch (e) {
          try { console.warn('[RENDER] hint failed:', e && e.message ? e.message : e); } catch (ignored) { /* console optional */ }
          try { ctx.restore(); } catch (ignored) { /* restore may already have run */ }
        }
      }

      level.nodes.forEach(function (_, i) {
        var p = nodePos(level, i);
        var isCurrent = game.current === i;
        var isUsed = !!usedNodes[i];
        var isStart = highlightStarts && game.validStarts.indexOf(i) !== -1;

        ctx.save();
        if (isCurrent) {
          ctx.fillStyle = 'rgba(251,191,36,0.18)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, NODE_R + 22, 0, Math.PI * 2);
          ctx.fill();
        }
        if (isStart) {
          var pulse = 1 + 0.12 * Math.sin(Date.now() / 280);
          ctx.strokeStyle = 'rgba(251,191,36,0.85)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, (NODE_R + 12) * pulse, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.shadowColor = isCurrent ? 'rgba(251,191,36,0.9)' : (isUsed ? 'rgba(94,234,212,0.8)' : 'rgba(122,167,255,0.6)');
        ctx.shadowBlur = 18;
        ctx.fillStyle = isCurrent ? COLORS.amber : (isUsed ? COLORS.cyan : '#dbeafe');
        ctx.beginPath();
        ctx.arc(p.x, p.y, NODE_R, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#071021';
        ctx.beginPath();
        ctx.arc(p.x, p.y, NODE_R - 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isCurrent ? COLORS.amber : (isUsed ? COLORS.cyan : '#dbeafe');
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 手指跟随预览线：从当前星到手指位置，松手/换星前一直可见。
      if (dragState && dragState.node >= 0 && ui && ui.screen === 'play') {
        var from = nodePos(level, dragState.node);
        var to = toLogical(dragState.x, dragState.y);
        ctx.save();
        ctx.strokeStyle = 'rgba(94,234,212,0.62)';
        ctx.lineWidth = 6;
        ctx.setLineDash([16, 12]);
        ctx.shadowColor = 'rgba(94,234,212,0.75)';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.fillStyle = 'rgba(94,234,212,0.85)';
        ctx.beginPath();
        ctx.arc(to.x, to.y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function drawHintPanel(game, ui) {
      var text = ui.message || (game.status === 'idle' ? (game.level.tip || '从闪烁的星星开始，一笔连完所有线') : '拖到相邻的星星，不能重复同一条线');
      ctx.fillStyle = 'rgba(12,22,40,0.82)';
      roundRect(ctx, 48, 1012, 654, 78, 18);
      ctx.fill();
      ctx.strokeStyle = 'rgba(122,167,255,0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = ui.message ? COLORS.amber : COLORS.muted;
      ctx.font = '24px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 375, 1052);
      ctx.textBaseline = 'alphabetic';
    }

    function drawButton(b, enabled, active) {
      ctx.save();
      ctx.globalAlpha = enabled ? 1 : 0.35;
      ctx.fillStyle = active ? 'rgba(94,234,212,0.18)' : 'rgba(20,33,56,0.9)';
      roundRect(ctx, b.x, b.y, b.w, b.h, 18);
      ctx.fill();
      ctx.strokeStyle = active ? 'rgba(94,234,212,0.65)' : 'rgba(122,167,255,0.28)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = COLORS.text;
      ctx.font = '24px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
      ctx.restore();
      ctx.textBaseline = 'alphabetic';
    }

    function drawButtons(game) {
      drawButton(buttons.undo, game.path.length > 1, false);
      drawButton(buttons.reset, true, false);
      drawButton(buttons.hint, game.status !== 'won', false);
    }

    function drawLevelSelect(ui) {
      ctx.fillStyle = 'rgba(4,8,18,0.9)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = COLORS.text;
      ctx.font = 'bold 44px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('选择星座', W / 2, 150);
      ctx.fillStyle = COLORS.muted;
      ctx.font = '24px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.fillText('已解锁 ' + ui.progress.unlocked + ' / 12', W / 2, 195);

      // 返回按钮
      ctx.fillStyle = 'rgba(20,33,56,0.9)';
      roundRect(ctx, buttons.back.x, buttons.back.y, buttons.back.w, buttons.back.h, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(122,167,255,0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = COLORS.text;
      ctx.font = '22px "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(buttons.back.label, buttons.back.x + buttons.back.w / 2, buttons.back.y + buttons.back.h / 2 + 1);
      ctx.textBaseline = 'alphabetic';

      var cards = levelCards();
      cards.forEach(function (c) {
        var id = c.i + 1;
        var unlocked = id <= ui.progress.unlocked;
        var stars = ui.progress.stars[id] || 0;
        ctx.save();
        ctx.globalAlpha = unlocked ? 1 : 0.35;
        ctx.fillStyle = 'rgba(16,28,48,0.92)';
        roundRect(ctx, c.x, c.y, c.w, c.h, 18);
        ctx.fill();
        ctx.strokeStyle = unlocked ? 'rgba(94,234,212,0.25)' : 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = unlocked ? COLORS.text : COLORS.muted;
        ctx.font = 'bold 46px "Microsoft YaHei", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(String(id), c.x + 20, c.y + 58);
        ctx.font = '22px "Microsoft YaHei", sans-serif';
        ctx.fillStyle = unlocked ? COLORS.muted : 'rgba(147,164,189,0.7)';
        ctx.fillText(unlocked ? ui.levels[c.i].name : '未解锁', c.x + 20, c.y + 95);
        ctx.font = '26px "Microsoft YaHei", sans-serif';
        ctx.fillStyle = stars > 0 ? COLORS.amber : 'rgba(147,164,189,0.4)';
        ctx.fillText(stars > 0 ? '★'.repeat(stars) : '☆☆☆', c.x + 20, c.y + 132);
        ctx.restore();
      });
    }

    function drawWin(game) {
      ctx.fillStyle = 'rgba(3,7,16,0.72)';
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = 'rgba(14,26,46,0.98)';
      roundRect(ctx, 95, 520, 560, 480, 28);
      ctx.fill();
      ctx.strokeStyle = 'rgba(94,234,212,0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = COLORS.text;
      ctx.font = 'bold 54px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('星座点亮！', W / 2, 620);

      var stars = game.stars();
      ctx.font = '64px "Microsoft YaHei", sans-serif';
      ctx.fillStyle = COLORS.amber;
      ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), W / 2, 715);

      ctx.fillStyle = COLORS.muted;
      ctx.font = '24px "Microsoft YaHei", "Noto Sans SC", sans-serif';
      ctx.fillText('错误 ' + game.mistakes + ' 次 · 用了 ' + (game.path.length - 1) + ' 步', W / 2, 770);

      drawButton(buttons.next, true, true);
      drawButton(buttons.selectWin, true, false);
    }

    function draw(game, ui, time) {
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
      drawBackground(time);
      apply();
      drawStars(time);
      apply();

      if (ui.screen === 'levels') {
        drawLevelSelect(ui);
        return;
      }

      drawHeader(game);
      drawConstellation(game, ui);
      drawHintPanel(game, ui);
      drawButtons(game);

      if (game.status === 'won' || ui.screen === 'win') {
        drawWin(game);
      }
    }

    // 逻辑视口用于调试
    function getView() { return { w: W, h: H, scale: view.scale, ox: view.ox, oy: view.oy }; }

    function setDrag(node, x, y) {
      dragState = { node: node, x: x, y: y };
    }

    function clearDrag() {
      dragState = null;
    }

    return {
      resize: resize,
      draw: draw,
      hitNode: hitNode,
      hitButton: hitButton,
      hitLevelCard: hitLevelCard,
      toLogical: toLogical,
      getView: getView,
      setDrag: setDrag,
      clearDrag: clearDrag
    };
  }

  return { createRenderer: createRenderer };
});
