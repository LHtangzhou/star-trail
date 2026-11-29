# 发布证据包：v0.2.6

- 日期：2026-11-30
- 分支：main
- 提交：11a14f5（11a14f5cbaa524b57cc9b14c60fc22edd78b5dfd）
- 标签：v0.2.6
- 上一版本：v0.2.5
- 变更：touch-fix
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by lead（试点代跑） at 2026-11-30 03:57:44 sha 11a14f5cbaa524b57cc9b14c60fc22edd78b5dfd

## 变更

- merge: touch-fix (11a14f5)
- fix: level 9 hitbox overlap and drag preview (805799c)

## 回滚

```
git checkout v0.2.5
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

