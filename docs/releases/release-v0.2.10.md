# 发布证据包：v0.2.10

- 日期：2026-12-01
- 分支：main
- 提交：67e7bd3（67e7bd31c0b08d5c079db990e1264f27e30c44fe）
- 标签：v0.2.10
- 上一版本：v0.2.9
- 变更：win-tap-fix
- 门禁：通过（artifacts/gate-latest.md，commit 与本次一致）
- 紧急模式：False

## 审批

- G1：pending by  at  sha 
- G2：pending by  at  sha 
- G3：approve by 用户 at 2026-12-01 16:52:31 sha 67e7bd31c0b08d5c079db990e1264f27e30c44fe

## 变更

- chore: release 0.2.10 metadata and review update (#20) (67e7bd3)- docs: iPhone16 evidence and review closure notes (#19) (c9f3f3c)
- test: main state sequences; fix win back deadlock (#18) (ac16b48)
- Merge pull request #17 from LHtangzhou/change/vivo-hint-evidence (3f812d2)
- docs: vivo hint fix device evidence (c332b69)
- Merge pull request #16 from LHtangzhou/change/hint-freeze-fix (2cc45d6)
- fix: low-end safe hint rendering and frame guard (13b537b)
- Merge pull request #15 from LHtangzhou/change/win-tap-fix (b44d514)
- test: cover win hit regions; exclude canvas from unit coverage (3f24bd2)
- fix: sync win screen state with pointer handling (5273eae)
- Merge pull request #14 from LHtangzhou/change/ios-freeze-report (1db932e)
- docs: iOS freeze video analysis (7fb58c3)
- Merge pull request #13 from LHtangzhou/change/memory-boundary (f2ea863)
- docs: project memory boundary rule (2e918b5)
- Merge pull request #12 from LHtangzhou/change/state-refresh-2 (9144585)
- docs: state after 4-7 plans (95d423d)
- Merge pull request #11 from LHtangzhou/change/slo-plan (6f50562)
- docs: low-end device SLO measurement plan (8650a6d)
- Merge pull request #10 from LHtangzhou/change/research-desk (b69f05a)
- docs: desk research and user study protocol (aad8f3b)
- Merge pull request #9 from LHtangzhou/change/compliance-sources (52b180a)
- docs: official compliance sources with dates (84aa2cd)
- Merge pull request #8 from LHtangzhou/change/asset-compliance (9256e07)
- feat: asset compliance manifest and gate check (13d57c9)
- Merge pull request #7 from LHtangzhou/change/state-refresh (c5e0686)
- docs: state after automation pill and review (f7a6ea9)
- Merge pull request #6 from LHtangzhou/change/project-memory (e202044)
- docs: project constitution, state and roadmap (f3bbf8d)
- Merge pull request #5 from LHtangzhou/change/evidence-v0.2.9 (2313179)
- docs: release v0.2.9 (28e3718)

## 回滚

```
git checkout v0.2.9
# 再执行部署命令（见 sdlc.config.json 的 deployCommand）
```

> 注意：这是源码级回滚命令，不等于数据/配置/外部副作用已恢复。
> 回滚类型（纯代码/含配置/含数据迁移/不可逆）与 RTO/RPO 必须写在 change 的 release.md 里，并演练。

## 发布后证据（2026-12-01）

- G3：approve by 用户 @ e029ff5；win-tap-fix / hint-freeze-fix / main-sequence-tests 均已记录 aggregate release 批准。
- 最终 gate：`e029ff5`，pass（artifacts/gate-latest.md）。
- 抖音测试版上传：`v0.2.10`，`ok: true`，链接 https://t.zijieimg.com/i4Rjqyuu/
- 上传警告：未接入内购/广告/添加到桌面/订阅消息；本项目无内购、无广告，暂不处理。
- iPhone 16：下一关有截图；返回选关为 tester-confirmed。
- vivo Y55t：撤销→提示不卡死；第 9 关→下一关进入第 10 关。


