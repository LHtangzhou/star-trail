# 立项卡：远程 CI 与分支保护

- 编号：remote-ci
- 日期：2026-11-29
- 档位：S
- 状态：已批准（试点）

## 1. 一句话

把项目接到远程 CI（GitHub Actions 模板）+ 分支保护规则，并给无远程账号的场景提供本地 bare remote 钩子验证。

## 2. 为什么现在做

- 现在 gate 是本地命令，绕过它没有任何后果；这是最后一个“可被静默绕过”的环节。
- 需要让 `sdlc-gate` 成为 required check，main 禁止直推。

## 3. 成功标准

1. 项目有可提交的 GitHub Actions 工作流，跑 `ci/gate.ps1`，产物上传。
2. 分支保护规则写清楚：PR、1 approval、required check `sdlc-gate`、禁止 force push/删除、tag `v*` 保护。
3. 本地 bare remote + pre-receive 钩子实测：直推 main 拒绝、merge 推送通过、轻量 tag 拒绝、annotated tag 通过。
4. 不写 DFY1；不假装已经连上 GitHub（没有 gh/token）。

## 4. 明确不做

- 不创建真实 GitHub 仓库（本机无 gh/token）。
- 不申请域名/云资源。
- 不改游戏运行时代码。

## 5. 决策

- S 档，只强制 G3。
