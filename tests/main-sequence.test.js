const test = require('node:test');
const assert = require('node:assert');
const engine = require('../src/engine.js');
const { LEVELS } = require('../src/levels.js');

let pointer;
const renderer = {
  resize() {},
  draw() {},
  clearDrag() {},
  setDrag() {},
  hitNode() { return 0; },
  hitButton() { return null; },
  getView() { return { scale: 1, ox: 0, oy: 0 }; },
};
const platform = {
  createCanvas() { return {}; },
  getSize() { return { width: 393, height: 852, dpr: 3 }; },
  getItem() { return null; },
  setItem() { return true; },
  onPointer(handler) { pointer = handler; },
  raf() {},
  track() {},
  openSidebar() {},
};
const pathKey = require.resolve('../src/platform.js');
const renderKey = require.resolve('../src/render.js');
const mainKey = require.resolve('../src/main.js');
require.cache[pathKey] = { id: pathKey, filename: pathKey, loaded: true, exports: platform };
require.cache[renderKey] = { id: renderKey, filename: renderKey, loaded: true, exports: { createRenderer: () => renderer } };
delete require.cache[mainKey];
require('../src/main.js');

const app = () => globalThis.__starTrail;

function winLevel9() {
  app().loadLevel(8);
  const path = engine.solveLevel(LEVELS[8]);
  const queue = path.slice();
  renderer.hitNode = () => queue.shift();
  pointer({ type: 'down', x: 0, y: 0 });
  for (let i = 1; i < path.length; i++) pointer({ type: 'move', x: 0, y: 0 });
  pointer({ type: 'up', x: 0, y: 0 });
  assert.strictEqual(app().ui.screen, 'win');
  assert.strictEqual(app().game.level.id, 9);
}

test('撤销后提示返回合法 hint，不残留旧提示', () => {
  app().loadLevel(8);
  const g = app().game;
  const path = engine.solveLevel(LEVELS[8]);
  g.start(path[0]);
  for (let i = 1; i <= 5; i++) assert.strictEqual(g.move(path[i]).ok, true);
  app().act('hint');
  assert.ok(app().ui.hint);
  app().act('undo');
  assert.strictEqual(app().ui.hint, null, 'undo 必须清掉旧提示');
  app().act('hint');
  assert.ok(app().ui.hint, 'undo 后 hint 仍应返回合法边');
  assert.strictEqual(app().ui.screen, 'play');
});

test('领奖页点下一关进入第 10 关', () => {
  winLevel9();
  renderer.hitButton = () => 'next';
  pointer({ type: 'down', x: 0, y: 0 });
  assert.strictEqual(app().ui.screen, 'play');
  assert.strictEqual(app().game.level.id, 10);
});

test('领奖页→返回选关→返回，回到领奖层而不是死局', () => {
  winLevel9();
  renderer.hitButton = () => 'selectWin';
  pointer({ type: 'down', x: 0, y: 0 });
  assert.strictEqual(app().ui.screen, 'levels');
  renderer.hitButton = () => 'back';
  pointer({ type: 'down', x: 0, y: 0 });
  assert.strictEqual(app().ui.screen, 'win');
  assert.strictEqual(app().game.status, 'won');
});
