const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const budget = { bytes: 3 * 1024 * 1024, files: 200 };
if (!fs.existsSync(dist)) {
  console.error('perf: dist 不存在，先 npm run build');
  process.exit(1);
}
let bytes = 0;
let files = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else { files++; bytes += fs.statSync(p).size; }
  }
})(dist);

const result = {
  bytes,
  kb: Math.round(bytes / 1024 * 10) / 10,
  files,
  budget,
  result: bytes <= budget.bytes && files <= budget.files ? 'pass' : 'fail'
};
fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifacts', 'perf.json'), JSON.stringify(result, null, 2));

if (result.result !== 'pass') {
  console.error(`perf budget exceeded: ${result.kb}KB / ${result.files} files (budget ${budget.bytes / 1024 / 1024}MB / ${budget.files})`);
  process.exit(1);
}
console.log(`perf passed: ${result.kb}KB, ${result.files} files`);
