# 测试计划：G3 签名

| ID | 场景 | 期望 |
|---|---|---|
| T1 | approve G3 | 写入 sig/keyId |
| T2 | public.pem | 已提交 |
| T3 | 手改 by/sha | 验签失败，release-pr 拒绝 |
| T4 | roles | 非 approver 不能批准 |
