# pg-lockcheck v0.2.0 本地验收

2026-12-15T18:01:18.607Z · v24.14.1 · darwin arm64 · Apple M5 Pro

**自动验证通过。** 本轮在全新、仅 Unix socket 的临时集群上核对了迁移实际结果。不同发送方式可能改变结论。请结合数据、依赖和回滚要求审阅。

[产物 SHA-256](../dist/SHA256SUMS) · [完整日志](FULL-VERIFY.log) · [验证入口](../docs/EXECUTION.md)

## 构建和回归

| 检查 | 实测 |
| --- | --- |
| [MoonBit](MOON-GATE.log) | 格式、零警告检查、默认 / JS / Wasm-GC 分别通过 233 / 233 / 233 项 |
| [原始标签](PARITY.md) | 42/42。未运行外部 Squawk |
| [v0.2 执行用例](EXECUTION.json) | 109/109，分别断言两个后端的实际产物 |
| [CLI](CLI.json) | 18 项回归，另有 24 项运行器及退出码测试 |
| [随机对拍](FUZZER.json) | 1000/1000 个固定种子，5000 次 API 比较，42/42 条语料，0 panic，0 超时 |
| [生产依赖审计](NPM-AUDIT.json) | npm audit --omit=dev 记录 0 项 |
| [公开文件](PUBLIC-HYGIENE.json) | 140 个文件，0 命中，20 项回归对照 |

[工具链](TOOLCHAIN.txt) · [源码统计](SOURCE-STATS.json) · 核心 MoonBit 4800 行，测试 2121 行，233 个测试块。手写产品源码按字节计算 MoonBit 占 58.68%，含 Web 和 CLI，排除测试、文档及生成物。

源码指纹 `67dc284a5aa1cd3dc37472622ba379463c23e96a0a0e9550e285f879de7f072b`。

## PostgreSQL 与迁移器

postgres (PostgreSQL) 18.7 (Homebrew)，golang-migrate v4.19.0。共 32 次实际迁移，含 10 次预期失败。每行的原句和预览都在独立库执行，拒绝应用的预览只用于反向验证。CLI 列显示状态和退出码，实跑列显示迁移器退出码、实际采集的 SQLSTATE、版本状态和对象核验。

| 版本 | 用例 | 运行器 | CLI 改写判断 | 原句实跑 | 预览实跑 |
| --- | --- | --- | --- | --- | --- |
| baseline | index | migrate | SAFE / 0 | 0 clean idx_u ✓ | 1 25001 dirty |
| baseline | index | migrate-multi | SAFE / 0 | 0 clean idx_u ✓ | 1 42601 dirty |
| baseline | fk | migrate | SAFE / 0 | 0 clean FK ✓ | 1 25001 dirty |
| baseline | fk | migrate-multi | SAFE / 0 | 0 clean FK ✓ | 1 42601 dirty |
| candidate | index | migrate | CAUTION / 0 | 0 clean idx_u ✓ | 0 clean idx_u ✓ |
| candidate | index | migrate-multi | CAUTION / 0 | 0 clean idx_u ✓ | 0 clean idx_u ✓ |
| candidate | fk | migrate | EXECUTION CONFLICT / 1 | 0 clean FK ✓ | 1 25001 dirty |
| candidate | fk | migrate-multi | REVIEW REQUIRED / 1 | 0 clean FK ✓ | 0 clean pglock_100_fk ✓ FK ✓ |
| candidate | ordinary | migrate | EXECUTION CONFLICT / 1 | 0 clean idx_u ✓ | 1 25001 dirty |
| candidate | ordinary | migrate-multi | SAFE / 0 | 0 clean idx_u ✓ | 0 clean idx_u ✓ |
| candidate | prefix | migrate | EXECUTION CONFLICT / 1 | 1 25001 dirty | 1 25001 dirty |
| candidate | prefix | migrate-multi | SAFE / 0 | 0 clean idx_u ✓ | 0 clean idx_u ✓ |
| candidate | quoted | migrate | CAUTION / 0 | 0 clean idx;u ✓ | 0 clean idx;u ✓ |
| candidate | quoted | migrate-multi | REVIEW REQUIRED / 1 | 1 42601 dirty | 1 42601 dirty |
| candidate | simple | migrate | SAFE / 0 | 0 clean column ✓ | 0 clean column ✓ |
| candidate | simple | migrate-multi | SAFE / 0 | 0 clean column ✓ | 0 clean column ✓ |

[实跑凭据](POSTGRES.json) 含完整输入、实际生成物、产物哈希、错误、索引状态、外键与版本核验，以及 25 组直接命令和 5 组同连接观测。SET LOCAL 在同批或显式事务内可见，结束后恢复。添加外键和验证同事务时仍持有 ShareRowExclusiveLock，分开提交后验证阶段没有这把锁。临时实例已停止并核验清理。

## 逐句自动提交下的预设

| 预设 | 原始 Critical | 预览 Critical | 整体判断 | 允许替换 |
| --- | --- | --- | --- | --- |
| index | 2 | 0 | SAFE | 是 |
| standalone | 0 | 0 | CAUTION | 否 |
| foreign | 2 | 0 | REVIEW REQUIRED | 否 |
| defaults | 4 | 0 | REVIEW REQUIRED | 否 |
| cascade | 1 | 0 | SAFE | 是 |
| concurrent | 1 | 0 | EXECUTION CONFLICT | 否 |
| validate | 1 | 0 | REVIEW REQUIRED | 否 |
| newtable | 0 | 0 | SAFE | 否 |
| heavy | 8 | 0 | REVIEW REQUIRED | 否 |

Critical 保留兼容计数，包含 PG005。锁风险和发送兼容性在 JSON 中另列。未改变 SQL、存在冲突、拆分事务、缺失覆盖或有人工步骤时均不能一键替换。

## 离线工作台

Chrome / Chromium 158.0.8127.108。实际载入单文件 886.4 KB，0 次外部请求，0 次控制台错误，0 次页面异常。另测 1280、768、320 宽度，含中英文、深浅主题、触屏模拟、行定位、编辑失效、文件导入、应用和撤销。平板 9 个布局状态，0 处检测到的重叠。

| 同一离线文件 | 桌面 | 手机视口 |
| --- | --- | --- |
| 整批 | [1440](screenshots/1440-batch.png) | [390](screenshots/390-batch.png) |
| 逐句 | [1440](screenshots/1440-statement.png) | [390](screenshots/390-statement.png) |
| 待确认 | [1440](screenshots/1440-conditional.png) | [390](screenshots/390-conditional.png) |
| 保留原句 | [1440](screenshots/1440-retained.png) | [390](screenshots/390-retained.png) |

[浏览器回执](BROWSER.json) · [匹配本轮截图的视觉自审](VISUAL_REVIEW.md)。浏览器执行检查对拍 SHA-256 为 `5626470fdfc5b8885e6d479503e6ee5f62cf1653ec78a9567797e0baca30e7a8`，两端相同。单端计时取 100 组，每组 20 次的均值。

## 构建体积与实测耗时

[完整基准](BENCHMARK.md) 记录 15 次预热、100 次采样的分析和序列化耗时。单位为十进制 KB 和毫秒。未计入数据库执行时间。

| 后端 | 原始 KB | gzip KB |
| --- | --- | --- |
| js | 451.34 | 66.69 |
| wasm-gc | 122.35 | 53.48 |

| 后端 | DDL 行数 | P50 | P95 | P99 |
| --- | --- | --- | --- | --- |
| js | 10 | 0.149 | 0.288 | 0.372 |
| wasm-gc | 10 | 0.210 | 0.253 | 0.268 |
| js | 100 | 1.189 | 1.391 | 1.433 |
| wasm-gc | 100 | 2.192 | 2.507 | 2.822 |
| js | 500 | 7.446 | 9.141 | 9.603 |
| wasm-gc | 500 | 13.784 | 18.469 | 20.862 |

## 边界

仅覆盖受支持的 DDL 和列出的测试条件。未在 PG 11–17 上集成执行，未验证其他驱动、真实负载、Safari、Firefox、物理手机或独立人类可用性。自动测试和静态判断无法证明生产迁移成功。详见 [依据与限制](../docs/SOURCES_AND_LIMITS.md)。
