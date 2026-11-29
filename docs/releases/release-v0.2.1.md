# 发布证据包：v0.2.1

- 日期：2026-11-29
- 分支：main
- 提交：c011d1c（c011d1c0a111e1c74479b549c4dbbb5fcd6985fd）
- 标签：v0.2.1
- 上一版本：v0.2.0
- 变更：rollback-fix
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by lead（试点代跑） at 2026-11-29 22:37:45 sha c011d1c0a111e1c74479b549c4dbbb5fcd6985fd

## 变更

- merge: rollback-fix (c011d1c)
- fix: rollback version.json (0c37c24)

## 回滚

```
git checkout v0.2.0
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

