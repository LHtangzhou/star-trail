# 部署证据：v0.1.0

- 时间：2026-11-29 22:32:07
- 版本：v0.1.0
- 部署 SHA：825e22b060fbddfd9f5310e199266852a9f0a693（825e22b）
- 变更：star-trail-mvp
- 部署命令：pwsh -NoProfile -File .\ops\deploy.ps1 -Version 0.1.0
- 部署结果：pass
- 冒烟：pass

## 部署输出
```
已部署 v0.1.0 -> C:\Users\Administrator\Documents\deepseek-harness\default-workspace\star-trail\public
```
## 冒烟输出
```
smoke passed: version=0.1.0 port=5900
```

回滚：`sdlc.cmd rollback -Version <上一版本>`

