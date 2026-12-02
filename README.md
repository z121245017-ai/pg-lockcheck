# pg-lockcheck

**在上线之前，看见 PostgreSQL 迁移的锁代价。**

纯 MoonBit 的迁移静态分析器：顺序解析 DDL、推演事务 Catalog、解释 8×8 锁冲突、展示等待队列，并生成可重新分析的 Expand–Contract 计划。Node CLI 与离线工作台直接调用同一份源码编译出的 JS ESM / Wasm-GC，不在 JavaScript 中维护第二套规则。

[English](README.en.md) · [实测验收](verification/REPORT.md) · [抓虫记录](docs/HARNESS_BUG_LOG.md) · [依据与限制](docs/SOURCES_AND_LIMITS.md)

![Blueprint Paper 工作台](verification/screenshots/1440-light.png)

## 立即体验

直接双击 [`dist/pg-lockcheck-workbench-offline.html`](dist/pg-lockcheck-workbench-offline.html)。无需安装、登录、数据库、CDN 或网络；JS、Wasm、样式、预设、许可证与实测数据均内嵌。也可把 `web/dist/` 作为静态站点目录部署；本项目没有执行发布。

建议演示顺序：锁队列雪崩 → 勾选“模拟强制 2s 超时” → 安全改写并重验 → 新表事务豁免 / Virtual Catalog → 浏览器双后端 SHA-256 对拍。改写中的人工门禁始终可见。

```bash
node bin/pg-lockcheck.mjs check migration.sql --pg 17 --format text
node bin/pg-lockcheck.mjs check migration.sql --pg 18 --engine wasm-gc --format json
node bin/pg-lockcheck.mjs check migration.sql --pg 17 --format sarif
node bin/pg-lockcheck.mjs check migration.sql --pg 17 --rewrite --format json
```

退出码：`0` = 无阻断/未知项（可含 Warning）；`1` = Critical、未知覆盖或未完成改写；`2` = 参数/文件错误。CLI 从不执行 SQL。`--rewrite` 的 JSON 包含 `sql`、`deferred_sql`、`manual_steps`、`atomicity_changed` 与重新分析结果。

## 一份核心，三个交付入口

```mermaid
flowchart LR
 SQL[迁移 SQL] --> Lexer[lexer / UTF-16 Span]
 Lexer --> Parser[parser / ADT]
 Parser --> Catalog[catalog / 事务与保存点]
 Parser --> Locks[locks / 官方冲突矩阵]
 Catalog --> Rules[rules / PG001–PG020]
 Locks --> Rules
 Rules --> Rewriter[rewriter / 阶段与人工门禁]
 Rules --> API[api / 确定性 JSON]
 Rewriter --> API
 API --> JS[MoonBit JS ESM]
 API --> Wasm[MoonBit Wasm-GC]
 JS --> CLI[Node CLI]
 Wasm --> CLI
 JS --> Web[离线交互工作台]
 Wasm --> Web
 JS --> Harness[原生测试 / Fuzzer / 对拍]
 Wasm --> Harness
```

| 包 | 职责与可审查证据 |
|---|---|
| `src/lexer` | 嵌套注释、E 字符串、Dollar quotes、大小写敏感标识符、UTF-16 精确位置、错误恢复 |
| `src/parser` | `Stmt`、`AlterAction`、`ConstraintKind`、`ColumnType`、`ExprKind`；多子句 ALTER；有类型的 ParseError |
| `src/catalog` | 会话/LOCAL 超时、保存点快照、回滚、跨语句类型与索引证据、验证约束和事务持锁 |
| `src/locks` | 官方 64 格冲突、每条 DDL 的请求锁、参数化等待队列 |
| `src/rules` | 20 条版本感知规则、中英诊断、快照与覆盖状态 |
| `src/rewriter` | 约束拆分、并发索引、PG12+ 非空证明、PG18 原生非空；无法证明的业务步骤保留待审 |
| `src/api` | 三个公共 API 与额外队列投影 API，四个函数均由 MoonBit 导出 |

公开 API：`analyze_migration_json(sql, pg_version, long_query_sec)`、`rewrite_migration_json(sql, pg_version)`、`lock_matrix_json()`。额外 `queue_projection_json(sql, pg, seconds, override_ms)` 为工作台的超时模拟提供同源计算。导出 JSON 不包含时钟、随机值或宿主路径；输出键序由 MoonBit 显式构造。

## 规则概览

| ID | 发现的风险 | 关键边界 |
|---|---|---|
| PG001 / PG002 | 缺少锁等待 / 执行超时 | 0 表示禁用；LOCAL 在事务结束失效 |
| PG003 / PG004 / PG005 | 普通建删索引 / 事务内并发操作 | 新表豁免不能豁免非法并发事务语法 |
| PG006 / PG007 | 易失默认值重写 / 新非空列 | `now()` 为 STABLE；未知函数保守处理；NULL 不是非空证明 |
| PG008 / PG009 | 非空扫描 / 类型重写 | PG12 已验证证明；PG18 原生约束；已知标量拓宽降为 Info，锁仍存在 |
| PG010 / PG011 / PG012 | FK/CHECK 即时验证 / 同事务验证陷阱 | 保留先前重锁直到事务或相应保存点回滚 |
| PG013 / PG014 | 缺少已知外键索引 / 直接 UNIQUE | 只接受可用的非局部前导列索引，追踪删除与约束所有权 |
| PG015 / PG016 | 破坏性删除 / 重命名 | 需要应用 Contract 协调，不能由 lint 自动保证 |
| PG017 / PG018 | 分区分离 / 重型维护 | PG14 并发分离、PG12 并发重建；维护需单独审查 |
| PG019 / PG020 | DDL 混回填 / 多表锁顺序 | DML 在前也能识别；只报告死锁可能性 |

同事务新建表的后续锁风险可豁免，但已有父表、事务内并发语法等独立问题不会因此消失。`IF NOT EXISTS` 无法证明一定新建，不授予豁免。Share 与 ShareUpdateExclusive 不是全序，因此保留所有持有模式。

## 与 Squawk 的关系

| 维度 | pg-lockcheck | Squawk 公开文档口径 |
|---|---|---|
| 主要实现 | 纯 MoonBit，JS/Wasm 双编译 | 成熟 PostgreSQL migration linter；以其官方规则说明为准 |
| 规则范围 | 20 条，本项目明确的迁移子集 | 更广的规则集合，未声称本项目全面替代 |
| 本项目增强 | 逐语句事务证据、同事务新表证明、保存点回滚、锁队列示意、可重验阶段计划 | 不推断其未测行为或声称功能独占 |
| 对标结果 | 40 条带标签语料，双后端验证 | 本机未安装，未做二进制对跑 |
| 体积/性能 | 自动生成的实测报告 | 无本机数字，不制造相对速度或体积优势 |

[官方规则来源](https://squawkhq.com/docs/rules)。准确率报告见 [`verification/PARITY.md`](verification/PARITY.md)，测量方法见 [`verification/BENCHMARK.md`](verification/BENCHMARK.md)。

## 开发与验证

验证环境为 macOS arm64、Node 24、MoonBit 1.0 RC1。所有开发工具可装在本项目 `.tools/`；不修改全局 shell、Keychain 或其他项目。

```bash
# 新克隆时，按官方安装脚本安装到本项目（会先验证脚本结构）
bash scripts/install-moon.sh
# bash 中加载本项目工具链
source scripts/env.sh
npm ci
PLAYWRIGHT_BROWSERS_PATH="$PWD/.tools/browsers" npx playwright install chromium
npm run verify
```

`npm run verify` 包括：零警告格式/编译检查、默认及 JS/Wasm 原生测试、发布构建、40 条标注语料、CLI、六预设重分析、1,000-seed 三 API 对拍、100 样本延迟基准、离线浏览器 E2E、生产依赖审计、报告与 SHA-256。测试与原始凭据存于 `verification/`。首次安装/审计需要网络；离线工作台运行不需要网络。

抓虫证据包括：PG18 原生非空语法、带引号的未知函数、NULL 强转、数组拓宽误判、同命令删除 CHECK 证明、非强制 CHECK、索引依赖失效、内联约束吞词、非法分隔符与 DROP INDEX 改写语义。最终对抗审查先留下 13 项真实失败，再修复并复跑；没有把未发现问题的随机 Fuzzer 宣称为抓到 1,000 个 Bug。

## CI 接入

构建产物已在 `dist/core/`，Node CLI 不需要 npm 运行时依赖。

GitHub Actions 的作业片段（版本参照 [checkout 官方用法](https://github.com/actions/checkout) 与 [setup-node 官方用法](https://github.com/actions/setup-node)，2026-12-03 核对）：

```yaml
steps:
  - uses: actions/checkout@v7
  - uses: actions/setup-node@v7
    with:
      node-version: 24
      package-manager-cache: false
  - run: node bin/pg-lockcheck.mjs check migrations/next.sql --pg 17 --format sarif > migration.sarif
```

GitLab CI：

```yaml
migration-check:
  image: node:24
  script:
    - node bin/pg-lockcheck.mjs check migrations/next.sql --pg 17 --engine wasm-gc --format json > migration-report.json
  artifacts:
    when: always
    paths: [migration-report.json]
```

这些只是本地可复制的接入片段，没有建立远端 CI、上传结果或写入任何服务。

## 评审叙事与 AI 协作

按 brief 的四维叙事组织：①真实需求——迁移可在等待锁时扩散影响；②MoonBit 工程——ADT、结构化错误、事务快照、同源双目标；③开发验证——阶段提交、真实失败日志、原生测试与双后端对拍；④产品交付——双语/双主题离线工作台、CLI、证据与许可证。未核实官网存在固定 4×25 量化表，不声称满分或获奖资格。

本项目由 Codex 辅助独立编写、执行测试、对照官方文档及读取截图。没有伪造独立人类审查。**人工闭环仍需参赛者完成**：理解核心实现，复核真实 PostgreSQL 数据与应用迁移意图，审核许可证与参赛要求，再决定公开发布/报名。所有实际费用操作仅为免费工具下载和本地计算；外部采购支出 `$0.00`，没有核算或承诺平台自身推理账单。

当前交付是可运行候选版：不是完整 PostgreSQL parser，也没有真实 PG 集群集成回放。六预设中四个可完整自动重验；易失默认值和重型综合脚本保留业务回填/类型切换待审步骤，不能宣称已自动零停机。详细边界见 [SOURCES_AND_LIMITS](docs/SOURCES_AND_LIMITS.md)。

Apache-2.0 · [第三方声明](THIRD_PARTY_NOTICES.md)。**尚未 push 至 GitHub，尚未填飞书报名表，尚未入群，尚未发布站点或包。**
