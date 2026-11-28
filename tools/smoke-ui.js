// 用 Chrome DevTools Protocol 真点一遍第 1 关，产出 win.png。
// 依赖：本机 Chrome、`node tools/serve.js` 已启动。
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const CHROME = process.env.CHROME || path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe');
const URL = process.env.GAME_URL || 'http://127.0.0.1:8765/index.html';
const PORT = 9223;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'star-trail-chrome-'));
const root = path.resolve(__dirname, '..');

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function main() {
  if (!fs.existsSync(CHROME)) throw new Error('找不到 Chrome：' + CHROME);
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--window-size=480,1040',
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + profile,
    'about:blank'
  ], { stdio: 'ignore' });

  try {
    let target = null;
    for (let i = 0; i < 40 && !target; i++) {
      await sleep(250);
      try {
        const list = await (await fetch('http://127.0.0.1:' + PORT + '/json')).json();
        target = list.find((t) => t.type === 'page');
      } catch (e) { /* retry */ }
    }
    if (!target) throw new Error('Chrome 调试端口未就绪');

    const ws = new WebSocket(target.webSocketDebuggerUrl);
    const pending = new Map();
    let seq = 0;
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id); pending.delete(msg.id);
        if (msg.error) p.reject(new Error(JSON.stringify(msg.error))); else p.resolve(msg.result);
      }
    };
    await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
    function send(method, params) {
      return new Promise((resolve, reject) => {
        const id = ++seq;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params: params || {} }));
      });
    }

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Page.navigate', { url: URL });
    await sleep(1500);

    const before = await send('Runtime.evaluate', {
      expression: 'JSON.stringify({has:!!window.__starTrail,status:window.__starTrail&&window.__starTrail.game.status,screen:window.__starTrail&&window.__starTrail.ui.screen})',
      returnByValue: true
    });
    console.log('before:', before.result.value);

    // 第 1 关三颗星的实际屏幕坐标（由页面内 helper 计算，避免手填）
    const posRes = await send('Runtime.evaluate', {
      expression: 'JSON.stringify([0,1,2].map(function(i){return window.__starTrail.screenPos(i);}))',
      returnByValue: true
    });
    const nodes = JSON.parse(posRes.result.value);
    console.log('nodes:', JSON.stringify(nodes));
    const pts = [nodes[0], nodes[1], nodes[2], nodes[0]];

    const sim = `
      (function () {
        var pts = ${JSON.stringify(pts)};
        var el = document.getElementById('game');
        var rect = el.getBoundingClientRect();
        function ev(type, p) {
          el.dispatchEvent(new PointerEvent(type, {
            clientX: rect.left + p.x, clientY: rect.top + p.y,
            bubbles: true, pointerId: 1, pointerType: 'touch',
            button: 0, buttons: type === 'pointerup' ? 0 : 1
          }));
        }
        ev('pointerdown', pts[0]);
        for (var i = 1; i < pts.length; i++) {
          var a = pts[i - 1], b = pts[i];
          for (var s = 1; s <= 10; s++) {
            ev('pointermove', { x: a.x + (b.x - a.x) * s / 10, y: a.y + (b.y - a.y) * s / 10 });
          }
        }
        ev('pointerup', pts[pts.length - 1]);
        return true;
      })()
    `;
    await send('Runtime.evaluate', { expression: sim, returnByValue: true });
    await sleep(700);

    const after = await send('Runtime.evaluate', {
      expression: 'JSON.stringify({status:window.__starTrail&&window.__starTrail.game.status,screen:window.__starTrail&&window.__starTrail.ui.screen,stars:window.__starTrail&&window.__starTrail.game.stars(),mistakes:window.__starTrail&&window.__starTrail.game.mistakes})',
      returnByValue: true
    });
    console.log('after:', after.result.value);

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(root, 'screenshots', 'win.png'), Buffer.from(shot.data, 'base64'));
    console.log('saved screenshots/win.png');

    const parsed = JSON.parse(after.result.value);
    if (parsed.status !== 'won' || parsed.screen !== 'win') {
      throw new Error('UI 拖拽没有完成第 1 关：' + after.result.value);
    }
    ws.close();
  } finally {
    chrome.kill();
    await sleep(300);
  }
}

main().catch((e) => { console.error('SMOKE FAILED:', e.message); process.exit(1); });
