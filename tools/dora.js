const fs = require('node:fs');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const git = 'C:\\Program Files\\Git\\cmd\\git.exe';
function run(args) {
  try { return execFileSync(git, args, { cwd: root, encoding: 'utf8' }).trim(); }
  catch (e) { return ''; }
}

const tags = run(['tag', '--sort=-creatordate']).split(/\r?\n/).filter(Boolean);
const now = Date.now();
const day = 86400000;
const tagDates = tags.map((t) => ({
  tag: t,
  sha: run(['rev-list', '-n', '1', t]),
  at: Number(run(['log', '-1', '--format=%ct', t])) * 1000
})).filter((t) => t.at);
const last7 = tagDates.filter((t) => now - t.at <= 7 * day).length;
const last30 = tagDates.filter((t) => now - t.at <= 30 * day).length;
const commits7 = run(['rev-list', '--count', '--since=7.days', 'HEAD']) || '0';
const rollbacks = fs.existsSync(path.join(root, 'docs', 'releases'))
  ? fs.readdirSync(path.join(root, 'docs', 'releases')).filter((f) => /^rollback-/.test(f)).length
  : 0;

let ci = { available: false, total: 0, failed: 0, failureRate: 'n/a' };
const ghCandidates = [
  path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Links', 'gh.exe'),
  'gh'
];
for (const gh of ghCandidates) {
  if (gh !== 'gh' && !fs.existsSync(gh)) continue;
  const r = spawnSync(gh, ['run', 'list', '-R', 'LHtangzhou/star-trail', '-L', '50', '--json', 'conclusion,createdAt'], { encoding: 'utf8' });
  if (r.status !== 0) continue;
  try {
    const runs = JSON.parse(r.stdout || '[]');
    ci.available = true;
    ci.total = runs.length;
    ci.failed = runs.filter((x) => x.conclusion === 'failure').length;
    ci.failureRate = runs.length ? `${(ci.failed / runs.length * 100).toFixed(1)}%` : 'n/a';
    break;
  } catch (e) { /* next */ }
}

const report = {
  generatedAt: new Date().toISOString(),
  deployments: { total: tags.length, last7, last30, tags: tagDates.slice(0, 10) },
  leadTime: 'n/a（没有 first-commit→deploy 的稳定关联，暂不伪造）',
  changeFailureRate: ci,
  mttr: 'n/a（没有事故/恢复时间数据）',
  rollbackEvidenceFiles: rollbacks,
  commitsLast7Days: Number(commits7)
};

fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifacts', 'dora.json'), JSON.stringify(report, null, 2));
fs.mkdirSync(path.join(root, 'docs', 'reports'), { recursive: true });
const md = `# DORA 基线（试点）

- 生成时间：${new Date().toLocaleString('zh-CN')}
- 范围：star-trail 仓库，近似值，不是生产 DORA

| 指标 | 值 | 说明 |
|---|---|---|
| 部署频率（tag 总数） | ${report.deployments.total} | 每次 release 打一个 tag |
| 近 7 天部署 | ${report.deployments.last7} | |
| 近 30 天部署 | ${report.deployments.last30} | |
| 变更失败率 | ${ci.available ? ci.failureRate + `（${ci.failed}/${ci.total} CI runs）` : 'n/a'} | 用 GitHub Actions 失败率近似 |
| 平均恢复时间 MTTR | n/a | 没有事故/恢复记录 |
| 回滚证据数 | ${rollbacks} | docs/releases/rollback-* |
| 近 7 天提交数 | ${report.commitsLast7Days} | |

## 明确不做假数

- 交付前置时间没有稳定的 first-commit→deploy 关联，标 n/a；
- MTTR 没有事故数据，标 n/a；
- 变更失败率只是 CI 失败率，不等于线上失败率。

## 下一步

接入抖音后台的真实留存/崩溃数据，再补 SLO；不要把 CI 失败率当成线上可用性。
`;
fs.writeFileSync(path.join(root, 'docs', 'reports', 'dora-2026-11-30.md'), md);
console.log('dora report written');
