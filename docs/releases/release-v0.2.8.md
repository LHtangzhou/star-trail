# 发布证据包：v0.2.8

- 日期：2026-11-30
- 分支：main
- 提交：76e87b2（76e87b28f7ec665c4d2d9f9997c44f1e0753dd59）
- 标签：v0.2.8
- 上一版本：v0.2.7
- 变更：observability
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by lead（试点代跑） at 2026-11-30 04:23:39 sha 76e87b28f7ec665c4d2d9f9997c44f1e0753dd59

## 变更

- Merge pull request #1 from LHtangzhou/change/observability (76e87b2)
- feat: basic analytics and crash reporting (526d8d8)

## 回滚

```
git checkout v0.2.7
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

