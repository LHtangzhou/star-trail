# 发布证据包：v0.2.9

- 日期：2026-11-30
- 分支：main
- 提交：30cbdb8（30cbdb840b9c27919b5b59e046632726e85caa9d）
- 标签：v0.2.9
- 上一版本：v0.2.8
- 变更：ops-hardening
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by lead（试点代跑） at 2026-11-30 04:43:02 sha 30cbdb840b9c27919b5b59e046632726e85caa9d

## 变更

- Merge pull request #4 from LHtangzhou/change/ops-hardening (30cbdb8)
- chore: perf budget, DORA, compliance and evidence PR (aba9b95)
- Merge pull request #3 from LHtangzhou/change/pr-smoke (6999f60)
- test: pr automation smoke (ea840dd)
- Merge pull request #2 from LHtangzhou/change/release-evidence (476d626)
- chore: track release evidence and fix gitignore (fd60fef)

## 回滚

```
git checkout v0.2.8
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

