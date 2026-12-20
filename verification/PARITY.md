# 迁移规则逐条对照

本次实际运行 squawk 2.75.0（darwin-arm64）。[命令、逐行告警和可执行文件 SHA-256](SQUAWK.json) · [两端构建指纹和判断](PARITY.json)

使用 [Squawk CLI](https://squawkhq.com/docs/cli/) 默认规则和空配置，逐条从标准输入传入相同 SQL 与 PostgreSQL 目标版本。未额外开启外层事务。pg-lockcheck 对每条输入比较 JS 和 Wasm-GC 的完整 JSON。原始集沿用默认 unknown，扩展集显式指定运行器。每行代表一次检查，同一 SQL 可在不同运行器或不同检查项下复用。

两端仅比较指定风险。原始集取全文，扩展集每句一行，按指定行对齐。Info 不计为风险。破折号表示没有映射或没有记录，不计入一致率。其他告警保留在 JSON 中。PG012 对应同一事务内验证的提示。标签符合数和双方一致数均不能估计生产准确率。

## 原始语料

[cases.json](../harness/squawk_parity/cases.json) · 42/42 条符合本项目标签。可比 34 条，其中 33 条一致，1 条有差异。

| 输入 | PG / 行 | 关注项 | 本项目触发 | Squawk 对应规则 | 触发 | 一致 |
|---|---|---|---|---|---|---|
| PG001 positive | 17 / 全篇 | PG001 | 是 | require-lock-timeout | 是 | 是 |
| PG001 negative | 17 / 全篇 | PG001 | 否 | require-lock-timeout | 否 | 是 |
| PG002 positive | 17 / 全篇 | PG002 | 是 | require-statement-timeout | 是 | 是 |
| PG002 negative | 17 / 全篇 | PG002 | 否 | require-statement-timeout | 否 | 是 |
| PG003 positive | 17 / 全篇 | PG003 | 是 | require-concurrent-index-creation | 是 | 是 |
| PG003 negative | 17 / 全篇 | PG003 | 否 | require-concurrent-index-creation | 否 | 是 |
| PG004 positive | 17 / 全篇 | PG004 | 是 | require-concurrent-index-deletion | 是 | 是 |
| PG004 negative | 17 / 全篇 | PG004 | 否 | require-concurrent-index-deletion | 否 | 是 |
| PG005 positive | 17 / 全篇 | PG005 | 是 | ban-concurrent-index-creation-in-transaction | 是 | 是 |
| PG005 negative | 17 / 全篇 | PG005 | 否 | ban-concurrent-index-creation-in-transaction | 否 | 是 |
| PG006 positive | 11 / 全篇 | PG006 | 是 | adding-field-with-default | 是 | 是 |
| PG006 negative | 11 / 全篇 | PG006 | 否 | adding-field-with-default | 否 | 是 |
| PG007 positive | 17 / 全篇 | PG007 | 是 | adding-required-field | 是 | 是 |
| PG007 negative | 17 / 全篇 | PG007 | 否 | adding-required-field | 否 | 是 |
| PG008 positive | 12 / 全篇 | PG008 | 是 | adding-not-nullable-field | 是 | 是 |
| PG008 negative | 12 / 全篇 | PG008 | 否 | adding-not-nullable-field | 否 | 是 |
| PG009 positive | 17 / 全篇 | PG009 | 是 | changing-column-type | 是 | 是 |
| PG009 negative | 17 / 全篇 | PG009 | 否 | changing-column-type | 是 | 否 |
| PG010 positive | 17 / 全篇 | PG010 | 是 | adding-foreign-key-constraint | 是 | 是 |
| PG010 negative | 17 / 全篇 | PG010 | 否 | adding-foreign-key-constraint | 否 | 是 |
| PG011 positive | 17 / 全篇 | PG011 | 是 | constraint-missing-not-valid | 是 | 是 |
| PG011 negative | 17 / 全篇 | PG011 | 否 | constraint-missing-not-valid | 否 | 是 |
| PG012 positive | 17 / 全篇 | PG012 | 是 | constraint-missing-not-valid | 是 | 是 |
| PG012 negative | 17 / 全篇 | PG012 | 否 | constraint-missing-not-valid | 否 | 是 |
| PG013 positive | 17 / 全篇 | PG013 | 是 | — | — | — |
| PG013 negative | 17 / 全篇 | PG013 | 否 | — | — | — |
| PG014 positive | 17 / 全篇 | PG014 | 是 | disallowed-unique-constraint | 是 | 是 |
| PG014 negative | 17 / 全篇 | PG014 | 否 | disallowed-unique-constraint | 否 | 是 |
| PG015 positive | 17 / 全篇 | PG015 | 是 | ban-drop-column | 是 | 是 |
| PG015 negative | 17 / 全篇 | PG015 | 否 | ban-drop-column | 否 | 是 |
| PG016 positive | 17 / 全篇 | PG016 | 是 | renaming-column | 是 | 是 |
| PG016 negative | 17 / 全篇 | PG016 | 否 | renaming-column | 否 | 是 |
| PG017 positive | 14 / 全篇 | PG017 | 是 | require-concurrent-partition-detach | 是 | 是 |
| PG017 negative | 14 / 全篇 | PG017 | 否 | require-concurrent-partition-detach | 否 | 是 |
| PG018 positive | 17 / 全篇 | PG018 | 是 | — | — | — |
| PG018 negative | 17 / 全篇 | PG018 | 否 | — | — | — |
| PG019 positive | 17 / 全篇 | PG019 | 是 | — | — | — |
| PG019 negative | 17 / 全篇 | PG019 | 否 | — | — | — |
| PG020 positive | 17 / 全篇 | PG020 | 是 | — | — | — |
| PG020 negative | 17 / 全篇 | PG020 | 否 | — | — | — |
| PG006 serial bigserial positive | 17 / 全篇 | PG006 | 是 | adding-field-with-default | 是 | 是 |
| PG006 serial control nullable bigint | 17 / 全篇 | PG006 | 否 | adding-field-with-default | 否 | 是 |

## 事务、锁与保存点

[transactions.json](../harness/squawk_parity/transactions.json) · 20/20 条符合本项目标签。可比 14 条，其中 8 条一致，6 条有差异。

除表中注明的运行器外，扩展集按 statement 逐句发送。UNKNOWN_SAVEPOINT 同时检查未知保存点和原锁仍在。REWRITE_BLOCKED 要求保留原文并拒绝自动应用。DROP 后的 ALTER 仅检查新表豁免是否清除，执行时还可能因表不存在失败。

| 输入 | PG / 行 | 关注项 | 本项目触发 | Squawk 对应规则 | 触发 | 一致 |
|---|---|---|---|---|---|---|
| column FK / existing parent | 18 / 1 | PG001 | 是 | require-lock-timeout | 是 | 是 |
| column FK / new parent | 18 / 3 | PG001 | 否 | require-lock-timeout | 是 | 否 |
| table FK / existing parent | 18 / 1 | PG001 | 是 | require-lock-timeout | 是 | 是 |
| table FK / new parent | 18 / 3 | PG001 | 否 | require-lock-timeout | 是 | 否 |
| named inline FK | 18 / 1 | PG001 | 是 | require-lock-timeout | 是 | 是 |
| add column on new child | 18 / 3 | PG001 | 是 | require-lock-timeout | 是 | 是 |
| index after COMMIT / batch | 18 / 3 | PG005 | 是 | ban-concurrent-index-creation-in-transaction | 否 | 否 |
| index after COMMIT / migrate | 18 / 3 | PG005 | 是 | ban-concurrent-index-creation-in-transaction | 否 | 否 |
| index after COMMIT / migrate-multi | 18 / 3 | PG005 | 否 | ban-concurrent-index-creation-in-transaction | 否 | 是 |
| index after COMMIT / statement | 18 / 3 | PG005 | 否 | ban-concurrent-index-creation-in-transaction | 否 | 是 |
| PG019 after ROLLBACK TO s | 18 / 6 | PG019 | 否 | — | — | — |
| PG020 after ROLLBACK TO s | 18 / 6 | PG020 | 否 | — | — | — |
| proof after ROLLBACK TO s | 17 / 6 | PG008 | 是 | adding-not-nullable-field | 否 | 否 |
| PG019 after RELEASE s | 18 / 6 | PG019 | 是 | — | — | — |
| PG020 after RELEASE s | 18 / 6 | PG020 | 是 | — | — | — |
| proof after RELEASE s | 17 / 6 | PG008 | 否 | adding-not-nullable-field | 否 | 是 |
| rollback to released savepoint | 18 / 5 | UNKNOWN_SAVEPOINT | 是 | — | — | — |
| rewrite with savepoint | 18 / 3 | REWRITE_BLOCKED | 是 | — | — | — |
| drop clears exemption | 18 / 4 | PG001 | 是 | require-lock-timeout | 否 | 否 |
| rename transfers exemption | 18 / 4 | PG001 | 否 | require-lock-timeout | 否 | 是 |

## 如何理解差异

原始集的 PG009 负例把已知的 varchar(50) 扩至 varchar(200)。pg-lockcheck 将类型重写风险降到 Info，仍提示元数据锁。扩展集把存量父表和同事务刚创建的父表分开，外键锁在两种声明形式下都要记录，但后者不需等待外部会话访问未提交的新表。

检查 COMMIT 后的并发索引时，整批与逐句模式使用相同 SQL。pg-lockcheck 按发送边界给出不同结论，Squawk 此处使用同一配置，没有运行器参数。[真实 PG18 对照](POSTGRES.json) 中 afterCommit 记录两种驱动配置。PG17 的非空证明只在静态测试中比较。

对比 ROLLBACK TO 与 RELEASE 时，仅看最后一次 ALTER。回滚应清除保存点后的回填、持锁和已验证证明，释放则保留。PG019 和 PG020 没有纳入 Squawk 规则映射。不能把其他告警算作同类命中，也不能据此推断其他版本不具备相关能力。

## 复现

在仓库根目录运行以下命令。设置 SQUAWK_BIN 后，npm run verify 也会重新执行外部对照。未设置时只重跑本地断言，并单独标明是否复用了匹配的历史记录。

~~~bash
tools=$(mktemp -d)
npm install --prefix "$tools" --ignore-scripts --no-audit --no-fund squawk-cli@2.75.0
SQUAWK_BIN="$tools/node_modules/.bin/squawk" npm run test:squawk
~~~
