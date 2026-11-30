const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const files = fs.readdirSync(path.join(root, 'tests'))
  .filter((f) => f.endsWith('.test.js'))
  .map((f) => path.join('tests', f));

const thresholds = { line: 80, branch: 65, funcs: 80 };
const run = spawnSync(process.execPath, [
  '--experimental-test-coverage',
  // Canvas 绘制代码靠真机/浏览器验证；单元覆盖率只统计可断言的逻辑。
  '--test-coverage-exclude=src/render.js',
  '--test',
  ...files,
], {
  cwd: root,
  encoding: 'utf8'
});

process.stdout.write(run.stdout || '');
process.stderr.write(run.stderr || '');
if (run.status !== 0) {
  console.error('coverage: tests failed, cannot evaluate coverage');
  process.exit(1);
}

const line = (run.stdout || '').split(/\r?\n/).find((l) => /all files\s*\|/.test(l));
if (!line) {
  console.error('coverage: cannot find "all files" row');
  process.exit(1);
}
const nums = (line.match(/\d+\.\d+/g) || []).map(Number);
if (nums.length < 3) {
  console.error('coverage: cannot parse percentages: ' + line);
  process.exit(1);
}
const [linePct, branchPct, funcsPct] = nums;
const failures = [];
if (linePct < thresholds.line) failures.push(`line ${linePct}% < ${thresholds.line}%`);
if (branchPct < thresholds.branch) failures.push(`branch ${branchPct}% < ${thresholds.branch}%`);
if (funcsPct < thresholds.funcs) failures.push(`funcs ${funcsPct}% < ${thresholds.funcs}%`);

fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifacts', 'coverage-latest.json'), JSON.stringify({
  line: linePct,
  branch: branchPct,
  funcs: funcsPct,
  thresholds,
  result: failures.length ? 'fail' : 'pass'
}, null, 2));

if (failures.length) {
  console.error('coverage below threshold: ' + failures.join(', '));
  process.exit(1);
}
console.log(`coverage passed: line ${linePct}%, branch ${branchPct}%, funcs ${funcsPct}%`);
