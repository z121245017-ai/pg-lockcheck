# 一手依据与边界 · 2026-12-16

## 项目背景

- [MoonBit 2026 官方赛事仓库](https://github.com/moonbitlang/Hackathon2026)与[赛事页面](https://moonbitlang.github.io/Hackathon2026/)提供赛事要求；本项目文档介绍工程实现与实测验证，不构成赛事资格或评分承诺。
- 相关生态项目包括 [MoonBit migrate](https://github.com/moonbit-community/migrate) 与 [postgres.mbt](https://github.com/moonbit-community/postgres.mbt)，分别面向迁移执行与数据库客户端。本项目聚焦迁移锁分析，没有复制这些项目的源码。

## 工具链

- [MoonBit 1.0 RC 公告，2026-11-26](https://www.moonbitlang.com/blog/moonbit-1-0-rc)。实机版本保存在 `verification/TOOLCHAIN.txt`。
- [包配置文档](https://docs.moonbitlang.com/en/latest/toolchain/moon/package.html)与实机编译器共同校验配置。当前 RC 对 link.exports 给出弃用警告，因此采用 `moon.pkg`、`pkgtype(kind: "foreign_library")`、`#export_name`，以及 Wasm-GC 的 JS string builtins。
- 不内嵌宿主 JS 分析函数。JS、Wasm 都由相同 `.mbt` 编译；核心仅依赖 MoonBit 标准库。

## PostgreSQL 语义

- [PG18 表级锁冲突](https://www.postgresql.org/docs/18/explicit-locking.html)：完整 64 格矩阵有逐行断言；锁不是全序，事务记录全部持有模式，展示的最高编号不用于替代冲突集合。
- [PG18 ALTER TABLE](https://www.postgresql.org/docs/18/sql-altertable.html)：非易失默认值的快路径、验证锁、免扫描非空证明，以及“同条 ALTER 删除证明约束”限制。
- [PG18 CREATE TABLE](https://www.postgresql.org/docs/18/sql-createtable.html)：原生表级非空约束语法是 `ADD CONSTRAINT name NOT NULL column NOT VALID`。非强制约束不能建立证明。
- [PG 函数波动性](https://www.postgresql.org/docs/18/xfunc-volatility.html)：`now()` 是 STABLE；`clock_timestamp()` 是 VOLATILE。仅对白名单内内置调用使用已知性质，带引号/自定义 schema 函数保守视为未知。
- [Squawk 官方规则](https://squawkhq.com/docs/rules)：用于解释对应规则语义。本轮未运行 Squawk，42 条语料的 100% 指对本项目固定预期标签的符合率（代理编写与复核），**不是与 Squawk 实测一致率，更不是线上安全准确率**。

## 必须保留的限制

1. 这是迁移 DDL 子集分析器，**不是完整 PostgreSQL 语法验证器或 PostgreSQL 后端**。未知语句归为 Other；动态 SQL、存储过程体、完整表达式类型推导、任意扩展类型/函数、CTE 内复杂 DML、完整分区/继承依赖图等不完整。`complete` 仅表示当前模型覆盖，不等于 SQL 一定可执行。
2. 不连接数据库，不知道真实存量行数、索引、函数定义、数据约束是否满足、依赖对象、执行计划或应用版本。缺少子表索引的诊断明确表示“脚本未提供证据”，不能断言真实库没有索引。脚本内 Catalog 基于语句成功执行的假设；分析不会模拟 PostgreSQL 失败后 aborted transaction 的每一条后续行为。
3. `SET search_path` 仅跟踪首个显式 schema；多 schema、`$user` 或存在性不明时标记需审查。分区父表并发建索引会在脚本有明确建表证据时被拦截。可识别脚本内的 DEFAULT 挂载、显式分离方式、分区表及其已知索引的事务限制。脚本以外的分区身份、挂载及待分离状态、生成列和域类型等仍需真实库复核。
4. 队列是一个 AccessShare 阻塞 AccessExclusive 的确定性场景，不是全体锁请求无条件 FIFO，也不是吞吐量/积压数量预测。2s 超时下，t=1.2s 的后继请求仍最多等 1.8s；慢查询正常结束后还需执行迁移，图中没有把未知迁移耗时当作 0 的生产承诺。
5. 运行器、脚本事务、同连接假设与版本边界见[执行检查](EXECUTION.md)。语句拆分可改变原子性，分步确认、实际依赖、数据唯一性、非空性和应用兼容性需要人工审核。未完成的计划不可应用。静态 SAFE 仍允许存在短暂元数据锁，超时也可能导致失败。自动改写保留显式校验和其他输入原文，只允许特定新增片段。并发建索引仍可能因存量数据、资源、并发写入等条件留下无效索引。详见[采纳改写之前](EXECUTION.md#采纳改写之前)。
6. 本轮在独立 PG 18.7 集群和 golang-migrate v4.19.0 两种 postgres 配置下实跑了固定用例。其他驱动、非默认协议、PG 11–17 实例以及真实数据量未覆盖。未运行 Squawk 全量对标。
7. 浏览器证据来自离线 Chromium 桌面与移动触屏视口。未覆盖 Safari、Firefox、实体手机、独立真人可用性和无障碍审计。随机种子覆盖有限，截图自审仅针对已观察到的状态。
