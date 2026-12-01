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
