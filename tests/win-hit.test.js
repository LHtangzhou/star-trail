const test = require('node:test');
const assert = require('node:assert');
const render = require('../src/render.js');

function makeRenderer() {
  const ctx = new Proxy({}, {
    get(target, prop) {
      if (prop === 'canvas') return undefined;
      if (!(prop in target)) target[prop] = () => {};
      return target[prop];
    },
    set(target, prop, value) { target[prop] = value; return true; },
  });
  const canvas = { width: 0, height: 0, getContext: () => ctx, style: {} };
  const platform = { getSize: () => ({ width: 393, height: 852, dpr: 3 }) };
  const r = render.createRenderer(canvas, platform);
  r.resize();
  return r;
}

test('iPhone 视口下领奖页“下一关”命中 next', () => {
  const r = makeRenderer();
  const view = r.getView();
  // next: logical x=180..570, y=820..898; 取中心
  const x = view.ox + 375 * view.scale;
  const y = view.oy + 859 * view.scale;
  assert.strictEqual(r.hitButton(x, y), 'next');
});

test('iPhone 视口下领奖页“返回选关”命中 selectWin', () => {
  const r = makeRenderer();
  const view = r.getView();
  const x = view.ox + 375 * view.scale;
  const y = view.oy + 949 * view.scale;
  assert.strictEqual(r.hitButton(x, y), 'selectWin');
});
