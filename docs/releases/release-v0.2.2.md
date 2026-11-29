# 发布证据包：v0.2.2

- 日期：2026-11-29
- 分支：main
- 提交：a2c48f5（a2c48f56430bd23ce892d83714432f87b0e7e0f5）
- 标签：v0.2.2
- 上一版本：v0.2.1
- 变更：remote-ci
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by lead（试点代跑） at 2026-11-29 23:13:46 sha a2c48f56430bd23ce892d83714432f87b0e7e0f5

## 变更

- merge: remote-ci (a2c48f5)
- ci: add remote gate workflow and branch protection runbook (76c0450)
- docs: delivery loop usage (50cc6a2)

## 回滚

```
git checkout v0.2.1
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

