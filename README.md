# pg-lockcheck

**这份 SQL 用现在的迁移器执行，会发生什么？**

pg-lockcheck v0.2 在本地比较原句与改写，标明每次发送的边界、事务冲突、持锁风险和还需人工确认的步骤。MoonBit 核心编译为 JS ESM 和 Wasm-GC，供离线工作台和 Node CLI 共用。

[English](README.en.md) · [实测验收](verification/REPORT.md) · [抓虫记录](docs/HARNESS_BUG_LOG.md) · [依据与限制](docs/SOURCES_AND_LIMITS.md)

![执行检查工作台](verification/screenshots/1440-light.png)

## 立即体验

直接双击 [`dist/pg-lockcheck-workbench-offline.html`](dist/pg-lockcheck-workbench-offline.html)。无需安装、登录、数据库、CDN 或网络；JS、Wasm、样式、预设、许可证与实测数据均内嵌。`web/dist/` 包含相同的静态页面。请用 [SHA-256 清单](dist/SHA256SUMS) 区分同版本的不同构建。

打开“用户邮箱索引”，先看默认整批模式下为什么第 5 行失败，再点“对比按分号切分”。这两项对应同一驱动的两种配置。引号中的分号也会被切开，SQL 感知的逐句发送需另行选择。切换到“单条并发索引”可看到为什么保留原句更合适。选择本地文件后需确认实际执行方式。应用改写只更新编辑器，可以撤销。锁队列、结构诊断、虚拟 Catalog 和后端对照仍可从右侧标签进入。

[运行器选择、案例与实库复验](docs/EXECUTION.md) · [桌面逐句](verification/screenshots/1440-statement.png) · [手机整批](verification/screenshots/390-batch.png) · [双配置迁移实测](verification/POSTGRES.json)

```bash
node bin/pg-lockcheck.mjs check migration.sql --pg 17 --format text
node bin/pg-lockcheck.mjs check migration.sql --pg 18 --engine wasm-gc --format json
node bin/pg-lockcheck.mjs check migration.sql --pg 17 --format sarif
node bin/pg-lockcheck.mjs check migration.sql --pg 18 --runner migrate --rewrite --format json
node bin/pg-lockcheck.mjs check migration.sql --pg 18 --runner statement --rewrite
```

运行器可选 `statement`、`batch`、`transaction`、`migrate` 和 `migrate-multi`。省略时为 `unknown`。依赖执行方式的结果会要求确认。退出码 0 允许 Warning，1 表示阻断、条件不明、未知覆盖或待审步骤，2 表示参数或文件错误。CLI 不执行 SQL。JSON 中 `original` 与 `analysis` 分别描述原句和预览，自动替换前必须检查顶层 `can_apply`。文本模式对未通过的改写只输出到 stderr。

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
| `src/api` | 原有四个导出与三个运行器感知接口，均由 MoonBit 导出 |

新增 `execution_check_json(sql, pg, seconds, runner)`、`analyze_runner_json(sql, pg, seconds, runner)`、`queue_runner_json(sql, pg, seconds, override_ms, runner)`。保留 `analyze_migration_json(sql, pg_version, long_query_sec)`、`rewrite_migration_json(sql, pg_version)`、`lock_matrix_json()`。额外 `queue_projection_json(sql, pg, seconds, override_ms)` 为工作台的超时模拟提供同源计算。导出 JSON 不包含时钟、随机值或宿主路径；输出键序由 MoonBit 显式构造。

## 如何判断能否采纳改写

自动替换只允许补充超时前缀，以及在符合条件的普通列索引中插入 `CONCURRENTLY`。去掉这两类新增内容必须能还原完整输入。脚本中每次显式校验都会保留，哪怕同名约束刚被删除并重建。静态检查通过后，数据不符合约束仍应按原意失败。建议用真实结构和具有代表性的数据复验。

分区分离、普通索引删除和重建、唯一或表达式索引等情况保留原文供复核。分步约束改造只提供待审预览。参见[改写边界](docs/EXECUTION.md#采纳改写之前)与[真实失败对照](verification/REPORT.md#操作意图和失败条件)。

## 规则概览

| ID | 发现的风险 | 关键边界 |
|---|---|---|
| PG001 / PG002 | 缺少锁等待 / 执行超时 | 0 表示禁用。新表上的列内和表级外键仍需检查存量父表的等待风险 |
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

| 维度 | pg-lockcheck | Squawk 2.75.0 |
|---|---|---|
| 主要实现 | 纯 MoonBit，JS/Wasm 双编译 | 成熟 PostgreSQL migration linter；以其官方规则说明为准 |
| 规则范围 | 20 条，本项目明确的迁移子集 | 更广的规则集合，未声称本项目全面替代 |
| 本项目增强 | 逐语句事务证据、同事务新表证明、保存点回滚、锁队列示意、可重验阶段计划 | 不推断其未测行为或声称功能独占 |
| 对标结果 | 原始 42 条与单列的 20 条事务检查，双后端验证 | 逐条运行官方 CLI，保留目标规则和其他告警 |
| 体积/性能 | 自动生成的实测报告 | 无本机数字，不制造相对速度或体积优势 |

[官方规则来源](https://squawkhq.com/docs/rules)。逐项对照及终端复现命令见 [`verification/PARITY.md`](verification/PARITY.md)，测量方法见 [`verification/BENCHMARK.md`](verification/BENCHMARK.md)。

## 开发与验证

验证环境为 macOS arm64、Node 24、MoonBit 1.0 RC2。所有开发工具可装在本项目 `.tools/`；不修改全局 shell、Keychain 或其他项目。

```bash
# 新克隆时，按官方安装脚本安装到本项目（会先验证脚本结构）
bash scripts/install-moon.sh
# bash 中加载本项目工具链
source scripts/env.sh
npm ci
PLAYWRIGHT_BROWSERS_PATH="$PWD/.tools/browsers" npx playwright install chromium
npm run verify
```

`npm run verify` 包括：零警告格式/编译检查、默认及 JS/Wasm 原生测试、发布构建、42 条原始标签、新增执行用例、CLI、九个预设重分析、1,000-seed 五 API 对拍、100 样本延迟基准、离线浏览器 E2E、生产依赖审计、报告与 SHA-256。测试与原始凭据存于 `verification/`。验证日志自动将仓库/主目录路径替换为 `<repo>` / `~`，并检查公开文件中的私有标记。首次安装/审计需要网络；离线工作台运行不需要网络。

[项目工作流](.github/workflows/verify.yml) 使用单提交浅克隆。先对已提交产物运行 `npm run test:postgres`，再用 `PG_LOCKCHECK_POSTGRES=1 npm run verify` 从源码构建并复验。两条命令都只需当前文件和[实库工具链](docs/EXECUTION.md#复现实验)。仅在显式指定可信的本地 `PG_LOCKCHECK_BASELINE_REF` 时尝试历史对照。设置 `SQUAWK_BIN` 后还会重跑外部 CLI，未设置时报告会标明引用的记录。

抓虫证据包括：PG18 原生非空语法、带引号的未知函数、NULL 强转、数组拓宽误判、同命令删除 CHECK 证明、非强制 CHECK、索引依赖失效、内联约束吞词、非法分隔符与 DROP INDEX 改写语义。最终对抗审查先留下 13 项真实失败，再修复并复跑；没有把未发现问题的随机 Fuzzer 宣称为抓到 1,000 个 Bug。

隐私检查使用通用用户目录/私钥头规则及运行时路径校验。可选设置 `PG_LOCKCHECK_EXTRA_DENYLIST_FILE` 指向仓库外 UTF-8 词表（每行一项，支持 `#` 注释）；词表不会写入报告或构建产物。

## 公开前核对

`npm run test:public` 检查当前工作区的文件并运行合成身份回归。文件检查通过时，拟公开的提交身份仍标为 **未核**。可用 `node --test harness/public-commits.test.mjs` 单独重放虚构身份的正反例。

发布者应在真正拟公开的仓库中，对每个目标分支分别固定两个完整提交 ID。BASE 是该分支已公开的基线，TIP 是本次候选。使用同一个可信检查脚本，当前目录决定被检查的仓库。若候选没有脚本，例如静态页面分支，可用脚本的绝对路径。

```sh
PG_LOCKCHECK_PUBLIC_IDENTITIES_FILE="$POLICY" node harness/public-commits.mjs --range "$BASE..$TIP"
```

- POLICY 是仓库外的 UTF-8 JSON 文件，只列经确认可公开的姓名和邮箱组合。格式示例为 `[{"name":"Example Maintainer","email":"demo@example.invalid"}]`。已有外部禁用词表同时生效。本机 .local 邮箱会被拦截。
- 只读遍历从 TIP 可达、从 BASE 不可达的全部提交，包含合并引入的提交。逐笔核对原始 Author 和 Committer，忽略显示映射和本地替换对象。仅在确实首次公开该段完整历史时使用 `--initial "$TIP"`，它会检查 TIP 的全部祖先。不要拿本地开发分支或最后一笔提交代替实际范围。
- 退出 0 表示指定范围通过。退出 1 表示身份不匹配，报告只列提交 ID 和问题字段。退出 2 表示未核，涵盖范围不明、空范围、非祖先基线、缺失对象、浅克隆、策略缺失或读取失败。两种非零状态都不能作为放行凭据。脚本不会抓取缺失对象、改写历史或保存身份信息。
- 该检查只覆盖两种 Git 身份。仍需核对实际交付文件、历史差异、提交说明及签名等其他公开内容。每次更换候选或基线都要重查。在含完整构建的候选目录用 `shasum -a 256 -c dist/SHA256SUMS` 校验产物，静态页面单独比对 index.html 的哈希。

## CI 接入

下方是将 CLI 用于其他项目迁移检查的示例。构建产物已在 `dist/core/`，Node CLI 不需要 npm 运行时依赖。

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

根据项目的迁移路径调整上述 CI 片段；CLI 仅分析 SQL，不执行数据库操作。

## 设计与适用范围

项目聚焦迁移锁风险：用 MoonBit 的 ADT、事务快照与同源双目标编译提供可追溯的分析结果，再通过 CLI 与离线工作台呈现证据。

自动化测试和截图检查仍需独立复核。执行前请核对实际 schema、数据约束和应用部署流程。

解析器覆盖迁移 DDL 子集。已在临时 PG 18.7 与 golang-migrate v4.19.0 两种配置上做集成回放，包含预期失败。实库测试单独启用，按[复验文档](docs/EXECUTION.md)设置 MIGRATE 后运行 `PG_LOCKCHECK_POSTGRES=1 npm run verify`。其他 PostgreSQL 版本、实际业务数据和 Squawk 全量对标未验证。详细边界见 [SOURCES_AND_LIMITS](docs/SOURCES_AND_LIMITS.md)。

Apache-2.0 · [第三方声明](THIRD_PARTY_NOTICES.md)。
