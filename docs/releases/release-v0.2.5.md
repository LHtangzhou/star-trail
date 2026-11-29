# 发布证据包：v0.2.5

- 日期：2026-11-30
- 分支：main
- 提交：bca93b4（bca93b4a8798d7822b638f951b97549c2615a3e6）
- 标签：v0.2.5
- 上一版本：v0.2.4
- 变更：quality-gates
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by lead（试点代跑） at 2026-11-30 03:05:12 sha bca93b4a8798d7822b638f951b97549c2615a3e6

## 变更

- merge: quality-gates (bca93b4)
- test: coverage, dependency audit, SBOM and all-level win test (3e37a10)

## 回滚

```
git checkout v0.2.4
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

