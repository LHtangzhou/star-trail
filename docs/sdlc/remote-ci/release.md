# 发布检查单：远程 CI 与分支保护 v0.2.2

- 版本：0.2.2
- 日期：2026-11-29
- 变更摘要：增加 GitHub Actions 工作流、`ci/gate.ps1`、本地 bare remote 分支保护验证
- 影响范围：CI/流程；游戏运行时无变化

## 1. G3 批准

- 批准人：lead（试点代跑）
- 批准 SHA：见 `docs/approvals/remote-ci.json`
- 决定：☑ 发

## 2. 发布前

- [x] gate -Full pass
- [x] `ci/gate.ps1` 本地通过
- [x] 本地 bare remote 5 项检查通过
- [x] 无数据库/配置变更

## 3. 回滚分类

- [x] 纯代码/流程，无状态
- 回滚：`git checkout v0.2.1`
- RTO < 1 分钟；RPO 无

## 4. 已知边界

- 真实 GitHub runner 未跑；工作流需要 `SDLC_HUB_REPOSITORY` 和 hub 远程地址。
- 本地 `pre-receive` 是模拟，不等同 GitHub 服务端分支保护。
