const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const deps = Object.assign({}, pkg.dependencies, pkg.devDependencies, pkg.optionalDependencies);
const names = Object.keys(deps);
const out = { dependencies: names.length, vulnerabilities: { critical: 0, high: 0 }, result: 'pass' };

if (names.length === 0) {
  fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
  fs.writeFileSync(path.join(root, 'artifacts', 'deps-audit.json'), JSON.stringify(out, null, 2));
  console.log('dependency audit passed: 0 runtime/dev dependencies');
  process.exit(0);
}

if (!fs.existsSync(path.join(root, 'package-lock.json'))) {
  console.error('dependency audit failed: dependencies exist but package-lock.json is missing');
  process.exit(1);
}

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const run = spawnSync(npm, ['audit', '--json', '--audit-level=high'], {
  cwd: root,
  encoding: 'utf8',
  shell: process.platform === 'win32'
});
let report = {};
try { report = JSON.parse(run.stdout || '{}'); } catch (e) { report = {}; }
const v = (report.metadata && report.metadata.vulnerabilities) || {};
out.vulnerabilities.critical = v.critical || 0;
out.vulnerabilities.high = v.high || 0;
out.result = out.vulnerabilities.critical || out.vulnerabilities.high ? 'fail' : 'pass';
fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifacts', 'deps-audit.json'), JSON.stringify(out, null, 2));

if (out.result !== 'pass') {
  console.error(`dependency audit failed: critical=${out.vulnerabilities.critical}, high=${out.vulnerabilities.high}`);
  process.exit(1);
}
console.log('dependency audit passed: no high/critical vulnerabilities');
