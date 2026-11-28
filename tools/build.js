// 生成 dist/：抖音开发者工具可导入的静态包；也可直接开 index.html 玩。
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

function copy(src, dest) {
  const full = path.join(root, src);
  if (!fs.existsSync(full)) throw new Error('缺少文件：' + src);
  fs.cpSync(full, path.join(dist, dest), { recursive: true });
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
copy('index.html', 'index.html');
copy('game.js', 'game.js');
copy('game.json', 'game.json');
copy('project.config.json', 'project.config.json');
copy('src', 'src');
copy('README.md', 'README.md');

const size = (function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).reduce((sum, d) => {
    const p = path.join(dir, d.name);
    return sum + (d.isDirectory() ? walk(p) : fs.statSync(p).size);
  }, 0);
})(dist);

console.log('dist/ 生成完成，大小 ' + (size / 1024).toFixed(1) + ' KB');
if (size > 2 * 1024 * 1024) {
  console.error('包体超过 2 MB，发布前必须检查资源');
  process.exit(1);
}
