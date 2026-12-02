# 一手依据与边界 · 2026-12-03

## 赛事与原创性

- [MoonBit 2026 官方赛事仓库](https://github.com/moonbitlang/Hackathon2026)，本次读取的 `src/App.tsx` 已标明十二月赛，并要求 MoonBit 为主、连续公开开发记录、可运行示例与必要测试、开源合规和 AI 可解释。仓库 README 的旧“九月”标题与现行页面不同；本文按现行页面描述。
- [现行赛事页面](https://moonbitlang.github.io/Hackathon2026/)说明具体报名/验收时间以官方通知为准。本次抓取源码未找到明确的“四项各 25 分”量化表；README 的四维组织来自本项目 brief，不能当作已核实的官方打分或满分保证。
- 本地 8 个阶段提交保留了真实开发轨迹；**尚未公开仓库，所以没有完成公开持续开发这一赛事条件**。没有报名、入群、验收或获奖资格的确认。
- 搜索 `pg-lockcheck MoonBit` 与 PostgreSQL/MoonBit migration 相关公开项目，未找到可证明重复的同名分析器，但搜索不能证明“全网零重复”。已见 [MoonBit migrate](https://github.com/moonbit-community/migrate) 与 [postgres.mbt](https://github.com/moonbit-community/postgres.mbt)，其定位分别为迁移执行和数据库客户端。本项目没有复制其源码，也不把这些领域差异当成原创性认证。

## 工具链

- [MoonBit 1.0 RC 公告，2026-11-26](https://www.moonbitlang.com/blog/moonbit-1-0-rc)。实机版本保存在 `verification/TOOLCHAIN.txt`。
- [包配置文档](https://docs.moonbitlang.com/en/latest/toolchain/moon/package.html)与实机编译器共同校验配置。当前 RC 对 link.exports 给出弃用警告，因此采用 `moon.pkg`、`pkgtype(kind: "foreign_library")`、`#export_name`，以及 Wasm-GC 的 JS string builtins。
- 不内嵌宿主 JS 分析函数。JS、Wasm 都由相同 `.mbt` 编译；核心仅依赖 MoonBit 标准库。

## PostgreSQL 语义

- [PG18 表级锁冲突](https://www.postgresql.org/docs/18/explicit-locking.html)：完整 64 格矩阵有逐行断言；锁不是全序，事务记录全部持有模式，展示的最高编号不用于替代冲突集合。
- [PG18 ALTER TABLE](https://www.postgresql.org/docs/18/sql-altertable.html)：非易失默认值的快路径、验证锁、免扫描非空证明，以及“同条 ALTER 删除证明约束”限制。
- [PG18 CREATE TABLE](https://www.postgresql.org/docs/18/sql-createtable.html)：原生表级非空约束语法是 `ADD CONSTRAINT name NOT NULL column NOT VALID`。非强制约束不能建立证明。
- [PG 函数波动性](https://www.postgresql.org/docs/18/xfunc-volatility.html)：`now()` 是 STABLE；`clock_timestamp()` 是 VOLATILE。仅对白名单内内置调用使用已知性质，带引号/自定义 schema 函数保守视为未知。
- [Squawk 官方规则](https://squawkhq.com/docs/rules)：用于解释对应规则语义。没有安装或执行 Squawk，40 条语料的 100% 指对本项目固定预期标签的符合率（代理编写与复核），**不是与 Squawk 实测一致率，更不是线上安全准确率**。

## 必须保留的限制

1. 这是迁移 DDL 子集分析器，**不是完整 PostgreSQL 语法验证器或 PostgreSQL 后端**。未知语句归为 Other；动态 SQL、存储过程体、完整表达式类型推导、任意扩展类型/函数、CTE 内复杂 DML、完整分区/继承依赖图等不完整。`complete` 仅表示当前模型覆盖，不等于 SQL 一定可执行。
2. 不连接数据库，不知道真实存量行数、索引、函数定义、数据约束是否满足、依赖对象、执行计划或应用版本。缺少子表索引的诊断明确表示“脚本未提供证据”，不能断言真实库没有索引。脚本内 Catalog 基于语句成功执行的假设；分析不会模拟 PostgreSQL 失败后 aborted transaction 的每一条后续行为。
3. `SET search_path` 仅跟踪首个显式 schema；多 schema、`$user` 或存在性不明时标记需审查。分区父表并发索引、分区 DEFAULT 限制、生成列和域类型等需真实库复核。
4. 队列是一个 AccessShare 阻塞 AccessExclusive 的确定性场景，不是全体锁请求无条件 FIFO，也不是吞吐量/积压数量预测。2s 超时下，t=1.2s 的后继请求仍最多等 1.8s；慢查询正常结束后还需执行迁移，图中没有把未知迁移耗时当作 0 的生产承诺。
5. 四个预设可完成自动改写并重验为 SAFE；易失默认值和综合重型迁移保留回填/转换/应用切换待审步骤。它们只有“自动前置阶段 Critical 归零”，完整计划仍为 REVIEW REQUIRED，界面禁用完整应用。**因此没有满足 brief 中六个预设全部自动 OUTAGE→SAFE 的字面门禁。**
6. SAFE 表示当前静态模型没有阻断或未知项。短暂元数据锁仍会存在；超时可能导致迁移失败，需要操作方设计重试。自动拆分事务改变原子性；数据唯一性、非空性、依赖与应用兼容性必须由人及真实库验证。
7. 实测浏览器仅为项目内 Chromium 159。尚未验证 Safari/Firefox、真实 PG11–18 集成执行、真人可用性或无障碍审计；截图由代理实际读取，不冒充真人评审。随机 1,000 输入覆盖的不是任意输入的数学证明。
