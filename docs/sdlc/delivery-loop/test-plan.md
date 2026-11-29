# 测试计划：交付闭环

- 编号：delivery-loop
- 日期：2026-11-29

## 1. 范围

测 deploy/smoke/rollback 命令与 star-trail ops 脚本；不测真实云、抖音真机、数据恢复。

## 2. 用例

| ID | 场景 | 步骤 | 期望 | 类型 | 结果 |
|---|---|---|---|---|---|
| T1 | 命令可用 | `help` | 出现 deploy/smoke/rollback | CLI | |
| T2 | 缺 G3 | deploy 未批准版本 | 非 0，提示 G3 | CLI | |
| T3 | 部署基线 | deploy v0.1.0 | 写 public/releases + 冒烟 pass | E2E | |
| T4 | 部署新版 | deploy v0.2.0 | 同上，version.json=0.2.0 | E2E | |
| T5 | 回滚 | rollback v0.1.0 | public/version.json=0.1.0，冒烟 pass | E2E | |
| T6 | 脏工作区 | 改文件后 deploy | 非 0 | CLI | |
| T7 | 隔离 | 全流程 | 不写 DFY1 | 检查 | |
| T8 | 门禁 | gate -Full | pass | CLI | |

## 3. 追溯矩阵

| AC | 测试 | 证据 | commit | 结果 |
|---|---|---|---|---|
| AC1 | T2/T6 | deploy 命令输出 | | |
| AC2 | T3/T4 | deploy-v*.md + smoke-latest | | |
| AC3 | T5 | rollback 证据 + version.json | | |
| AC4 | T7 | 路径检查 | | |
| AC5 | T1 | help 输出 | | |

## 4. 环境

Windows + hub 自带 PowerShell/Node/Git；本地静态目录；无网络。

## 5. 准入 / 准出

- 准入：命令可解析、dist 可构建、tag 存在。
- 准出：T1–T8 通过；冒烟 output 有 version；回滚后 version 正确。
