# 实施计划：交付闭环

- 编号：delivery-loop
- 日期：2026-11-29

## 1. 里程碑

| 里程碑 | 交付物 | 日期 | 负责人 |
|---|---|---|---|
| M1 核心命令 | deploy/smoke/rollback | 11-29 | dev |
| M2 项目 ops | deploy.ps1/smoke.js/rollback.ps1 | 11-29 | dev |
| M3 首次部署 | v0.1.0 部署 + 冒烟 | 11-29 | dev |
| M4 新版本闭环 | v0.2.0 部署 + 回滚演练 | 11-29 | dev |

## 2. 任务拆解

| # | 任务 | 依赖 | 估时 | 状态 |
|---|---|---|---|---|
| 1 | 加 deploy/smoke/rollback 命令 | - | 1.5h | 完成 |
| 2 | 写 star-trail ops 脚本 | 1 | 1h | 完成 |
| 3 | 配置 + gitignore | 2 | 15m | 完成 |
| 4 | 部署 v0.1.0 基线 | 3 | 15m | 完成 |
| 5 | v0.2.0 流程 + 回滚 | 4 | 1h | 进行中 |

## 3. 风险登记

| 风险 | 概率 | 影响 | 缓解 | Owner |
|---|---|---|---|---|
| PowerShell 引号/路径 | 中 | 中 | 用 `-File`，路径加引号 | dev |
| 冒烟端口冲突 | 低 | 低 | 随机端口 | dev |

## 4. 完成定义

- [ ] deploy/smoke/rollback 命令可加载
- [ ] v0.1.0 部署 + 冒烟通过
- [ ] v0.2.0 G3 + release + deploy + smoke
- [ ] rollback v0.1.0 + smoke
- [ ] 证据入库
- [ ] gate -Full pass

## 5. 变更规则

冻结后新增走 `change-request.md`。
