const test = require('node:test');
const assert = require('node:assert');
const levels = require('../src/levels.js');
const engine = require('../src/engine.js');

test('12 个关卡都存在且基本合法', () => {
  assert.strictEqual(levels.LEVELS.length, 12);
  levels.LEVELS.forEach((level) => {
    assert.deepStrictEqual(levels.validateLevel(level), [], `第 ${level.id} 关不合法`);
    const odd = levels.oddNodes(level);
    assert.ok(odd.length === 0 || odd.length === 2, `第 ${level.id} 关奇点数=${odd.length}`);
  });
});

test('每一关都有覆盖所有边的欧拉路径', () => {
  levels.LEVELS.forEach((level) => {
    const path = engine.solveLevel(level);
    assert.ok(path, `第 ${level.id} 关无解`);
    assert.ok(engine.isSolvedPath(level, path), `第 ${level.id} 关解不覆盖所有边`);
  });
});

test('关卡 id 连续且名称不重复', () => {
  const ids = levels.LEVELS.map((l) => l.id);
  assert.deepStrictEqual(ids, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const names = new Set(levels.LEVELS.map((l) => l.name));
  assert.strictEqual(names.size, levels.LEVELS.length);
});
