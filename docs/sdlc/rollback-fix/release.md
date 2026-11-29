# 发布检查单：回滚 version.json 修复 v0.2.1

- 版本：0.2.1
- 日期：2026-11-29
- 变更摘要：deploy/rollback 写入版本文件，修复回滚冒烟失败
- 影响范围：star-trail ops；无服务端/数据

## 1. G3 批准

- 批准人：lead（试点代跑）
- 批准 SHA：见 `docs/approvals/rollback-fix.json`
- 决定：☑ 发

## 2. 发布前

- [x] gate -Full pass
- [x] 测试计划 T1–T4
- [x] 回滚命令已定义
- [x] 目标：本地 public/

## 3. 回滚分类

- [x] 纯代码、无状态
- [ ] 含配置/数据/不可逆
- 回滚命令：`sdlc.cmd rollback -Version 0.1.0`
- RTO：< 1 分钟；RPO：无

## 4. 发布后

- [ ] deploy v0.2.1 + smoke
- [ ] rollback v0.1.0 + smoke
- [ ] 证据入库
