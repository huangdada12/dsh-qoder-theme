# dsh-qoder-theme · Qoder 风格对话

把 DeepSeek Harness Web GUI 的对话区改成 Qoder CN 桌面端的阅读风格：干净的无衬线字体、浅灰圆角用户气泡、文档式助手回答、悬浮卡片和可拖宽的侧栏。任务运行时只展开最新的过程组，结束后把各过程组折成一条「执行工具 N 次」。模型还可以在回答末尾附一个下一步建议，空输入框里会用它替换默认占位文案并显示「Tab 填入」，按一下 Tab 就把请求填进草稿。

非官方社区插件，与 DeepSeek、Qoder 均无隶属关系；只改浏览器里的外观与交互，不改 DSH 安装包、会话数据或模型供应商。

## 功能

- **字体**：界面与正文使用 `"Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", …`，代码使用 `"Cascadia Code", Consolas, …`。在「设置 → 通用 → 更多字体设置」里填写的自定义字体优先。
- **用户消息**：右对齐、无边框的中性浅灰圆角气泡；长输入可铺满整列（原生上限约为列宽的 70%），短输入仍按内容收缩。时间戳与复制按钮在悬停或键盘聚焦时出现。
- **助手回答**：文档式排版，正文约放大到 1.107 倍（默认 15.5px、行高 1.74）；行内代码是柔和的浅灰圆角底、可跨行，代码块改为 12px 圆角。
- **悬浮主区**：对话面板变成浮在浅灰画布上的白色 16px 圆角卡片，带 1px 细边和轻阴影。右侧的对话快速跳转条保持贴右。
- **侧栏**：字体、图标与灰度重新调校，字号整体跟随正文字号；工作区文件夹换成墨绿色线框图标，工作区树文字为灰色，选中会话显示浅灰底。
- **侧栏拖拽**：拖右缘调节宽度（160–280px，默认 220px），双击右缘复位；宽度记在本机 `localStorage` 的 `dsh.qoder.sidebarWidth`。标题栏按钮和 `Ctrl+B` 的原生折叠仍可用。
- **过程折叠**：见下。
- **推荐操作 · Tab 填入**：见下。

## 过程折叠

折叠由 DSH 自己的过程组按钮（`aria-expanded`）驱动，不另画一层假界面。

| 时机 | 行为 |
|---|---|
| 任务运行中 | 只展开最新的过程组；同轮更早的组自动折叠。 |
| 任务结束（完成、停止或失败） | 各过程组折叠成一条窄行，正常输出的正文段落仍穿插显示。 |
| 手动展开旧组 | 保持到出现下一个新步骤组时再同步。 |
| 整轮原生「已完成，用时 X 秒」 | 隐藏；改为让各过程组与正文交替呈现。 |

折叠条文案为「执行工具 N 次」（N 是该组内工具调用行数）；没有工具调用时显示「思考过程」。展开后的内容限高 `min(160px, 22vh)` 并在组内滚动，标题留在视野里；内容相对标题右缩进 24px，左侧有淡色引导线。折叠条和过程内容都使用正文字号，不再缩小。

**前提**：在「设置 → 通用 → 工作步骤展示」选择 **标准**（`transcriptView: standard`），工作步骤收起时机用默认的「回答结束后」。若选择「详细」，主题样式仍生效，但 DSH 会把过程平铺渲染，插件无法折叠。被中途打断或插话的轮次由 DSH 自己设为不可折叠，插件保留其原生行为。

## 推荐操作 · Tab 填入

模型在回答末尾可以附一个隐藏的 `qoder-suggest` 围栏（只在确实有下一步建议时）：

````text
```qoder-suggest
{"qoder-suggest":{"label":"运行测试","text":"帮我运行测试并检查结果"}}
```
````

- **格式**：JSON 顶层必须且只能有 `qoder-suggest` 一个键，其值包含 `label` 与 `text` 两个字符串字段。插件按这个严格结构识别，不依赖代码块标题（DSH 0.4.x 对未知语言统一显示「代码块」）。旧版 `{"label":"…","text":"…"}` 双键格式仍兼容历史消息。
- **怎么出现**：这是一个可选的模型输出，不保证每轮都有。插件在 system prompt 里注册一个小 section（`qoder-theme:qoder-suggest-protocol`）说明这个格式；模型没有推荐时不写。
- **隐藏与显示**：该围栏不会显示在正文里。只认最后一条用户消息之后最近的一个合法建议；当输入框为空且没有 chip、附件或图片时，隐藏输入框的原生占位文案（「发消息或创建任务…」），并在它的位置显示同样式的纯文字提示 `Tab 填入：<label>`。提示位于输入框内部、与原生占位文案左对齐，字体、字号、行高与颜色都和原生占位一致（无边框、无背景、无键帽）；开始输入后恢复原生占位逻辑。
- **按 Tab**：焦点在空输入框、没有按 Shift/Ctrl/Alt/Meta 时，按 Tab 会把 `text` 填进草稿并把焦点交给输入框——**只填入，不发送**。输入框已有内容时不拦截 Tab，保持正常的焦点切换。
- **限制**：`label` 过长会截断到 24 个字符；`text` 为空或超过 2000 个字符的建议会被忽略。填入失败时会回退为派发一次 `text/plain` 粘贴事件。

## 安装

需要 DeepSeek Harness **0.3.0-rc.4 或更高的 0.3.x，或 0.4.0-rc.1 或更高的 0.4.x**（在 0.3.0-rc.4、0.4.0-rc.1 与 0.4.1-alpha.1 上测试）。

**在插件市场安装**：DSH 已安装 `dshmarket` 时，打开插件市场搜索 `dsh-qoder-theme` 安装；安装或更新新增 bundle 后按提示重启 DSH。

**从 GitHub 安装**：

```sh
dsh plugin --profile desktop add github:huangdada12/dsh-qoder-theme
```

Desktop 使用 `desktop` profile；Web 或其它 profile 换成对应名字。执行后重启 DSH。卸载用 `dsh plugin --profile desktop remove dsh-qoder-theme`。

本地开发目录可以直接链接安装：`dsh plugin --profile desktop add link:"<插件目录>"`。修改 `client.js` 后刷新插件即可看到变化；修改 `index.js` 的 Host 半侧需要重载插件或重启。

安装后到「插件」页确认「Qoder 风格对话」已启用，并把「工作步骤展示」设为「标准」。

## 字号与设置

不另造设置面板，沿用 DSH 官方设置：

- **设置 → 通用 → 正文字号**（10–22px）：驱动用户气泡、助手正文、标题、过程条、折叠条与过程内容、输入框文字；侧栏文字按约 1.077 倍派生。默认 14px 正文字号对应对话区约 15.5px。
- **更多字体设置 → 代码字号**（10–16px）、代码字体与终端字号照常生效。

所有尺寸都由 `--dsh-content-font-size` / `--dsh-code-font-size` 计算，拖动原生字号即可整体等比缩放。

## 数据与停用

- **不联网**：插件没有依赖、没有构建步骤；`client.js` 不调用 `fetch`/XHR/WebSocket，不上报遥测，不读取或发送会话内容。
- **只写本地**：浏览器里只写一个 `localStorage` 键 `dsh.qoder.sidebarWidth`（纯数字）。字体、字号等设置由 DSH 自己保存。
- **会进入模型请求的内容**：启用期间，Host 半侧会在 system prompt 末尾加入一段 10 行的「推荐操作 · Tab 填入」说明。它是固定的协议文字，不包含会话内容；停用插件后该 section 随即移除。
- **停用/卸载**：在「插件」页关闭，注入的样式、事件监听、提示浮层和提示词 section 都会移除，原生占位文案恢复，界面回到 DSH 原生外观。

## 兼容性与已知限制

- **DSH 0.4.0-rc.1（2026-12-28）**：`engines.dsh` 从 `^0.3.0-rc.4` 扩为 `^0.3.0-rc.4 || ^0.4.0-rc.1`，解决升级后被判定不兼容而拒绝加载的问题。重载后启用成功，主题样式注入与外观生效（画布 `#f6f6f6`、白色悬浮卡片、侧栏文件夹图标与宽度覆盖均可见）；插件依赖的侧栏、布局、对话、代码块类名与 DOM 属性在该版本中均仍存在。侧栏拖拽的 160–280px 范围保持插件自己的设置，不随 0.4.0 的原生范围（264–420px）变化。
- **DSH 0.4.1-alpha.1（2026-12-30，0.1.2）**：`engines.dsh` 增加 `^0.4.1-alpha.1` 分支。修复 DSH 0.4.x 代码块工具栏统一显示「代码块」后推荐围栏无法识别的问题：客户端改为校验约定的 JSON 结构（顶层唯一键 `qoder-suggest`），旧的 `{label,text}` 双键消息仍可识别；提示词同步升级为新结构。
- **0.1.3**：推荐提示从输入框上方移到输入框内部，占用原生占位文案的位置并替换它显示；提示为与原生占位同样式的纯文字，开始输入或建议消失时恢复原生占位文案。
- **0.1.4**：修复发送消息时输入框文字先变小、落入会话后又恢复的问题。输入框字号规则改挂在不随发送状态变化的 `data-composer-input` 上（DSH 发送中会把 `contenteditable` 临设为 `false`，旧选择器因此失效并掉回原生 14px）。发送中 DSH 原生会暂时冻结输入框并等待服务端确认，确认后草稿才提交到会话；这是 DSH 自身的发送流程，不是主题引入的延迟，主题只保证这段等待期间字号与行高不跳动。
- **DSH 0.3.0-rc.4**：原始实测通过（运行中的样式注入、侧栏拖拽与折叠、过程折叠、字号跟随、Tab 填入）。
- 0.4.x 目前测试的是 0.4.0-rc.1 与 0.4.1-alpha.1 预发布版；若后续 0.4.x 改动前端实现，仍可能需要更新。
- 这是针对 DSH Web GUI 前端 DOM 的覆盖：依赖 `data-chat-flow`、`data-step-process`、`data-chat-running`、`data-composer-input`、`aria-expanded` 等属性及部分样式约定触发原生控件。Host 半侧只调用公开的 system prompt section 注册；前端重构仍可能让样式、折叠或提示失效。
- 亮色主题按 Qoder 桌面端逐项调校；暗色主题提供变量映射，但未逐一目测每个区域。
- 自动折叠通过模拟点击 DSH 原生按钮实现，点击时临时屏蔽按钮聚焦以免抢走输入框焦点；不改 React 状态以外的数据。
- 如果模型没有按协议输出 `qoder-suggest` 围栏，就不会出现推荐提示；这不是自动生成建议的功能。
- Qoder 是其权利人的商标，本项目仅描述视觉参考，不包含 Qoder 的代码或素材。图标为本项目自绘。

## 开发

```text
index.js          Host 半侧：只注册 qoder-suggest 的 system prompt section
client.js         浏览器半侧：注入样式、过程折叠、侧栏拖拽、推荐操作提示
cordis.patch.yml  插入 id 为 qoder-theme 的 bundle 行
locale/*.json     插件页的中英文标题与说明
icon.svg          插件图标
```

纯 ESM，无运行时依赖、无构建步骤、无测试依赖。发布前可做的静态检查：

```sh
node --check index.js
node --check client.js
npm pack --dry-run
```

发布记录与版本说明见 [GitHub Releases](https://github.com/huangdada12/dsh-qoder-theme/releases)。

## English

An unofficial DeepSeek Harness theme inspired by Qoder CN desktop. It restyles typography, user bubbles, assistant replies and the floating chat card; adds a draggable, locally remembered sidebar width; folds process groups around the model's own output; and shows a **Tab to fill** hint inside an empty composer in place of its default placeholder when the model offers an optional next request via a hidden `qoder-suggest` fence. It makes no network requests, collects no telemetry and reads no session content. It registers one small system-prompt section describing the suggestion format (a `qoder-suggest` fence whose JSON has the single top-level key `qoder-suggest` with `label` and `text`; legacy `label`/`text` payloads are also recognised). Requires DSH `^0.3.0-rc.4 || ^0.4.0-rc.1 || ^0.4.1-alpha.1` and the standard work-step display. Install with `dsh plugin --profile desktop add github:huangdada12/dsh-qoder-theme`, then restart DSH. MIT licensed.
