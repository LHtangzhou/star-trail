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

---

# 第五轮复审：v0.2.10 封版后的放行判定（2026-12-01）

- 评审对象：`main` @ `67e7bd3`（annotated tag `v0.2.10` 指向的提交）；工作区 HEAD `e029ff5`（封版后由 `release` 自动提交的发布记录，未推送）
- 评审人：agent-34（独立上下文，未参与实现）
- 评审方式：两阶段——先规格符合性（AC / 边界 / 不做清单），再代码质量（错误处理 / 安全 / 测试）；另做只读复跑、git 谱系核对、tag/门禁/审批字段核对
- 声明：本记录只做评审。**未改 `src`、未改 `main`、未提交、未发布、未调用 `sdlc_review`。** 本轮只向本文件追加内容；文中不出现「已修复」认定，「通过」只表示该条证据成立。
- 方法说明：为不覆盖正在被评审的证据，**本轮没有跑 `gate`**（跑 gate 会重写 `artifacts/gate-latest.*`）；只跑只读的 `node --test`，并用 `git cat-file` 核对 tag/远端树。

## 15. 证据快照（第五轮）

| 项 | 内容 |
|---|---|
| 仓库 / 分支 / HEAD | `D:\projects\star-trail`，`main`，HEAD `e029ff5`；`origin/main` = `67e7bd3`；`git rev-list --left-right --count origin/main...main` = `0 1`（本地领先 1 个提交）；评审开始时 `git status --porcelain` 为空 |
| 封版 SHA | tag `v0.2.10` 是 annotated tag（tag 对象 `2e1c6c5`，tagger `Administrator` 16:52:43）→ 指向 `67e7bd3`；`git rev-list -n 1 v0.2.10` = `67e7bd31c0b08d5c079db990e1264f27e30c44fe` |
| 发布记录 | `docs/releases/release-v0.2.10.md`（60 行）只在 `e029ff5` 新增；`git cat-file -e origin/main:docs/releases/release-v0.2.10.md` → **失败**，`git cat-file -e v0.2.10:...` → **失败**（tag 树里没有发布记录） |
| G3 审批 | `docs/approvals/win-tap-fix.json:21-27`：`approve` / by `用户` / at `2026-12-01 16:52:31` / sha `67e7bd31…44fe`；`note` 为空（`:26`） |
| G1 / G2 | 同一文件 `:7-20` 仍 `pending`；按 `sdlc.ps1:1250`，S 档只要求 G3，**不构成缺件** |
| 门禁（本机） | `artifacts/gate-latest.md:4-5`：`分支：main @ 67e7bd3`、`结果：PASS`；`gate-latest.json`：`time=2026-12-01 16:52:43`、`branch=main`、`commit=67e7bd3`、`executed=10`、`skipped=3`；含「构建」检查 → 为 `-Full`（`sdlc.ps1:468`）；JSON 无 `full` / `dirty` 字段 |
| 门禁与封版顺序 | 16:11:29 的 gate 已绑 `67e7bd3`；16:52:31 批 G3；`release` 在 `sdlc.ps1:1240-1245` 先查工作区干净、`:1271-1277` 自己跑 `gate -Full`（16:52:43，仍绑 `67e7bd3`）、`:1291` 打 tag、`:1335-1338` 再自动提交发布记录 → 顺序自洽 |
| 测试（本评审复跑） | `node --test tests/*.test.js` → **tests 17 / pass 17 / fail 0**，1.73s，node `v24.22.1`；评审后仅本文件变脏 |
| 覆盖率 | `artifacts/coverage-latest.json`：line 89.74 / branch 75.78 / funcs 87.22，`pass`；`tools/coverage.js:14` 用 `--test-coverage-exclude=src/render.js` 排除绘制层；聚合仍把 6 个 `tests/*.test.js` 计入 |
| 版本元数据 | `package.json:3` = `0.2.10`；`artifacts/sbom.cdx.json:18-19` = `0.2.10`；`CHANGELOG.md:3` = `## [0.2.10]`（三项一致，上轮 C16 的关闭条件已做） |
| 真机证据 | `docs/reports/assets/iphone16-next-level11.jpg`，1179×2556，画面为第 11 关「风筝」、已连 0/6、debug toast `tap 251,516 → next`；报告 `docs/reports/iphone16-2026-12-01.md:11,21-22,27,33` |
| 截图坐标自洽 | `src/render.js:110` next = x 180–570 / y 820–898；iPhone 16 393×852 下 scale≈0.524、oy≈76.5，`(251,516)` → 逻辑 `(479,839)` 落在 next 内、不在 `selectWin`（918–980）；toast 文本格式与 `src/main.js:190-192` 一致 |
| 审批覆盖 | 0.2.10 的代码范围含 `13b537b`（hint 渲染兜底 + 帧 try/catch）与 `ac16b48`（back 死局）——见 `git log v0.2.9..v0.2.10 -- src tests tools`；但 `docs/approvals/hint-freeze-fix.json`、`docs/approvals/main-sequence-tests.json` 的 G3 仍是 `pending` |
| 证据是否入库 | `.gitignore:40` 忽略 `artifacts/`、`:41` 忽略 `docs/approvals/` → 门禁报告与审批 JSON 只在本机；发布记录里有 G3 的 by/at/sha 摘要（`release-v0.2.10.md:16`），但记录本身未推送到远端 |
| 工件完整性 | `docs/sdlc/win-tap-fix/` 只有 `intake.md` / `test-plan.md` / `release.md` / `coverage-note.md`，无 `prd` / `rfc` / `spec-delta`——S 档模板只要前三件，**不构成缺件**（与本轮 `iphone16-evidence` 相同） |
| 系统规格 | `docs/specs/star-trail.md:57-59` 最后更新 2026-11-29，未记录领奖层「绘制看 status、点击看 screen」的语义；`docs/specs/README.md:10` 要求发布后把 delta 合并回规格 |
| 上传 | `docs/sdlc/win-tap-fix/release.md:14`「上传测试版」未勾；全仓没有 channel / 链接 / 时间记录（对照 `docs/sdlc/sidebar-revisit/release.md:32` 有上传成功链接）；项目记忆中也搜不到 |

参考：[intake](../sdlc/win-tap-fix/intake.md)、[test-plan](../sdlc/win-tap-fix/test-plan.md)、[release](../sdlc/win-tap-fix/release.md)、[coverage-note](../sdlc/win-tap-fix/coverage-note.md)、[iPhone 16 报告](../reports/iphone16-2026-12-01.md)、[发布证据包](../releases/release-v0.2.10.md)、[gate-latest.md](../../artifacts/gate-latest.md)、[win-tap-fix 审批](../approvals/win-tap-fix.json)。

## 16. 上轮阻断项状态（第五轮）

| 上轮项 | 本轮状态 | 依据 |
|---|---|---|
| B1（AC2 无设备证据） | **仍未关闭** | `release.md:11` 未勾且写明 `tester-confirmed`；`iphone16-2026-12-01.md:27`「口头确认，没有单独截图」；G3 `note` 为空 → 上一轮给的两条关闭路径（补截图 / 书面接受）都没落文 |
| B2（根因表述） | 关闭，未回退 | `intake.md:12` 仍写「根因未确认 + 防御性兜底」；`iphone16-2026-12-01.md:34` 仍写「不证明根因」；CHANGELOG 未写「卡死已修复」 |
| B3 / B4（复现测试、状态恢复） | 关闭，未回退 | `tests/main-sequence.test.js:48-80`；本轮复跑 17/17；`src/main.js:159` 的 `back` 仍按 `status` 回 `win` |
| B5-a（门禁绑最终 SHA） | **关闭** | `gate-latest.json` 的 `commit=67e7bd3` 与 tag、G3 的 sha 三者一致；`release` 自己又跑了一次 Full 门禁 |
| B5-b（版本元数据） | **关闭** | `package.json` / SBOM / CHANGELOG 均为 `0.2.10` |
| B5-c（随版变更的 G3 覆盖） | **仍未关闭** | 只有 `win-tap-fix` 有 G3；`13b537b`、`ac16b48` 的 G3 仍 `pending`，`release-v0.2.10.md:8` 也只写「变更：win-tap-fix」 |
| G3 人工闸门 | 已批，记录薄 | `win-tap-fix.json:21-27` 有 approve/by/at/sha；`note` 空，未记录接受范围与理由 |
| B5-d（发布记录可达性） | **本轮新发现，未关闭** | 发布记录只在未推送的 `e029ff5`，`origin/main` 与 tag 树都没有；`docs/specs/star-trail.md:49` 写明 main 必须走 PR，直接 push 会被保护规则拒绝 |

## 17. 规格符合性评审（第一层）

### 17.1 AC 逐条对照

| AC | 来源 | 本轮证据 | 结论 |
|---|---|---|---|
| AC1 第 9 关领奖页点「下一关」进入第 10 关 | `intake.md:24` | 单测 `tests/main-sequence.test.js:63-69` 通过，但 `renderer.hitButton` 被替换成固定返回 `next`，不验命中区；真机截图是**第 11 关**（10→11），`release.md:10` 却写「第 9 关」；9→10 只有 `iphone16-2026-12-01.md:11` 的口头确认 | **部分通过**：机制与命中区各自有证据，AC 的逐字关卡没有设备证据 |
| AC2 点「返回选关」进入选关页，返回后回到领奖层 | `intake.md:25` | 单测 `tests/main-sequence.test.js:71-80` 通过（上轮已验证改前失败，有判别力）；真机只有 `iphone16-2026-12-01.md:27` 的口头确认；`release.md:11` 未勾；G3 `note` 为空 | **未通过**（按「没有证据的 AC 视为未通过」） |
| AC3 `npm test` 17/17 | `intake.md:26` | 本评审复跑 17/17；门禁「项目测试」pass | **通过** |
| AC4 `debug=1` 显示 tap/hit toast | `intake.md:27` | 真机截图有 `tap 251,516 → next`，坐标反算落在 next 命中区，文本与 `src/main.js:190-192` 一致 | **通过（设备）**；残余：未绑定构建版本 / commit |
| 「明确不做什么」 | `.sdlc/templates/00-intake.md` §4 | `intake.md` 仍无此节 | **缺**（不阻断；覆盖率口径已有 `coverage-note.md`，越界风险下降） |
| 文档一致性 | `release.md:3,12,13,14`；`test-plan.md:9`；`docs/sdlc/hint-freeze-fix/release.md:9` | 「v0.2.10（待真机验证后）」、gate/G3/上传三项未勾，与 `gate-latest.md` 的 PASS、`win-tap-fix.json` 的 approve 矛盾；T5 仍写「12/12 tests」（实际 17）；hint 发布单写「14/14」 | **未通过**（发布单不能作为可靠证据，见 K4） |

### 17.2 边界与异常路径

| 边界 | 本轮核对 | 判定 |
|---|---|---|
| 第 12 关（最后一关）点「下一关」 | `src/main.js:162-166` → `screen='levels'`；此后 `act('back')` 因 `status='won'` 回 `win` → 再点 next 又回 levels，形成可循环的来回 | 不崩溃，但无用例；**未验证**（D10） |
| `play + won` 的防御 OR 分支 | `src/main.js:185` 仍保留 `ui.screen==='win' \|\| game.status==='won'`；公开路径不可达，无用例 | 代码层已消除，测试未覆盖（沿用） |
| `tt.getLaunchOptionsSync()` 抛错 | `src/main.js:39-42` 在 `start()` 顶部同步调用，只有 `typeof` 守卫、无 `try/catch`；抛错即整局起不来 | **风险项**（D5，由本变更引入） |
| 存档失败 | `src/platform.js` 的 `setItem` 吞异常并返回 `false`；`src/main.js:25-27` 不检查返回值 → 静默丢解锁进度 | 既有问题，不阻断（提示） |
| `debug` 只在启动时读一次 | `src/main.js:42` | 热启动无法临时开 debug（沿用） |
| 领奖层的绘制与命中条件 | `src/render.js:504`（绘制）与 `src/main.js:185`（点击）现在是同一组析取项，但仍是两处各写 | 本次一致，无单一来源（D9） |
| 领奖层顶部区域 | win 分支只处理 `next` / `selectWin`；点击右上角 `select` / `sidebar` 命中会被忽略（`drawWin` 覆盖后也看不到） | 无错误动作；不阻断 |

### 17.3 规格符合性结论

- AC3 / AC4 有成立证据；AC1 只有「机制 + 10→11 截图 + 口头 9→10」，逐字未验证；**AC2 仍未通过**。
- `intake.md` 缺「明确不做什么」；`release.md` / `test-plan.md` 与已发生的事实（gate pass、G3 approve、17/17）不一致。
- 结论：**规格符合性未完全通过**。

## 18. 代码质量评审（第二层）

### 18.1 发现表（本轮 D1–D12）

| ID | 级别 | 位置 | 发现 | 理由 |
|---|---|---|---|---|
| D1 | **阻断（沿用 B1/K1）** | `docs/sdlc/win-tap-fix/release.md:11`；`docs/reports/iphone16-2026-12-01.md:27,33`；`docs/approvals/win-tap-fix.json:26`；`intake.md:25` | AC2 无独立设备证据，且「接受 tester-confirmed」没有写进 release.md 或 G3 note | 上一轮已把「补截图」或「书面接受并写理由」定为关闭条件；两处都是空，无法复核人是「看过证据后接受」还是「没看就批」 |
| D2 | **阻断（沿用 B5-c/K2）** | `docs/releases/release-v0.2.10.md:8,20-33`；`docs/approvals/hint-freeze-fix.json`、`main-sequence-tests.json` 的 G3；`sdlc.ps1:1250-1261` | v0.2.10 含 `13b537b`、`ac16b48` 两个运行时代码变更，但只有 `win-tap-fix` 有 G3；`release -Change` 只校验一个 change | 封版审批链缺两个变更；上一轮 B5-c 的关闭条件未完成 |
| D3 | **阻断（新增，可审计性）** | `e029ff5`（HEAD，+1 未推送）；`origin/main` `67e7bd3`；tag 树；`.gitignore:40-41` | 发布记录不在 tag 树、不在 `origin/main`；审批与 gate 报告被 gitignore | 远端 clone 无法复核「v0.2.10 是谁批的、门禁跑没跑」；`release` 自动提交与 `docs/specs/star-trail.md:49` 的分支保护冲突，直接 push 会被拒 |
| D4 | **阻断（文档）** | `release.md:3,12,13,14`；`test-plan.md:9`；`docs/sdlc/hint-freeze-fix/release.md:9`；`docs/sdlc/iphone16-evidence/release.md:12-13` | 发布单仍写「待真机验证后」，gate / G3 未勾，上传未勾；测试计数 12/12、14/14 过期 | 发布单是复核入口，现在与证据相反；`release.md:10` 的「第 9 关」也与截图（第 11 关）不符 |
| D5 | 重要（本变更引入） | `src/main.js:39-42` | `tt.getLaunchOptionsSync()` 在 `start()` 关键路径，只有 `typeof` 守卫，无 `try/catch` | 任何平台/版本在这里抛错 → `start()` 中断 → 整局黑屏；同文件 `loadProgress` / `emitState` / 渲染循环都是防御式写法，这里是不一致 |
| D6 | 重要（证据缺口） | `release.md:14`；全仓；项目记忆 | 「上传测试版」无勾、无 channel / 链接 / 时间记录 | 任务口径是「已上传」；仓库里没有可核验痕迹，发布单也不能自证 |
| D7 | 提示（沿用 C6/C13） | `tools/coverage.js:14`；`artifacts/coverage-latest.json` | 覆盖率排除整份 `src/render.js`，聚合值又包含测试文件；`pass` 不能证明 `render.js` 的绘制/命中一致 | 口径已在 `coverage-note.md` 说明，但排除的正是 `win-hit.test.js` 唯一接触的文件；`main.js` 单文件 branch 仍低（上轮 56.82%） |
| D8 | 提示（沿用 C12/C21） | `tests/main-sequence.test.js:65,73`；`tests/win-hit.test.js:25-26` | 主状态序列测试把 `hitButton` 换成固定返回值，不验真实命中；`win-hit.test.js` 用 renderer 自己的 `view` 反推屏幕坐标，属同源变换自证 | 两层测试各自成立，但合起来仍没有「独立坐标系」的命中证据；截图只覆盖一个点 |
| D9 | 提示（沿用 C9） | `src/render.js:504`；`src/main.js:185` | 绘制条件与点击条件仍是两处各写（本次恰好一致） | 本次缺陷的形态就是两个条件不同源；没有共享常量或「必须同源」注释，仍可能单边再改 |
| D10 | 提示（边界） | `src/main.js:159,162-166` | 最后一关 next → levels → back → win → next 的来回循环 | 不是崩溃，但用户可能绕不出去；无用例 |
| D11 | 提示（治理） | `.gitignore:40-41`；`release-v0.2.10.md:16` | 审批与门禁是本机产物；发布记录里只有 G3 摘要 | 摘要能补一部分可审计性，但记录本身没推送（D3），两者叠加则只剩本机 |
| D12 | 提示（规格） | `docs/specs/star-trail.md:57-59`；`docs/specs/README.md:10` | 系统规格最后更新 11-29，未写领奖层「绘制看 status、点击看 screen」和「back 回 win」 | 本变更没有 `spec-delta`，但这属于已发布的行为变化；规则要求发布后合并回规格 |

### 18.2 安全评审

| 项 | 证据 / 结论 | 判定 |
|---|---|---|
| 密钥 | gate 全仓扫描：候选 180 / 扫描 174 / 跳过 6（>1MB 为 0），未发现密钥；跳过项未逐项列出（C18 沿用） | 通过（低风险） |
| 依赖 / 许可证 | 0 runtime + 0 dev 依赖；SBOM 0 components；依赖漏洞 0 critical / 0 high | 通过 |
| 输入校验 | 触摸坐标只用于命中测试与 `Math.round` 后的数字日志拼接，无注入面 | 通过 |
| 敏感数据 | 截图只有游戏画面与 toast 坐标，无 PII、无用户标识；审批 JSON 只有名字与 SHA | 通过 |
| 权限 / 网络 | 未新增权限、未新增网络调用；`tt.showToast` 是已有平台能力 | 通过 |
| 可用性 | D5 的启动路径无异常保护；AC2 的设备路径未验 | **需整改（重要，非阻断）** |

### 18.3 测试评审

- 17/17 属实，本评审独立复跑通过；`main.js` 被真实加载并由 `tests/main-sequence.test.js` 驱动真实状态机，是本变更最有价值的部分。
- 仍缺：`debug=1` 的 toast（无单测，靠设备图）、最后一关 next 的循环、`play + won` 的 OR 分支、`getLaunchOptionsSync()` 抛错、从恢复后的 `win` 再点 next 的完整链路。
- 覆盖率：聚合 89.74 / 75.78 / 87.22 为 pass，但口径排除 `render.js`、包含测试文件；不能把「覆盖率 pass」读作绘制/命中一致性的证明。

## 19. 阻断项与关闭条件（K1–K4）

| 编号 | 位置 | 理由 | 关闭条件 |
|---|---|---|---|
| **K1**（B1 残余） | `docs/sdlc/win-tap-fix/release.md:11`；`docs/reports/iphone16-2026-12-01.md:27`；`docs/approvals/win-tap-fix.json:26`；`intake.md:25` | AC2 仍只有口头确认；上一轮的条件②（在 release.md 或 G3 note 写明接受 tester-confirmed 及理由）没有执行，审批记录无法区分「知情接受」与「未看证据」 | 二选一，且必须落文：① 补 iPhone 16「返回选关→选关页→返回领奖层」的截图/录屏（含 debug 样本）；② 不补则在 `release.md:11` 与发布记录里写明「G3 接受口头确认 + 理由/残余风险」，并由人补记 G3 `note`（写真实决定时间，不倒填成事前批准）。同时把 `release.md:10` 的「第 9 关」改成与截图一致的「第 10 关→第 11 关」，并注明 AC1 字面项仍未验证 |
| **K2**（B5-c 残余） | `docs/releases/release-v0.2.10.md:8,20-33`；`docs/approvals/hint-freeze-fix.json`、`main-sequence-tests.json` 的 G3；`sdlc.ps1:1250-1261` | v0.2.10 发布了 `13b537b`（hint 渲染兜底 + 帧 try/catch）和 `ac16b48`（back 死局）的运行时代码，但这两个变更的 G3 仍是 `pending`；封版只用了 `win-tap-fix` 一个批准 | 新增一条**版本级审批/覆盖记录**：在 `docs/approvals/` 新建 `release-0.2.10.json`（或在 `win-tap-fix.json` 的 G3 `note` 里）写明「本批准覆盖 v0.2.10 的全部运行时变更：win-tap-fix / hint-freeze-fix / main-sequence-tests」，附真实签署人与时间；或为这两个变更各自补 G3，并明确标注为「事后批准」。**不得倒填成封版前的批准** |
| **K3**（新增） | `e029ff5`；`origin/main` `67e7bd3`；`git cat-file -e` 结果；`.gitignore:40-41`；`docs/specs/star-trail.md:49` | 发布记录不在 tag 树、不在远端；审批和 gate 只在本机；`release` 的自动提交与「main 必须 PR」的分支保护冲突 | 通过 docs PR 把 `docs/releases/release-v0.2.10.md`（含 G3 摘要与门禁结论）合入 `main`；确认 `v0.2.10` tag 已推到 `origin`（本轮本机访问 github 超时，未能复核）；在发布记录里写明「审批 JSON / gate 报告为本机产物、不入库」的口径，或提供可提交的脱敏摘要 |
| **K4**（文档） | `release.md:3,12,13,14`；`test-plan.md:9`；`docs/sdlc/hint-freeze-fix/release.md:9`；`docs/sdlc/iphone16-evidence/release.md:12-13` | 发布单与已发生事实矛盾；上传无记录 | 逐项对齐：勾选 gate/G3 并写证据路径与时间；「上传测试版」要么补 channel/链接/时间（参照 `sidebar-revisit/release.md:32`），要么明确写「未上传」；测试计数统一到 17 |

已关闭（本轮复核）：**B2、B3/B4、B5-a、B5-b**。**B1、B5-c 未关闭**；**B5-d / K3 为本轮新增**。

## 20. 结论：**有条件通过**

- **可放行的部分**：`win-tap-fix` 的源码改动可保留在 `main`；tag `v0.2.10`、G3 审批、gate 报告三者绑定同一个 SHA `67e7bd3`，封版动作本身可追溯；版本元数据（`package.json` / SBOM / CHANGELOG）一致；本评审独立复跑 17/17；代码层未发现需要返工的缺陷。
- **不放行的部分**：**v0.2.10 的「发布治理闭环」不放行。** K1（AC2 无设备证据、接受未落文）、K2（两个运行时变更无 G3）、K3（发布记录不在远端/tag 树）都在关闭条件里；K4 是发布单与事实不一致。另：「已上传」在仓库里没有任何证据（D6），**不能当作已验证事实**。
- **为什么不是「通过」**：K1 / K2 是上一轮已经写明的关闭条件，未完成就给「通过」，等于让评审条件失效；K3 让发布证据无法从 clone 复核。
- **为什么不是「打回」**：没有代码缺陷需要重写，17/17、gate pass、G3 与 tag 同 SHA 都成立；需要补的是记录与审批，不是实现。若团队政策是「证据不全不得封版」，则应把本次记为「打回（仅限发布记录，源码不回滚）」，而不是重新实现。
- **条件未满足前**：不得对外表述「AC 全部有证据」「发布流程已闭环」或「卡死已修复」；不要重打 `v0.2.10` tag、不要回滚源码（源码级回滚点仍是 `v0.2.9`，只在真出故障时用）。
- **公平判断**：本轮确实关闭了 B5-a / B5-b——门禁绑到了封版 SHA、版本元数据升到 0.2.10，这是实打实的进展；但 B1 的口头确认从上一轮原样留到今天，B5-c 未动，还新增了「发布记录没进远端」的问题。若下一轮仍无 AC2 证据或书面接受，或把补批写成「事前批准」，应直接打回。
- **顺序建议（不改 git，仅建议）**：① docs PR 提交发布记录 + G3 摘要；② 补 G3 `note` 或版本级审批记录（写真实时间）；③ 更新 `release.md` / `test-plan.md`；④ 推送 tag 并确认远端可见；⑤ AC2 截图走下一变更补，不要为了它重新封 0.2.10；⑥ 若确实没上传，就明确写「未上传」，不要把未验证的说成已上传。

## 21. 未验证项（第五轮）

| # | 未验证内容 | 为什么没验 |
|---|---|---|
| 1 | AC2：iPhone 16 上「返回选关→选关页→返回领奖层」 | 只有 tester-confirmed；无截图/录屏/debug 样本 |
| 2 | AC1 的字面路径：第 9 关→第 10 关 | 截图是第 11 关（10→11）；9→10 只有口头确认 |
| 3 | 截图对应的构建版本 / commit | 报告只写入口 `preview-iphone16.png（debug=1）`，无版本号/构建 SHA |
| 4 | v0.2.10 是否已上传、channel、链接、时间 | `release.md:14` 未勾；全仓与项目记忆均无记录 |
| 5 | tag `v0.2.10` 是否已推到 origin | 本轮本机访问 github 超时，`git ls-remote` 失败；只能确认本地 tag 指向 `67e7bd3` |
| 6 | release 之后 `origin/main` 是否还有新提交 | 同上，最后一次成功观测是 `67e7bd3` |
| 7 | 12.3s 静止的真实根因 | `ios-freeze-2026-11-30.md:40-41` 明确「不能证明」；本次只做兜底 |
| 8 | iOS 上 `tt.setStorageSync` 是抛错还是阻塞 | 无真机数据；若是阻塞，「先切屏再写盘」也不解决 |
| 9 | iOS 上 `tt.getLaunchOptionsSync()` 是否可能抛错 | 无真机异常数据；这是 D5 要求加保护的保守理由 |
| 10 | 第 12 关 next → levels → back → win 的来回循环 | 无对应用例 |
| 11 | `play + won` 的 OR 分支（`src/main.js:185`） | 状态已不可达，无直接用例；截图也无法区分是哪个分支接住 |
| 12 | 领奖页「绘制矩形」与「命中矩形」在更多坐标/DPI 下一致 | 截图只覆盖一个点；`win-hit.test.js` 属同源变换自证 |
| 13 | 排除 `render.js` 后覆盖率与历史基线的可比性 | 口径已变，聚合值含测试文件 |
| 14 | 从干净 clone 复核 G3 与 gate | `docs/approvals/`、`artifacts/` 被 gitignore，远端没有这些文件 |
| 15 | `hint-freeze-fix` / `main-sequence-tests` 是否在口头层面被批准 | 两个 JSON 的 G3 仍是 pending；没有会议纪要或 note |
| 16 | 上传后的测试版是否与预览入口行为一致 | `release.md:14` 未勾；截图来自预览入口 |

## 22. 评审人 / 日期（第五轮）

- 规格符合性评审：agent-34（独立上下文，未参与实现）
- 代码质量评审：agent-34（只读代码走查 + 独立复跑测试）
- 安全评审：agent-34（基于 gate 证据 + 只读走查）
- 日期：2026-12-01
- 说明：本记录为独立评审意见，不代表批准。G3 以 `docs/approvals/win-tap-fix.json` 为准（已 approve，绑定 `67e7bd3`）。本记录为本文件追加，评审后 `git status` 只有本文件被修改；未提交。若之后要重新 gate / approve，需先把本记录提交，SHA 会变，原 G3 随之失效。

---

# 第六轮复审：v0.2.10 最终放行判定（2026-12-01）

- 评审对象：`main` @ `5d1e741`（PR #21 squash，含发布记录与上传证据）；`v0.2.10` tag → `67e7bd3`；G3 与最终 gate → `e029ff5`
- 评审人：agent-35（独立上下文，未参与实现）
- 评审方式：两阶段——先规格符合性（AC / 边界 / 不做清单），再代码质量（错误处理 / 安全 / 测试）；另做只读复跑、三 SHA 代码等同性核对、真机截图目视
- 声明：本记录只做评审。**未改 `src` / `main` / 测试，未提交、未发布、未调用 `sdlc_review`。** 为不覆盖正在被评审的证据，**本轮没有跑 `gate`**（跑 gate 会重写 `artifacts/gate-latest.*`），只读 gate 产物并独立跑 `npm test`。文中不出现「已修复」认定，「通过」只表示该条证据成立。

**本轮结论：有条件通过。** v0.2.10 的代码 / tag / 门禁 / G3 / 上传记录可以放行保留（三个 SHA 的 `src tests tools` 已核对完全一致）；但发布检查单有 2 处与证据不符（E1/E2）、AC2 的接受记录缺理由（E3），这三项都是文档，不需要改代码、重打 tag 或重传。

## 23. 证据快照（第六轮）

| 项 | 内容 |
|---|---|
| 仓库 / 分支 | `D:\projects\star-trail`，`main`，HEAD `5d1e741`；`origin/main` 引用同为 `5d1e741`，`git rev-list --left-right --count origin/main...main` = `0 0`；评审开始时 `git status --porcelain` 为空 |
| 远端可达性 | `git ls-remote origin` 失败（`curl 28` 连接 `github.com:443` 超时 21s）→ 远端是否已收到 `5d1e741` **未能独立复核**，只能确认本地 tracking ref 已更新（E12） |
| 封版 tag | `v0.2.10` 是 annotated tag（tagger `Administrator`，16:52:43）→ `67e7bd3`；`git show v0.2.10:package.json` = `0.2.10`；tag 树**不含**发布记录与上传报告（两者在打 tag 之后才提交，属正常顺序） |
| 三个 SHA | 代码 SHA `67e7bd3`（tag）/ `e029ff5`（G3 + 最终 gate）/ `5d1e741`（main）；`git diff 67e7bd3 HEAD -- src tests tools` 与 `git diff e029ff5 HEAD -- src tests tools` **均为空** |
| 门禁 | `artifacts/gate-latest.json:2-10`：`time=2026-12-01 17:07:07`、`branch=change/release-record`、`commit=e029ff5`、`result=pass`、10 执行 / 3 跳过 / 0 不可用；含「构建」（`gate-latest.md:17`）→ `-Full`；`gate-latest.md:11` 密钥扫描候选 181 / 扫描 175 / 跳过 6（>1MB 为 0） |
| 门禁与 main 的关系 | `e029ff5` **不是** main 的祖先（PR #21 为 squash，`5d1e741` 单亲 `67e7bd3`）；`e029ff5 → 58336ca` 只改 4 个文档（发布记录、上传报告、评审、`release.md`），`5d1e741` 即该提交的 squash；两棵树不同（`929fbd5` vs `de8c353`）但代码相同 |
| 测试（本评审复跑） | `node --test tests/*.test.js` → **17 pass / 0 fail**，1.72s，node `v24.22.1`；复跑后 `git status --porcelain` 为空 |
| 审批（G3） | `win-tap-fix.json:21-27`：`approve` / by `用户` / `at 2026-12-01 17:07:08` / sha `e029ff5` / note「v0.2.10 release; iPhone16 next screenshot, select/back tester-confirmed」；`hint-freeze-fix.json:21-27`、`main-sequence-tests.json:21-27`：同 sha、`17:07:08/09`、note「covered by v0.2.10 aggregate release approval」；G1 / G2 仍 pending（S 档只要求 G3） |
| 发布记录 | `docs/releases/release-v0.2.10.md`（69 行）已在 main：`:16` 保留封版时 G3（`67e7bd3` / 16:52:31），`:60-67` 记录发布后证据（聚合 G3 `e029ff5`、最终 gate、上传、iPhone/vivo 结论）——两个时间点分开写，未倒填 |
| 上传 | `docs/reports/upload-0.2.10.md:6-8`：`douyinide -c project-action upload`、`ok: true`、链接 `https://t.zijieimg.com/i4Rjqyuu/`；无构建号 / 精确时间；链接与远端均无法在离线环境复核（E12） |
| 真机（iPhone） | `docs/reports/assets/iphone16-next-level11.jpg`，1179×2556：**第 11 关「风筝」0/6**、toast `tap 251,516 → next`（本评审目视）；报告 `iphone16-2026-12-01.md:11` 写「用户确认第 9 关领奖页…无问题」，`:26-27` 写返回选关仅口头确认 |
| 真机（vivo） | `artifacts/vivo-win9.png`（1080×2388）：**第 9 关「六芒」9/9、3 星、错误 0 次·9 步**，含「下一关 / 返回选关」；`artifacts/vivo-next10.png`：**第 10 关「三径」0/8**、toast `tap 180,485 → next` → **9→10 在 vivo 上有截图证据**（本评审目视）；两图只在被 `.gitignore:40` 忽略的 `artifacts/`，未入库、无报告引用（E6） |
| 变更范围 | 原始 `win-tap-fix`：`5273eae`（`src/main.js` +15/−2、`tests/win-hit.test.js` +36、3 份文档）→ `3f24bd2`（`tools/coverage.js` +7/−1）→ `b44d514`（merge）；关联整改 `ac16b48`（`src/main.js` +7/−2、`tests/main-sequence.test.js` +80、3 份文档）；v0.2.9→v0.2.10 代码合计 8 文件 +322/−27 |
| 工件 | `docs/sdlc/win-tap-fix/` 仅 `intake.md` / `test-plan.md` / `release.md` / `coverage-note.md`；S 档不要求 `prd` / `rfc` / `spec-delta`，**不构成缺件**；`test-plan.md:9` 仍写 12/12（E4） |
| 发布单 | `release.md:9-14` 已全部勾选（17/17、截图、tester-confirmed、gate `e029ff5`、G3、上传链接）；`:3` 仍写「（待真机验证后）」，`:10` 写「第 9 关…截图」（E1/E2） |
| 系统规格 | `docs/specs/star-trail.md:59` 最后更新 2026-11-29，未记录领奖层「绘制看 status、点击看 screen / back 回 win」语义；`docs/specs/README.md:10` 要求发布后合并（E11） |
| 证据是否入库 | `.gitignore:40-41` 忽略 `artifacts/` 与 `docs/approvals/` → gate 报告与审批 JSON 只在本机；发布记录里的 G3 摘要 + 上传报告是仓库内可复核的部分 |

参考：[intake](../sdlc/win-tap-fix/intake.md)、[test-plan](../sdlc/win-tap-fix/test-plan.md)、[release](../sdlc/win-tap-fix/release.md)、[coverage-note](../sdlc/win-tap-fix/coverage-note.md)、[iPhone 16 报告](../reports/iphone16-2026-12-01.md)、[上传报告](../reports/upload-0.2.10.md)、[发布证据包](../releases/release-v0.2.10.md)、[gate-latest.md](../../artifacts/gate-latest.md)、[win-tap-fix 审批](../approvals/win-tap-fix.json)。

## 24. 上轮阻断项复核（K1–K4）

| 上轮 | 本轮状态 | 依据 |
|---|---|---|
| K1（AC2 无证据 / 接受未落文） | **部分关闭** | 接受已落文三处：`release.md:11`、`release-v0.2.10.md:66`、G3 note；但仍无截图，且 `release.md:10` 把第 11 关截图写成第 9 关（E1），未写「接受理由 / 残余风险」（E3） |
| K2（随版 3 个运行时变更无 G3） | **关闭** | `hint-freeze-fix` / `main-sequence-tests` 已补 G3（`e029ff5`，17:07，note 写明 aggregate），与 `win-tap-fix` 同一 SHA、同一分钟；时间晚于 16:52 封版，属「事后聚合批准」，未倒填成封版前 |
| K3（发布记录不在远端 / tag 树） | **关闭（远端待核）** | `5d1e741` 已含 `docs/releases/release-v0.2.10.md` 与 `docs/reports/upload-0.2.10.md`；`origin/main` 引用 = `5d1e741`；tag 树不含它们是打 tag 顺序使然，不算缺失。远端是否已收到 `5d1e741` 因网络失败未复核（E12） |
| K4（发布单与事实不一致） | **部分关闭** | gate / G3 / 上传三项已勾选并写 SHA 与链接；`test-plan.md:9` 的 12/12、`release.md:3`、`release.md:10` 仍未对齐（E1/E2/E4） |

## 25. 规格符合性评审（第一层）

### 25.1 AC 逐条对照

| AC | 来源 | 本轮证据 | 结论 |
|---|---|---|---|
| AC1 第 9 关领奖页点「下一关」进入第 10 关 | `intake.md:24` | vivo：`vivo-win9.png`（9/9 领奖层）→ `vivo-next10.png`（第 10 关 0/8，toast `tap 180,485 → next`），本评审目视确认；iPhone：`iphone16-next-level11.jpg` 是 **10→11**，9→10 只有口头确认 | **通过（跨机型）**：字面路径在 vivo 上有截图；iPhone 上的 9→10 仍为口头（E6） |
| AC2 点「返回选关」进入选关页，返回后回到领奖层 | `intake.md:25` | 单测 `tests/main-sequence.test.js:71-80` 通过（前轮已证改前失败，有判别力）；`tests/win-hit.test.js:30-35` 覆盖 `selectWin` 命中区；真机仅 tester-confirmed（`iphone16-2026-12-01.md:27`），无任何设备截图 | **未通过（无设备证据）**；已由 G3 书面接受（`release.md:11` / `release-v0.2.10.md:66` / G3 note），条件 E3 |
| AC3 `npm test` 17/17 | `intake.md:26` | 本评审复跑 17/17；gate「项目测试」pass | **通过** |
| AC4 `debug=1` 显示 tap/hit toast | `intake.md:27` | iPhone `tap 251,516 → next`、vivo `tap 180,485 → next`，两图本评审目视；坐标落在领奖层按钮区（`src/render.js:110-111`），文本与 `src/main.js:190-192` 一致 | **通过（设备）**；残余：未绑定构建版本 |
| 「明确不做什么」 | `.sdlc/templates/00-intake.md` §4 | `intake.md` 仍无该节 | **缺**（不阻断；唯一的范围变更 `tools/coverage.js` 已由 `coverage-note.md` 说明） |
| 文档一致性 | `release.md:3,10`；`test-plan.md:9` | 与证据矛盾 / 过期 | **未通过**（E1/E2/E4） |

### 25.2 边界与异常路径

| 边界 | 本轮核对 | 判定 |
|---|---|---|
| 第 12 关（最后一关）点「下一关」 | `src/main.js:161-166` → `screen='levels'`；`act('back')` 因 `status='won'` 回 `win` → 再点 next 又回 levels，可来回循环 | 不崩溃，但无用例（E9） |
| `play + won` 的防御 OR 分支 | `src/main.js:185` 仍保留 `ui.screen==='win' \|\| game.status==='won'`；公开路径不可达，无用例 | 代码层已消除，测试未覆盖（E8） |
| `tt.getLaunchOptionsSync()` 抛错 | `src/main.js:39-42` 在 `start()` 顶部同步调用，只有 `typeof` 守卫、无 `try/catch`；抛错即整局起不来 | **重要风险**（E7）；实测设备未抛 |
| 存档失败 | `src/platform.js:152-158` 吞异常并返回 `false`；`src/main.js:25-27` 不检查返回值 → 静默丢解锁进度 | 既有问题，不阻断（E10） |
| `debug` 只在启动时读一次 | `src/main.js:42` | 热启动无法临时开 debug（沿用） |
| 领奖层顶部区域 | win 分支只处理 `next` / `selectWin`；右上角 `select` / `sidebar` 命中被忽略（`drawWin` 覆盖后也看不到） | 无错误动作，不阻断 |
| 绘制条件与点击条件 | `src/render.js:504` 与 `src/main.js:185` 现为同一组析取项，但仍是两处各写 | 本次一致，无单一来源（E8） |

### 25.3 规格符合性结论

- AC1 / AC3 / AC4 有成立证据；**AC2 仍无设备证据，按「没有证据的 AC 视为未通过」未通过**，但其接受已落文三处，属「知情接受」而非「无记录放行」。
- 发布检查单 2 处与证据不符（E1/E2），`test-plan.md:9` 过期（E4）。
- 结论：**规格符合性未完全通过**。

## 26. 代码质量评审（第二层）

### 26.1 范围与复跑

- 自 `67e7bd3` 起 `src` / `tests` / `tools` 无变化（`git diff 67e7bd3 HEAD -- src tests tools` 与 `git diff e029ff5 HEAD -- src tests tools` 均为空），本轮代码结论沿用第五轮，**没有新增运行时风险**。
- 独立复跑 `node --test tests/*.test.js` → 17/17；未跑 gate（避免覆盖证据）。

### 26.2 发现表（E1–E12）

| ID | 级别 | 位置 | 发现 | 理由 |
|---|---|---|---|---|
| E1 | **阻断（发布记录）** | `docs/sdlc/win-tap-fix/release.md:10`；`docs/reports/assets/iphone16-next-level11.jpg`；`docs/reports/iphone16-2026-12-01.md:11,26-27` | 写「iPhone 16 第 9 关“下一关”截图」，但唯一 iPhone 截图是**第 11 关（10→11）**；iPhone 上的 9→10 只有口头确认，9→10 的设备截图是 vivo（未入库） | 发布检查单是审计入口，当前把口头 / 他机型证据写成 iPhone 截图，正是上一轮 K1 要求改的那一行 |
| E2 | **阻断（发布记录）** | `docs/sdlc/win-tap-fix/release.md:3` | 仍写「v0.2.10（待真机验证后）」，而 `:9-14` 已全部勾选、gate/G3 已完成 | 同一文件自相矛盾，读者无法判断发布状态 |
| E3 | 重要（AC2 记录） | `release.md:11`；`release-v0.2.10.md:66`；`win-tap-fix.json:26` | 已写 tester-confirmed，但未写「为什么接受 / 残余风险」 | 能证明「知情」，读不出「接受了什么风险」；上一轮 K1 条件②要求理由 |
| E4 | 提示（文档） | `docs/sdlc/win-tap-fix/test-plan.md:9` | T5 仍写「12/12 tests」，实际 17（含 `win-hit.test.js` 2 条） | 计数过期；发布单已写 17/17 |
| E5 | 提示（可审计） | tag `67e7bd3` / G3+gate `e029ff5` / main `5d1e741`；`release-v0.2.10.md` | 三个 SHA 不同，但 `src tests tools` 一致；发布记录未写这一等价关系 | 审计者需自己跑两次 diff 才能确认「发布的代码 = 门禁的代码」 |
| E6 | 提示（证据可复现） | `artifacts/vivo-win9.png`、`artifacts/vivo-next10.png`；`docs/reports/vivo-hint-2026-12-01.md` | AC1 的 9→10 设备证据在被 gitignore 的 `artifacts/`，vivo 报告只写撤销→提示 | clone 后无法复核 AC1 的 vivo 部分 |
| E7 | 重要（既有风险，本变更引入 debug 入口） | `src/main.js:39-42` | `getLaunchOptionsSync()` 在 `start()` 关键路径，无 `try/catch` | 抛错 → `start()` 中断 → 整局黑屏；同文件其他入口都是防御式写法 |
| E8 | 提示（缺陷形态） | `src/render.js:504`；`src/main.js:185` | 绘制条件与点击条件仍是两处各写 | 本次 bug 的形态就是两个条件不同源；无共享常量或「必须同源」注释 |
| E9 | 提示（边界） | `src/main.js:159,161-166` | 最后一关 next → levels → back → win → next 的循环 | 不崩溃，但用户可能绕不出去；无用例 |
| E10 | 提示（错误处理，既有） | `src/platform.js:152-158`；`src/main.js:25-27,79,84` | `setItem` 吞异常返回 `false`，`saveProgress` 忽略；`complete()` 注释仍以「存储异常」解释先切屏；`complete()` 未清 `hintTimer` | 注释的因果前提不可达；静默丢进度是既有问题；`hintTimer` 残留无害 |
| E11 | 提示（规格） | `docs/specs/star-trail.md:59`；`docs/specs/README.md:10` | 发布后未合并 delta，未记录领奖层语义 | 规则要求发布后合并；本变更无 `spec-delta` |
| E12 | 提示（可复核性） | `docs/reports/upload-0.2.10.md:8`；`git ls-remote` 失败 | 上传链接与远端 push 状态无法离线复核 | 网络到 github / 短链不可达；`ok: true` 为工具回执 |

### 26.3 安全评审

| 项 | 证据 / 结论 | 判定 |
|---|---|---|
| 密钥 | gate 全仓扫描：候选 181 / 扫描 175 / 跳过 6（>1MB 为 0），未发现密钥；跳过项未逐项列出 | 通过（低风险） |
| 依赖 / 许可证 | 0 runtime + 0 dev 依赖；SBOM 0 components；依赖漏洞 0 critical / 0 high | 通过 |
| 输入校验 | 触摸坐标只用于命中测试与 `Math.round` 后的数字日志拼接，无注入面 | 通过 |
| 敏感数据 | 截图只有游戏画面与 toast 坐标；审批 JSON 只有名字与 SHA；无 PII | 通过 |
| 权限 / 网络 | 未新增权限、未新增网络调用；`tt.showToast` 是已有平台能力 | 通过 |
| 可用性（非安全） | E7：启动路径无异常保护；AC2 设备路径未验 | 建议下个变更处理（不阻断） |

### 26.4 测试评审

- 17/17 属实，本评审独立复跑通过；`main.js` 被真实加载并由 `tests/main-sequence.test.js` 驱动真实状态机，是本变更最有价值的部分。
- `tests/main-sequence.test.js:63-69` 把 `hitButton` 换成固定返回值，不验真实命中；`tests/win-hit.test.js:21-35` 用 renderer 自己的 `view` 反推坐标，属同源变换自证——两层各自成立，合起来仍缺「独立坐标系」的命中证据，设备截图只覆盖两个点。
- 仍缺：`debug=1` toast 单测、最后一关 next 循环、`play + won` 的 OR 分支、`getLaunchOptionsSync()` 抛错、从恢复后的 `win` 再点 next 的完整链路、AC2 的设备路径。
- 覆盖率：聚合 89.74 / 75.78 / 87.22 为 pass，但口径排除 `src/render.js`、包含 6 个测试文件；**不能把「覆盖率 pass」读作绘制 / 命中一致性的证明**。

## 27. 阻断项与关闭条件（本轮）

| 编号 | 位置 | 理由 | 关闭条件 |
|---|---|---|---|
| **E1** | `docs/sdlc/win-tap-fix/release.md:10` | 把第 11 关截图写成「第 9 关」iPhone 截图；iPhone 9→10 只有口头，9→10 截图是 vivo 且未入库 | 改为「iPhone 16 下一关截图（第 10→11 关）+ debug toast；第 9→10 关为 tester-confirmed；vivo Y55t 第 9→10 关有截图（artifacts，未入库）」或等价表述，并注明 AC1 在 iPhone 上的字面路径未取证 |
| **E2** | `docs/sdlc/win-tap-fix/release.md:3` | 「（待真机验证后）」与 `:9-14` 全勾选、gate/G3 已完成矛盾 | 删掉「（待真机验证后）」，或改为「已封版 v0.2.10」 |
| **E3** | `release.md:11`；`release-v0.2.10.md:66`；`win-tap-fix.json:26` | AC2 接受已记录，但没有理由 / 残余风险，无法复核「知情接受」的范围 | 补一句，例如「G3 接受 tester-confirmed；残余：返回路径仅单测 + 口头确认、无截图；风险：若 iOS 命中区异常，用户可能无法从选关页回到领奖层」 |

非阻断：E4–E12（其中 **E7** 建议在下一个变更处理；**E5/E6** 建议随下一次 docs 提交顺手补，使证据可从 clone 复核）。

## 28. 结论：**有条件通过**

- **可放行的部分**：v0.2.10 的代码、tag、门禁、G3、上传记录可以保留。三个 SHA 的 `src tests tools` 已核对完全一致；17/17 独立复跑通过；安全项通过；封版顺序（16:52 gate → G3 → tag → 17:07 聚合补批 → 17:08 入 main）可追溯，补批未倒填；K2 / K3 已闭环。
- **不放行的部分**：发布检查单定稿（E1 / E2）与 AC2 接受记录（E3）。三项都是文档，**不需要改代码、重打 tag 或重传**。
- **为什么不是「通过」**：AC2 仍无设备证据（规则视为未通过），且 `release.md:10` 把口头 / 他机型证据写成 iPhone 截图——这正是上一轮 K1 要求改的行；现在给「通过」等于让上一轮写明的关闭条件失效。
- **为什么不是「打回」**：没有代码缺陷需要返工；K2 / K3 已闭环，K1 的「书面接受」已落文；按上一轮自己写的升级规则（「仍无 AC2 证据**或**书面接受」才打回），本轮有书面接受，故不打回。
- **条件满足前**：不得把该记录当作「AC 全部有证据」的凭证；不得对外表述「卡死已修复」（根因仍未确认，`intake.md:12`）；不要重打 `v0.2.10` tag、不要重传。
- **公平判断**：本轮实打实关闭了上一轮最硬的两条——三个运行时变更都有 G3 且绑定同一 SHA、发布记录与上传证据进了 main。剩下的不是「没做」，而是「记录写得比证据多」：一行关卡归属、一句版本状态、一句接受理由。这三处不修，发布记录就不能当审计凭证；修完即可关闭本条评审。
- **建议顺序（不改 git，仅建议）**：① 一个 docs 提交改 `release.md:3` / `:10`、`test-plan.md:9`，补 E3 一句；② 可选：把 `artifacts/vivo-win9.png`、`vivo-next10.png` 移入 `docs/reports/assets/` 并在 vivo 报告补一段，使 AC1 的 9→10 可从 clone 复核；③ 可选：在发布记录补三 SHA 等价说明。**不要**重打 tag、不要重传。

## 29. 未验证项（第六轮）

| # | 未验证内容 | 为什么没验 |
|---|---|---|
| 1 | AC2：iPhone 16「返回选关→选关页→返回领奖层」 | 只有 tester-confirmed；无截图 / 录屏 / debug 样本 |
| 2 | AC1 在 iPhone 上的字面路径：第 9 关→第 10 关 | iPhone 截图是 10→11；9→10 只有口头，vivo 有截图但未入库 |
| 3 | 设备证据对应的构建版本 / commit | iPhone 报告只写入口 `preview-iphone16.png（debug=1）`；vivo 报告写的是 `2cc45d6` + 证据分支，早于 `ac16b48` |
| 4 | 上传后的测试版是否与预览入口行为一致 | 上传记录无构建号；链接无法离线打开 |
| 5 | `5d1e741` 是否已推到远端 | `git ls-remote` 超时；只能确认本地 `origin/main` 引用 |
| 6 | 12.3s 静止的真实根因 | `ios-freeze-2026-11-30.md:40-41` 明确「不能证明」；本次只做兜底 |
| 7 | iOS 上 `tt.setStorageSync` 是抛错还是阻塞 | 无真机数据；若是阻塞，「先切屏再写盘」也不解决 |
| 8 | iOS 上 `tt.getLaunchOptionsSync()` 是否可能抛错 | 无真机异常数据；这是 E7 的保守理由 |
| 9 | 第 12 关 next → levels → back → win 的循环 | 无对应用例 |
| 10 | `play + won` 的 OR 分支（`src/main.js:185`） | 状态已不可达，无直接用例；截图也无法区分是哪个分支接住 |
| 11 | 领奖页「绘制矩形」与「命中矩形」在更多坐标 / DPI 下一致 | 截图只覆盖两个点；`win-hit.test.js` 属同源变换自证 |
| 12 | 排除 `render.js` 后覆盖率与历史基线的可比性 | 口径已变，聚合值含测试文件 |
| 13 | 从干净 clone 复核 G3 与 gate | `docs/approvals/`、`artifacts/` 被 gitignore；仓库内只有发布记录摘要 |
| 14 | vivo 9→10 截图来自哪个构建 | 图在 `artifacts/`，无报告、无版本号；时间 15:09 早于 `ac16b48`（15:18） |
| 15 | 热启动（分享 / 侧边栏）时能否开 `debug=1` | 只在启动时读一次 query |

## 30. 评审人 / 日期（第六轮）

- 规格符合性评审：agent-35（独立上下文，未参与实现）
- 代码质量评审：agent-35（只读代码走查 + 独立复跑测试）
- 安全评审：agent-35（基于 gate 证据 + 只读走查）
- 日期：2026-12-01
- 说明：本记录为独立评审意见，不代表批准。G3 以 `docs/approvals/` 为准（`win-tap-fix` / `hint-freeze-fix` / `main-sequence-tests` 均已 approve，绑定 `e029ff5`）。本记录为本文件追加，评审后仅本文件被修改；未提交。

---

# 第七轮复审：E1/E2/E3 修正复核与放行判定（2026-12-01）

- 评审对象：`change/release-doc-fix` @ `d337b4d`（`docs: close win-tap review E1-E3`）；对照 `main` @ `5d1e741`、tag `v0.2.10` @ `67e7bd3`、G3 / gate @ `e029ff5`
- 评审人：agent-36（独立上下文，未参与实现）
- 方式：两阶段——先规格符合性（AC / 边界 / 不做清单 / E1-E3 关闭条件），再代码质量（错误处理 / 安全 / 测试）；另做只读复跑与证据目视
- 声明：**只评审，未改 `src`、未改 `main`、未提交、未发布、未调用 `sdlc_review`。** 本轮未跑 `gate`（会覆盖 `artifacts/gate-latest.*`），只读既有 gate 产物并独立跑 `node --test`。文中「关闭」只表示该条关闭条件已满足，不作为「已修复」的认定。

**本轮结论：有条件通过。** E1 / E2 关闭；E3 的「理由 + 残余风险」已落文，但其中一句把补偿控制记在错误的测试上（F1）。F1 是文档，不需要改代码、重打 tag 或重传；改准后即可关闭本条评审。

## 31. 证据快照（第七轮）

| 项 | 内容 |
|---|---|
| 仓库 / 分支 | `D:\projects\star-trail`，`change/release-doc-fix` @ `d337b4d`；`git status --porcelain` 为空；该分支**未推送**（`refs/remotes/` 无 `origin/change/release-doc-fix`） |
| main / origin/main | 均为 `5d1e741`（`git for-each-ref`）；`git rev-list --left-right --count main...HEAD` = `0 1` → 修正提交比 main 多 1 |
| 修正提交范围 | `d337b4d` 只动 2 个文件：`docs/sdlc/win-tap-fix/release.md`（+10/−2）、`docs/reviews/win-tap-fix.md`（+165）；`git diff main..HEAD -- src tests tools` **为空** |
| 封版 tag | `v0.2.10` 为 annotated tag → `67e7bd3`；`git show v0.2.10:package.json` = `0.2.10` |
| G3 / gate SHA | `docs/approvals/win-tap-fix.json:21-27`：`approve` / by `用户` / `2026-12-01 17:07:08` / sha `e029ff5`；`e029ff5` **不是** HEAD 的祖先（`git merge-base --is-ancestor e029ff5 HEAD` 退出 1，PR #21 为 squash），但 `git diff e029ff5 HEAD -- src tests tools` **为空** |
| 门禁 | `artifacts/gate-latest.json:2-10`：`e029ff5`、`pass`、10 执行 / 3 跳过 / 0 不可用；`gate-latest.md:17` 含「构建」→ `-Full`；**未见 `d337b4d` 上的 gate** |
| 测试（本评审复跑） | `node --test tests/*.test.js` → **17 pass / 0 fail**，1.72 s；复跑后 `git status --porcelain` 仍为空 |
| 发布单（分支版） | `release.md:3`「已发布，已上传测试版」；`:10` 第 11 关截图；`:11` 第 9→10 tester-confirmed；`:13` gate `e029ff5`；`:14` G3；`:15` 上传链接；`:17-22` 新增「AC2 接受理由与残余风险」 |
| 发布单（main 版） | `git show main:docs/sdlc/win-tap-fix/release.md` 第 3 行仍为「v0.2.10（待真机验证后）」→ **E1 / E2 在 main 上尚未消失**（F5） |
| iPhone 截图 | `docs/reports/assets/iphone16-next-level11.jpg`（1179×2556，已入库）；本评审目视：第 11 关 / 12「风筝」、已连 0/6、toast `tap 251,516 → next` |
| 截图坐标自洽性 | `src/render.js:11-12` W=750 / H=1334，`:69-71` 393×852 → scale≈0.524、oy≈76.5，`:110` next 矩形 180..570 × 820..898，`src/platform.js:104` 取 `clientX/clientY`。代入 (251,516) → 逻辑 (479, 839) 落在 next 矩形内 → toast 的 `next` 与坐标自洽（独立算术，非只读文字） |
| iPhone 报告 | `docs/reports/iphone16-2026-12-01.md:11` 用户确认第 9 关「下一关 / 返回选关」无问题；`:19-22` 截图内容为第 11 关；`:26-27` 返回选关仅口头 |
| 上传 | `docs/reports/upload-0.2.10.md:6-8`：`douyinide ... upload`、`ok: true`、链接 `https://t.zijieimg.com/i4Rjqyuu/`；无构建号 / 精确时间 |
| 发布记录 | `docs/releases/release-v0.2.10.md:16` 封版 G3（`67e7bd3` / 16:52:31）；`:62-67` 发布后证据（聚合 G3 `e029ff5`、最终 gate、上传、iPhone / vivo 结论） |
| CHANGELOG | `CHANGELOG.md:3-8` 有 `[0.2.10]` 条目，与变更摘要一致 |
| 工件 | `docs/sdlc/win-tap-fix/` 仅 `intake.md` / `test-plan.md` / `release.md` / `coverage-note.md`；S 档不要求 `prd` / `rfc` / `spec-delta`，**不构成缺件** |

## 32. E1 / E2 / E3 逐条复核

| 编号 | 上轮关闭条件 | 本轮事实 | 判定 |
|---|---|---|---|
| **E1** | 把「第 9 关截图」改成第 10→11 关、并注明 9→10 为 tester-confirmed（或等价表述） | `release.md:10` 改为「第 11 关截图 + debug toast（由第 10 关点「下一关」进入；证明 next 切换生效）」；`:11` 单列「第 9→10 关为 tester-confirmed（与第 11 关同一 `next` 路径）」；截图目视与 `iphone16-2026-12-01.md:19-22` 一致；不再把口头 / 他机型证据写成 iPhone 9 关截图 | **关闭**（来源推断见 F2） |
| **E2** | 删掉「（待真机验证后）」或改为已封版 | `release.md:3` 现为「v0.2.10（已发布，已上传测试版）」，与 `:13-15` 的 gate / G3 / 上传三项一致；tag `v0.2.10` 与上传报告 `ok: true` 均存在 | **关闭** |
| **E3** | 补「为什么接受 / 残余风险」 | `release.md:17-22` 新增小节：无独立截图、后续真机回归补、不阻断测试版、不作正式上架唯一证据 | **基本关闭，附条件 C1**：`:20` 把补偿控制记在 `tests/main-sequence.test.js` 上，而该文件的命中结果是 stub 注入（F1） |

三处修改都没有触碰代码、tag、上传物，符合上轮「不需要改代码 / 重打 tag / 重传」的判断。

## 33. 规格符合性评审（第一层）

### 33.1 AC 逐条对照

| AC | 来源 | 本轮证据 | 结论 |
|---|---|---|---|
| AC1 第 9 关领奖页点「下一关」进入第 10 关 | `intake.md:24` | iPhone：9→10 仅 tester-confirmed（`iphone16-2026-12-01.md:11`），10→11 有截图（`release.md:10`）；vivo：`artifacts/vivo-win9.png` / `vivo-next10.png` 存在（15:08 / 15:09），但被 `.gitignore` 排除、本轮未目视（沿用第六轮目视结论） | **有设备证据，但不在入库路径**；发布单已如实标注「tester-confirmed」→ 按已声明证据接受 |
| AC2 点「返回选关」进入选关页，返回后回到领奖层 | `intake.md:25` | 单测 `tests/main-sequence.test.js:71-80` 通过（状态机真实加载，命中结果 stub）；`tests/win-hit.test.js:30-35` 覆盖 `selectWin` 命中区（坐标由 `getView()` 反推）；真机仅口头，无截图 | **未通过（无设备证据）**；已由 `release.md:17-22` 书面接受并写明残余风险，条件 C1 |
| AC3 `npm test` 17/17 | `intake.md:26` | 本评审复跑 17/17；gate「项目测试」pass | **通过** |
| AC4 `debug=1` 显示 tap/hit toast | `intake.md:27` | 截图 toast `tap 251,516 → next`，坐标经算术核对落在 next 矩形内；代码 `src/main.js:189-195` 与之一致 | **通过**（残余：未绑定构建版本） |
| 「不做清单」 | 立项模板 §4 | `intake.md` 仍无该节 | **缺**（沿用；唯一的范围扩张 `tools/coverage.js` 已由 `coverage-note.md:3-6` 说明，不阻断） |
| 文档一致性 | `release.md:3,10,11`；`test-plan.md:9` | E1 / E2 已对齐；`test-plan.md:9` 仍写「12/12 tests」而实际 17 | **基本通过**（F3） |

### 33.2 边界与异常路径（沿用第六轮，未因文档修改而改变）

| 边界 | 本轮核对 | 判定 |
|---|---|---|
| 第 12 关（最后一关）next → levels → back → win → next 循环 | `src/main.js:161-166`、`:159` | 不崩溃，无用例（沿用 E9） |
| `play + won` 的防御 OR 分支 | `src/main.js:185` 仍为 `screen==='win' \|\| status==='won'`；公开路径不可达 | 无用例（沿用 E8） |
| `tt.getLaunchOptionsSync()` 抛错 | `src/main.js:39-42` 无 `try/catch` | 重要既有风险（E7），不随本轮文档修改变化 |
| 存档失败 | `src/platform.js:152-158` 吞异常；调用方不检查返回值 | 既有问题（E10） |
| 领奖层右上角 `select` / `sidebar` | win 分支只处理 `next` / `selectWin` | 无错误动作，不阻断 |

### 33.3 规格符合性结论

AC1 / AC3 / AC4 有成立证据；AC2 无设备证据但接受理由与残余风险已落文，属「知情接受」。发布单与证据的两处矛盾（E1 / E2）已消除。**规格符合性：通过（AC2 属已声明接受项）。**

## 34. 代码质量评审（第二层）

### 34.1 范围与复跑

- `git diff main..HEAD -- src tests tools` 为空，`git diff e029ff5 HEAD -- src tests tools` 为空 → 自第六轮起**没有代码变化**，代码结论沿用第五轮，本轮不重复全量走查。
- 独立复跑 `node --test tests/*.test.js` → 17/17；未跑 gate（避免覆盖证据）。`git diff --check main..HEAD` 无空白 / 冲突标记问题。

### 34.2 发现表（F1–F7）

| ID | 级别 | 位置 | 发现 | 理由 |
|---|---|---|---|---|
| **F1** | **重要（接受理由表述）** | `docs/sdlc/win-tap-fix/release.md:20` | 写「同一 `hitButton` 路径已由 `tests/main-sequence.test.js` 覆盖」，但该文件 `:13` / `:65` / `:73` / `:76` 都是把 `hitButton` 换成固定返回值（null / next / selectWin / back），验证的是「拿到命中结果之后的派发与状态迁移」，**不验证命中判定** | 这一句是 AC2 的补偿控制。真实命中矩形只由 `tests/win-hit.test.js:21-35` 覆盖，且坐标由 renderer 自己的 `getView()` 反推（同源变换自证）。作为「没有设备证据」的接受理由，说成「同一 hitButton 路径已被覆盖」会让读者以为命中已被单测证明 —— 这正是上一轮 E1 批评的「记录写得比证据多」的同型问题 |
| F2 | 提示（来源可追溯） | `release.md:10`；`docs/reports/iphone16-2026-12-01.md:19-22` | 「由第 10 关点「下一关」进入」这一因果，iPhone 报告里没有记录；报告只写「第 11 关、toast `tap 251,516 → next`」 | 本评审已用视口算术独立佐证（31 节「截图坐标自洽性」），结论站得住；但报告里补一句「第 11 关由第 10 关点下一关进入」，读者才不用自己算 |
| F3 | 提示（过期计数） | `docs/sdlc/win-tap-fix/test-plan.md:9` | T5 仍写「12/12 tests」，实际 17（含 `win-hit.test.js` 2 条） | 发布单 `:9` 已写 17/17，两处不一致；上一轮 E4 未随本次提交修正 |
| F4 | 提示（证据包单读缺理由） | `docs/releases/release-v0.2.10.md:66` | 只写「返回选关为 tester-confirmed」，未带理由 / 残余风险；接受理由只在 `docs/sdlc/win-tap-fix/release.md:17-22` | 只读发布证据包的人看不到「为什么可以接受」；两文件之间没有链接 |
| F5 | 提示（流程状态） | `d337b4d`；`main` @ `5d1e741`；G3 @ `e029ff5` | 修正提交只在 `change/release-doc-fix`，**未合并、未推送**；`main` 上的 `release.md:3` 仍是「（待真机验证后）」；`d337b4d` 上未跑 gate；G3 绑定的 `e029ff5` 不是 HEAD 祖先，靠「`src tests tools` 相同」维持等效 | 若团队按「G3 = HEAD SHA」严格执行，合并后需重新 approve；若按「代码不变即有效」，可沿用。两者都需在合并前说清 |
| F6 | 提示（回滚完整性） | `docs/sdlc/win-tap-fix/release.md:24-26` | 回滚只写「还原 `src/main.js` 的 complete/onPointer 改动」，未写回滚类型（纯代码 / 含配置 / 含数据）与 RTO | 与本仓 `release-v0.2.10.md:57-58` 自己写的「回滚类型与 RTO/RPO 必须写在 change 的 release.md」不一致；本变更确实属纯代码，补一行即可 |
| F7 | 提示（既有，沿用 E5/E6/E7/E11） | `src/main.js:39-42`；`docs/specs/star-trail.md:59`；`artifacts/vivo-*.png`；发布记录 | 启动路径无异常保护；发布后未合并 spec delta；vivo 9→10 截图未入库；三个 SHA 的等价关系未写进发布记录 | 均非本次文档修改引入，也不随本次修改恶化 |

### 34.3 安全评审（沿用，未发现新增面）

| 项 | 结论 | 判定 |
|---|---|---|
| 密钥 | gate 全仓扫描 pass；本轮新增文本只有路径、SHA、链接 | 通过 |
| 依赖 / 许可证 | 0 runtime + 0 dev 依赖；SBOM 0 components | 通过 |
| 敏感数据 | 截图只有游戏画面与坐标 toast；审批 JSON 只有名字与 SHA | 通过 |
| 输入 / 网络 | 无新增输入面、无新增网络调用；上传链接只是文档字符串 | 通过 |
| 文档注入面 | 新增内容为静态 Markdown，无脚本 / HTML | 通过 |

### 34.4 测试评审

- 17/17 属实，本评审独立复跑通过。`tests/main-sequence.test.js` 真实加载 `src/main.js` 并驱动真实状态机，是本变更最有价值的部分。
- 仍需注意：`main-sequence` 用 stub 注入命中结果（F1 的根源）；`win-hit` 用 renderer 自己的 view 反推坐标，属同源自证。两层各自成立，但**合起来仍不等于「独立坐标系下的命中证据」**；设备侧只覆盖两个点。
- 仍缺的用例：`debug=1` toast 单测、最后一关 next 循环、`play + won` 的 OR 分支、`getLaunchOptionsSync()` 抛错、AC2 的设备路径。

## 35. 阻断项与条件

**阻断项：0 个。** 代码、门禁、审批、上传四个层面都没有需要返工的问题：`src tests tools` 自 `e029ff5` 起未变，17/17 复跑通过，gate pass，G3 approve，上传 `ok: true`。

**条件（关闭本条评审前需要做，只动文档）：**

- **C1（必做，一句话）**：把 `release.md:20` 改准，例如
  「同一 `hitButton` 调用路径由 `tests/main-sequence.test.js` 覆盖（命中结果以 stub 注入）；真实命中矩形由 `tests/win-hit.test.js` 覆盖（坐标由 renderer 自身 view 反推）」。
- **C2（建议，同一次提交顺手）**：`test-plan.md:9` 的「12/12」改为「17/17」，或注明 T5 只含 2 条命中用例。

**不需要做**：改代码、重打 `v0.2.10` tag、重传测试版、改 G3 审批 JSON（它是审批当时的记录，改了反而失真）。

## 36. 结论：**有条件通过**

- **放行范围**：`v0.2.10` 已发布的代码 / tag / 门禁 / G3 / 上传记录**可以保留放行**。三个 SHA 的 `src tests tools` 一致（`git diff` 两条均为空），17/17 独立复跑通过，安全项无新增面；E1 / E2 已与证据对齐，E3 已落文。
- **不放行的部分**：只有 `release.md:20` 一句补偿控制的表述（C1）。它不影响已发布物的正确性，但会让「AC2 为什么可以接受」的推理链读起来比证据强。
- **为什么不是「通过」**：E3 的存在意义是让「无设备证据的接受」可复核。现在理由和残余风险都有了，唯独补偿控制写错了载体；给「通过」等于默许一句不准确的审计表述。
- **为什么不是「打回」**：没有代码缺陷、没有门禁失败、没有审批缺口；C1 是一句话，且不需要重新发布。
- **为什么不是「无阻断就通过」**：上两轮已经把「文档写得比证据多」定为阻断类问题（E1 / E2），F1 属同一类，只是程度轻，故降为条件而非阻断。
- **下一步顺序（建议，不由本评审执行）**：① 在 `change/release-doc-fix` 上改 C1（可顺带 C2）；② 合并入 `main`；③ 合并后跑一次 `gate -Full` 并把 `release.md:13` 的 SHA 指向新 HEAD，或在发布记录里写明「代码 SHA 相同，gate 沿用 `e029ff5`」；④ 按团队规则决定是否需要在新 SHA 上重新 G3。**不要**重打 tag、不要重传。

## 37. 未验证项（第七轮）

| # | 未验证内容 | 为什么没验 |
|---|---|---|
| 1 | AC2：iPhone 16「返回选关 → 选关页 → 返回领奖层」 | 仍只有 tester-confirmed，无截图 / 录屏 / debug 样本 |
| 2 | AC1 在 iPhone 上的字面路径 9→10 | iPhone 截图是 10→11；9→10 只有口头 |
| 3 | vivo 9→10 截图内容 | 本轮未目视，仅确认文件存在与时间（沿用第六轮目视结论） |
| 4 | 设备截图对应的构建版本 / commit | 报告只写入口 `preview-iphone16.png（debug=1）`，无版本号 |
| 5 | 上传后的测试版与预览入口行为一致 | 上传记录无构建号；短链离线打不开 |
| 6 | `d337b4d` 上的 gate | 本轮未跑（会覆盖 `artifacts/gate-latest.*`）；只有 docs 变化 |
| 7 | 12.3s 静止的真实根因 | `intake.md:12` 明确「未确认」；本次只做兜底 |
| 8 | iOS 上 `tt.setStorageSync` 是抛错还是阻塞 | 无真机数据 |
| 9 | iOS 上 `tt.getLaunchOptionsSync()` 是否可能抛错 | 无真机异常数据（E7 的保守理由） |
| 10 | 第 12 关 next → levels → back → win 的循环 | 无对应用例 |
| 11 | `play + won` 的 OR 分支 | 状态不可达，无直接用例 |
| 12 | 领奖页绘制矩形与命中矩形在更多坐标 / DPI 下一致 | 截图只覆盖两个点，单测同源反推 |
| 13 | 排除 `render.js` 后覆盖率与历史基线可比性 | 口径已变，聚合值含测试文件 |
| 14 | 从干净 clone 复核 G3 与 gate | `docs/approvals/`、`artifacts/` 被 gitignore |
| 15 | `d337b4d` 是否会被推送 / 合并 | 本轮只评审，不做 git 操作 |
| 16 | 热启动（分享 / 侧边栏）时能否开 `debug=1` | 只在启动时读一次 query |

## 38. 评审人 / 日期（第七轮）

- 规格符合性评审：agent-36（独立上下文，未参与实现）
- 代码质量评审：agent-36（只读走查 + 独立复跑测试 + 截图目视 + 坐标算术核对）
- 安全评审：agent-36（基于 gate 证据 + 只读走查）
- 日期：2026-12-01
- 说明：本记录为独立评审意见，不代表批准。G3 以 `docs/approvals/win-tap-fix.json` 为准（`approve` / `用户` / `e029ff5`）。本轮只追加本文件到 `docs/reviews/win-tap-fix.md`，未改 `src` / `main`、未提交、未发布；评审后除本文件外工作树为空。

---

# 第八轮复审：E3 关闭条件复核与最终放行判定（2026-12-01）

- 评审对象：`change/release-doc-fix` @ `5de567c`（`docs: close E3 hit-test note`）；对照 `main` @ `5d1e741`、tag `v0.2.10` → `67e7bd3`、gate/G3 @ `e029ff5`
- 评审人：agent-37（独立上下文，未参与实现）
- 评审方式：两阶段——先规格符合性（AC / 边界 / 不做清单 / 第七轮 C1、C2、F6），再代码质量（错误处理 / 安全 / 测试）；只读复跑 + 证据目视
- 声明：**只评审，未改 `src`、`main`、测试，未提交、未发布、未调用 `sdlc_review`。** 本轮未跑 `gate`（会覆盖 `artifacts/gate-latest.*`），只读既有 gate 证据并独立跑 `node --test`。文中「关闭」只表示该条关闭条件成立，不作「已修复」认定。

**本轮结论：通过。** 第七轮唯一的必做条件 C1 已按证据改准；C2、F6 同时完成。未发现阻断项。AC2 仍无设备截图，属已落文的知情接受与残余风险；其余为未验证项/后续项，不阻断本次放行。

## 39. 证据快照（第八轮）

| 项 | 内容 |
|---|---|
| 仓库 / 分支 / HEAD | `D:\projects\star-trail`，`change/release-doc-fix` @ `5de567c`；`main` @ `5d1e741`；`git rev-list --count main..HEAD` = 2；评审开始时 `git status --porcelain` 为空 |
| 本轮提交范围 | `5de567c` 只动 3 个文件：`docs/sdlc/win-tap-fix/release.md`（+2/−1）、`docs/sdlc/win-tap-fix/test-plan.md`（+1/−1）、`docs/reviews/win-tap-fix.md`（+154）；`git diff main..HEAD --stat` 也只有这 3 个文档 |
| 代码等同性 | `git diff e029ff5 HEAD -- src tests tools` **为空**；`git diff --check main..HEAD` 无输出；自封版起没有运行时代码变化 |
| 门禁 | `artifacts/gate-latest.json`：`result=pass`、`commit=e029ff5`、`branch=change/release-record`、`time=2026-12-01 17:07:07`、10 执行 / 3 跳过 / 0 不可用；含「构建」→ `-Full`；`gate-latest.md:11` 全仓密钥扫描 pass |
| 测试（本评审复跑） | `node --test tests/*.test.js` → **17 pass / 0 fail**，1.73s；gate 的「项目测试」输出同为 17/17 |
| 审批（G3） | `docs/approvals/win-tap-fix.json:21-27`：`approve` / by `用户` / `2026-12-01 17:07:08` / sha `e029ff5` / note「v0.2.10 release; iPhone16 next screenshot, select/back tester-confirmed」；`hint-freeze-fix` / `main-sequence-tests` 同 SHA、note 为 aggregate 批准 |
| 封版 | `v0.2.10` 为 annotated tag（`2e1c6c5`）→ `67e7bd3`；`package.json:3` = `0.2.10`；`e029ff5` 是 tag 之后的发布记录提交，`git diff e029ff5 HEAD -- src tests tools` 为空 |
| 发布单（win-tap-fix） | `release.md:3`「已发布，已上传测试版」；`:9` 17/17；`:10` 第 11 关截图（10→11）；`:11` 9→10 tester-confirmed；`:12` AC2 tester-confirmed；`:13-15` gate/G3/上传；`:19-22` AC2 接受理由与残余风险；`:26-27` 回滚步骤与类型 |
| 测试计划 | `test-plan.md:9` T5 已从 12/12 改为 `17/17 tests` |
| C1 载体 | `release.md:20`：「同一派发/状态迁移已由 `tests/main-sequence.test.js` 覆盖；命中矩形由 `tests/win-hit.test.js` 的同源视口用例覆盖」 |
| 真机截图 | `docs/reports/assets/iphone16-next-level11.jpg`（已入库，1179×2556）：第 11 关「风筝」0/6、toast `tap 251,516 → next`（本评审目视）；`src/render.js:110` next 矩形 180–570 × 820–898，iPhone 16 393×852 下 scale≈0.524、oy≈76.5，(251,516) → 逻辑 (479,839) 落在矩形内，toast 文本与 `src/main.js:190-192` 一致 |
| 发布记录 / 上传 | `docs/releases/release-v0.2.10.md:16` 封版 G3（`67e7bd3`）；`:62-67` 聚合 G3 `e029ff5`、最终 gate、上传、iPhone/vivo 结论；`docs/reports/upload-0.2.10.md:6-8` 上传 `ok: true` |
| 工件 / 规格 | `docs/sdlc/win-tap-fix/` 有 `intake` / `test-plan` / `release` / `coverage-note`，无 `prd` / `rfc` / `spec-delta`（S 档不强制）；`docs/specs/star-trail.md:59` 最后更新 2026-11-29，未记录领奖层语义 |
| 入库边界 | `.gitignore` 忽略 `artifacts/` 与 `docs/approvals/`；gate 报告、审批 JSON、部分 vivo 截图只在本机 |

## 40. 第七轮 C1 / C2 / F6 复核

| 编号 | 第七轮关闭条件 | 本轮事实 | 判定 |
|---|---|---|---|
| **C1** | 把 `release.md:20` 的「同一 `hitButton` 路径」改准：`main-sequence` 只覆盖派发/状态迁移，命中矩形由 `win-hit` 覆盖 | `release.md:20` 已按此改写；独立核对：`tests/main-sequence.test.js:13` 把 `hitButton` stub 为 `null`，`:65/:73/:76` 在用例内改成固定返回值，断言的是 `act()` / `onPointer` 之后的屏幕与关卡状态；`tests/win-hit.test.js:5-18` 用真实 `render.js` + 393×852 视口，`:21-35` 用 `getView()` 反推坐标并断言 `hitButton` 返回 `next` / `selectWin` | **关闭**：表述与测试实际覆盖面一致，且明确标注「同源视口」 |
| **C2** | `test-plan.md:9` 的 12/12 改为 17/17，或注明 T5 只含 2 条命中用例 | `test-plan.md:9` 已改为 `17/17 tests`；本评审复跑 17/17 | **关闭**；附提示 H2（17/17 是总数，T5 的命中用例为 2 条） |
| **F6** | 回滚补「类型 / RTO」 | `release.md:27` 已写「类型：纯代码；无数据迁移；RTO ≤ 1 分钟（源码级）」 | **关闭**；附提示 H3（步骤仍只列 complete/onPointer，且 RTO 仅源码级） |

## 41. 规格符合性评审（第一层）

### 41.1 AC 逐条对照

| AC | 来源 | 本轮证据 | 结论 |
|---|---|---|---|
| AC1 第 9 关领奖页点「下一关」进入第 10 关 | `intake.md:24` | iPhone：9→10 为 tester-confirmed（`release.md:11`），10→11 有截图（`:10`）；vivo 9→10 截图在 `artifacts/`（第六轮目视；本轮未复核、未入库） | **有混合证据**：机制与「同一 `next` 路径」成立；iPhone 上的字面 9→10 仍属口头，见未验证项 2 |
| AC2 点「返回选关」进入选关页，返回后回到领奖层 | `intake.md:25` | `tests/main-sequence.test.js:71-80` 覆盖派发与状态迁移（前轮改前失败，具判别力）；`tests/win-hit.test.js:30-35` 覆盖 `selectWin` 命中；真机仅 tester-confirmed，无截图；`release.md:19-22` 已写接受理由、残余风险与「不阻断测试版」 | **无设备证据，属知情接受**：按证据标准未验证；G3 与发布单已记录接受，未发现「未看证据即放行」的迹象 |
| AC3 `npm test` 17/17 | `intake.md:26` | 本评审复跑 17/17；gate「项目测试」pass | **通过** |
| AC4 `debug=1` 显示 tap/hit toast | `intake.md:27` | iPhone 截图 toast `tap 251,516 → next`；坐标经算术落在 next 矩形内；`src/main.js:189-195` 为 debug toast 实现 | **通过（设备）**；残余：未绑定构建版本 / commit |
| 「明确不做什么」 | 立项模板 §4 | `intake.md` 无该节 | **缺**（H10，沿用；无新增范围扩张，`tools/coverage.js` 已由 `coverage-note.md` 说明） |
| 发布单 / 测试计划一致性 | `release.md:3,9-15,19-22`；`test-plan.md:9` | 发布状态、17/17、10→11 与 9→10、gate/G3/上传、AC2 理由均已对齐；测试计划改为 17/17 | **通过**（H2 为表述精度，不阻断） |

### 41.2 边界与异常路径

| 边界 | 本轮核对 | 判定 |
|---|---|---|
| 第 12 关（最后一关）next → levels → back → win → next 循环 | `src/main.js:161-166`、`:159` | 不崩溃；无对应用例（未验证项 9） |
| `play + won` 的防御 OR 分支 | `src/main.js:185` | 公开路径不可达；无用例（未验证项 10） |
| `tt.getLaunchOptionsSync()` 抛错 | `src/main.js:39-42`，无 `try/catch` | **重要风险 H1**：抛错即 `start()` 中断、整局黑屏；无设备异常证据，非本轮阻断 |
| 存档失败 | `src/platform.js:152-158` 吞异常返回 `false`；`src/main.js:25-27` 不检查 | 既有问题；不阻断 |
| `debug` 只在启动时读一次 | `src/main.js:42` | 热启动无法临时开 debug（未验证项 12） |
| 绘制条件与点击条件 | `src/render.js:504` 与 `src/main.js:185` 为同一组析取项，但两处各写 | 本次一致；无共享常量，属缺陷形态提示 |
| 领奖层顶部 `select` / `sidebar` | win 分支只处理 `next` / `selectWin` | 无错误动作；不阻断 |

### 41.3 规格符合性结论

- AC1 / AC3 / AC4 有成立证据；AC2 无设备证据，但接受理由、残余风险、G3 note 三处一致，属「知情接受」而非无记录放行。
- 发布单与测试计划已与证据对齐（C1 / C2 成立）；未发现「不做清单」被违反。
- 结论：**规格符合性通过**（AC2 作为未验证项保留，见 45 节）。

## 42. 代码质量评审（第二层）

### 42.1 范围与复跑

- `5de567c` 只改文档；`git diff e029ff5 HEAD -- src tests tools` 为空，自封版起没有代码变化，代码质量结论沿用第五至七轮。
- 独立复跑 `node --test tests/*.test.js` → 17/17；未跑 `gate`（避免覆盖证据）。`git diff --check` 无空白 / 冲突标记。
- 当前 `src/main.js:76-94` 的 complete 先切 `win` 再写进度；`:155-160` 的 back 按 `status` 回 `win`；`:172-234` 的 onPointer 在 win 分支只处理 `next` / `selectWin`；`:185` 保留 OR 兜底。未发现新的逻辑分支或未处理异常。

### 42.2 发现表（H1–H10）

| ID | 级别 | 位置 | 发现 | 理由 / 建议 |
|---|---|---|---|---|
| H1 | 重要（非阻断） | `src/main.js:39-42` | `tt.getLaunchOptionsSync()` 在 `start()` 顶部同步调用，只有 `typeof` 守卫、无 `try/catch` | 平台/版本抛错会中断启动；无设备异常证据，且不在本次变更目标路径；建议下个变更加保护，若下版仍不改则升级为发布前必改 |
| H2 | 提示（文档精度） | `test-plan.md:9` | T5 写「命中区域正确（17/17 tests）」；17/17 是整套用例数，命中用例只有 `win-hit.test.js` 的 2 条 | C2 已按第七轮允许的写法完成；建议改为「17/17 全套通过；其中命中 2 条」以免读者误读 |
| H3 | 提示（回滚完整性） | `release.md:26-27` | 回滚步骤只写「还原 `src/main.js` 的 complete/onPointer 改动」；类型/RTO 已补 | 对 win-tap-fix 的运行时差异够用；若要整段回退，建议写 `git revert -m 1 b44d514` 或恢复 `src/main.js` + `tools/coverage.js`；v0.2.10 聚合回滚还需覆盖 `09d9c0c` 的 undo/back；RTO 是源码级，不含重新构建/上传 |
| H4 | 提示（因果可追溯） | `release.md:10`；`docs/reports/iphone16-2026-12-01.md:19-22` | 「由第 10 关点“下一关”进入」未写进 iPhone 报告；截图 + toast + 第 11 关可佐证，但因果是推断 | 建议报告补一句，避免审计者自行推算 |
| H5 | 提示（SHA 表述） | `release.md:13` | 「最终 SHA e029ff5」；tag `v0.2.10` 指向 `67e7bd3`，`e029ff5` 是 tag 后的发布记录提交 | `src tests tools` 相同，结论不受影响；建议发布记录写明两 SHA 等价关系 |
| H6 | 提示（审批时间线） | `win-tap-fix.json:21-27`；`release-v0.2.10.md:16,62` | JSON 的 G3 为 17:07:08 @ `e029ff5`（发布后聚合批准）；发布记录另存 16:52:31 @ `67e7bd3` 的封版批准 | 两处并存、未倒填；只读 JSON 的人看不到 16:52 那次，建议发布记录保留对照说明 |
| H7 | 提示（相邻变更文档） | `docs/sdlc/hint-freeze-fix/release.md`；`docs/sdlc/main-sequence-tests/release.md` | 仍写「v0.2.10（待真机）」、gate 未勾；hint 仍写 14/14 | 不属于 win-tap-fix 的文档范围，但 v0.2.10 聚合审计仍有陈旧项；不影响本次放行 |
| H8 | 提示（规格合并） | `docs/specs/star-trail.md:57-59`；`docs/specs/README.md:9-10` | 最后更新 11-29，未记录领奖层「绘制看 status、点击看 screen / back 回 win」语义 | 发布后合并 delta 的规则未执行；属文档债，非代码阻断 |
| H9 | 提示（回滚演练） | `release.md:27`；`docs/releases/` | 无 v0.2.10 回滚演练记录；RTO 只覆盖源码级 | 测试版回滚还需重新构建/上传；建议下次发布前演练一次 |
| H10 | 提示（需求文档） | `intake.md:22-27` | 无「明确不做什么」小节 | S 档模板要求；本次无范围扩张（`coverage.js` 有说明）；建议下个变更补齐 |

### 42.3 安全评审

| 项 | 证据 / 结论 | 判定 |
|---|---|---|
| 密钥 | gate 全仓扫描 pass（候选 181 / 扫描 175 / 跳过 6，>1MB 为 0）；本轮新增文本只有路径、SHA、链接 | 通过 |
| 依赖 / 许可证 | 0 runtime + 0 dev；SBOM 0 components；依赖漏洞 0 | 通过 |
| 输入 / 网络 | 触摸坐标只用于命中与数字日志；无新增网络调用、无新增权限 | 通过 |
| 敏感数据 | 截图只有游戏画面与坐标 toast；审批 JSON 只有名字与 SHA | 通过 |
| 可用性 | H1 的启动异常保护缺失；非本次新增输入面 | 重要、非阻断 |

### 42.4 测试评审

- 17/17 属实，本评审独立复跑通过；`main-sequence` 真实加载 `src/main.js` 并驱动真实状态机，是本变更最有价值的部分。
- `main-sequence` 用 stub 注入命中结果；`win-hit` 用 renderer 自身 `getView()` 反推坐标（同源自证）。两层各自成立，合起来仍不是「独立坐标系下的命中证据」；设备截图只覆盖两个点（next / selectWin）。
- 覆盖率 89.74 / 75.78 / 87.22 为 pass，但 `tools/coverage.js` 排除 `src/render.js`、聚合含 6 个测试文件；不能把覆盖率 pass 读作绘制 / 命中一致性的证明。
- 仍缺：`debug=1` toast 单测、最后一关 next 循环、`play + won` 的 OR 分支、`getLaunchOptionsSync()` 抛错、AC2 的设备路径。

## 43. 阻断项

**0 个。** C1 / C2 / F6 的关闭条件均已成立；H1–H10 中没有需要返工的代码缺陷或证据缺口：

- 代码：自 `e029ff5` 起 `src tests tools` 未变，17/17 复跑通过。
- 门禁：`e029ff5` 的 `gate -Full` pass；`HEAD` 相对该 SHA 只有文档差异，`git diff --check` 干净。
- 审批：G3 `approve`，by `用户`，绑定 `e029ff5`；发布单与 G3 note 均记录 AC2 的 tester-confirmed 接受。
- 安全：gate 全仓扫描 pass；无新增依赖、权限、网络或敏感数据面。

H1（启动异常保护）是唯一「重要」项，但无失败证据、不在本次目标路径，且前几轮已一致按非阻断处理；若下个版本仍不处理，建议升级为发布前必改。

## 44. 结论：**通过**

- **放行范围**：`win-tap-fix` 的代码、`v0.2.10` tag、`e029ff5` 的 gate/G3、上传记录，以及 `5de567c` 的发布单/测试计划修正，均可放行保留。文档修正分支可合入 `main`；合入属于发布操作，不由本评审执行。
- **不放行 / 不包含**：AC2 的设备截图、iPhone 上 9→10 的字面证据、最后一关循环、`play + won` OR 分支、`getLaunchOptionsSync()` 异常路径、`render.js` 覆盖率、v0.2.10 回滚演练、specs 合并、相邻变更 `release.md` 的陈旧项。它们不阻断本次放行，但仍是未验证项 / 文档债。
- **为什么不是「有条件通过」**：第七轮唯一的必做条件 C1 已按测试实际覆盖面改准，C2、F6 同时完成；没有新的代码、门禁、审批或安全缺口。H2–H10 是表述 / 流程建议，不是关闭条件。
- **为什么不是「打回」**：没有代码缺陷需要返工，没有门禁失败，没有审批缺口；发布单与测试计划已与证据一致，AC2 的接受有书面理由与 G3 记录。
- **表述边界**：本结论不等于「AC 全部有证据」，也不等于「12.3s 静止的根因已确认」；`intake.md:12` 仍写「根因未确认」，本评审沿用。不要重打 `v0.2.10` tag、不要重传测试版。
- **建议顺序（不改 git，仅建议）**：① 合并 `change/release-doc-fix` 后按团队规则决定是否重跑 gate / 记录 SHA 等价；② 补 iPhone 报告的 10→11 因果一句（H4）和 T5 的「命中 2 条」（H2）；③ 下个变更处理 H1；④ 发布后将领奖层语义合并回 `docs/specs/`（H8）；⑤ 清理 hint / main-sequence 的 `release.md` 陈旧项（H7）；⑥ 补一次 v0.2.10 回滚演练（H9）。

## 45. 未验证项（第八轮）

| # | 未验证内容 | 为什么没验 |
|---|---|---|
| 1 | AC2：iPhone 16「返回选关→选关页→返回领奖层」 | 仍只有 tester-confirmed，无截图 / 录屏 / debug 样本 |
| 2 | AC1 在 iPhone 上的字面路径 9→10 | iPhone 截图是 10→11；9→10 只有口头，vivo 截图未入库 |
| 3 | 设备证据对应的构建版本 / commit | iPhone 报告只写入口 `preview-iphone16.png（debug=1）`，无构建号 |
| 4 | 上传后的测试版与预览入口行为一致 | 上传记录无构建号；短链无法离线打开 |
| 5 | `main` / tag 的远端可见性 | 本轮未访问远端（前轮 `ls-remote` 超时） |
| 6 | 12.3s 静止的真实根因 | `intake.md:12` 明确「未确认」；本次只做兜底 |
| 7 | iOS 上 `tt.setStorageSync` 是抛错还是阻塞 | 无真机数据 |
| 8 | iOS 上 `tt.getLaunchOptionsSync()` 是否可能抛错 | 无真机异常数据（H1 的保守理由） |
| 9 | 第 12 关 next → levels → back → win 的循环 | 无对应用例 |
| 10 | `play + won` 的 OR 分支 | 状态不可达，无直接用例 |
| 11 | 领奖页绘制矩形与命中矩形在更多坐标 / DPI 下一致 | 截图只覆盖两个点；`win-hit` 同源反推 |
| 12 | 热启动（分享 / 侧边栏）能否开 `debug=1` | 只在启动时读一次 query |
| 13 | 排除 `render.js` 后覆盖率与历史基线的可比性 | 口径已变，聚合值含测试文件 |
| 14 | 从干净 clone 复核 G3 / gate | `docs/approvals/`、`artifacts/` 被 gitignore |
| 15 | v0.2.10 回滚演练 | `docs/releases/` 无对应记录；RTO 仅源码级 |
| 16 | specs 合并 | `docs/specs/star-trail.md` 仍停在 2026-11-29 |

## 46. 评审人 / 日期（第八轮）

- 规格符合性评审：agent-37（独立上下文，未参与实现）
- 代码质量评审：agent-37（只读走查 + 独立复跑测试 + 截图目视 + 坐标算术核对）
- 安全评审：agent-37（基于 gate 证据 + 只读走查）
- 日期：2026-12-01
- 说明：本记录为独立评审意见，不代表批准。G3 以 `docs/approvals/win-tap-fix.json` 为准（`approve` / `用户` / `e029ff5`）。本轮只追加本文件到 `docs/reviews/win-tap-fix.md`，未改 `src` / `main`、未提交、未发布；评审后除本文件外工作树为空。
