# 测试计划：远程 CI 与分支保护

- 编号：remote-ci
- 日期：2026-11-29

## 1. 范围

测：`ci/gate.ps1` 本地调用 hub gate；GitHub Actions 工作流静态检查；本地 bare remote 钩子行为。
不测：真实 GitHub runner、真实 PR、真实分支保护（无 gh/token）。

## 2. 用例

| ID | 场景 | 步骤 | 期望 | 结果 |
|---|---|---|---|---|
| T1 | CI gate shim | `ci/gate.ps1`，SDLC_HUB 指向 hub | gate pass，退出 0 | |
| T2 | workflow 静态 | 检查 YAML 含 `pull_request`、`sdlc-gate`、artifact | 存在 | |
| T3 | 直推 main | bare remote 上直接提交 main 并 push | 拒绝，含 REJECT | |
| T4 | merge 推送 | change 分支 merge 后 push main | 通过 | |
| T5 | annotated tag | `git tag -a` 后 push | 通过 | |
| T6 | lightweight tag | `git tag` 后 push `v*` | 拒绝，含 annotated | |
| T7 | 隔离 | 全流程 | 不写 DFY1 | |

## 3. 追溯

| AC | 测试 | 证据 |
|---|---|---|
| 1 | T1/T2 | gate 输出、工作流文件 |
| 2 | 文档 | `automation-hub/.../ci/README.md` |
| 3 | T3–T6 | bare remote 测试输出 |
| 4 | T7 | 路径检查 |

## 4. 准入 / 准出

- 准入：hub v0.6.0；本地 bare remote 可建。
- 准出：T1–T6 通过；工作流未被真实 runner 验证（明确记录）。
