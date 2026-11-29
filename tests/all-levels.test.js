const test = require('node:test');
const assert = require('node:assert');
const { LEVELS } = require('../src/levels.js');
const { createGame } = require('../src/engine.js');

function eulerPath(level) {
  const adj = level.nodes.map(() => []);
  const degree = level.nodes.map(() => 0);
  level.edges.forEach(([a, b], id) => {
    adj[a].push({ to: b, id });
    adj[b].push({ to: a, id });
    degree[a]++;
    degree[b]++;
  });
  const odd = degree.map((d, i) => (d % 2 ? i : -1)).filter((i) => i >= 0);
  const start = odd.length ? odd[0] : 0;
  const used = new Array(level.edges.length).fill(false);
  const stack = [start];
  const path = [];
  while (stack.length) {
    const v = stack[stack.length - 1];
    const edge = adj[v].find((e) => !used[e.id]);
    if (edge) {
      used[edge.id] = true;
      stack.push(edge.to);
    } else {
      path.push(stack.pop());
    }
  }
  path.reverse();
  if (used.some((u) => !u) || path.length !== level.edges.length + 1) {
    throw new Error(`level ${level.id}: no Euler path`);
  }
  return path;
}

test('全部 12 关都能从合法起点走到 won', () => {
  for (const level of LEVELS) {
    const path = eulerPath(level);
    const game = createGame(level);
    const first = game.start(path[0]);
    assert.ok(first.ok, `level ${level.id}: start rejected (${first.reason})`);
    for (let i = 1; i < path.length; i++) {
      const r = game.move(path[i]);
      assert.ok(r.ok, `level ${level.id}: move ${i} rejected (${r.reason})`);
    }
    assert.strictEqual(game.status, 'won', `level ${level.id}: not won`);
    assert.strictEqual(game.usedCount, level.edges.length, `level ${level.id}: edges not all used`);
  }
});
