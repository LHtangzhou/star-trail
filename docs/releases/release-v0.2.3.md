# 发布证据包：v0.2.3

- 日期：2026-11-30
- 分支：main
- 提交：47ecdd6（47ecdd600d75646d383391ca7b04160e24904b16）
- 标签：v0.2.3
- 上一版本：v0.2.2
- 变更：douyin-compat
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by lead（试点代跑） at 2026-11-30 02:35:27 sha 47ecdd600d75646d383391ca7b04160e24904b16

## 变更

- merge: douyin-compat (47ecdd6)
- chore: use system git/node/pwsh on D drive (f1bfbf8)
- fix: douyin mini-game compatibility and mobile layout (b453598)
- docs: repo moved to LHtangzhou (db3e18a)
- docs: CI and branch protection usage (83fb562)

## 回滚

```
git checkout v0.2.2
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

