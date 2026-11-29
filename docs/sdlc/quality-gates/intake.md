# 立项卡：质量门禁（覆盖率/依赖/SBOM）

- 编号：quality-gates
- 日期：2026-11-30
- 档位：S
- 状态：已验证

## 1. 一句话

给 gate 增加覆盖率阈值、依赖漏洞检查、SBOM 生成，并补全 12 关自动通关测试。

## 2. 为什么现在做

- 之前 gate 只有语法/测试/lint/build/正则密钥扫描；
- 没有覆盖率阈值，测试变少也不会被拦；
- 没有依赖审计/SBOM，供应链不可见；
- 12 关只验证了“存在欧拉路径”，没验证每关真的能走到 won。

## 3. 成功标准

1. `npm run coverage` 输出 line/branch/funcs 并在低于阈值时失败；
2. `npm run audit` 在无依赖时明确报告 0 依赖，有高危时失败；
3. `npm run sbom` 生成 CycloneDX JSON；
4. `npm test` 增加“全部 12 关走到 won”用例；
5. gate -Full 实际执行这三项并写证据。

## 4. 明确不做

- 不引入重型 SAST/DAST；
- 不引入 coverage 第三方依赖（用 Node 内置）；
- 不改变游戏运行时。
