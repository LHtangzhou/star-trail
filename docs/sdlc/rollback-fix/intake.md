# 立项卡：回滚 version.json 修复

- 编号：rollback-fix
- 日期：2026-11-29
- 档位：S
- 状态：已批准（试点）

## 1. 一句话

修复 `rollback` 后 `public/version.json` 缺失、冒烟失败的问题。

## 2. 为什么现在做

- 实测：部署 v0.1.0 时 `version.json` 只写在 `public/`，没写进 `releases/v0.1.0/`；回滚复制 release 目录后缺文件，冒烟失败。
- 不做：回滚链路不可用，v0.2.0 的交付闭环不成立。

## 3. 成功标准

1. `deploy` 同时把 `version.json` 写进 `releases/v<version>/` 和 `public/`。
2. `rollback` 写 `version.json`，回滚到 v0.1.0 后冒烟 pass。
3. 只改 star-trail ops；不碰 DFY1。

## 4. 明确不做

- 不改部署目标/目录结构。
- 不做数据回滚。

## 5. 决策

- 结论：做，S 档，只强制 G3。
