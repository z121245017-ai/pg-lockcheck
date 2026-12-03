# 视觉回归检查

2026-12-03T09:56:09.473379+08:00

本轮实际逐张读取全部 15 张 PNG，按平面视觉、信息层级、排版对齐和交互可读性检查，未发现 P0/P1 视觉缺陷。AI 图像检查不替代独立人类可用性或完整无障碍验收。

浏览器回执 SHA-256：`67032bda0165e108eb5293900d75860996f5610ff7edb18507c96fc106d1bd1c`。

工作台 SHA-256：`bc34430d611fc2d54acd9c78991c166923c98bcd7308ab39048758ab3c56f4c0`。逐图哈希见 [VISUAL-REVIEW.json](VISUAL-REVIEW.json)。

768×1024 平板：中英文共 9 个布局状态、1,430 对可见兄弟元素边界检查，检测到的重叠 0、页面水平溢出 0 px；真实断网运行下外联 0、console errors 0、pageerrors 0。检查覆盖顶栏、面板、预设、页签、控制条、矩阵、Catalog、Diff、对拍结果与页脚；正常的父子包含和图形叠绘不视为布局冲突。JS/Wasm 两后端均在平板宽度下实际切换。

桌面与 390px / 320px 移动端回归通过。新增零宽布局保护，隐藏/恢复分析面板后不会生成负宽 SVG，已有队列几何间距断言继续通过。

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
| [768-tablet](screenshots/768-tablet.png) | 768×1024 平板采用完整单列；编辑器和分析面板宽度充足且上下留距；顶栏、预设、页签、队列、矩阵和页脚无重叠；文字、锁标注与轴线分离，页面无水平溢出。 |
| [390-mobile](screenshots/390-mobile.png) | 移动 SVG 留足泳道/0s 轴间距；字幕可读；矩阵长行标签不溢出，页面无水平溢出。 |
| [390-timeout](screenshots/390-timeout.png) | 超时标注向右展开，和泳道标签、蓝线均分离；等待时长说明完整。 |
| [320-mobile](screenshots/320-mobile.png) | 运行时名称完整，窄屏控件分行；SVG 按容器宽度绘制，文字保持可读；矩阵标签、8 列格子及图例完整。 |
| [320-timeout](screenshots/320-timeout.png) | 窄屏超时标注、坐标刻度与泳道分开；完整矩阵保持可见；无页面横向溢出。 |

滚动区域：编辑器保留代码区水平/垂直滚动，长计划与基准表保留面板纵向滚动；移动 Catalog 使用表格内部水平滚动。heavy 截图滚动到人工步骤和禁用按钮。页面与矩阵本身不发生水平溢出。

覆盖浏览器为 Chromium 159，全部截图为真实编译核心驱动的离线工作台。核心分析和改写语义保持不变。
