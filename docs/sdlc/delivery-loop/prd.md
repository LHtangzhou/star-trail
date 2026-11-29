# 需求卡：交付闭环（deploy / smoke / rollback）

- 编号：delivery-loop
- 日期：2026-11-29
- 档位：M
- 状态：已冻结（G1）

## 1. 背景与问题

`release` 只打 tag，部署/冒烟/回滚仍靠手工；没有运行态证据，无法回答“上线失败怎么办”。

## 2. 用户与场景

- 用户：项目 owner（单人）。
- 场景：G3 批准后部署、冒烟；出问题 1 分钟内回滚到上一版。

## 3. 用户故事

作为 owner，我想在 G3 批准后一条命令部署并冒烟，出问题时一条命令回滚，以便交付有运行态证据，而不是只有 git tag。

## 4. 验收标准（Given / When / Then）

- **AC1 部署校验**：Given 已有 v0.2.0 tag，When deploy，Then 必须检查 G3.sha = tag SHA、gate.commit = tag SHA、工作区干净；任一不满足则拒绝。
- **AC2 部署+冒烟**：Given 校验通过，When deploy，Then 调用项目 `deployCommand`，随后自动跑 `smokeCommand`；冒烟失败返回非 0 并写部署证据。
- **AC3 回滚**：Given 已部署 v0.2.0 且存在 v0.1.0，When rollback -Version 0.1.0，Then `public/` 切回 v0.1.0 并冒烟通过，写回滚证据。
- **AC4 隔离**：Given 整个流程，When 运行，Then 只写项目 `public/`、`releases/`、`docs/releases/`；不写 `D:\DFY1`。
- **AC5 命令可用**：Given hub 的 `sdlc.ps1`，When help/deploy/smoke/rollback，Then 参数和退出码符合预期。

## 5. 非功能需求

- 安全：不联网；部署/冒烟只监听 127.0.0.1 临时端口。
- 可回滚：每次部署保留上一版目录；回滚前也保留当前版。
- 证据：部署/冒烟/回滚都写 `docs/releases/` 或 `artifacts/`。
- 兼容：Windows + hub 自带 PowerShell/Node/Git。

## 6. 不做清单

- 不做云部署、CDN、HTTPS、域名。
- 不做自动回滚触发、告警、SLO。
- 不做数据库/服务端。

## 7. 依赖与开放问题

| # | 问题 | 找谁 | 截止 |
|---|---|---|---|
| 1 | 真实托管平台未定 | 用户 | 下次 |
| 2 | 抖音真机/审核未做 | 用户 | 上架前 |

## 8. 需求冻结

- 冻结日期：2026-11-29
- 批准人：lead（试点代跑）
- 规则：冻结后新增走 `change-request.md`
