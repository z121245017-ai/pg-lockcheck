# pg-lockcheck 实机验收报告

2026年12月3日星期四 GMT+8 20:27:09

**自动化验证通过。** 四个预设可完整自动改写；两个预设保留人工审核步骤。静态分析结果仍需结合真实 PostgreSQL 数据与应用验证。

## MoonBit 编译器与测试

- MoonBit 1.0 RC1；完整版本见 [TOOLCHAIN.txt](TOOLCHAIN.txt)。
- `moon fmt --check`、`moon check --deny-warn`、默认测试、JS 与 Wasm-GC 测试均成功，警告按错误处理。
- 原生快照测试：**219 / 219**（每个后端；不把重复运行相加）。
- `.mbt` 合计 5350 行，其中核心 3474 行、测试 1876 行。核心实现语言占比 100%；手写产品源码按字节统计 MoonBit 57.35%（分母含 Web JS/CSS/HTML 与 CLI，排除测试、文档和生成物）。
- 源码指纹：`453e8b9e2460a5a5ba2184fc3cd53daece1d3173e9a4d50530c35f75094548b4`。原始日志见 [MOON-GATE.log](MOON-GATE.log)，历次提交前的记录见 [STAGE-GATES.md](STAGE-GATES.md)。

## Harness、CLI 与对标

公开文件防泄露检查：118 个文件，0 命中；20 项通用规则/动态路径正反例通过，见 PUBLIC-HYGIENE.json。

| 检查 | 实测 |
|---|---|
| 标注语料 | 42/42，双后端通过；未运行 squawk |
| Fuzzer | 1000/1000 输入字节一致，3000 次 API 对比；0 panic，0 超时 |
| Fuzzer 语料覆盖 | 42/40 基础语料；固定种子与变异分布见 FUZZER.json |
| CLI | 18 项格式、重写、双后端、退出码及错误输入检查通过 |
| 生产依赖审计 | 0 漏洞；运行时无 npm 第三方依赖 |
| 最终语义反例 | 13 项真实失败先留痕，修复后与所有控制用例一起通过 |

随机测试未发现 panic，不等于任意输入安全证明。40/40 是对本项目语料标签的符合率，不是对 squawk 或真实数据库的测量准确率。

## 六预设改写

| 预设 | 原始 Critical | 自动前置 SQL Critical | 完整计划 |
|---|---:|---:|---|
| defaults | 4 | 0 | REVIEW REQUIRED |
| cascade | 1 | 0 | SAFE |
| concurrent | 1 | 0 | SAFE |
| validate | 1 | 0 | SAFE |
| newtable | 0 | 0 | SAFE |
| heavy | 8 | 0 | REVIEW REQUIRED |

defaults 与 heavy 的回填、类型转换和业务切换仍需人工协调；工作台禁用不完整计划的应用按钮，原始/待审 SQL 没有被静默删除。

## 体积与延迟

单位 KB = 1,000 bytes；release 产物。15 次预热、100 次采样，耗时包含分析与 JSON 序列化，不含数据库执行、启动或 IO。

| 后端 | 原始 KB | gzip KB |
|---|---:|---:|
| js | 357.88 | 49.19 |
| wasm-gc | 92.79 | 40.70 |

| 后端 | DDL 行数 | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.282 | 0.931 | 1.846 |
| wasm-gc | 10 | 0.398 | 0.649 | 0.901 |
| js | 100 | 2.388 | 3.906 | 4.726 |
| wasm-gc | 100 | 4.665 | 6.137 | 6.971 |
| js | 500 | 13.788 | 15.852 | 16.316 |
| wasm-gc | 500 | 24.520 | 31.439 | 35.250 |

单文件离线工作台：698.35 KB，包含两个编译核心及许可证。环境：v24.14.1 / darwin arm64 / Apple M5 Pro。未安装 squawk，没有其本机体积或耗时数字。

## 离线浏览器与视觉自审

Chromium 159.0.8154.6，offline=true：**0 external requests / 0 console errors / 0 pageerrors**。

- 1440×900 浅/深主题；1280×800 队列、Diff、Catalog、实证与英文视图；768×1024 平板单列布局（溢出/布局重叠检查）；390×844 与 320×568 移动端；另覆盖 2s 超时、真实诊断卡片和 heavy 人工审核视图。
- JS/Wasm 真切换、滑块、源行定位、六预设与人工门禁、SAFE 重验、全视图移动端无横向溢出。
- 平板中英文 9 个布局状态、1430 对可见兄弟元素边界检查：检测到的重叠 0，最大水平溢出 0 px；详见 BROWSER.json。
- 首屏矩阵底边不越过面板和视口；初版真实截图发现的越界与移动 SVG 小字均已修复并加入断言。
- 浏览器 SHA-256：`ec13bb2f9122cad2a10cd17cd529a960517458fc250ba381ce06f71a28c37f7c`，两端一致。100 组 × 20 次分析，展示每组单次均值的 P50/P95，避免计时精度导致的假 0。
- 最新截图的实际读取审查：截图已生成；当前回执尚未匹配新的逐图审查记录。

## 交付与复跑

- 核心包：src/；CLI：bin/pg-lockcheck.mjs。
- 离线单文件：dist/pg-lockcheck-workbench-offline.html；静态站点：web/dist/。
- 产物校验：dist/SHA256SUMS。阶段验证见 [STAGE-GATES.md](STAGE-GATES.md)，提交历史通过 `git log --oneline` 查看。
- 本机复跑：`source scripts/env.sh && npm run verify`（bash）；安装与跨机步骤见 README。

## 验证范围

尚未执行真实 PG11–18 集群集成测试或独立人类可用性验收。解析器覆盖迁移 DDL 子集，静态 SAFE 不保证数据约束或应用兼容性。详见 docs/SOURCES_AND_LIMITS.md。
