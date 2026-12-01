# 评审记录：win-tap-fix（第三轮复审）

- 编号：win-tap-fix
- 日期：2026-12-01
- 档位：S
- 评审对象：`main` @ `ac16b48`（PR #18，`change/main-sequence-tests`）；原始变更 `win-tap-fix`（PR #15，`b44d514`）
- 评审人：agent-32（独立上下文，未参与实现）
- 评审方式：两阶段——先规格符合性（AC / 边界 / 不做清单），再代码质量（错误处理 / 安全 / 测试）；另做只读复跑与「改前 main.js / 改后 main.js」临时目录对照
- 声明：本记录只做评审。**未改 `src`、未改 `main`、未改测试，未提交、未发布、未调用 `sdlc_review`。** 文中不出现「已修复」认定；「通过」只表示该条证据成立。
- 前两轮记录：同一路径 `docs/reviews/win-tap-fix.md` 保存在分支 `change/review-win-tap-fix`（`a41c215`），当前工作区没有该文件；本轮为独立追加记录，不覆盖、不合并前两轮内容。

## 0. 证据快照

| 项 | 内容 |
|---|---|
| 仓库 / 分支 | `D:\projects\star-trail`，`main`，HEAD `ac16b48`；`origin/main` 同 SHA；评审开始时 `git status --porcelain` 为空，本轮仅新增本评审文件 |
| 本轮变更 | `ac16b48`（merge `09d9c0c`）：`src/main.js` +5/−2、`tests/main-sequence.test.js` +80、`docs/sdlc/main-sequence-tests/{intake,test-plan,release}.md` |
| 原始变更 | `win-tap-fix`：`5273eae`（fix）→ `3f24bd2`（test/coverage）→ `b44d514`（merge）；6 文件 +105/−3（`src/main.js`、`tests/win-hit.test.js`、`tools/coverage.js`、3 份 SDLC 文档） |
| 变更谱系 | `1db932e`（win-tap-fix 合并前）→ `b44d514`（win-tap-fix merge，PR #15）→ `13b537b`（hint 渲染兜底，PR #16）→ `c332b69`/`3f812d2`（vivo 证据，PR #17）→ `09d9c0c`（B3/B4 整改）→ `ac16b48`（merge，PR #18）。`git diff 09d9c0c ac16b48` 为空 |
| 门禁（最新） | `artifacts/gate-latest.json`：`result=pass`，`branch=change/main-sequence-tests`，`commit=2b40d0c`，`time=2026-12-01 15:16:00`；11 执行 / 2 跳过 / 0 不可用；`-Full`（含全仓密钥扫描、构建） |
| 门禁与 HEAD 的关系 | gate 绑定 `2b40d0c`，HEAD 是 `ac16b48`；两者 `src` / `tests` / `tools` 内容完全相同（`git diff 2b40d0c ac16b48 -- src tests tools` 为空），但 SHA 不一致。按 `.sdlc/scripts/sdlc.ps1:1067-1072`，G3 仍不能凭此报告批准 |
| 测试（门禁内） | `项目测试` pass，17 tests / 17 pass / 0 fail（gate JSON 内输出可见） |
| 测试（本评审独立复跑） | `node --test tests/*.test.js` → 17 pass / 0 fail（1.7s 量级） |
| 改前对照（本评审） | 临时目录复制当前 `src/*.js`，仅把 `main.js` 换为 `git show 2cc45d6:src/main.js`（整改前），再跑 `tests/main-sequence.test.js` → **1 pass / 2 fail**：撤销 hint 用例与「领奖→返回选关→返回」用例失败；当前 HEAD 上 3/3 通过 |
| 覆盖率 | `artifacts/coverage-latest.json`：line 89.74 / branch 75.78 / funcs 87.22，pass；`main.js` 首次进入统计：line 77.18 / branch 56.82 / funcs 69.57；`src/render.js` 仍被排除（`tools/coverage.js:14`） |
| 审批 | `docs/approvals/win-tap-fix.json:7-27`、`docs/approvals/main-sequence-tests.json:7-27` 的 G1 / G2 / G3 **全部 pending**（`by` / `at` / `sha` 为空） |
| 版本 / 发布 | `package.json:3` = `0.2.9`；`CHANGELOG.md:3` 最新 `[0.2.9]`；tag 最新 `v0.2.9`；`docs/releases/` 无 `release-v0.2.10.md` |
| 工件完整性 | `docs/sdlc/win-tap-fix/` 仅 `intake.md` / `test-plan.md` / `release.md`；无 `prd` / `rfc` / `spec-delta`。S 档模板只要这三件，**不构成缺件**；但 B6 要求的口径变更记录仍缺 |
| 真机证据 | **无 iPhone 证据**：`docs/sdlc/win-tap-fix/release.md:10` 未勾；`docs/reports/` 无 iPhone 16 新报告；`artifacts/preview-iphone16.png` 实测 **148×148**（开发者工具二维码，不是 UI 证据）；`screenshots/win.png` 是 11-29 的 484×945 旧图。vivo 证据（`docs/reports/vivo-hint-2026-12-01.md`）只覆盖 Android 撤销→提示 |
| 评审记录 | 本轮文件为工作区新增、未跟踪；前两轮只在 `change/review-win-tap-fix` 分支 |

参考：[intake.md](../sdlc/win-tap-fix/intake.md)、[test-plan.md](../sdlc/win-tap-fix/test-plan.md)、[release.md](../sdlc/win-tap-fix/release.md)、[main-sequence intake](../sdlc/main-sequence-tests/intake.md)、[gate-latest.md](../../artifacts/gate-latest.md)、[ios-freeze-2026-11-30.md](../reports/ios-freeze-2026-11-30.md)、[vivo-hint-2026-12-01.md](../reports/vivo-hint-2026-12-01.md)、[win-tap-fix.json](../approvals/win-tap-fix.json)。

### 0.1 B3 / B4 复核（本轮重点）

| 项 | 整改内容 | 独立证据 | 判定 |
|---|---|---|---|
| B3（核心修复无复现测试） | `tests/main-sequence.test.js:26-32` 用 `require.cache` 注入 stub `platform` / `render`，`require('../src/main.js')` 加载真实主状态机；`:36-46` 通过真实 `onPointer` 拖动赢下第 9 关；`:71-80` 覆盖「领奖→返回选关→返回」 | 改前 `main.js` 上该用例失败（`back` 仍置 `play`）；当前 HEAD 上通过；`main.js` 从「零测试加载」变为被真实加载 | **关闭**（见 0.2 的口径说明） |
| B4（领奖→返回选关→返回 后状态分歧） | `src/main.js:155-160`：`act('back')` 改为 `ui.screen = game.status === 'won' ? 'win' : 'play'`，并加注释说明「否则 status='won' 会把游戏页点击吞掉」 | 改前：回到 `screen='play'`、`status='won'`（旧探针 E/F/G 与本次改前测试一致）；改后：回到 `win`。全仓 `ui.screen` 定义/赋值点仅 `44/67/80/151/159/163/168`，`play + won` 在公开交互路径上**不再可达** | **关闭** |
| 关联整改 | `src/main.js:131-134`：`act('undo')` 补 `clearHint()`；`tests/main-sequence.test.js:48-61` 覆盖 | 改前该用例失败（hint 残留），当前 HEAD 上通过 | 随 B3 一并验证（vivo hint 分支的行为） |

**0.2 关于 B3 原始措辞的说明（重要，不构成新阻断）**

- 第一轮 B3 的字面要求是「构造 `status==='won' && screen!=='win'` 的复现用例并断言点击结果」。
- 整改后该状态经公开交互**已不可达**，因此没有、也不宜再写「直接把 `ui.screen` 改成 `play` 再点节点」的用例——那是在测试一段不可达的防御分支，而不是用户路径。
- 本轮接受「回归用例复现**产生该状态的路径**（选关页返回）、并证明改前失败/改后通过」作为 B3 的等价关闭证据。`onPointer` 的 `ui.screen === 'win' || game.status === 'won'` 仍是防御性 OR 分支（`src/main.js:185`），该 OR 分支本身无用例；属测试完备性提示，不阻断。

## 1. 规格符合性评审（第一层）

### 1.1 AC 逐条对照

**win-tap-fix（原始变更，`docs/sdlc/win-tap-fix/intake.md`）**

| AC | 来源 | 实现位置 | 证据 | 结论 |
|---|---|---|---|---|
| AC1 第 9 关领奖页点「下一关」进入第 10 关 | `intake.md:20` | `src/main.js:161-166`、`185-198` | 单测 `tests/main-sequence.test.js:63-69` 通过，但**改前 main.js 上同样通过**（本次改前对照：test 2 pass），不构成对报告问题的判别性证据；无 iPhone 16 真机记录；`release.md:10` 未勾 | **未通过（无设备证据）** |
| AC2 点「返回选关」进入选关页 | `intake.md:21` | `src/main.js:167-169`、`185-198` | 单测 `tests/main-sequence.test.js:73-75` 覆盖进入选关页；无真机证据；`release.md:10` 未勾 | **未通过（无设备证据）** |
| AC3 `npm test` 12/12 | `intake.md:22` | — | 门禁 17/17；本评审复跑 17/17。**intake 仍写 12/12，与实际 17 不一致** | **通过**（计数文档过期，见 C10） |
| AC4 `debug=1` 显示 tap/hit toast | `intake.md:23` | `src/main.js:39-42`、`189-194` | 无 `debug=1` 截图 / 日志样本；`preview-debug.png` 与 `preview-iphone16.png` 都是 148×148 二维码 | **未通过（有实现、无证据）** |

**main-sequence-tests（本轮整改变更，`docs/sdlc/main-sequence-tests/`）**

| AC | 来源 | 证据 | 结论 |
|---|---|---|---|
| T1 撤销后提示返回合法 hint，不残留旧提示 | `test-plan.md:5`；`intake.md:14` | 单测通过；改前 `main.js` 上失败 → 判别性成立。**vivo 真机报告采集于 `2cc45d6`（整改前的代码），不能作为本次 `clearHint()` 的真机证据** | **单测通过**；真机证据不覆盖本次差异 |
| T2 领奖页→下一关→第 10 关 | `test-plan.md:6` | 单测通过；改前也通过（非判别性） | **通过（但无判别力）** |
| T3 领奖页→返回选关→返回→回领奖层 | `test-plan.md:7`；`intake.md:19` | 单测通过；改前失败 → 判别性成立 | **通过** |
| T4 `npm test` 17/17 | `test-plan.md:8`；`intake.md:23` | 门禁 17/17；本评审复跑 17/17 | **通过** |

### 1.2 边界与异常路径

| 边界 | 现状 | 判定 |
|---|---|---|
| 第 12 关（最后一关）点「下一关」 | `src/main.js:161-166` → `ui.screen='levels'`，之后 `back` 依 `status='won'` 回到 `win`；逻辑自洽 | 仍无对应用例；未验证 |
| `play + won` 状态 | 公开交互路径上不再可达（0.1 的赋值点分析）；`src/main.js:185` 仍保留 OR 兜底 | 已消除（代码层） |
| 从游戏页中途进选关页再返回 | `status='playing'` → `back` 回 `play`，不丢进度 | 逻辑成立；无用例 |
| `tt.getLaunchOptionsSync()` 抛错 | `src/main.js:39-41` 仍无 `try/catch`，且在 `start()` 顶部同步执行；抛错即整局黑屏 | **未整改**（C7），与第一轮 Q6 / 第二轮 R6 同一条 |
| `debug` 只在启动时读取一次 | `src/main.js:42` | 热启动无法临时开 debug，AC4 取样受限（沿用） |
| 存档异常 | `src/platform.js:152-158` 内部 `try/catch` 吞异常；`saveProgress`（`src/main.js:25-27`）不会抛错 | intake 的因果前提仍不可达（B2） |

### 1.3 「不做清单」与变更边界

- `docs/sdlc/win-tap-fix/intake.md` **仍没有「明确不做什么」一节**（项目模板 `.sdlc/templates/00-intake.md` 与 SKILL 第 0 步要求），无法判定本次是否越界；越界风险仍指向 `tools/coverage.js` 的口径变更（B6）。
- 本轮 `main-sequence-tests` 的变更范围相对单一（`main.js` 状态恢复 + 测试），但顺带包含 `act('undo')` 清 hint（属 hint 话题）——可解释为同一状态处理链，建议在 intake 中写明。
- `win-tap-fix/release.md:5` 仍把影响写成「领奖页交互」，未写「`status==='won'` 时游戏页点击行为变化」；影响面描述仍偏窄。

### 1.4 规格符合性结论

- `main-sequence-tests` 的 T1 / T3 / T4 有通过证据，**B3/B4 的规格层整改成立**。
- `win-tap-fix` 的 AC1 / AC2 / AC4 **仍无 iPhone 证据**，按 SKILL 第 6 步「没有证据的 AC 视为未通过」，规格符合性**未通过**。
- 缺「不做」清单、intake 的因果链与代码事实不符（B2）仍未处理。

## 2. 代码质量评审（第二层）

### 2.1 发现表

| ID | 级别 | 位置 | 发现 | 理由 |
|---|---|---|---|---|
| C1 | 关闭（B3） | `tests/main-sequence.test.js:26-46,71-80`；`src/main.js` | 核心状态机首次有真实加载测试，回归用例改前失败、改后通过 | 见 0.1；`require.cache` stub 方案可行，未污染其他测试文件（Node 按文件分进程） |
| C2 | 关闭（B4） | `src/main.js:155-160` | 返回选关页时按 `game.status` 恢复 `win`，`play + won` 不再可达 | 见 0.1；注释说明了原因，可读性好 |
| C3 | **阻断（B1，用户可见）** | `docs/sdlc/win-tap-fix/release.md:10`；`docs/sdlc/win-tap-fix/intake.md:20-23`；`artifacts/preview-iphone16.png` | AC1 / AC2 / AC4 无 iPhone 16 真机证据 | 无截图 / 录屏 / `debug=1` 日志；二维码不是 UI 证据；单测 test 2 在改前也通过，不能替代 |
| C4 | **阻断（B2，表述/证据链）** | `docs/sdlc/win-tap-fix/intake.md:10,14`；`src/main.js:25-27,76-84`；`src/platform.js:152-158` | 「存盘抛错 → 先画领奖页、后不认点击」的前提仍不成立，文档未改正，也未降级为「兜底 + 调试」 | `setItem` 吞异常 → `saveProgress` 不抛错；报告本身写「不能证明」根因（`ios-freeze-2026-11-30.md:40-41`）；当前不得对外表述为「卡死已修复」 |
| C5 | **阻断（B5，发布治理）** | `artifacts/gate-latest.json`（commit `2b40d0c`）；`docs/approvals/win-tap-fix.json:7-27`；`docs/approvals/main-sequence-tests.json:7-27`；`CHANGELOG.md:3`；`package.json:3` | 门禁证据绑定 `2b40d0c` 而非 HEAD `ac16b48`；两变更 G3 均 pending；无 `[0.2.10]`、无 tag | `sdlc.ps1:1072` 会拒绝 approve G3；`sdlc.ps1:1258` 会因 G3 sha 不符拒绝 release；`sdlc.ps1:1283` 会因无 CHANGELOG 条目拒绝 release |
| C6 | **阻断（B6，治理）** | `tools/coverage.js:14`；`sdlc.config.json`（覆盖率 required） | 覆盖率口径仍排除 `src/render.js`，且仍无 `spec-delta` / 审批记录 | 排除的正是 `win-hit.test.js` 唯一接触的文件；聚合值含测试自身行。**本轮改善**：`main.js` 首次进入统计（77.18 / 56.82 / 69.57），但口径变更本身未获批准 |
| C7 | 重要 | `src/main.js:39-42` | `tt.getLaunchOptionsSync()` 仍在启动关键路径且未包 `try/catch` | 抛错 → `start()` 中断 → 整局黑屏；同文件 `loadProgress` / `emitState` / 渲染循环都是防御式写法 |
| C8 | 提示 | `src/main.js:190-194` | `DEBUG` 下 `console.info` 未包 `try/catch`；`tt.showToast` 绕过 `platform.js` 抽象；每次 down 都弹 toast | 平台层是唯一接触 `tt` 的边界；连点会刷屏。仅 debug 生效，可接受但建议收敛 |
| C9 | 提示 | `src/main.js:185`；`src/render.js:504` | 「绘制条件」与「点击条件」仍是两处各写一遍，没有共享常量或「必须同源」注释 | 本次 bug 的形态就是两个条件不同源；当前只做到「两边一致」，未防单边再改 |
| C10 | 提示 | `docs/sdlc/win-tap-fix/intake.md:22`；`docs/sdlc/main-sequence-tests/release.md:9-12`；`docs/sdlc/hint-freeze-fix/release.md:10` | 文档与证据不一致：intake 写 12/12（实际 17）；main-sequence release 的「vivo 真机回归」「gate -Full」未勾，但 vivo 报告与 gate 都已存在（gate 为旧 SHA）；hint-freeze release 的 vivo 也未勾 | 发布单不能作为可靠证据；应逐项对齐或注明「证据在另一变更」 |
| C11 | 提示 | `docs/reviews/win-tap-fix.md` | 评审记录仍是未跟踪文件；前两轮只在 `change/review-win-tap-fix` 分支 | 评审证据不随 PR 进入 `main`，工作区清理即丢失 |
| C12 | 提示 | `tests/main-sequence.test.js:63-69,71-80` | test 2 对报告问题无判别力；test 3 只断言回到 `win`，未继续断言从 `win` 再点「下一关」/`undo` 的行为 | 覆盖仍不完整；不是阻断，但容易高估测试结论 |
| C13 | 提示 | `artifacts/coverage-latest.json`；`tools/coverage.js:10` | 阈值只对聚合值生效；`main.js` 单文件 branch 56.82% 被聚合的 75.78% 掩盖 | 若后续引入更多 `main.js` 分支，聚合值可能掩盖单文件退化 |

### 2.2 变更范围与可读性

- 范围：`main-sequence-tests` 是「状态恢复 + 测试」，比 `win-tap-fix` 更聚焦；但 `undo` 清 hint 与状态序列无直接关系，属同一交互链的顺带修正，建议在 intake 写明归属（hint 话题）。
- 可读性：`src/main.js:157-158` 的两行注释把「为什么 back 要看 status」写清楚了，是本次改动最好的部分；`act('back')` 的三元表达式也直白。
- 分层：`DEBUG` 分支直接调用 `tt.showToast`（C8），破坏了 `platform.js` 的单一平台边界；当前有 `typeof` 守卫，不构成故障。

### 2.3 测试评审

- 17/17 通过属实；`main.js` 现在被真实加载，是本轮最大的测试结构改善。
- 改前对照：`2cc45d6` 的 `main.js` 上 test 1 / test 3 失败，证明回归用例有判别力；test 2 改前也通过，说明「下一关」不是本次改动解决的问题。
- 仍缺：最后一关 `next`、`play + won` 的防御 OR 分支、`debug=1` toast、`tt.getLaunchOptionsSync()` 异常、从恢复后的 `win` 再点 `next` 的完整链路。
- 覆盖率：`main.js` 77.18 / 56.82 / 69.57，聚合 pass；`render.js` 仍排除，覆盖率对 `render.js` 的绘制/命中一致性依旧没有证明力。

### 2.4 安全评审

| 项 | 证据 / 结论 | 判定 |
|---|---|---|
| 密钥 | gate 全仓扫描：候选 166 / 扫描 164 / 跳过 2（>1MB 为 0），未发现密钥；跳过项未人工复核 | 通过（低风险） |
| 依赖 / 许可证 | 0 runtime + 0 dev 依赖；SBOM 0 components；依赖漏洞 0 critical / 0 high | 通过 |
| 输入校验 | 触摸坐标只用于命中测试与 `Math.round` 后的数字日志拼接，无注入面 | 通过 |
| 敏感数据 | 日志含坐标 / `screen` / `status`，无 PII、无用户标识 | 通过 |
| 权限 / 网络 | 未新增权限、未新增网络调用 | 通过 |
| 可用性（非安全） | C7：`getLaunchOptionsSync` 可致启动失败；C4：报告问题根因未确认 | 需整改 |

## 3. 阻断项 / 关闭条件

| 编号 | 位置 | 理由 | 关闭条件 |
|---|---|---|---|
| **B1** | `docs/sdlc/win-tap-fix/release.md:10`；`intake.md:20-23`；`artifacts/preview-iphone16.png`（148×148） | AC1 / AC2 / AC4 无 iPhone 16 证据；test 2 改前也通过，不能替代设备验证；报告问题是否解决仍无证据 | iPhone 16 第 9 关真机：领奖页点「下一关」进第 10 关、点「返回选关」进选关页；`debug=1` 抓一份 toast/console 样本；截图/录屏附入 `docs/reports/` 并勾选 `release.md` |
| **B2** | `docs/sdlc/win-tap-fix/intake.md:10,14`；`src/main.js:25-27,76-84`；`src/platform.js:152-158` | 因果链与代码事实不符（`setItem` 吞异常，`saveProgress` 不抛错）；报告本身写「不能证明」根因 | 改正 intake 因果链，或明确降级为「防御性兜底 + 调试埋点」；在 `spec-delta` / 发布说明中写清本次覆盖的是哪条路径，不得表述为「卡死已修复」 |
| **B5** | `artifacts/gate-latest.json`（commit `2b40d0c`）；`docs/approvals/*.json`；`CHANGELOG.md:3`；`package.json:3` | 门禁未绑定 HEAD `ac16b48`；G3 全 pending；无 `[0.2.10]`；`sdlc.ps1:1072/1258/1283` 会拒绝批 G3 / release | 对最终 SHA 重跑 `gate -Full`；补 `CHANGELOG` `[0.2.10]` 并升 `package.json`；由人拍 G3（绑定 SHA）；之后再 release |
| **B6** | `tools/coverage.js:14`；`sdlc.config.json`；`artifacts/gate-20261130-205357.json`（首次 fail） | S 级修复中收窄必需门禁口径，无 `spec-delta` / 审批；排除的 `render.js` 正是 `win-hit.test.js` 唯一接触的文件 | 独立成变更，或在 intake / `spec-delta` 写明口径变更理由与影响，并在 `docs/approvals` 留下批准；说明 `main.js` 现已纳入统计、`render.js` 为何排除 |

已关闭项：**B3、B4**（证据见 0.1；本评审不将其表述为「用户报告的问题已修复」，只认定「复现测试与状态恢复整改成立」）。

## 4. 结论：**有条件通过**

- **规格符合性：部分通过。** `main-sequence-tests` 的 T1 / T3 / T4 有通过证据；`win-tap-fix` 的 AC1 / AC2 / AC4 仍无 iPhone 证据，按规则视为未通过。
- **代码质量：通过（就 B3/B4 范围）。** 未发现新的代码级阻断：回归测试改前失败/改后通过，`play + won` 经公开交互不可达；R6（`getLaunchOptionsSync` 无保护）仍是重要项，非本轮新增。
- **为什么是「有条件通过」：** B3/B4 的整改可接受，代码层没有需要重写的阻断；剩余 B1 / B2 / B5 / B6 都是「证据 / 文档 / 门禁」条件，不需要回退实现。本结论的落点是「B3/B4 整改可保留在 `main`」，**不表示 `win-tap-fix` 的用户可见验收通过**（那仍取决于 B1）。**条件未关闭前：不得 release、不得对外表述为「卡死已修复」、不得把本结论当发布批准。**
- **公平判断：** 本轮确实把上一轮最硬的两个工程问题解决了——`main.js` 从零测试加载变为真实状态机测试，`back` 的状态恢复有改前失败证据。但它解决的是「领奖→返回选关→返回」这条状态分歧路径，**不是**录屏里 12.3s 静止的那条路径；后者的根因仍未确认（`ios-freeze-2026-11-30.md:40-41,61-65`）。若 iPhone 16 真机验证复现失败，或 AC4 取不到样本，本结论应回到「打回」。
- **变更已在 `main`：** 本评审不执行任何 git 操作；若后续需要回退，源码级回滚点为 `1db932e`（win-tap-fix 合并前的 main；`b44d514` 是合并提交本身，回退到它不会移除改动），本轮整改的回退点为 `09d9c0c^`（即 `3f812d2`）。回退只覆盖源码，不含真机侧影响。

## 5. 未验证项

| # | 未验证内容 | 为什么没验 |
|---|---|---|
| 1 | AC1：iPhone 16 第 9 关领奖页点「下一关」进入第 10 关 | 无真机、无录屏；单测在改前也通过，不能替代 |
| 2 | AC2：iPhone 16 点「返回选关」进入选关页 | 同上 |
| 3 | AC4：`debug=1` 下 toast / console 的实际显示 | 无截图、无日志样本；`preview-debug.png` / `preview-iphone16.png` 均为 148×148 二维码 |
| 4 | 用户报告的 12.3s 静止真实根因 | 报告明确写「不能证明」；本次改动未建立证据链 |
| 5 | 报告列出的另 3 个候选原因（输入未送达、渲染停摆、失焦/恢复）是否成立 | 只加了点击日志与渲染 try/catch，没有 FPS / 渲染循环的设备观测 |
| 6 | iOS 上 `tt.setStorageSync` 是**抛错**还是**阻塞** | 无真机数据；若是阻塞，「先切屏再写盘」也不解决 |
| 7 | iOS 上 `tt.getLaunchOptionsSync()` 是否可能抛错 | 无真机异常数据；这是 C7 要求加保护的保守理由 |
| 8 | 第 12 关（最后一关）点「下一关」→ 选关页 → 返回 → 领奖层 | 无对应用例 |
| 9 | 从恢复后的 `win` 再点「下一关」的完整链路 | test 3 只断言回到 `win`，未继续点击 |
| 10 | `play + won` 的防御 OR 分支（`src/main.js:185`） | 该状态已不可达，没有直接用例 |
| 11 | 领奖页按钮「绘制矩形」与「命中矩形」是否一致（DPI / 坐标换算） | `win-hit.test.js` 只验 `hitButton` 的坐标映射，且用 renderer 自己的 `view` 反推屏幕坐标，属同源变换自证 |
| 12 | PR #15 / #18 远端 `sdlc-gate` 的结果 | 工作区没有远端 CI 证据；本地 gate 绑定 `2b40d0c`，且合并后未重跑 |
| 13 | vivo 证据是否覆盖 `act('undo')` 的 `clearHint()` | vivo 报告采集于 `2cc45d6`，早于本轮 `clearHint()`；不能当作该改动的真机证据 |
| 14 | 覆盖率口径变化后与历史基线的可比性 | 排除 `render.js` 后口径已变，且聚合值含测试自身行；`main.js` 单文件 branch 仅 56.82% |
| 15 | 热启动（分享/侧边栏）时 `debug=1` 是否可取到 | 只读启动 query 一次，未验证 |

## 6. 评审人 / 日期

- 规格符合性评审：agent-32（独立上下文）
- 代码质量评审：agent-32（独立上下文）
- 安全评审：agent-32（基于只读代码走查 + 门禁证据）
- 日期：2026-12-01
- 说明：本记录为独立评审意见，不代表批准。G1 / G2 / G3 状态以 `docs/approvals/` 为准（当前全部 pending）。

---

# 第四轮复审：B1 / B2 / B6 与发布阻断（2026-12-01）

- 评审对象：远端 `main` @ `c9f3f3c`（PR #19，squash 合并）；本地检出 `change/iphone16-evidence` @ `1076f48`（tree `87ed229`，与远端同树）；本地 `main` / `origin/main` 仍为 `ac16b48`
- 评审人：agent-33（独立上下文，未参与实现）
- 评审方式：两阶段——先规格符合性（AC / 边界 / 不做清单），再代码质量（错误处理 / 安全 / 测试）；另做只读复跑、iPhone 16 截图坐标反算、远端 API 核对
- 声明：本记录只做评审。**未改 `src`、未改 `main`、未提交、未发布、未调用 `sdlc_review`。** 本文件是在第三轮记录后的追加，当前为工作区修改（未提交）；文中不出现「已修复」认定，「通过」只表示该条证据成立。

## 7. 证据快照（第四轮）

| 项 | 内容 |
|---|---|
| 本地仓库 | `D:\projects\star-trail`；分支 `change/iphone16-evidence`；HEAD `1076f48`；评审开始时 `git status --porcelain` 为空，评审结束时仅本记录被修改 |
| 远端 | `origin` = `https://github.com/LHtangzhou/star-trail.git`；`ls-remote` 显示 `refs/heads/main` = `c9f3f3c`（本地 `origin/main` 仍是 `ac16b48`，本地没有 `c9f3f3c` 对象） |
| PR #19 | head `1076f48`，base `ac16b48`，2026-12-01 15:48:20 创建、15:49:09 squash 合并为 `c9f3f3c`（GitHub API） |
| 内容等同性 | 本地 `1076f48^{tree}` = `87ed229`，与远端 `c9f3f3c` 的 tree 相同；PR #19 的 10 个文件 blob SHA 与本地逐一相同（CHANGELOG `0801de3`、截图 `18e5048`、报告 `9546e72`、评审 `13f4f43`、win intake `02bc690`、win release `cff595b`、coverage note `e2a8c6a`、iphone intake `0d6c89a`、release `4d1cd43`、test-plan `f686a38`） |
| 门禁（本地） | `artifacts/gate-latest.json:2-8`：`time=2026-12-01 15:47:38`、`branch=change/iphone16-evidence`、`commit=1076f48`、`result=pass`、10 执行 / 3 跳过 / 0 不可用；`artifacts/gate-latest.md:17` 有「构建」→ 推断为 `-Full`（`sdlc.ps1:468` 只在 Full 下加构建） |
| 门禁（远端 CI） | `sdlc-gate` 在 PR head `1076f48` 15:49:04 成功；在 main `c9f3f3c` 15:49:42 成功；均带 1 条 Node 20 弃用告警 |
| 测试（独立复跑） | `node --test tests/*.test.js` → 17 pass / 0 fail；`node tools/coverage.js` → pass |
| 覆盖率（独立复跑） | `main.js` 77.18 / 56.82 / 69.57；`engine.js` 90.28 / 78.05 / 92.59；`levels.js` 96.43 / 65.63 / 100；`all files` 89.74 / 75.78 / 87.22；`render.js` 不在表中（`tools/coverage.js:14` 排除）；6 个 `tests/*.test.js` 仍在表中 |
| 真机证据 | `docs/reports/assets/iphone16-next-level11.jpg`（1179×2556，blob `18e5048`）已随 `1076f48` 入库并进入 main；报告 `docs/reports/iphone16-2026-12-01.md` |
| 截图坐标反算 | iPhone 16 竖屏 393×852；`src/render.js:58-77`：scale=`min(393/750,852/1334)=0.524`、ox=0、oy≈76.5；`toLogical(251,516)≈(479,839)`，落在 `buttons.next`（`src/render.js:110`：x 180–570、y 820–898）内，不在 `selectWin`（y 918–980）→ toast 与 `src/main.js:192` 的格式/命中区域一致 |
| 审批 | `docs/approvals/iphone16-evidence.json:21-27`、`win-tap-fix.json:21-27`、`main-sequence-tests.json:21-27`、`hint-freeze-fix.json:21-27`、`vivo-hint-evidence.json:21-27` 的 G3 全部 `pending`（`sha` 为空） |
| 版本 / 发布 | `package.json:3` = `0.2.9`；`CHANGELOG.md:3` = `[0.2.10] - 2026-12-01`；`artifacts/sbom.cdx.json:18-19` 仍写 `0.2.9`；最新 tag `v0.2.9`；无 `v0.2.10` tag、无 `docs/releases/release-v0.2.10.md` |
| 发布单 | `docs/sdlc/win-tap-fix/release.md:11-14`：返回选关截图 / gate / G3 / 上传测试版均未勾；`docs/sdlc/iphone16-evidence/release.md:12-13`：gate -Full / G3 未勾 |
| 工件 | `docs/sdlc/win-tap-fix/` 仍只有 `intake.md` / `test-plan.md` / `release.md` / `coverage-note.md`；S 档模板只要前三件，**不构成缺件**。`docs/reviews/win-tap-fix.md` 已随 PR #19 进入 main（上轮 C11 关闭） |

参考：[intake](../sdlc/win-tap-fix/intake.md)、[release](../sdlc/win-tap-fix/release.md)、[coverage-note](../sdlc/win-tap-fix/coverage-note.md)、[iPhone 16 报告](../reports/iphone16-2026-12-01.md)、[gate-latest.md](../../artifacts/gate-latest.md)、[iphone16-evidence 审批](../approvals/iphone16-evidence.json)、[PR #19](https://github.com/LHtangzhou/star-trail/pull/19)、[main c9f3f3c](https://github.com/LHtangzhou/star-trail/commit/c9f3f3c3fb06e8f8fbf99e1517652adeb5b5ecb6)。

## 8. B1 / B2 / B6 复审

### 8.1 B1（iPhone 真机证据）：部分关闭

**成立的部分**

- 截图已入库且进入 main：`docs/reports/assets/iphone16-next-level11.jpg`，1179×2556（iPhone 16 原生 393×852@3x），内容是第 11 关「风筝」、已连 0/6、debug toast `tap 251,516 → next`；报告、截图、CHANGELOG 三处一致。
- 截图不是「摆拍」：按 `src/render.js:58-77` 的视口变换反算，`(251,516)` → 逻辑 `(479,839)`，正好落在 `next` 命中矩形内、不在 `selectWin` 内；toast 文本格式也与 `src/main.js:192` 完全一致。这说明 debug 版在 iPhone 16 上确实把一次真实触摸判成了 `next`，并完成了关卡切换。
- AC4（debug toast）由这张图补上了设备证据——`DEBUG` 分支只在 `ui.screen==='win' || game.status==='won'` 时执行（`src/main.js:185-194`），能弹出这条 toast 说明点击进了领奖分支。

**不成立的部分**

- 截图是第 11 关，即从**第 10 关**领奖页点的「下一关」；`intake.md:24` 的 AC1 写的是第 9 关→第 10 关。两者走同一段 `act('next')` → `loadLevel(index+1)`（`src/main.js:161-166`），机制上与关卡无关，报告也如实写了关卡号；但 AC1 的逐字可追溯性仍差一级，不能写成「AC1 已逐字验证」。
- AC2（点「返回选关」进入选关页、返回后回到领奖层）仍只有 tester-confirmed，没有截图/录屏/debug 样本；`release.md:11` 自己也没勾。按「没有证据的 AC 视为未通过」，AC2 未通过。
- 设备证据没有绑定构建：报告只写入口 `preview-iphone16.png（debug=1）`，没写测试包版本 / commit / 构建时间；`release.md:14` 的「上传测试版」也未勾。截图来自预览入口，不是上传后的测试版。
- 这张 toast 不能区分点击是由 `ui.screen==='win'` 还是防御性的 `|| game.status==='won'` 分支接住的（两分支共用同一段 toast），因此它不能单独证明「`play + won` 那条状态分歧路径」在设备上被修好；它证明的是「带 debug 的构建在 iPhone 16 上能把 next 点走」。

**判定**：B1 **部分关闭**——「下一关」有可核验的设备证据（含坐标自证）；「返回选关 / 返回领奖层」仍无；AC1 关卡号与构建绑定是残余弱点。不阻断代码保留，但阻断「AC 全部有证据」的发布声明，除非人工在 G3 明确接受 tester-confirmed 并记录。

### 8.2 B2（根因表述）：关闭

- `intake.md:12` 已明确写：根因未确认、定位为「防御性兜底 + debug 埋点」、`setItem` 吞异常使「存盘抛错」假设不可达；与 `src/platform.js:152-157`（`try/catch` 后 `return false`）、`src/main.js:25-27`（`saveProgress` 不检查返回值）一致。
- 报告 `iphone16-2026-12-01.md:34` 明确「本截图不证明根因」；CHANGELOG `0.2.10` 只写「状态与点击判定不一致 / 不再吞点击」，没有写「卡死已修复」。
- 残余（提示，不阻断）：`src/main.js:79` 的注释仍用「存储异常」解释「先切屏再写盘」，但平台层已吞掉异常，这条因果在代码里不可达；`saveProgress` 还忽略 `setItem` 的 `false` 返回，存盘失败会静默丢解锁进度（既有问题，非本变更引入）。

**判定**：B2 **关闭**（表述/定位层）；注释与静默存盘失败留作提示（C20）。

### 8.3 B6（覆盖率口径）：文档关闭，审批并入 G3

- `coverage-note.md` 已随 `1076f48` 入库并进入 main，写明排除 `src/render.js` 的原因、影响、`main.js` 已纳入统计（77.18% 行）。本评审独立跑 `node tools/coverage.js`，输出与说明一致：`main.js` 77.18 / 56.82 / 69.57，`all files` 89.74 / 75.78 / 87.22，`render.js` 不在表中（`tools/coverage.js:14`）。
- 残余 1：`coverage-note.md:7` 写的是「批准：本说明随 iphone16-evidence 变更提交」，这不是审批记录（无 by / at / sha）；`docs/approvals/iphone16-evidence.json:21-27` 的 G3 仍 pending。B6 的「在 approvals 留下批准」只能随 G3 一起关闭。
- 残余 2（提示）：`all files` 仍把 6 个 `tests/*.test.js` 计入（行覆盖 91.67–100%），89.74 的聚合值被测试自身抬高；`render.js` 整文件排除，也把 `hitButton` / `toLogical` 的纯数学命中逻辑一起排除在指标外。口径已说明，但「覆盖率 pass」不应被读作对 `render.js` 绘制/命中一致性的证明。

**判定**：B6 **文档关闭**；审批部分并入 G3（C6 → C15/C17），测量口径残余为提示。

### 8.4 上轮发现的状态变化

| 上轮 | 本轮状态 |
|---|---|
| C1 / C2（B3 / B4 整改） | 关闭，未回退；本轮 `1076f48` 对 `src/` 无改动 |
| C3 / B1 | **部分关闭**：下一关有设备证据；AC2 仍无；AC1 关卡号不逐字对应 |
| C4 / B2 | **关闭**：intake / 报告 / CHANGELOG 均已改为「根因未确认 + 兜底」 |
| C5 / B5 | **未关闭**：门禁 SHA 与最终 main 不一致、版本元数据未升、审批覆盖不足（C15–C17） |
| C6 / B6 | **文档关闭**；审批并入 G3；测量口径残余（C13 类）仍在 |
| C7 / C8 / C9 | 未变化：`getLaunchOptionsSync` 无保护、debug toast 绕过 platform 层、绘制/点击条件仍两处各写（C21） |
| C10 | 部分仍在：`test-plan.md:9` 的「12/12」、main-sequence release 的 vivo/gate 未勾（C19） |
| C11 | **关闭**：第三轮评审记录已随 PR #19 进入 main（本文件即其追加） |
| C12 / C13 | 未变化：测试仍缺最后一级 next / OR 分支；聚合覆盖率仍掩盖单文件 |

## 9. 规格符合性评审（第一层）

### 9.1 AC 逐条对照

| AC | 来源 | 证据 | 结论 |
|---|---|---|---|
| AC1 第 9 关领奖页点「下一关」进入第 10 关 | `intake.md:24` | 单测 `tests/main-sequence.test.js:63-69` 通过；真机截图是第 11 关（10→11），不是 9→10；报告 `iphone16-2026-12-01.md:11` 有用户口头确认；`release.md:10` 已勾「下一关截图」 | **部分通过**：机制有真机证据，AC 字面关卡未逐字对应；需注明或补 9→10 截图 |
| AC2 点「返回选关」进入选关页，返回后回到领奖层 | `intake.md:25` | 单测 `tests/main-sequence.test.js:71-80` 通过（改前失败，有判别力）；真机只有口头确认（`iphone16-2026-12-01.md:27`）；`release.md:11` 未勾 | **未通过**（按「无证据的 AC 视为未通过」） |
| AC3 `npm test` 17/17 | `intake.md:26` | 门禁 `项目测试` pass；本评审复跑 17/17 | **通过** |
| AC4 `debug=1` 显示 tap/hit toast | `intake.md:27` | 截图 toast `tap 251,516 → next`；`src/main.js:189-194` 为 DEBUG 分支；坐标反算与 next 命中区一致 | **通过（设备）**；报告未写测试包版本/commit |
| 「明确不做」 | `.sdlc/templates/00-intake.md` §4 | `intake.md` 无此节 | **缺**（不阻断；覆盖率口径的越界风险已由 `coverage-note.md` 说明） |
| 文档一致性 | `test-plan.md:9`；`docs/sdlc/main-sequence-tests/release.md:11-12`；`docs/sdlc/win-tap-fix/release.md:3` | T5 写「12/12 tests」（实际 17，`win-hit.test.js` 2 条）；main-sequence release 的 vivo/gate 未勾；win release 仍写「待真机验证后」 | **提示**，发布前对齐 |

### 9.2 边界与异常路径

| 边界 | 现状 | 判定 |
|---|---|---|
| 第 12 关（最后一关）点「下一关」 | `src/main.js:161-166` → `ui.screen='levels'`；`back` 依 `status='won'` 回到 `win`，逻辑自洽 | 仍无对应用例；未验证 |
| `play + won` 状态 / OR 分支 | 经公开交互不可达（上轮已分析）；`src/main.js:185` 的 OR 兜底仍无用例 | 代码层已消除，测试未覆盖 |
| `tt.getLaunchOptionsSync()` 抛错 | `src/main.js:39-42` 仍在 `start()` 顶部且无 `try/catch` | **未整改**（C7）；抛错即整局黑屏 |
| `debug` 只在启动时读取一次 | `src/main.js:42` | 热启动无法临时开 debug，AC4 取样受限 |
| 存档异常 | `src/platform.js:152-157` 吞异常并返回 false；`src/main.js:25-27` 不检查返回值 | 静默存盘失败（既有；C20） |
| 领奖层顶部命中区 | `drawWin` 覆盖全屏，但 `hitButton` 仍可能返回底层 header 的 `select` / `sidebar`；win 分支只处理 `next` / `selectWin` | 无错误动作；debug toast 会显示这些名字，属分类面重叠，不阻断 |

### 9.3 「不做清单」与变更边界

- `docs/sdlc/win-tap-fix/intake.md` 仍没有「明确不做什么」一节（项目模板 `.sdlc/templates/00-intake.md` §4 要求）。本轮改动已是文档/证据，越界风险较上轮下降；覆盖率的范围变更已有 `coverage-note.md`，不再算「静默收窄」。
- `iphone16-evidence` 的 release.md 把影响写成「文档/CHANGELOG，无运行时」——就 `1076f48` 这一提交而言准确；但 0.2.10 这个版本整体含 `win-tap-fix` / `main-sequence-tests` / `hint-freeze-fix` 的运行时改动，发布说明不能只按 `iphone16-evidence` 的影响面写。
- `docs/sdlc/win-tap-fix/release.md:3` 仍写「v0.2.10（待真机验证后）」，而「下一关」已验；应改为「待 AC2 截图 / 待 gate+G3」之类，避免发布单自相矛盾。

## 10. 代码质量评审（第二层）

### 10.1 本轮差异与复跑

- `git diff --name-status ac16b48 1076f48` 为 10 个文件，全部在 `CHANGELOG.md` 与 `docs/`；`git diff ac16b48 1076f48 -- src tests tools` 为空。本轮**没有新增运行时风险**，代码结论沿用上轮（C7 / C8 / C9 未变化）。
- 独立复跑：`node --test tests/*.test.js` → 17 pass / 0 fail；`node tools/coverage.js` → pass。
- 线上 CI：`sdlc-gate` 在 `1076f48` 与 `c9f3f3c` 均 success；说明合并前后都跑过 `gate -Full`（`ci/gate.ps1` 固定 `-Full`），但本地产物只绑 `1076f48`。

### 10.2 发现表（本轮新增 C14–C22）

| ID | 级别 | 位置 | 发现 | 理由 |
|---|---|---|---|---|
| C14 | **阻断（B1 残余）** | `docs/sdlc/win-tap-fix/release.md:11`；`docs/reports/iphone16-2026-12-01.md:26-27`；`intake.md:24-25` | AC2 无独立设备证据；AC1 截图是 10→11 而非 9→10；设备证据未绑定构建版本 | 按「没有证据的 AC 视为未通过」，AC 全绿不成立；需补截图或在 G3 明确接受 tester-confirmed 并记录 |
| C15 | **阻断（B5 门禁/SHA）** | `artifacts/gate-latest.json:4-5`；远端 main `c9f3f3c`；`.sdlc/scripts/sdlc.ps1:1072,1242,1259` | 本地 gate 绑 `1076f48`（分支），最终 main 是 `c9f3f3c`（squash）；本地 main / origin-main 仍 `ac16b48`，本地没有 `c9f3f3c` 对象；G3 审批要求 gate commit == HEAD，release 还要求 G3.sha == HEAD、工作区干净 | 必须先 fetch/checkout main → `gate -Full` → 在 `c9f3f3c` 批 G3；本评审记录提交后 SHA 会再变，需再跑一次 |
| C16 | **阻断（B5 版本元数据）** | `package.json:3`；`CHANGELOG.md:3`；`artifacts/sbom.cdx.json:18-19` | 计划发 v0.2.10，但 `package.json` 与 SBOM 仍写 0.2.9；上轮 B5 的关闭条件明确要求「升 `package.json`」，未做 | 发 v0.2.10 会出现 tag/CHANGELOG 与包元数据/SBOM 自相矛盾；release 前升到 0.2.10 并重跑 gate（SBOM 随 gate 重生成） |
| C17 | **阻断（B5 审批覆盖）** | `docs/approvals/iphone16-evidence.json:21-27`；`win-tap-fix.json:21-27`；`main-sequence-tests.json:21-27`；`hint-freeze-fix.json:21-27` | 0.2.10 同时含 `win-tap-fix` / `main-sequence-tests` / `hint-freeze-fix` 的运行时改动，但 `release -Change` 只校验一个变更的 G3；这几个变更的 G3 全 pending | 在最终 SHA 为随版发布的每个代码变更批 G3，或建立合并的发布变更记录；不能只批 `iphone16-evidence`（docs-only） |
| C18 | 提示（门禁可审计性） | `artifacts/gate-latest.json`（顶层无 full/dirty 字段）；`artifacts/gate-latest.md:17` | `-Full` 只能由「构建」检查存在推断（`sdlc.ps1:468`）；未记录工作区是否干净；密钥扫描跳过 6 个，未逐项列出 | 建议 gate JSON 记录 `full` / `dirty` 与跳过清单，便于复核 |
| C19 | 提示（文档一致性） | `docs/sdlc/win-tap-fix/test-plan.md:9`；`intake.md`（无「明确不做」）；`docs/sdlc/main-sequence-tests/release.md:11-12`；`docs/sdlc/win-tap-fix/release.md:3` | T5 写「12/12 tests」，实际 17（`win-hit.test.js` 2 条）；intake 缺「明确不做」；main-sequence release 的 vivo/gate 未勾；win release 仍写「待真机验证后」 | 发布前逐项对齐或注明「证据在另一变更」，否则发布单不可当证据 |
| C20 | 提示（注释/错误处理） | `src/main.js:79`；`src/main.js:25-27`；`src/platform.js:152-157` | 注释仍以「存储异常」解释「先切屏再写盘」，但 `setItem` 吞异常；`saveProgress` 忽略 `false` 返回 → 静默存盘失败（既有） | 不阻断；建议修正注释，并考虑失败提示/重试 |
| C21 | 提示（测试完备性，沿用 C9/C12） | `src/main.js:185`；`src/render.js:504`；`tests/main-sequence.test.js:63-80` | 绘制条件与点击条件仍两处各写；`play + won` OR 分支、最后一级 next、`getLaunchOptionsSync` 异常、从恢复后的 `win` 再点 next 均无用例 | 沿用上轮，不阻断 |
| C22 | 提示（远端 CI 告警） | GitHub check run annotation（`sdlc-gate` @ `1076f48` / `c9f3f3c`） | CI success，但带 1 条 Node 20 弃用告警（`actions/checkout@v4` / `setup-node@v4` / `upload-artifact@v4` 被迫跑 Node 24） | 不阻断；建议升级 action 版本 |

### 10.3 安全评审

| 项 | 证据 / 结论 | 判定 |
|---|---|---|
| 密钥 | gate 全仓扫描：候选 180 / 扫描 174 / 跳过 6（>1MB 0），未发现密钥；跳过项未逐项复核 | 通过（低风险；C18 提示） |
| 依赖 / 许可证 | 0 runtime + 0 dev 依赖；SBOM 0 components；依赖漏洞 0 critical / 0 high | 通过 |
| 输入校验 | 触摸坐标只用于命中测试与 `Math.round` 后的数字日志拼接，无注入面 | 通过 |
| 敏感数据 | 截图只有游戏画面与 toast 坐标，无 PII、无用户标识 | 通过 |
| 权限 / 网络 | 未新增权限、未新增网络调用 | 通过 |
| 可用性（非安全） | C7：`getLaunchOptionsSync` 可致启动失败；C14：AC2 无设备证据；C15–C17：发布治理未闭环 | 需在 G3 前处理 |

## 11. 阻断项与关闭条件（第四轮）

| 编号 | 位置 | 理由 | 关闭条件 |
|---|---|---|---|
| **B1（残余）** | `docs/sdlc/win-tap-fix/release.md:11`；`docs/reports/iphone16-2026-12-01.md:26-27` | AC2 仍只有 tester-confirmed；AC1 截图为 10→11；设备证据未绑定构建/版本 | 二选一：① 补 iPhone 16「返回选关→选关页→返回领奖层」截图 + debug 样本；② 在 `release.md` / G3 note 里明确接受 tester-confirmed 并写明理由。同时记录测试包版本/commit，勾选「上传测试版」 |
| **B5-a（SHA/门禁）** | `artifacts/gate-latest.json:4-5`；远端 main `c9f3f3c`；`.sdlc/scripts/sdlc.ps1:1072,1242,1259` | 本地 gate 绑 `1076f48`；最终 main 是 `c9f3f3c`；本地 main 未同步；G3/release 都要求同一 SHA | `git fetch` → `checkout main`（`c9f3f3c`）→ `gate -Full`（确认 gate-latest.commit = `c9f3f3c`）→ 再批 G3。若先提交本评审记录，SHA 会变，需在**包含评审记录的那个 SHA** 上重跑 gate |
| **B5-b（版本）** | `package.json:3`；`CHANGELOG.md:3`；`artifacts/sbom.cdx.json:18-19` | v0.2.10 的 CHANGELOG 已写，但 package/SBOM 仍 0.2.9 | 发布前把 `package.json` 升到 `0.2.10`（并让 gate 重生成 SBOM），或明确决定不发 0.2.10；否则不得打 v0.2.10 tag |
| **B5-c（审批覆盖）** | `docs/approvals/*.json:21-27` | 0.2.10 含 3 个运行时变更，`release -Change` 只检查 1 个 G3 | 在最终 SHA 为 `win-tap-fix` / `main-sequence-tests` / `hint-freeze-fix` 逐一批 G3（或建立合并发布变更记录），再 release |
| **G3（人工闸门）** | `docs/approvals/iphone16-evidence.json:21-27` 等 | 所有 G3 仍 pending；G3 绑定 SHA，代码一变即失效 | 人看证据后 `approve -Gate G3 -Change <id> -By <名字>`，绑定**最终 main SHA**；没有 G3 不得 release |

已关闭 / 降级：**B2**（8.2）、**B3 / B4**（上轮 0.1，未回退）、**B6 文档部分**（8.3；审批并入 B5-c/G3）。**B1 由「完全无设备证据」降为「下一关有证据、AC2 仍缺」**。

## 12. 结论：**有条件通过**

- **规格符合性：部分通过。** AC1 有真机机制证据但关卡号不逐字对应；AC2 无设备证据，按规则未通过；AC3 / AC4 通过。缺「明确不做」清单，文档一致性仍有小问题。
- **代码质量：通过。** 本轮 `1076f48` 是 docs-only（`src/tests/tools` 无差异），底层修复未被改动；B3/B4 的整改仍在，未发现新的代码级阻断。C7/C8/C9 沿用上轮，属重要/提示，不是本轮新增。
- **为什么不是「通过」：** B5 三条（最终 SHA 的 gate、0.2.10 版本元数据、随版变更的 G3 覆盖）和 G3 人工批准都还没闭环；B1 的 AC2 仍无设备证据。它们都是证据/治理条件，不需要回退实现，所以是「有条件通过」，不是「打回」。
- **为什么不是「打回」：** 没有代码级阻断需要重写；下一关的真机证据（含坐标自证）确实补上了上轮最大的空洞；B2/B6 的文档整改与代码事实一致。
- **条件未满足前：** 不得 `release`、不得打 `v0.2.10` tag、不得对外表述为「卡死已修复」、不得把本结论当发布批准。`release` 脚本本身会在 SHA / G3 / 干净工作区 / CHANGELOG 任一不满足时拒绝，这不是评审人的主观加码。
- **顺序建议（不改 git，仅建议）：** ① 提交本评审记录（docs-only）；② 同步 main 到包含该记录的最终 SHA；③ `gate -Full`；④ 为随版变更批 G3（绑定该 SHA）；⑤ `release -Version 0.2.10 -Change <id>`；⑥ 上传测试版并补 AC2 证据。若先 release 再补 AC2，等于把未验证的 AC 带进版本。

## 13. 未验证项（第四轮）

| # | 未验证内容 | 为什么没验 |
|---|---|---|
| 1 | AC2：iPhone 16 上「返回选关→选关页→返回领奖层」 | 无截图/录屏/debug 样本，只有 tester-confirmed |
| 2 | AC1 的字面路径：第 9 关→第 10 关 | 截图是第 11 关（10→11）；机制相同但未逐字取证 |
| 3 | 设备证据对应的构建版本 / commit | 报告只写 `preview-iphone16.png（debug=1）`，无版本号/构建 SHA |
| 4 | 上传后的测试版是否同样通过 | `release.md:14`「上传测试版」未勾；截图来自预览入口 |
| 5 | 12.3s 静止的真实根因 | `ios-freeze-2026-11-30.md:40-41` 明确「不能证明」；本次只做兜底 |
| 6 | 另外 3 个候选原因（输入未送达 / 渲染停摆 / 失焦恢复） | 无 FPS、渲染循环、焦点事件的设备观测 |
| 7 | iOS 上 `tt.setStorageSync` 是抛错还是阻塞 | 无真机数据；若是阻塞，「先切屏再写盘」也不解决 |
| 8 | iOS 上 `tt.getLaunchOptionsSync()` 是否可能抛错 | 无真机异常数据；C7 的保守理由 |
| 9 | 第 12 关点「下一关」→ 选关页 → 返回 → 领奖层 | 无对应用例 |
| 10 | `play + won` 的 OR 分支（`src/main.js:185`） | 状态已不可达，无直接用例；截图也无法区分是哪个分支接住 |
| 11 | 领奖页「绘制矩形」与「命中矩形」在更多坐标/DPI 下一致 | 截图只覆盖一个点；`win-hit.test.js` 用 renderer 自己的 view 反推，属同源变换自证 |
| 12 | 本地 main 同步到 `c9f3f3c` 后的本地 gate 结果 | 本评审不改 git、不 fetch；远端 CI 已 success，但本地没有 `c9f3f3c` 对象，`approve` / `release` 读的是本地 `artifacts/gate-latest.json` |
| 13 | 本评审记录提交后的最终 SHA 与重跑 gate 的结果 | 本记录尚未提交；提交即改变 SHA，必须重新 gate + G3 |
| 14 | G3 的人工决定（接受 tester-confirmed 还是补 AC2） | 这是人的闸门，评审不代拍 |
| 15 | 覆盖率口径变化后与历史基线的可比性 | 排除 `render.js`、计入测试文件，聚合值不可与旧口径直接比较 |
| 16 | vivo 证据是否覆盖 `act('undo')` 的 `clearHint()` | `vivo-hint-2026-12-01.md` 写「main 2cc45d6 + 本证据分支」；`clearHint()` 在更晚的 `09d9c0c` 才加，不能当作该行的真机证据 |
| 17 | 热启动（分享/侧边栏）时能否开 `debug=1` | 只在启动时读一次 query |

## 14. 评审人 / 日期（第四轮）

- 规格符合性评审：agent-33（独立上下文，未参与实现）
- 代码质量评审：agent-33（只读代码走查 + 独立复跑）
- 安全评审：agent-33（基于 gate 证据 + 只读走查）
- 日期：2026-12-01
- 说明：本记录为独立评审意见，不代表批准；G1 / G2 / G3 以 `docs/approvals/` 为准（当前全部 pending）。本记录为工作区追加，未提交；提交后会使最终 SHA 变化，需按第 12 节的顺序重新 gate / G3。
