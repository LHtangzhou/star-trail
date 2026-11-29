# 立项卡：发布证据纳入版本控制

- 编号：release-evidence
- 日期：2026-11-30
- 档位：S
- 状态：已验证

## 1. 一句话

修正 `.gitignore` 把 `docs/releases/` 也忽略的问题，把 v0.2.2–v0.2.8 的发布/部署/回滚证据纳入版本控制。

## 2. 根因

`.gitignore` 里的 `releases/` 同时匹配了项目根 `releases/` 和 `docs/releases/`；只有早期 v0.1.0 证据被跟踪，后续证据变成 ignored 文件。

## 3. 成功标准

1. 根 `public/`、`releases/` 仍忽略；
2. `docs/releases/` 下的发布/部署/回滚证据被跟踪；
3. 走 PR + `sdlc-gate` 合并。
