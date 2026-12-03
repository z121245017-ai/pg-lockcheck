# 阶段门禁记录

这些是各阶段实际留下的原始 MoonBit 门禁日志；同一阶段的默认、JS、Wasm-GC 测试不相加计数。最后一阶段的完整验证还覆盖 Harness 与离线浏览器。

| 阶段 | 本地提交 | 每次测试通过数 | 原始日志 |
|---|---|---:|---|
| 1 | `98d6aa1` | 21 | [01-lexer.log](stages/01-lexer.log) |
| 2 | `b54a9f4` | 69 | [02-parser.log](stages/02-parser.log) |
| 3 | `64c80b9` | 117 | [03-catalog.log](stages/03-catalog.log) |
| 4 | `761b915` | 174 | [04-rules.log](stages/04-rules.log) |
| 5 | `7492e3b` | 197 | [05-rewriter-api.log](stages/05-rewriter-api.log) |
| 6 | `cde2e04` | 197 | [06-harness-cli.log](stages/06-harness-cli.log) |
| 7 | `cbce945` | 198 | [07-workbench.log](stages/07-workbench.log) |
| 8：最终语义审计与交付 | `192b27d` | 216 | [MOON-GATE.log](MOON-GATE.log)、[FULL-VERIFY.log](FULL-VERIFY.log) |
| 9：公开文件卫生与界面修复 | `092ccdb` | 216 | [MOON-GATE.log](MOON-GATE.log)、[FULL-VERIFY.log](FULL-VERIFY.log)、[PUBLIC-HYGIENE.json](PUBLIC-HYGIENE.json) |
| 10：通用隐私规则与平板布局 | `git log -1 --oneline` | 216 | [FULL-VERIFY.log](FULL-VERIFY.log)、[PUBLIC-HYGIENE.json](PUBLIC-HYGIENE.json)、[BROWSER.json](BROWSER.json) |

阶段 10 保留核心语义与前 9 个提交历史。当前验证日志对应最新运行；历史阶段门禁保留于 stages/。
