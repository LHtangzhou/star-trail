# 发布责任人与回滚策略

- 项目：star-trail
- 生效：2026-12-02
- 适用：所有 `release-pr` 发布

## G3 批准人

| 角色 | 人 | 职责 |
|---|---|---|
| G3 发布批准人 | **用户** | 看证据、批准/拒绝发布；不能由实现 agent 代签 |
| 发布执行 | lead（agent） | 跑 release-pr、gate、tag、上传；不替人签 G3 |
| 独立评审 | `sdlc_review` 子代理 | 只评审，不批准发布 |

规则：

- G3 必须绑定最终 main SHA；
- G3 note 必须写清“批准范围/残余风险”；
- 没有 G3，`release-pr` 拒绝执行。

## 回滚责任人

| 角色 | 人 | 职责 |
|---|---|---|
| 回滚决策 | **用户** | 决定是否回滚、是否接受影响 |
| 回滚执行 | lead（agent） | 执行源码回退、重跑 gate、上传上一测试版 |
| 验证 | lead + 用户 | 冒烟/真机确认恢复 |

## 回滚分类

| 类型 | 例子 | 处理 |
|---|---|---|
| 纯代码 | UI/逻辑 bug | `git checkout <上一 tag>`，重新 gate，上传上一版 |
| 含配置 | 平台配置/域名 | 代码回退 + 配置回退，分别验证 |
| 含数据 | 存档/进度 | 先备份，再回退；不能只回代码 |
| 不可逆 | 已提交审核/已发布 | 不能真正撤回；用热修/下架/公告，记录事故 |

## 时间目标

- 源码回滚：≤ 1 分钟可执行；
- 恢复验证：≤ 30 分钟（测试版）；
- 回滚后必须重跑 `gate -Full`，并写 `docs/reports/rollback-YYYY-MM-DD.md`。

## 发布证据

- `release-pr` 证据：`docs/releases/release-vX.md`；
- gate：`artifacts/gate-latest.md`；
- 真机证据：`docs/reports/`；
- 审批：`docs/approvals/*.json`。

## 禁止

- 实现者自批 G3；
- 没有回滚分类就发布；
- 用 `-Force` 绕过 release-pr（仅紧急且必须写原因/批准人/补救期限）。
