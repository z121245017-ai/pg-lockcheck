# 视觉回归检查

2026-12-03T03:39:33.313970+08:00

以下 14 张当前 PNG 均已实际逐张读取，按平面视觉、信息层级、排版对齐和交互可读性检查。本轮未发现 P0/P1 视觉缺陷；这是 AI 图像检查，不替代独立人类可用性或完整无障碍验收。

浏览器回执 SHA-256：`ede5285e44ca9367c21df7c4e229708cc09f3119e387ccad2cead60c486c2eb6`。

工作台 SHA-256：`3bec0914b2a86a100cf6299ccdc8f6dd4ee84444c0f8c529891b05ed86881924`。逐图哈希见 [VISUAL-REVIEW.json](VISUAL-REVIEW.json)。

浏览器几何断言实测：蓝线到结束标注文字顶部最小间距 **18.47 SVG 单位**；泳道标签到 0s 轴最小间距 **25.91 SVG 单位**。默认与 2s 策略、桌面/窄桌面/移动布局均经过检查，390px 与 320px 的四个页签在中英文模式均无页面水平溢出。

| 截图 | 四维检查记录 |
|---|---|
| [1440-light](screenshots/1440-light.png) | 浅色语义色和细线清楚；双栏层级与对齐稳定；队列结束文字位于蓝线下方独立区域，矩阵完整显示。 |
| [1440-dark](screenshots/1440-dark.png) | 深色面板、文字和告警色可辨；队列标注与蓝线分离；与浅色保持相同信息层级和布局。 |
| [1280-queue](screenshots/1280-queue.png) | 显式紧凑坐标保留 Long SELECT (AS) / Migration (AX)；等待结束标签不再被蓝线穿过；首屏矩阵与页脚无重叠。 |
| [1280-timeout](screenshots/1280-timeout.png) | 3.0s 超时退出标签向右展开；未越过 0s 轴或撞击泳道名；短暂等待的文字说明可见。 |
| [1280-rewrite](screenshots/1280-rewrite.png) | 原始与改写 SQL 双栏对齐；自动阶段状态、应用按钮和执行边界可读；维持既有改写语义。 |
| [1280-catalog](screenshots/1280-catalog.png) | 中文表头和 0 条发现完整；事务 #1 · IN/OUT 单行；无超时仅为 —；SAFE 两个零计数使用中性色。 |
| [1280-findings](screenshots/1280-findings.png) | 真实 PG001 / PG002 卡片显示规则、行号和读写阻塞；无上一预设的 Catalog 详情残留；顶栏真实低精度计时显示 < 0.05 ms。 |
| [1280-heavy-rewrite](screenshots/1280-heavy-rewrite.png) | 面板滚动至审核区域，人工步骤、待审 SQL 和禁用应用按钮同时可见；源 SQL 仍为 heavy 原始脚本，灰色按钮状态明确。 |
| [1280-evidence](screenshots/1280-evidence.png) | SHA-256 一致与两后端统计分层清楚；基准区域保持内部纵向滚动；双语切换后结果文字同步刷新已由 E2E 断言。 |
| [1280-english](screenshots/1280-english.png) | 5 lines 复数正确；英文控件和说明无重叠；紧凑泳道保留锁模式提示，首屏矩阵完整。 |
| [390-mobile](screenshots/390-mobile.png) | 移动 SVG 留足泳道/0s 轴间距；字幕可读；矩阵长行标签不溢出，页面无水平溢出。 |
| [390-timeout](screenshots/390-timeout.png) | 超时标注向右展开，和泳道标签、蓝线均分离；等待时长说明完整。 |
| [320-mobile](screenshots/320-mobile.png) | 运行时名称完整，窄屏控件分行；SVG 按容器宽度绘制，文字保持可读；矩阵标签、8 列格子及图例完整。 |
| [320-timeout](screenshots/320-timeout.png) | 窄屏超时标注、坐标刻度与泳道分开；完整矩阵保持可见；无页面横向溢出。 |

滚动区域：编辑器保留代码区水平/垂直滚动，长计划与基准表保留面板纵向滚动；移动 Catalog 使用表格内部水平滚动以维持事务和超时值单行。heavy 截图特意滚动到人工步骤和禁用按钮。页面与矩阵本身不发生水平溢出。

覆盖浏览器为 Chromium 159。回归期间修复了移动矩阵长标签的 1px 溢出、320px 运行时名称截断、隐藏队列页签取宽为零及切换预设后旧 Catalog 详情残留。核心分析和改写语义保持不变。
