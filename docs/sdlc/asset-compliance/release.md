# 发布检查单：素材合规

- 版本：v0.2.9 文档/工具补录
- 变更摘要：assets.md + asset-check + gate check
- 影响：构建门禁，无游戏运行时变化

## 检查

- [x] 无素材 PASS
- [x] 未登记素材 FAIL（已实测）
- [x] 删除后恢复 PASS
- [ ] gate -Full

## 回滚

- 删除 `tools/asset-check.js`，移除 `sdlc.config.json` 中“素材合规”check
