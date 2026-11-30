# 立项卡：素材合规清单与门禁

- 编号：asset-compliance
- 日期：2026-11-30
- 档位：S

## 一句话

给项目加素材来源/许可证/AI 生成登记清单，并让未登记素材直接 fail gate。

## 成功标准

1. `docs/compliance/assets.md` 存在，当前声明“无外部素材”；
2. `node tools/asset-check.js` 在无素材时 pass；
3. 放入未登记素材时 fail（已实测）；
4. gate 增加“素材合规” required check。

## 不做什么

- 不判断授权法律效力；
- 不扫描 node_modules/dist；
- 不伪造素材来源。
