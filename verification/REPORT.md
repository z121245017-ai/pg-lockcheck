# pg-lockcheck v0.2.0 本地验收

2026-12-15T18:39:29.124Z · v24.14.1 · darwin arm64 · Apple M5 Pro

**自动验证通过。** 本轮在全新、仅 Unix socket 的临时集群上核对了迁移实际结果。不同发送方式可能改变结论。请结合数据、依赖和回滚要求审阅。

[产物 SHA-256](../dist/SHA256SUMS) · [完整日志](FULL-VERIFY.log) · [验证入口](../docs/EXECUTION.md)

## 构建和回归

| 检查 | 实测 |
| --- | --- |
| [MoonBit](MOON-GATE.log) | 格式、零警告检查、默认 / JS / Wasm-GC 分别通过 242 / 242 / 242 项 |
| [原始标签](PARITY.md) | 42/42。未运行外部 Squawk |
| [v0.2 执行用例](EXECUTION.json) | 128/128，分别断言两个后端的实际产物 |
| [CLI](CLI.json) | 18 项回归，另有 58 项运行器及退出码测试 |
| [随机对拍](FUZZER.json) | 1000/1000 个固定种子，5000 次 API 比较，42/42 条语料，0 panic，0 超时 |
| [生产依赖审计](NPM-AUDIT.json) | npm audit --omit=dev 记录 0 项 |
| [公开文件](PUBLIC-HYGIENE.json) | 153 个文件，0 命中，20 项回归对照 |
| [拟公开的 Git 提交身份](../README.md#公开前核对) | 合成身份回归通过。实际范围未核。需按每个目标分支的公开基线与候选提交单独检查。 |

[工具链](TOOLCHAIN.txt) · [源码统计](SOURCE-STATS.json) · 核心 MoonBit 5191 行，测试 2358 行，242 个测试块。手写产品源码按字节计算 MoonBit 占 61.08%，含 Web 和 CLI，排除测试、文档及生成物。

源码指纹 `0cf1174deeaf15efb5dedf6395f2ee907093645a3e43ab0bbb6cd006a32673b5`。

## PostgreSQL 与迁移器

postgres (PostgreSQL) 18.7 (Homebrew)，golang-migrate v4.19.0。基础组 32 次实际迁移，含 10 次预期失败。每行的原句和预览都在独立库执行，拒绝应用的预览只用于反向验证。CLI 列显示状态和退出码，实跑列显示迁移器退出码、实际采集的 SQLSTATE、版本状态和对象核验。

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

### 操作意图和失败条件

另有 19 组原文、旧版 41cdd1173c 和本轮输出的实库对照，共 57 次迁移。每次装入相同的前置数据。共 3 组允许改写，其余逐字保留并拦截自动应用。表中“匹配”要求退出码、版本、dirty、SQLSTATE 和采集的对象、数据状态全部一致。原样保留也要在新库执行验证。旧版有 14 组和原文不同。相同错误码下仍可能存在无效索引，两边都成功也可能漏掉验证或没有重建排斥索引。

| 用例 | 原文 | 旧版 | 本轮 | 原文与旧版匹配 | 原文与本轮匹配 | 本轮诊断 / CLI 退出码 |
| --- | --- | --- | --- | --- | --- | --- |
| reuse | 成功 clean | 成功 clean | 成功 clean | 否 | 是 | PG003 / 0 · 可改写 |
| reuse-short | 23514 dirty | 成功 clean | 23514 dirty | 否 | 是 | PG003 / 0 · 可改写 |
| missing-check | 42704 dirty | 成功 clean | 42704 dirty | 否 | 是 | EX015 / 1 · 原文 |
| reuse-fk | 23503 dirty | 成功 clean | 23503 dirty | 否 | 是 | PG003 / 0 · 可改写 |
| finalize | 55000 dirty | 成功 clean | 55000 dirty | 否 | 是 | EX011 / 1 · 原文 |
| pending-finalize | 成功 clean | 55000 dirty | 成功 clean | 否 | 是 | EX011 / 1 · 原文 |
| default | 成功 clean | 55000 dirty | 成功 clean | 否 | 是 | EX012 / 1 · 原文 |
| default-concurrent | 55000 dirty | 55000 dirty | 55000 dirty | 是 | 是 | EX012 / 1 · 原文 |
| existing-default | 成功 clean | 55000 dirty | 成功 clean | 否 | 是 | EX013 / 1 · 原文 |
| partitioned-reindex | 25001 dirty | 25001 dirty | 25001 dirty | 是 | 是 | PG005 / 1 · 原文 |
| partitioned-index | 25001 dirty | 25001 dirty | 25001 dirty | 是 | 是 | PG005 / 1 · 原文 |
| partitioned-pk | 25001 dirty | 25001 dirty | 25001 dirty | 是 | 是 | PG005 / 1 · 原文 |
| drop-partitioned | 成功 clean | 0A000 dirty | 成功 clean | 否 | 是 | PG004 / 1 · 原文 |
| drop-malformed | 42601 dirty | 成功 clean | 42601 dirty | 否 | 是 | COVERAGE / 1 · 原文 |
| exclusion-index | 成功 clean | 0A000 dirty | 成功 clean | 否 | 是 | PG018 / 1 · 原文 |
| exclusion-table | 成功 clean | 成功 clean | 成功 clean | 否 | 是 | PG018 / 1 · 原文 |
| duplicate-key | 23505 dirty | 23505 dirty | 23505 dirty | 否 | 是 | PG003 / 1 · 原文 |
| expression-error | 22P02 dirty | 22P02 dirty | 22P02 dirty | 否 | 是 | PG003 / 1 · 原文 |
| quoted | 42601 dirty | 42601 dirty | 42601 dirty | 是 | 是 | EX007 / 1 · 原文 |

[对照输入](../harness/intent-cases.mjs) · [实测断言](../harness/intent-postgres.mjs) · [详细结果](POSTGRES.json) 中的 intent.cases。可检查约束定义和验证位、索引有效与就绪位、父子表可见行、分区挂载和待分离状态。pending-finalize 实际超时中断并发分离，观测收尾锁后回滚并检查待处理标志，再交给迁移器。排斥索引以物理文件号是否改变核实重建。这里的匹配仅限指定版本、数据和观测项，未证明任意 SQL 等价。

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

Chrome / Chromium 158.0.8127.108。实际载入单文件 958.0 KB，0 次外部请求，0 次控制台错误，0 次页面异常。另测 1280、768、320 宽度，含中英文、深浅主题、触屏模拟、行定位、编辑失效、文件导入、应用和撤销。平板 9 个布局状态，0 处检测到的重叠。

| 同一离线文件 | 桌面 | 手机视口 |
| --- | --- | --- |
| 整批 | [1440](screenshots/1440-batch.png) | [390](screenshots/390-batch.png) |
| 逐句 | [1440](screenshots/1440-statement.png) | [390](screenshots/390-statement.png) |
| 待确认 | [1440](screenshots/1440-conditional.png) | [390](screenshots/390-conditional.png) |
| 保留原句 | [1440](screenshots/1440-retained.png) | [390](screenshots/390-retained.png) |
| 同名约束重建 | [1440](screenshots/1440-reuse.png) | [390](screenshots/390-reuse.png) |
| 分离收尾 | [1440](screenshots/1440-finalize.png) | [390](screenshots/390-finalize.png) |
| 引号内分号 | [1440](screenshots/1440-quoted.png) | [390](screenshots/390-quoted.png) |

[浏览器回执](BROWSER.json) · [匹配本轮截图的视觉自审](VISUAL_REVIEW.md)。浏览器执行检查对拍 SHA-256 为 `5626470fdfc5b8885e6d479503e6ee5f62cf1653ec78a9567797e0baca30e7a8`，两端相同。单端计时取 100 组，每组 20 次的均值。

## 构建体积与实测耗时

[完整基准](BENCHMARK.md) 记录 15 次预热、100 次采样的分析和序列化耗时。单位为十进制 KB 和毫秒。未计入数据库执行时间。

| 后端 | 原始 KB | gzip KB |
| --- | --- | --- |
| js | 491.69 | 73.50 |
| wasm-gc | 134.75 | 58.09 |

| 后端 | DDL 行数 | P50 | P95 | P99 |
| --- | --- | --- | --- | --- |
| js | 10 | 0.136 | 0.246 | 0.285 |
| wasm-gc | 10 | 0.206 | 0.248 | 0.254 |
| js | 100 | 1.232 | 1.853 | 2.062 |
| wasm-gc | 100 | 2.263 | 3.144 | 3.386 |
| js | 500 | 7.622 | 9.129 | 9.387 |
| wasm-gc | 500 | 12.700 | 13.633 | 14.106 |

## 边界

仅覆盖受支持的 DDL 和列出的测试条件。未在 PG 11–17 上集成执行，未验证其他驱动、真实负载、Safari、Firefox、物理手机或独立人类可用性。自动测试和静态判断无法证明生产迁移成功。详见 [依据与限制](../docs/SOURCES_AND_LIMITS.md)。
