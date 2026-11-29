# 部署证据：v0.2.2

- 时间：2026-11-29 23:14:12
- 版本：v0.2.2
- 部署 SHA：a2c48f56430bd23ce892d83714432f87b0e7e0f5（a2c48f5）
- 变更：remote-ci
- 部署命令：pwsh -NoProfile -File .\ops\deploy.ps1 -Version 0.2.2
- 部署结果：pass
- 冒烟：pass

## 部署输出
```
上一版已保存：C:\Users\Administrator\Documents\deepseek-harness\default-workspace\star-trail\releases\previous-20261129-231412
已部署 v0.2.2 -> C:\Users\Administrator\Documents\deepseek-harness\default-workspace\star-trail\public
```
## 冒烟输出
```
smoke passed: version=0.2.2 port=13893
```

回滚：`sdlc.cmd rollback -Version <上一版本>`

