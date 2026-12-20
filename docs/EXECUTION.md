# 执行检查与实库复验

pg-lockcheck v0.2 · 离线工作台与 CLI 共用 MoonBit 源码。只有下文专门运行的实库测试会启动数据库。

## 从一个真实失败开始

```sql
CREATE INDEX CONCURRENTLY idx_u ON users(email);
```

在 golang-migrate v4.19.0 的 postgres 驱动中，默认把文件交给一次 Exec。上面只有一条命令。在 PG 18.7 的测试表上执行成功，索引有效。一次[历史实测](../verification/stages/legacy-baseline.json)中的早期版本 给原句加上超时后却判定为 SAFE。同批执行失败，版本 1 留下 dirty。开启 `x-multi-statement=true` 时，旧版注释中的分号又把下一段切成了以 stop 开头的非法 SQL。

v0.2 对这条迁移保留原文，单独报告缺少执行超时的 PG002。若必须加超时，在同一连接先设置，独立发送并发命令，完成后恢复设置。先核对连接复用、数据库级默认超时和表大小。30 秒可能不足以建完索引。

换成普通的 `CREATE INDEX idx_u ON users(email);`，会看到另一种权衡。原句与整批执行兼容，但会持有阻塞写入的 SHARE 锁。改写增加两条 SET 和并发建索引。默认整批模式下，改写后的第 5 行触发 PG005。换为同一连接、逐句自动提交时，三个边框表示三次发送。点击“应用改写”只替换编辑器中的 SQL 并重验。“复制原始 SQL”始终读取当前输入。

| 实测入口 | 桌面 1440 | 手机视口 390 |
|---|---|---|
| 原句和改写一起核对 | [整批冲突](../verification/screenshots/1440-batch.png) | [整批冲突](../verification/screenshots/390-batch.png) |
| 同一 SQL，切换配置 | [逐句](../verification/screenshots/1440-statement.png) | [逐句](../verification/screenshots/390-statement.png) |
| 同名约束重建 | [校验位置](../verification/screenshots/1440-reuse.png) | [保留两次校验](../verification/screenshots/390-reuse.png) |
| 中断分离收尾 | [FINALIZE](../verification/screenshots/1440-finalize.png) | [保留收尾语义](../verification/screenshots/390-finalize.png) |
| 驱动切开引号中的分号 | [EX007](../verification/screenshots/1440-quoted.png) | [EX007](../verification/screenshots/390-quoted.png) |
| 未确认运行器 | [条件不足](../verification/screenshots/1440-conditional.png) | [条件不足](../verification/screenshots/390-conditional.png) |
| 已是单条并发索引 | [保留原句](../verification/screenshots/1440-retained.png) | [保留原句](../verification/screenshots/390-retained.png) |

## 选择实际运行器

| `--runner` | 分句与发送 | 事务及前提 |
|---|---|---|
| `unknown` | CLI 默认，工作台导入文件时也选此项 | 列出条件，不生成确定的发送分组。静态快照按脚本内事务推演 |
| `statement` | SQL 感知分句，每条独立请求 | 同一会话，默认自动提交，尊重显式事务 |
| `batch` | 全文作为一条 simple-query 消息 | 同批多个命令会开启隐式事务。显式 COMMIT 后同批剩余命令也受此限制 |
| `transaction` | 每条各发一次 | 外层事务包住文件。SQL 若自带提交控制，先核对到底由谁提交 |
| `migrate` | golang-migrate v4.19.0 默认 postgres 驱动，整个文件一次发送 | 采用与 batch 相同的边界 |
| `migrate-multi` | 同一驱动开启 `x-multi-statement=true`，按字面分号切片 | 同一连接。引号、字符串、美元引用或注释中的分号也会切开，EX007 要求人工复核 |

从 `migrate` 点击“对比按分号切分”会切到 `migrate-multi`，再次点击会回到同一驱动的默认配置。`CREATE INDEX "idx;u" ON users(email);` 在按分号切分的实库样例中报 42601。若实际工具能识别引号和注释，可手动选择 `statement`。

明确模式均假设该迁移复用同一连接。驱动会换连接、传入参数切换协议、预处理 SQL 或额外包事务时，请保留 unknown 并核对实际行为。遇到切分风险，建议使用识别 PostgreSQL 词法的逐句发送工具，或核对整批模式能否满足命令要求。不要自动删除原文中的分号。检查器展示计划中的发送，不预测失败后哪些片段仍会运行。

## 哪些索引需要单独判断

- EX009 保留普通 `REINDEX SYSTEM` 并提示安排维护窗口。即使单独发送，系统目录也不支持并发重建。
- EX010 使用脚本内建表证据识别分区父表，保留原文并提示规划分区索引。未提供建表信息时，需自行核对目标是否为分区父表。
- 普通建索引可以省略名称。使用 `IF NOT EXISTS` 时必须指明名称，限定 schema 应写在表名上。遇到同名对象可能直接跳过创建。虚拟 Catalog 对这条语句不授予外键索引覆盖证明。
- 这些限制均有 PG 18.7 实例对照。在 [POSTGRES.json](../verification/POSTGRES.json) 的 probes 中搜索 `reindex system concurrently`、`partitioned concurrent` 和 `conditional definition` 可查看服务器结果。

## 采纳改写之前

先对照每条操作的位置，再看执行后的对象状态。自动计划只补充缺少的会话超时前缀，或在普通直接列索引的 INDEX 后面插入 CONCURRENTLY。通过[独立检查](../src/rewriter/intent.mbt)移除允许的新增片段后，剩余输入必须逐字相同。顺序、校验、限定条件、分隔符、注释和换行都参与比较。运行器兼容性、覆盖度和锁风险还会单独复查。跨事务或多阶段预览需要人工审核。

- 显式 `VALIDATE CONSTRAINT` 永不去重。只有分步预览自己打算新增的校验，才会在紧接着已有同表同名校验时省略。显式 `NOT VALID` 也不会被擅自提前验证。删除后未见重建又要求校验，EX015 会保留原文并提醒核对。未提供建表语句本身无法证明约束缺失。
- [EX011](../verification/screenshots/1440-finalize.png) 保留 `DETACH PARTITION … FINALIZE`。应先核实父子关系的 `pg_inherits.inhdetachpending`。没有中断任务时应允许服务器报错。启动一次新的分离会改变父表可见行。[EX012](../verification/screenshots/1440-default.png) 利用同一脚本中挂载的 DEFAULT 分区证据，区分普通分离的锁风险与显式并发分离的执行冲突。EX013 提醒核实脚本之外的状态。三种情况均不替换。
- 分区表或分区索引的 [REINDEX](../verification/screenshots/1440-partitioned-reindex.png) 即使未指定并发，在事务块内也可能报 25001。对已知目标，PG005 会在原句侧标记。EX014 提示已知的分区索引不能并发删除。即使无法确认分区属性，也不会把普通删除、重建或分离自动改成并发方式。
- 唯一、表达式、部分、条件创建和附加选项的索引保留原文。普通列索引仍要人工确认目标不是分区父表。并发算法有额外的等待和失败清理成本。数据库资源不足、锁等待、索引键大小和并发写入等依然可能导致失败。核对迁移版本和 `pg_index.indisvalid`、`indisready` 后再决定如何处理，不要盲目重试。

[原文与本轮对照](../verification/REPORT.md#操作意图和失败条件)涵盖实际成功和必要的失败。比如校验长度大于一的 CHECK 时，存量值 abcd 应成功并设为已验证，值 a 应报 23514 并停止后续索引。这里的 CLI 退出码反映静态计划检查，数据库结果由各次迁移单独记录。

## CLI 与 API

```bash
printf '%s\n' 'CREATE INDEX idx_u ON users(email);' > .tools/index.sql
node bin/pg-lockcheck.mjs check .tools/index.sql --pg 18 --runner migrate --rewrite --format json
node bin/pg-lockcheck.mjs check .tools/index.sql --pg 18 --runner statement --rewrite --engine wasm-gc
node bin/pg-lockcheck.mjs check .tools/index.sql --pg 18 --format sarif
```

第一条检查退出 1，第二条退出 0，第三条报告原句的锁风险。0 允许有 Warning，1 表示阻断、覆盖不充分、执行条件未定或人工步骤，2 表示参数或文件错误。文本改写把未通过的预览放到 stderr，stdout 保持空白，避免将冲突计划送给下游。JSON 保留预览供对比，请检查 `can_apply` 和退出码。SARIF 只报告原文。

```js
import { execution_check_json } from "./dist/core/pg-lockcheck.mjs";
const result = JSON.parse(execution_check_json(sql, 18, 15, "migrate"));
console.log(result.status, result.decision.en, result.decision.next_en);
for (const report of [result.original, result.analysis]) {
  console.log(report.lock_risk, report.execution.compatibility);
  for (const unit of report.execution.units) console.log(unit.commands);
}
```

- `analyze_runner_json(sql, pg, seconds, runner)` 分析原句。`execution_check_json` 同时返回原句和计划。`queue_runner_json(sql, pg, seconds, override_ms, runner)` 在选定模式下模拟队列。原有 analyze / rewrite 导出使用 unknown，旧队列接口保留逐句基准。
- v2 JSON 中，`source_sql` 和 `sql` 为输入和候选，`original` 和 `analysis` 为对应分析。`complete` 在单侧分析里表示语法和状态覆盖，在顶层表示计划通过整体检查。原句无需变化时 `changed=false` 且 `can_apply=false`。SQL 的显式拆分和一个约束拆成多条命令会要求审核原子性。
- `critical_count` 兼容既有计数，含 PG005。`lock_risk` 排除这条事务禁止规则。`execution.compatibility` 区分 compatible、conditional、review、conflict。`issues` 保留行列、原因和建议。PG012 可以与 compatible 同时出现，表示命令可能成功，但重锁仍在。人工步骤和待审 SQL 见 `manual_steps`、`manual_steps_zh` 和 `deferred_sql`。
- 一次发送对应一个 unit。按 UTF-16 的起始偏移和排他结束偏移引用原文，行列从 1 开始。每个 command 含语句索引、位置、类型和事务来源。未知方式没有确定的 units。字面分号破坏 SQL 时只显示片段范围，避免把破碎片段当成可执行命令。
- 只有 `can_apply=true` 才允许用预览替换输入。数据唯一性、现有索引及其有效性、分区、命名冲突、真实超时和应用兼容性仍需核对。若并发索引失败，请核查残留无效索引及迁移版本，确认已提交范围后再制定恢复方案。

## 复现实验

先按 README 准备 MoonBit 和 Node 24 依赖。实库套件要求非 root 的 Unix 环境、PATH 中的 PG18 `pg_config` 和指定迁移器。实库测试直接加载当前目录的 CLI、JS 与 Wasm-GC，浅克隆可运行。仅运行 CLI 或离线 HTML 无需这些开发工具。

```bash
# 仓库根目录，bash
source scripts/env.sh
mkdir -p .tools/pg-verify/bin
export MIGRATE="$PWD/.tools/pg-verify/bin/migrate"
# 若尚无指定版本，在独立工具目录安装
if [ ! -x "$MIGRATE" ]; then
  GOBIN="$PWD/.tools/pg-verify/bin" GOPATH="$PWD/.tools/pg-verify/go" \
  GOMODCACHE="$PWD/.tools/pg-verify/modules" GOCACHE="$PWD/.tools/pg-verify/cache" \
  go install -tags postgres -ldflags="-X main.Version=v4.19.0" github.com/golang-migrate/migrate/v4/cmd/migrate@v4.19.0
fi
go version -m "$MIGRATE"
# 使用已安装的 Chrome 时，将 PG_LOCKCHECK_CHROMIUM 设为浏览器可执行文件的绝对路径
# macOS 使用本机 Chrome 的示例
export PG_LOCKCHECK_CHROMIUM="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
pg_config --bindir
# 直接验证仓库中的产物，然后从源码重建并复验
npm run test:postgres
PG_LOCKCHECK_POSTGRES=1 npm run verify
npm run test:public
shasum -a 256 -c dist/SHA256SUMS
```

- 默认在每次运行中执行 7 个场景 × 2 种驱动配置 × 原句/预览，共 28 次，再执行 19 组意图对照的 38 次迁移。执行前后核对 CLI、API、版本、dirty、SQLSTATE 与目标对象。普通 `npm run verify` 不启动数据库。完整门禁含 npm 生产依赖审计，需要可用的 registry。
- 需要历史比较时，另行运行 `PG_LOCKCHECK_BASELINE_REF=HEAD npm run test:postgres`，可将 HEAD 换为可信的本地提交。测试将直接执行该提交中的 Node 代码。缺少提交、完整产物或支持的改写 API 会提示 unavailable 并继续当前检查，不会拉取远端历史。可用时会在同一份 `POSTGRES.json` 中记录解析后的提交 ID、两版指纹及输出。仅提供旧改写接口的基线会标为 runner_aware=false。其 SQL 仍在两种配置下实际执行，不为旧版推断运行器兼容性。基线不预设成败。
- 每份原句与每份预览都使用单独的数据库，包含带 email 和 team_id 的 users 表及 teams 父表。被阻止的预览只作为隔离环境中的反例执行。
- 集群位于新建私有目录，仅开放该目录的 Unix socket。测试清除环境连接参数，核对数据目录、监听地址、用户、数据库及主版本。结束后停库，确认 pg_ctl 状态、PID 文件及 socket 均已退出，再删除自己的临时目录。
- [PG 实跑](../verification/POSTGRES.json) 记录原句、实际预览、CLI 判断、迁移器退出码、原始错误、服务器日志实际捕获的 SQLSTATE、dirty、索引定义及有效性、外键验证结果。`intent.cases` 保存每组的原文、候选输出、可选历史输出、装载数据、错误和目标对象状态。其中 `pending-finalize` 用第二连接保持读锁，将并发分离实际中断。测试确认存在待处理标志，在事务中收尾、观测锁、回滚并再次核实该标志，最后用迁移器执行。observations 中每组多个 -c 共享同一 psql 连接。probes 另列不同事务与维护命令的实测。
- [执行回归](../verification/EXECUTION.json)、[浏览器](../verification/BROWSER.json)、[总报告](../verification/REPORT.md) 与 [范围说明](SOURCES_AND_LIMITS.md) 可分别核对。重复构建会刷新时间和性能数据，新截图要重新审阅。

驱动实现见 [v4.19.0 postgres.Run](https://github.com/golang-migrate/migrate/blob/v4.19.0/database/postgres/postgres.go) 和 [分号切片](https://github.com/golang-migrate/migrate/blob/v4.19.0/database/multistmt/parse.go)。本次行为结论来自指定版本的源码与本地回放。
