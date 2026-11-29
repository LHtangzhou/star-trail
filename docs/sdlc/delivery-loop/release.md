# 发布检查单：交付闭环 v0.2.0

- 版本：0.2.0
- 日期：2026-11-29
- 变更摘要：新增 deploy/smoke/rollback；star-trail 静态部署闭环
- 影响范围：sdlc.ps1、star-trail ops/config；无服务端/数据

## 1. G3 批准

- 批准人：lead（试点代跑）
- 批准时间：见 `docs/approvals/delivery-loop.json`
- 批准 SHA：以 G3 记录为准
- 决定：☑ 发　□ 等　□ 退
- 备注：仅本地静态部署，不上云/不上架

## 2. 发布前

- [x] gate -Full pass
- [x] 测试计划 T1–T8
- [x] 无数据库/配置变更
- [x] 回滚命令已定义
- [x] 部署目标：本地 public/

## 3. 回滚分类

- [x] 纯代码、无状态
- [ ] 含配置
- [ ] 含数据
- [ ] 不可逆

- 回滚命令：`sdlc.cmd rollback -Version 0.1.0`
- RTO：< 1 分钟
- RPO：无
- 演练：v0.2.0 部署后回滚 v0.1.0

## 4. 灰度

不适用；本地静态目录，无流量。

## 5. 发布后

- [ ] deploy v0.2.0 + smoke
- [ ] rollback v0.1.0 + smoke
- [ ] 证据入库
- [ ] 更新 specs
