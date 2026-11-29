# 测试计划：回滚 version.json 修复

- 编号：rollback-fix
- 日期：2026-11-29

## 1. 范围

测 deploy 写入 release 目录 version.json、rollback 写入 version.json、冒烟读取 version。

## 2. 用例

| ID | 场景 | 步骤 | 期望 | 类型 | 结果 |
|---|---|---|---|---|---|
| T1 | 部署写 release 版本文件 | deploy v0.2.1 | `releases/v0.2.1/version.json` 存在 | E2E | |
| T2 | 回滚写版本文件 | rollback v0.1.0 | `public/version.json` version=0.1.0 | E2E | |
| T3 | 冒烟 | smoke | pass | E2E | |
| T4 | 隔离 | 全流程 | 不写 DFY1 | 检查 | |

## 3. 追溯

| AC | 测试 | 证据 |
|---|---|---|
| 1 | T1 | `releases/v0.2.1/version.json` |
| 2 | T2/T3 | `artifacts/smoke-latest.json` |
| 3 | T4 | 路径检查 |

## 4. 准入 / 准出

- 准入：v0.2.0 已部署，v0.1.0 release 目录存在。
- 准出：T1–T3 pass；回滚后冒烟 pass。
