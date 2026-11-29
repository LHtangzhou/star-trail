// 冒烟：本地起静态服务，检查首页、入口脚本、version.json。
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..', 'public');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png'
};

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('public/index.html 不存在；先 deploy');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  const file = path.join(root, url === '/' ? 'index.html' : url);
  if (!file.startsWith(root)) { res.writeHead(403); res.end('forbidden'); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;
  const base = 'http://127.0.0.1:' + port;
  try {
    const page = await fetch(base + '/index.html');
    const html = await page.text();
    if (page.status !== 200 || !html.includes('星轨一笔画')) {
      throw new Error('首页内容不正确');
    }
    const js = await fetch(base + '/src/main.js');
    if (js.status !== 200 || !(await js.text()).includes('__starTrail')) {
      throw new Error('入口脚本内容不正确');
    }
    const version = await fetch(base + '/version.json');
    const info = await version.json();
    if (version.status !== 200 || !info.version) {
      throw new Error('version.json 不正确');
    }
    console.log('smoke passed: version=' + info.version + ' port=' + port);
    server.close(() => process.exit(0));
  } catch (e) {
    console.error('smoke failed: ' + e.message);
    server.close(() => process.exit(1));
  }
});
