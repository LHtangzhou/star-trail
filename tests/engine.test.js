const test = require('node:test');
const assert = require('node:assert');
const levels = require('../src/levels.js');
const engine = require('../src/engine.js');

const L1 = levels.LEVELS[0];
const L3 = levels.LEVELS[2];

test('第 1 关：一笔走完，3 星', () => {
  const g = engine.createGame(L1);
  assert.strictEqual(g.start(0).ok, true);
  assert.strictEqual(g.move(1).ok, true);
  assert.strictEqual(g.move(2).ok, true);
  const r = g.move(0);
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.won, true);
  assert.strictEqual(g.status, 'won');
  assert.strictEqual(g.stars(), 3);
});

test('重复边会被拒绝并计入错误', () => {
  const g = engine.createGame(L1);
  g.start(0);
  g.move(1);
  const r = g.move(0); // 0-1 已用
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.reason, 'used');
  assert.strictEqual(g.mistakes, 1);
  assert.strictEqual(g.usedCount, 1);
});

test('撤销回退一步并恢复边', () => {
  const g = engine.createGame(L1);
  g.start(0);
  g.move(1);
  assert.strictEqual(g.usedCount, 1);
  assert.strictEqual(g.undo().ok, true);
  assert.strictEqual(g.current, 0);
  assert.strictEqual(g.usedCount, 0);
  assert.strictEqual(g.isUsed(0, 1), false);
});

test('有 2 个奇点时只能从奇点开始', () => {
  const g = engine.createGame(L3);
  const odd = levels.oddNodes(L3);
  assert.strictEqual(odd.length, 2);
  assert.strictEqual(g.start(odd[0]).ok, true);
  const g2 = engine.createGame(L3);
  const bad = [0, 1, 2, 3, 4].find((i) => odd.indexOf(i) === -1);
  assert.strictEqual(g2.start(bad).ok, false);
});

test('提示给出一条能完成当前局面的边', () => {
  const g = engine.createGame(L1);
  const h0 = g.hint();
  assert.ok(h0 && g.start(h0.a).ok);
  g.move(h0.b);
  const h1 = g.hint();
  assert.ok(h1);
  assert.ok(g.move(h1.b).ok);
});

test('错误多时星级下降', () => {
  const g = engine.createGame(L1);
  g.start(0);
  g.move(1);
  g.move(0); // 错 1
  g.move(1); // 错 2（0-1 仍已用）
  g.move(2);
  g.move(0);
  assert.strictEqual(g.status, 'won');
  assert.strictEqual(g.stars(), 2);
});
