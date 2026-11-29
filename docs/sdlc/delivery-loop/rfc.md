# 技术方案（RFC）：交付闭环

- 编号：delivery-loop
- 日期：2026-11-29
- 状态：已评审（G2）

## 1. 问题与目标

把封版后的部署/冒烟/回滚做成可重复、可验证、有证据的流程，同时不把云厂商绑进核心脚本。

## 2. 非目标

- 不做真实云托管、CDN、证书、域名。
- 不做自动回滚触发；先人工判断。

## 3. 方案对比

| 方案 | 做法 | 优点 | 缺点 | 结论 |
|---|---|---|---|---|
| A 核心加通用命令 + 项目 ops 脚本 | `sdlc.ps1` 提供 deploy/smoke/rollback，项目实现命令 | 通用、可换目标、证据统一 | 需定义配置契约 | **选 A** |
| B 项目自己写 deploy.ps1，核心不管 | 只做项目脚本 | 简单 | 每个项目重复，流程断在 release | 不选 |
| C 接云平台 CLI | 直接部署到云 | 真实 | 需要账号/网络/密钥，当前没有 | 后续 |

## 4. 选定方案

- `sdlc.ps1` 新增：
  - `deploy -Version x.y.z -Change <id>`：校验 G3/tag/gate 同一 SHA、工作区干净；执行 `deployCommand`；自动 `smoke`；写 `docs/releases/deploy-v*.md`。
  - `smoke [-Version]`：执行 `smokeCommand`，否则 healthCheckUrl；写 `artifacts/smoke-latest.*`。
  - `rollback -Version x.y.z`：执行 `rollbackCommand`；自动 smoke；写回滚证据。
- `sdlc.config.json` 新增 `rollbackCommand`、`smokeCommand`；命令支持 `{version}`、`{sha}`、`{tag}` 占位。
- star-trail 项目：
  - `ops/deploy.ps1`：`dist/` → `releases/v<version>`，旧 `public/` → `releases/previous-*`，再复制到 `public/`，写 `version.json`。
  - `ops/smoke.js`：本地起临时 HTTP，检查首页/入口/version.json。
  - `ops/rollback.ps1`：`releases/v<version>` → `public/`，当前版先备份。
- `public/`、`releases/` gitignore；部署证据入库。

## 5. 安全与隐私

- 不联网；冒烟只监听 127.0.0.1 随机端口。
- 不读密钥；部署目标在项目内。
- 不写 DFY1。

## 6. 性能与容量

- 静态复制 < 1s；冒烟 < 2s；无数据库。

## 7. 兼容与迁移

- 老配置没有新字段时，deploy/rollback 报“未配置”，不静默成功。
- `release` 行为不变；deploy 是新增步骤。

## 8. 回滚方案

- 分类：纯代码/静态文件，无状态。
- 命令：`rollback -Version <上一版>`；项目脚本把 `releases/v<version>` 复制回 `public/`。
- 数据恢复：无；RTO < 1 分钟；RPO 无。
- 演练：部署 v0.2.0 → 回滚 v0.1.0 → 冒烟。

## 9. 风险与缓解

| 风险 | 概率 | 影响 | 缓解 | Owner |
|---|---|---|---|---|
| 部署目录覆盖 | 中 | 中 | 已存在版本目录拒绝覆盖 | dev |
| 冒烟假通过 | 低 | 中 | 检查首页/入口/version.json | dev |
| 回滚目标缺失 | 中 | 高 | 目标不存在直接失败 | dev |

## 10. 评审记录

- 评审人/日期：lead（试点代跑），2026-11-29
- 结论：通过（G2）
