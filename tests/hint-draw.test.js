const test = require('node:test');
const assert = require('node:assert');
const render = require('../src/render.js');
const { LEVELS } = require('../src/levels.js');
const engine = require('../src/engine.js');

function fakeCanvas() {
  const ctx = new Proxy({
    createLinearGradient: () => ({ addColorStop() {} }),
    createRadialGradient: () => ({ addColorStop() {} }),
    measureText: () => ({ width: 10 }),
    // 故意不提供 setLineDash：模拟不支持虚线的 Canvas
  }, {
    get(target, prop) {
      if (prop in target) return target[prop];
      if (prop === 'setLineDash') return undefined;
      if (prop === 'canvas') return undefined;
      return () => {};
    },
    set(target, prop, value) { target[prop] = value; return true; },
  });
  const canvas = { width: 0, height: 0, getContext: () => ctx, style: {} };
  const platform = { getSize: () => ({ width: 393, height: 852, dpr: 3 }) };
  const r = render.createRenderer(canvas, platform);
  r.resize();
  return { r, game: engine.createGame(LEVELS[8]) };
}

test('提示绘制在缺少 setLineDash 的 Canvas 上不抛错', () => {
  const { r, game } = fakeCanvas();
  const ui = { screen: 'play', hint: { a: 0, b: 1 }, message: '', progress: { stars: {} }, levels: LEVELS };
  assert.doesNotThrow(() => r.draw(game, ui, 0));
});

test('第 9 关走到一半撤销后 hint 仍返回合法边', () => {
  const game = engine.createGame(LEVELS[8]);
  const path = engine.solveLevel(LEVELS[8]);
  game.start(path[0]);
  for (let i = 1; i <= 5; i++) game.move(path[i]);
  game.undo();
  const hint = game.hint();
  assert.ok(hint, 'undo 后应该有提示');
  assert.ok(Number.isInteger(hint.a) && Number.isInteger(hint.b));
});
