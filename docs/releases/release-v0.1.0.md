# 发布证据包：v0.1.0

- 日期：2026-11-29
- 分支：main
- 提交：825e22b（825e22b060fbddfd9f5310e199266852a9f0a693）
- 标签：v0.1.0
- 上一版本：baseline-20261129-0140
- 变更：star-trail-mvp
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：approve by lead（试点代跑） at 2026-11-29 01:50:22 sha 0d12cd50851e75888aa94750c5ada8a071d4f4b2
- G2：approve by lead（试点代跑） at 2026-11-29 01:50:22 sha 0d12cd50851e75888aa94750c5ada8a071d4f4b2
- G3：approve by lead（试点代跑） at 2026-11-29 01:51:36 sha 825e22b060fbddfd9f5310e199266852a9f0a693

## 变更

- merge: star-trail-mvp (825e22b)
- feat: star-trail one-stroke puzzle MVP (94c004c)

## 回滚

```
git checkout baseline-20261129-0140
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

