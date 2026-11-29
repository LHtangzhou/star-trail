# 测试计划：质量门禁

- 编号：quality-gates
- 日期：2026-11-30

## 1. 用例

| ID | 场景 | 步骤 | 期望 | 结果 |
|---|---|---|---|---|
| T1 | 全部关卡 | `npm test` | 10/10 pass，含 12 关通关 | pass |
| T2 | 覆盖率 | `npm run coverage` | line≥80/branch≥65/funcs≥80 | pass |
| T3 | 依赖审计 | `npm run audit` | 0 依赖，pass | pass |
| T4 | SBOM | `npm run sbom` | 生成 CycloneDX JSON | pass |
| T5 | gate 集成 | `gate -Full` | 三项自定义检查 pass | pass |

## 2. 证据

- `artifacts/coverage-latest.json`
- `artifacts/deps-audit.json`
- `artifacts/sbom.cdx.json`
- `artifacts/gate-latest.json`

## 3. 追溯

| AC | 测试 |
|---|---|
| 1 | T2 |
| 2 | T3 |
| 3 | T4 |
| 4 | T1 |
| 5 | T5 |

## 4. 已知限制

- 依赖为 0，所以 audit 只证明“当前没有第三方依赖”；
- 覆盖率只统计 engine/levels，不含 render/main/platform；
- SBOM 只列 package.json 依赖，不含系统/工具链。
