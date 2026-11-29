# 发布证据包：v0.2.4

- 日期：2026-11-30
- 分支：main
- 提交：9d906fc（9d906fc2afa0087d68d75da937867c0d928cdc32）
- 标签：v0.2.4
- 上一版本：v0.2.3
- 变更：sidebar-revisit
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by lead（试点代跑） at 2026-11-30 02:42:07 sha 9d906fc2afa0087d68d75da937867c0d928cdc32

## 变更

- merge: sidebar-revisit (9d906fc)
- feat: douyin sidebar revisit capability (4f81c55)

## 回滚

```
git checkout v0.2.3
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

