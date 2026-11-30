# 官方合规来源清单

> 访问/核对日期：2026-11-30。  
> 只列官方或平台官方文档；本页是开发自查，不是法律意见。平台规则会变，提审前必须重新打开原文核对。

## 一、法律/行政法规

| # | 文件 | 发布/生效 | 官方链接 | 与本项目相关的点 |
|---|---|---|---|---|
| 1 | 《中华人民共和国个人信息保护法》 | 2021-08-20 通过；2021-11-01 施行 | [中国人大网](http://www.npc.gov.cn/npc/c2/c30834/202108/t20210820_313088.html) | 告知、最小必要、儿童/敏感信息、删除权 |
| 2 | 《中华人民共和国未成年人保护法》 | 2020-10-17 修订；2021-06-01 施行 | [国家法律法规数据库](https://flk.npc.gov.cn/detail?title=%E4%B8%AD%E5%8D%8E%E4%BA%BA%E6%B0%91%E5%85%B1%E5%92%8C%E5%9B%BD%E6%9C%AA%E6%88%90%E5%B9%B4%E4%BA%BA%E4%BF%9D%E6%8A%A4%E6%B3%95&id=ff80808175265dd401753fb9c458127b) | 网络保护专章、防沉迷、未成年人权益 |
| 3 | 《儿童个人信息网络保护规定》 | 2019-08-22 公布；2019-10-01 施行 | [中国政府网](https://www.gov.cn/gongbao/content/2019/content_5456808.htm) | 不满 14 周岁儿童个人信息；监护人同意；最小必要 |
| 4 | 《未成年人网络保护条例》 | 2023-10-24 公布；2024-01-01 施行 | [中国政府网](https://www.gov.cn/zhengce/zhengceku/202310/content_6911289.htm) | 网络产品/服务提供者的未成年人保护义务 |
| 5 | 《关于进一步严格管理 切实防止未成年人沉迷网络游戏的通知》 | 2021-08-30；2021-09-01 施行 | [国家新闻出版署](https://www.nppa.gov.cn/xxfb/tzgs/202108/t20210830_666285.html) | 实名、时段时长、防沉迷系统 |

## 二、抖音小游戏平台规则

| # | 文件 | 页面日期/更新 | 官方链接 | 与本项目相关的点 |
|---|---|---|---|---|
| 6 | 小游戏审核规范 | 页面未显式标注；2026-11-30 核对 | [抖音开放平台](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/standard) | 名称/图标/简介/详细介绍/搜索词审核 |
| 7 | 小游戏基础信息审核规范 | 页面未显式标注；2026-11-30 核对 | [抖音开放平台](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/game-info-audit) | 名称、简介、软著/版号一致性 |
| 8 | 小游戏资质规范 | 页面提到 2023-11-22 起新标准；2026-11-30 核对 | [抖音开放平台](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/credential-norms-for-mini-game) | 软著真实性/唯一性、版号、授权链 |
| 9 | 用户隐私保护 | 页面未显式标注；2026-11-30 核对 | [抖音开放平台](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/user-info/user-privacy) | 无论是否处理个人信息都要配置隐私政策；标准 API/非标准 API 披露 |
| 10 | 版本提审指引 | 页面提到 2026-04-20 起提审规则；2026-11-30 核对 | [抖音开放平台](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/examineguide) | 测试版/审核版/灰度、QA 回归、安全域名 |
| 11 | 小游戏开发者平台服务协议 | 更新/生效 2026-01-07 | [抖音开放平台](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/agreement-and-norms/agreement) | 开发者义务、用户数据、个人信息保护 |
| 12 | 抖音小游戏全端经营 SDK 隐私声明 | 更新 2026-04-02 | [抖音开放平台](https://partner.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/agreement-and-norms/full-platform-operation-sdk/platform-operation-sdk) | 仅在接入该 SDK 时适用；本项目当前未接入 |

## 三、软著/版号办理

| # | 来源 | 日期 | 链接 | 用途 |
|---|---|---|---|---|
| 13 | 中国版权保护中心 | 2026-11-30 核对 | [ccopyright.com.cn](https://www.ccopyright.com.cn) | 计算机软件著作权登记 |
| 14 | 全国作品登记机关和办理机构名录 | 2024-10-18 | [国家版权局](https://www.ncac.gov.cn/xxfb/bqshfw/bqdj/djjg/202410/t20241018_870052.html) | 作品登记机构；软件登记按《计算机软件著作权登记办法》 |

## 四、本项目的合规结论（不是法律意见）

| 项 | 状态 | 依据/动作 |
|---|---|---|
| 隐私政策 | **未完成** | 抖音要求无论是否处理个人信息都配置隐私政策；需可访问 URL、儿童/监护人说明 |
| 儿童个人信息 | 低风险但需声明 | 游戏无账号/登录/支付/聊天；仍需说明不收集；如后续接 SDK 需重评 |
| 防沉迷/实名 | **待平台确认** | 抖音小游戏平台侧接入实名/防沉迷；提审前在后台确认并保留截图 |
| 软著 | **未完成** | 抖音资质规范要求软著；名称需与软著一致 |
| 版号 | **未完成/待确认** | 抖音资质规范列版号要求；需按游戏类型和平台最新规则确认 |
| 素材合规 | 已接入 | `docs/compliance/assets.md` + `tools/asset-check.js`，gate required |
| 审核名称/图标/简介 | 待自查 | 按审核规范逐项核对；名称不得含“官方”等误导词 |
| 未成年人模式 | 待确认 | 以抖音平台当前要求为准；不自行编规则 |

## 五、提审前必须重新核对

- 平台规则页面可能更新；以提审当天页面为准；
- 软著/版号名称、著作权人、平台主体必须一致；
- 隐私政策 URL 必须可公开访问，且与实际收集行为一致；
- 不把本清单当法律意见；重大合规问题找法务/平台审核反馈。
