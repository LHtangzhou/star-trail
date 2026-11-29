# 规格变更（Spec Delta）：交付闭环

- 编号：delivery-loop
- 日期：2026-11-29
- 档位：M
- 影响的当前规格：`docs/specs/star-trail.md`

## 1. 当前行为（Before）

`release` 只打 tag、写证据；没有部署、冒烟、回滚命令。

## 2. 变更后行为（After）

- `deploy -Version x.y.z -Change <id>` 校验 G3/tag/gate 同一 SHA、工作区干净，执行项目 `deployCommand`，自动冒烟，写 `docs/releases/deploy-v*.md`。
- `smoke` 执行 `smokeCommand`（本地 HTTP 检查首页/入口/version.json），写 `artifacts/smoke-latest.*`。
- `rollback -Version x.y.z` 执行 `rollbackCommand`，把 `releases/v<version>` 切回 `public/`，再冒烟。
- `public/`、`releases/` 为本地部署产物，gitignore。

## 3. 验收场景

- Given v0.1.0 tag + G3，When deploy，Then public/version.json=0.1.0，冒烟 pass。
- Given v0.2.0 已部署，When rollback v0.1.0，Then public/version.json=0.1.0，冒烟 pass。
- Given G3 缺失，When deploy，Then 拒绝。

## 4. 兼容与迁移

- 老配置没有 deploy/rollback 字段：命令报“未配置”，不静默成功。
- 老项目 `release` 行为不变。
- 回滚后兼容性：仅静态文件，无 schema。

## 5. 合并清单

- [ ] 更新 `docs/specs/star-trail.md`
- [ ] 更新 README
- [ ] 更新 CHANGELOG
- [ ] 归档变更
