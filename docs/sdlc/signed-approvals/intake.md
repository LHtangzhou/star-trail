# 立项卡：G3 签名与角色

- 编号：signed-approvals
- 日期：2026-12-02
- 档位：S

## 一句话

G3 增加 RSA-SHA256 签名、approvers 角色校验和 audit.jsonl，防止审批 JSON 被手改后仍被 release-pr 接受。

## 成功标准

1. `roles.json` 有 approvers；
2. `approve G3` 写入 sig；
3. `release-pr` 能验签；
4. 手改 G3 字段后验签失败。
