# 发布检查单：侧边栏复访 v0.2.4

- 版本：0.2.4
- 日期：2026-11-30
- 变更摘要：接入抖音侧边栏复访必接能力；测试版本上传成功
- 影响范围：平台适配、首页入口；玩法未改

## 1. G3 批准

- 批准人：lead（试点代跑）
- 批准 SHA：见 `docs/approvals/sidebar-revisit.json`
- 决定：☑ 发

## 2. 发布前

- [x] `npm test` 9/9 pass
- [x] 模拟器编译无 error
- [x] 首页“侧边栏”入口显示
- [x] `douyinide upload` 预检通过
- [x] 测试版本 channel 1 上传成功

## 3. 回滚分类

- [x] 纯代码，无状态
- 回滚：`git checkout v0.2.3`
- RTO < 1 分钟；RPO 无

## 4. 已知边界

- 真机侧边栏跳转未最终确认；
- 未提交审核；
- 上传成功链接：https://t.zijieimg.com/i4dCW6Fj/
