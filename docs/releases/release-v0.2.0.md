# 发布证据包：v0.2.0

- 日期：2026-11-29
- 分支：main
- 提交：d824e0f（d824e0f9b974cf968f544ebfccf1affb73bc8cc2）
- 标签：v0.2.0
- 上一版本：v0.1.0
- 变更：delivery-loop
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：approve by lead（试点代跑） at 2026-11-29 22:33:23 sha 02538bb6d6e233beedb2926bc56602aa70ca13ae
- G2：approve by lead（试点代跑） at 2026-11-29 22:33:23 sha 02538bb6d6e233beedb2926bc56602aa70ca13ae
- G3：approve by lead（试点代跑） at 2026-11-29 22:33:42 sha d824e0f9b974cf968f544ebfccf1affb73bc8cc2

## 变更

- merge: delivery-loop (d824e0f)
- feat: delivery loop deploy smoke rollback (02538bb)
- chore: point sdlc wrapper to automation-hub (7cdf625)
- docs: rollback drill v0.1.0 (0bd9511)
- docs: release v0.1.0 (b650508)

## 回滚

```
git checkout v0.1.0
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

