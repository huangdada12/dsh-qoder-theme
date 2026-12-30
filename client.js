/* Qoder 风格对话主题（客户端半侧）。
 * 注入限定在对话区的样式；运行中展开最新过程组、折叠旧组，结束后全部折叠；
 * 为可选的 qoder-suggest 围栏显示「Tab 填入」提示并把建议文本填进输入框（不发送）。
 * 不发网络请求、不读取或外传会话内容；只在本机 localStorage 记住侧栏宽度。 */
window.__ModuleLoader__.load({
  id: 'dsh-qoder-theme',
  factory() {
    const STYLE_ATTR = 'data-dsh-qoder-theme'

    const CSS = `
/* ===== Qoder CN 风格对话主题 ===== */
html body {
  --dsh-qoder-font: "Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --dsh-qoder-mono: "Cascadia Code", Consolas, ui-monospace, "SF Mono", Menlo, monospace;
  --dsh-qoder-base-fs: var(--dsh-content-font-size, 14px);
  --dsh-qoder-fs: calc(var(--dsh-qoder-base-fs) * 1.107);
  --dsh-qoder-fs-secondary: calc(var(--dsh-qoder-base-fs) - 1px);
  --dsh-qoder-sidebar-fs: calc(var(--dsh-qoder-base-fs) * 1.077);
  --dsw-font-family: var(--dsh-font-family-text, var(--dsh-qoder-font)), var(--dsh-qoder-font);
  --ds-font-family-code: var(--dsh-font-family-code, var(--dsh-qoder-mono)), var(--dsh-qoder-mono);

  --dsh-qoder-ink: var(--dsw-alias-label-primary);
  --dsh-qoder-muted: var(--dsw-alias-label-tertiary);
  --dsh-qoder-bubble: #f2f4f2;
  --dsh-qoder-bubble-ink: #141414;
  --dsh-qoder-fold-line: #e3e6e9;
  --dsh-qoder-fold-fill: #ffffff;
  --dsh-qoder-fold-ink: #6b7280;
  --dsh-qoder-code-bg: #f6f7f7;
  --dsh-qoder-inline-code-bg: #f1f3f4;
  --dsh-qoder-canvas: #f6f6f6;
  --dsh-qoder-card-line: #e6e6e6;
  --dsh-qoder-card-shadow: 0 1px 2px rgba(15, 23, 42, 0.03), 0 4px 16px rgba(15, 23, 42, 0.05);
  --dsh-qoder-row-selected: #e5e5e5;
  --dsh-qoder-folder: #4b6f5a;
}
body[data-ds-dark-theme] {
  --dsh-qoder-bubble: #232628;
  --dsh-qoder-bubble-ink: #f2f2f0;
  --dsh-qoder-fold-line: rgba(255, 255, 255, 0.14);
  --dsh-qoder-fold-fill: transparent;
  --dsh-qoder-fold-ink: #98a0a8;
  --dsh-qoder-code-bg: #181a1c;
  --dsh-qoder-inline-code-bg: #232628;
  --dsh-qoder-canvas: #181a1c;
  --dsh-qoder-card-line: rgba(255, 255, 255, 0.09);
  --dsh-qoder-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 6px 20px rgba(0, 0, 0, 0.25);
  --dsh-qoder-row-selected: rgba(255, 255, 255, 0.1);
  --dsh-qoder-folder: #8aa896;
}

/* 对话列：以用户的正文字号为基准，整体放大到 1.107 倍（14px → 15.5px）。
   派生变量在 body 上算好再继承，避免在对话列里重定义 --dsh-content-font-size 后循环引用。 */
[data-chat-flow] {
  --dsh-content-font-size: var(--dsh-qoder-fs);
  --dsh-content-font-delta: calc(var(--dsh-qoder-fs) - 14px);
  --dsh-content-font-size-secondary: var(--dsh-qoder-fs-secondary);
  --dsh-content-font-delta-secondary: calc(var(--dsh-qoder-fs-secondary) - 13px);

  --dsw-font-markdown-base: var(--dsh-qoder-fs) / calc(var(--dsh-qoder-fs) * 1.74) var(--dsw-font-family);
  --dsw-font-markdown-base-font-size: var(--dsh-qoder-fs);
  --dsw-font-markdown-base-line-height: calc(var(--dsh-qoder-fs) * 1.74);
  --dsw-font-markdown-base-strong: 600 var(--dsh-qoder-fs) / calc(var(--dsh-qoder-fs) * 1.74) var(--dsw-font-family);
  --dsw-font-markdown-base-strong-font-size: var(--dsh-qoder-fs);
  --dsw-font-markdown-base-strong-line-height: calc(var(--dsh-qoder-fs) * 1.74);
  --dsw-font-markdown-base-italic: italic var(--dsh-qoder-fs) / calc(var(--dsh-qoder-fs) * 1.74) var(--dsw-font-family);
  --dsw-font-markdown-base-strong-italic: italic 600 var(--dsh-qoder-fs) / calc(var(--dsh-qoder-fs) * 1.74) var(--dsw-font-family);

  --dsw-font-markdown-h1: 700 calc(var(--dsh-qoder-fs) * 1.36) / calc(var(--dsh-qoder-fs) * 1.42) var(--dsw-font-family);
  --dsw-font-markdown-h1-font-size: calc(var(--dsh-qoder-fs) * 1.36);
  --dsw-font-markdown-h1-line-height: calc(var(--dsh-qoder-fs) * 1.42);
  --dsw-font-markdown-h2: 700 calc(var(--dsh-qoder-fs) * 1.2) / calc(var(--dsh-qoder-fs) * 1.38) var(--dsw-font-family);
  --dsw-font-markdown-h2-font-size: calc(var(--dsh-qoder-fs) * 1.2);
  --dsw-font-markdown-h2-line-height: calc(var(--dsh-qoder-fs) * 1.38);
  --dsw-font-markdown-h3: 600 calc(var(--dsh-qoder-fs) * 1.04) / calc(var(--dsh-qoder-fs) * 1.5) var(--dsw-font-family);
  --dsw-font-markdown-h3-font-size: calc(var(--dsh-qoder-fs) * 1.04);
  --dsw-font-markdown-h3-line-height: calc(var(--dsh-qoder-fs) * 1.5);
  --dsw-font-markdown-h4: 600 var(--dsh-qoder-fs) / calc(var(--dsh-qoder-fs) * 1.6) var(--dsw-font-family);
  --dsw-font-markdown-h4-font-size: var(--dsh-qoder-fs);
  --dsw-font-markdown-h4-line-height: calc(var(--dsh-qoder-fs) * 1.6);

  --dsw-alias-markdown-code-block: var(--dsh-qoder-code-bg);
  --dsw-alias-markdown-code-block-banner: var(--dsh-qoder-code-bg);
  --dsw-alias-markdown-inline-code: var(--dsh-qoder-inline-code-bg);
  --dsw-radius-lg: 12px;
}

/* 用户消息：中性浅灰、大圆角、无边框无阴影。
   DSH 原生的 .userStack 把用户气泡限制在列宽的 70.2%（约 525px），这里放宽到整列，
   让长输入像 Qoder 那样铺开成一条长气泡；短输入仍按内容自适应。 */
html body [data-chat-flow-kind="user"] :has(> [data-message-bubble]) {
  max-width: 100%;
}
html body [data-message-bubble] {
  background: var(--dsh-qoder-bubble);
  color: var(--dsh-qoder-bubble-ink);
  border-radius: 16px;
  padding: 8px 18px;
  font-size: var(--dsh-qoder-fs);
  line-height: 1.6;
  letter-spacing: 0.01em;
  box-shadow: none;
}

/* 用户消息的时间戳与复制按钮改为悬停或键盘聚焦时出现（触屏保持常显） */
@media (hover: hover) {
  [data-chat-flow-kind="user"] [data-clock="start"] {
    opacity: 0;
    transition: opacity 80ms ease;
  }
  [data-chat-flow-kind="user"]:hover [data-clock="start"],
  [data-chat-flow-kind="user"]:focus-within [data-clock="start"] {
    opacity: 1;
  }
}

/* 助手回答：文档式排版，段落、标题、列表与行内代码的间距和质感对齐 Qoder 的阅读节奏 */
html body [data-chat-flow-kind="assistant-step"] p { margin: 15px 0; }
html body [data-chat-flow-kind="assistant-step"] h1,
html body [data-chat-flow-kind="assistant-step"] h2,
html body [data-chat-flow-kind="assistant-step"] h3,
html body [data-chat-flow-kind="assistant-step"] h4 { margin: 22px 0 10px; }
html body [data-chat-flow-kind="assistant-step"] ul,
html body [data-chat-flow-kind="assistant-step"] ol { margin: 14px 0; padding-left: 22px; }
html body [data-chat-flow-kind="assistant-step"] li:not(:first-child) { margin-top: 6px; }
html body [data-chat-flow-kind="assistant-step"] li::marker { color: var(--dsw-alias-label-tertiary); }
html body [data-chat-flow-kind="assistant-step"] li > p { margin: 6px 0; }
html body [data-chat-flow-kind="assistant-step"] strong { font-weight: 560; color: inherit; }
/* 行内代码：柔和浅灰底、无边框、接近正文字号的等宽字体，可跨行且每行圆角（对齐 Qoder 的行内代码观感） */
html body [data-chat-flow-kind="assistant-step"] :not(pre) > code {
  display: inline !important;
  border: 0 !important;
  border-radius: 5px !important;
  padding: 1px 6px !important;
  font-family: var(--ds-font-family-code) !important;
  font-size: 0.92em !important;
  line-height: 1.5 !important;
  font-weight: 400 !important;
  background: var(--dsh-qoder-inline-code-bg) !important;
  color: var(--dsh-qoder-ink) !important;
  vertical-align: baseline;
  white-space: normal;
  overflow-wrap: anywhere;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

/* 整轮过程折叠条（完成后出现，如“已完成，用时 14 秒”） */
html body button[data-turn-process] {
  height: auto;
  min-height: 22px;
  padding: 0;
  border: 0;
  gap: 10px;
  align-items: center;
  color: var(--dsh-qoder-fold-ink);
  font-size: var(--dsh-qoder-fs);
  line-height: 1.5;
}
html body button[data-turn-process] > svg {
  order: -1;
  flex: none;
  width: 18px;
  height: 18px;
  margin: 0;
  padding: 4px;
  box-sizing: border-box;
  border: 1px solid var(--dsh-qoder-fold-line);
  border-radius: 6px;
  background: var(--dsh-qoder-fold-fill);
  color: var(--dsh-qoder-fold-ink);
  transform: rotate(-90deg);
  transition: transform 120ms ease;
}
html body button[data-turn-process][data-open] > svg { transform: rotate(0deg); }

/* 过程组标题（运行中实时步骤 / 完成后组列表）：小圆角方框箭头 + 灰色摘要 */
html body [data-step-process] > div > button[aria-expanded] {
  gap: 10px;
  align-items: center;
  min-height: 24px;
  padding: 0;
  color: var(--dsh-qoder-fold-ink);
  font-size: var(--dsh-qoder-fs);
  line-height: 1.5;
}
html body [data-step-process] > div > button[aria-expanded] > span:first-child {
  width: 18px;
  height: 18px;
  flex: none;
  box-sizing: border-box;
  border: 1px solid var(--dsh-qoder-fold-line);
  border-radius: 6px;
  background: var(--dsh-qoder-fold-fill);
  color: var(--dsh-qoder-fold-ink);
}
html body [data-step-process] > div > button[aria-expanded] [data-step-process-icon] { display: none; }
/* 组标题只显示「执行工具 N 次」计数，不再显示实时过程文案或工具细节 */
html body [data-step-process] > div > button[aria-expanded] > :not(:first-child) { display: none !important; }
html body [data-step-process] > div > button[aria-expanded][data-qoder-label]::after {
  content: attr(data-qoder-label);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--dsh-qoder-fs);
  line-height: 1.5;
  color: inherit;
}
html body [data-step-process] > div > button[aria-expanded] [data-step-process-chevron] { opacity: 1; }
html body [data-step-process] > div > button[aria-expanded] [data-step-process-chevron] svg {
  width: 10px;
  height: 10px;
  transform: rotate(-90deg);
  transition: transform 120ms ease;
}
html body [data-step-process] > div > button[aria-expanded="true"] [data-step-process-chevron] svg { transform: rotate(180deg); }
html body [data-step-process] > div > button[aria-expanded="true"] { padding-bottom: 6px; }
/* 展开的过程组内容：缩进到标题文字下方，并在组内限制高度滚动，标题始终留在视野里 */
html body [data-step-process]:not([data-group-expanded-mode]) > [data-step-process-body] {
  margin-left: 9px;
  padding-left: 24px;
  border-left: 1px solid var(--dsh-qoder-fold-line);
}
html body [data-step-process]:not([data-group-expanded-mode]) > [data-step-process-body]:not([hidden]) {
  max-height: min(160px, 22vh) !important;
  overflow-y: auto !important;
  overscroll-behavior-y: auto;
  scrollbar-gutter: stable;
}

/* 不显示整轮的「已完成，用时 X」折叠条：每轮过程改由各个过程组自己的折叠条呈现，
   与正常输出的正文段落交替出现（Qoder 的「执行工具 N 次」夹在叙述之间）。 */
html body [data-chat-flow-kind="turn-process"] { display: none !important; }
/* 折叠按钮文字与展开的过程内容都使用正文字号；颜色保持折叠区的灰色，不与正文同色。 */
html body [data-step-process-body],
html body [data-step-process-body] *,
html body [data-step-process-content],
html body [data-step-process-content] * { font-size: var(--dsh-qoder-fs) !important; }
html body [data-chat-running] { font-size: var(--dsh-qoder-fs-secondary); }

/* 输入框：placeholder 与已输入文字都用正文字号（颜色保持输入框自己的）。
   不能用 contenteditable="true" 当选择条件：DSH 在发送中会临时把输入框设为
   contenteditable="false"，那样字号会掉回原生 14px，消息落进会话后又跳回 15.5px。
   data-composer-input 在普通、发送中、禁用等所有状态下都保留，用它最稳定。 */
html body div:has(> [data-composer-input]) { font-size: var(--dsh-qoder-fs) !important; }
html body [data-composer-input],
html body [data-composer-input] * { font-size: var(--dsh-qoder-fs) !important; }
html body [data-composer-input] { line-height: 1.65 !important; }

/* ===== 布局：侧栏可拖拽调宽、对话列左移、快速跳转条移到右侧 ===== */
/* frame 的 grid 列由脚本读取原始 inline 值后写到 --qoder-cols；!important 压过 React 的 inline style */
html body [data-qoder-frame] { grid-template-columns: var(--qoder-cols) !important; }

/* 侧栏右缘的拖拽手柄：复用 DSH 原生手柄节点，改由插件接管宽度。
   原生最小宽度是 264px，插件允许缩到 160px；上限 280px 即 DSH 原始宽度。
   只在展开态显示；折叠成 rail 时脚本会撤销 data-qoder-resizable，手柄随之隐藏。 */
html body [data-qoder-frame] [data-side="sidebar"] { display: none !important; }
html body [data-qoder-frame][data-qoder-resizable] [data-side="sidebar"] {
  display: block !important;
  left: var(--qoder-sidebar-w, 220px) !important;
  top: var(--dsh-windows-titlebar-height, 0px) !important;
  bottom: 0 !important;
  width: 12px !important;
  margin-left: -6px !important;
  background: transparent !important;
  z-index: 30 !important;
  cursor: col-resize !important;
}
html body [data-qoder-frame][data-qoder-resizable] [data-side="sidebar"]::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 44px;
  margin: -22px 0 0 -1.5px;
  border-radius: 999px;
  background: transparent;
  transition: background 120ms ease;
}
html body [data-qoder-frame][data-qoder-resizable] [data-side="sidebar"]:hover::after,
html body [data-qoder-frame][data-qoder-resizable] [data-side="sidebar"]:active::after { background: #c4c8cc; }
html body[data-ds-dark-theme] [data-qoder-frame][data-qoder-resizable] [data-side="sidebar"]:hover::after,
html body[data-ds-dark-theme] [data-qoder-frame][data-qoder-resizable] [data-side="sidebar"]:active::after { background: rgba(255, 255, 255, 0.24); }
html body[data-qoder-resizing] * { cursor: col-resize !important; user-select: none !important; }

/* ===== 侧栏：贴近 Qoder 的字号、图标、灰度与选中态 ===== */
html body [data-qoder-sidebar] {
  width: var(--qoder-sidebar-w, 220px) !important;
  --dsh-sidebar-inline-padding: 6px;
  --dsh-sidebar-row-padding: 10px;
  font-size: var(--dsh-qoder-sidebar-fs);
}
/* 导航行：跟随「设置 → 通用 → 正文字号」等比缩放（默认 13px → 14px）、灰色线性图标、更舒展的行高 */
html body [data-qoder-sidebar] button[class*="_panelRow"] {
  min-height: calc(var(--dsh-qoder-sidebar-fs) + 18px);
  padding: 5px 8px;
  gap: 9px;
  border-radius: 8px;
  font-size: var(--dsh-qoder-sidebar-fs);
  color: var(--dsw-alias-label-primary);
}
html body [data-qoder-sidebar] [class*="_panelGlyph"] { color: var(--dsw-alias-label-secondary); }
html body [data-qoder-sidebar] [class*="_panelGlyph"] svg { width: 17px; height: 17px; }
html body [data-qoder-sidebar] [class*="_panelTitle"] { font-size: var(--dsh-qoder-sidebar-fs); line-height: 1.57; font-weight: 400; }
/* 新会话按钮：Qoder 的「新的任务」是一条无边框的普通行，而不是居中的白色大按钮 */
html body [data-qoder-sidebar] button[class*="_newSession"] {
  height: calc(var(--dsh-qoder-sidebar-fs) + 20px);
  padding: 0 8px;
  justify-content: flex-start;
  font-size: var(--dsh-qoder-sidebar-fs);
  font-weight: 400;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 0;
  border-radius: 8px;
  box-shadow: none;
}
html body [data-qoder-sidebar] button[class*="_newSession"]:hover { background: rgba(15, 23, 42, 0.05); }
html body [data-qoder-sidebar] button[class*="_newSession"] [class*="_newSessionContent"] { justify-content: flex-start; gap: 9px; }
html body [data-qoder-sidebar] button[class*="_newSession"] [class*="_newSessionLabelMask"] { text-align: left; }
html body [data-qoder-sidebar] button[class*="_newSession"] svg { width: 17px; height: 17px; color: var(--dsw-alias-label-secondary); }
html body [data-qoder-sidebar] [class*="_brandName"] { font-size: calc(var(--dsh-qoder-sidebar-fs) * 1.143); }
html body [data-qoder-sidebar] button[class*="_iconButton"] svg { width: 18px; height: 18px; }
/* 工作区标题与右侧小图标：更淡的灰色 */
html body [data-qoder-sidebar] [class*="_sectionHeader"] { color: var(--dsw-alias-label-tertiary); }
html body [data-qoder-sidebar] [class*="_sectionLabel"] { font-size: calc(var(--dsh-qoder-sidebar-fs) * 0.93); }
html body [data-qoder-sidebar] [class*="_searchInput"] { font-size: calc(var(--dsh-qoder-sidebar-fs) * 0.93); }
html body [data-qoder-sidebar] [class*="_searchButton"] svg { width: 15px; height: 15px; }
html body [data-qoder-sidebar] [class*="_headerActions"] svg { width: 16px; height: 16px; }
/* 工作区文件夹：换成 Qoder 的墨绿色「打开的文件夹」线框图标（原为 DSH 的蓝色/灰色图标）。
   用 CSS 遮罩替换：隐藏原 svg，用 Qoder 风格 path 裁出图标，颜色取自 --dsh-qoder-folder。 */
html body [data-qoder-sidebar] [class*="_projectRow"] { gap: 8px; }
html body [data-qoder-sidebar] [class*="_folder"] {
  background-color: var(--dsh-qoder-folder) !important;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2'/%3E%3C/svg%3E") center / 16px 16px no-repeat !important;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2'/%3E%3C/svg%3E") center / 16px 16px no-repeat !important;
}
html body [data-qoder-sidebar] [class*="_folder"] svg { display: none !important; }
/* 工作区树里的文字统一为次级灰（工作区名、会话名，含选中项），不要黑色 */
html body [data-qoder-sidebar] [class*="_projectRow"] [class*="_title"] {
  font-size: var(--dsh-qoder-sidebar-fs) !important;
  color: var(--dsw-alias-label-secondary) !important;
}
/* 会话列表：文字统一次级灰，字号跟随正文字号；选中行是 Qoder 的浅灰圆角底（#e5e5e5） */
html body [data-qoder-sidebar] [class*="_sessionRow"] { border-radius: 8px; }
html body [data-qoder-sidebar] [class*="_sessionRow"] [class*="_text"],
html body [data-qoder-sidebar] [class*="_sessionRow"] [class*="_travel"] {
  color: var(--dsw-alias-label-secondary) !important;
  font-size: var(--dsh-qoder-sidebar-fs) !important;
}
html body [data-qoder-sidebar] [class*="_sessionRow"] [class*="timestamp"] { font-size: calc(var(--dsh-qoder-sidebar-fs) * 0.72); }
html body [data-qoder-sidebar] [class*="_sessionRow"][class*="_selected"] { background: var(--dsh-qoder-row-selected) !important; }

/* ===== 主对话区：白色圆角卡片浮在浅灰画布上（对齐 Qoder 的悬浮观感） ===== */
html body [data-qoder-frame] {
  --dsw-specific-sidebar-fill: var(--dsh-qoder-canvas) !important;
  background: var(--dsh-qoder-canvas) !important;
}
html body [data-qoder-frame] > [class*="_sidebarCol"] { background: transparent !important; border-right-color: transparent !important; }
html body [data-qoder-frame] > [class*="_centerCol"] {
  margin: 8px 10px 10px 10px;
  box-sizing: border-box;
  border-radius: 16px !important;
  border: 1px solid var(--dsh-qoder-card-line);
  box-shadow: var(--dsh-qoder-card-shadow);
  background: var(--dsw-alias-bg-base);
}

/* 对话快速跳转条（TurnNavigator）：从对话列左侧的 gutter 移到右侧。
   注意 :has() 不能嵌套，这里用单层 :has(> nav button[data-index]) 选中 slot。 */
html body div:has(> nav button[data-index]) {
  left: auto !important;
  right: 0 !important;
  /* 主对话里 slot 是 position: sticky（不是 absolute），right 不会移动静态位置；
     它在 flex column 的 ChatView frame 里，用 margin-left:auto 把这一列推到右侧。 */
  margin-left: auto !important;
}
html body nav[aria-label]:has(button[data-index]) {
  left: auto !important;
  right: 12px !important;
}
html body nav[aria-label]:has(button[data-index]) [role="tooltip"] {
  left: auto !important;
  right: calc(100% + 10px) !important;
}
html body nav[aria-label]:has(button[data-index]) button[data-index]::before {
  left: auto !important;
  right: 0 !important;
  transform-origin: right center !important;
}

/* ===== 推荐操作：模型用 qoder-suggest 围栏给出，按 Tab 填入空输入框 ===== */
html body .md-code-block[data-qoder-suggest-block] { display: none !important; }
/* 推荐提示显示时隐藏输入框的原生占位文案，由同样式的纯文字提示在它的位置代替 */
html body[data-qoder-suggest-active] [data-composer-placeholder] { visibility: hidden !important; }
html body [data-qoder-suggest-hint] {
  position: fixed;
  z-index: 60;
  max-width: min(620px, 70vw);
  color: var(--dsw-alias-label-caption);
  font-size: var(--dsh-qoder-fs-secondary);
  line-height: 1.65;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  user-select: none;
}
`

    const SIDEBAR_WIDTH_KEY = 'dsh.qoder.sidebarWidth'
    const SIDEBAR_WIDTH_DEFAULT = 220
    const SIDEBAR_WIDTH_MIN = 160
    const SIDEBAR_WIDTH_MAX = 280 // DSH 侧栏原始宽度上限

    function whenBody(fn) {
      if (document.body) return fn()
      const onReady = () => fn()
      document.addEventListener('DOMContentLoaded', onReady, { once: true })
      return () => document.removeEventListener('DOMContentLoaded', onReady)
    }

    /** 运行中：只保留最新过程组展开；结束后：把该轮的过程组全部折叠。 */
    function startAutoFold() {
      let disposed = false
      let scheduled = false
      let raf = 0
      let latestKey = null
      let runningTurn = null
      let observer = null
      let sidebarWidth = SIDEBAR_WIDTH_DEFAULT
      let drag = null
      let suggestion = null
      let hintEl = null
      try {
        const saved = Number(localStorage.getItem(SIDEBAR_WIDTH_KEY))
        if (Number.isFinite(saved) && saved > 0) {
          sidebarWidth = Math.min(SIDEBAR_WIDTH_MAX, Math.max(SIDEBAR_WIDTH_MIN, Math.round(saved)))
        }
      } catch (_) { /* localStorage 不可用时用默认宽度 */ }

      const isVisible = (el) => el.getClientRects().length > 0 && !el.closest('[hidden]')
      const headerOf = (group) => group.querySelector(':scope > div > button[aria-expanded]')
        || group.querySelector('button[aria-expanded]')
      const escapeAttr = (value) => (window.CSS && typeof window.CSS.escape === 'function'
        ? window.CSS.escape(value)
        : value.replace(/["\\]/g, '\\$&'))

      /** 点击按钮时临时屏蔽 focus，避免抢走输入框焦点。 */
      function clickWithoutFocus(btn) {
        const hadOwn = Object.prototype.hasOwnProperty.call(btn, 'focus')
        const own = hadOwn ? btn.focus : undefined
        Object.defineProperty(btn, 'focus', { value: function () {}, configurable: true, writable: true })
        try { btn.click() } catch (_) { /* 忽略已卸载节点 */ }
        if (hadOwn) Object.defineProperty(btn, 'focus', { value: own, configurable: true, writable: true })
        else delete btn.focus
      }

      /** 模拟点击会走 React 的 onClick；临时屏蔽按钮的 focus，避免抢走输入框焦点。 */
      function setExpanded(group, open) {
        const btn = headerOf(group)
        if (!btn) return
        if ((btn.getAttribute('aria-expanded') === 'true') === open) return
        clickWithoutFocus(btn)
      }

      /**
       * 把每个过程组的标题按钮文案改成「执行工具 N 次」（N 为组内 tool-call 行数）。
       * 写在按钮的 data-qoder-label 属性上，由 CSS ::after 显示；不改 React 渲染的文本节点。
       */
      function labelGroups() {
        const groups = document.querySelectorAll('[data-step-process]')
        for (const g of groups) {
          const btn = headerOf(g)
          if (!btn) continue
          const tools = g.querySelectorAll('[data-chat-flow-kind="tool-call"]').length
          const label = tools > 0 ? '执行工具 ' + tools + ' 次' : '思考过程'
          if (btn.getAttribute('data-qoder-label') !== label) {
            btn.setAttribute('data-qoder-label', label)
            btn.setAttribute('aria-label', label)
          }
          // 不再把思考摘要当正文展示：清掉旧版本写入的属性（如存在）
          if (g.hasAttribute('data-qoder-prose')) g.removeAttribute('data-qoder-prose')
        }
      }

      /** 记住用户拖出来的侧栏宽度（只存在本机 localStorage，不改 DSH 自己的设置）。 */
      function persistSidebarWidth() {
        try { localStorage.setItem(SIDEBAR_WIDTH_KEY, String(sidebarWidth)) } catch (_) {}
      }

      function setSidebarWidth(next) {
        if (!Number.isFinite(next)) return
        sidebarWidth = Math.min(SIDEBAR_WIDTH_MAX, Math.max(SIDEBAR_WIDTH_MIN, Math.round(next)))
        markLayout()
      }

      /**
       * 布局调整：把用户设定的宽度写到 --qoder-sidebar-w / --qoder-cols（不改 React 的 inline 宽度）。
       * 只在展开态生效；折叠 rail（侧栏宽 0、首轨为 0）或窄屏抽屉时撤销接管，让原生折叠生效。
       */
      function markLayout() {
        try {
          // 从折叠按钮向上找带 inline grid-template-columns 的 AppFrame。
          // 不能依赖 [data-qoder-frame]：折叠时侧栏 DOM 仍在（只是宽 0），插件重载后要先能重新找到它。
          const toggle = document.querySelector('[data-sidebar-toggle]')
          let frame = toggle
          while (frame && !(frame.style && frame.style.gridTemplateColumns)) frame = frame.parentElement
          if (!frame) frame = document.querySelector('[data-qoder-frame]')
          for (const el of document.querySelectorAll('[data-qoder-frame]')) {
            if (el !== frame) el.removeAttribute('data-qoder-frame')
          }
          if (!frame || !frame.style) return
          if (!frame.hasAttribute('data-qoder-frame')) frame.setAttribute('data-qoder-frame', '')
          const cols = frame.style.gridTemplateColumns
          if (!cols) return
          const first = parseFloat(cols.trim().split(/\s+/)[0])
          // 展开态的侧栏根：按钮往上、到 frame 之前，带 inline width 的祖先（折叠后 width 为空）。
          let sb = null
          let p = toggle ? toggle.parentElement : null
          while (p && p !== frame) {
            if (p.style && p.style.width) { sb = p; break }
            p = p.parentElement
          }
          const expanded = !!sb && first >= 200
          for (const el of document.querySelectorAll('[data-qoder-sidebar]')) {
            if (el !== sb || !expanded) el.removeAttribute('data-qoder-sidebar')
          }
          if (!expanded) {
            // 折叠态/抽屉：把 --qoder-cols 同步为原生 inline 值（例如 0px minmax(0,1fr) 0px）。
            // 不能直接删掉变量：那样 !important 声明会失效成 grid-template-columns:none，
            // 三个 grid 子项会掉进隐式列，主卡片反而被挤成三等份。
            frame.removeAttribute('data-qoder-resizable')
            if (frame.style.getPropertyValue('--qoder-cols') !== cols) frame.style.setProperty('--qoder-cols', cols)
            return
          }
          if (!sb.hasAttribute('data-qoder-sidebar')) sb.setAttribute('data-qoder-sidebar', '')
          frame.setAttribute('data-qoder-resizable', '')
          frame.style.setProperty('--qoder-sidebar-w', sidebarWidth + 'px')
          const next = cols.replace(/^\S+/, sidebarWidth + 'px')
          if (frame.style.getPropertyValue('--qoder-cols') !== next) frame.style.setProperty('--qoder-cols', next)
        } catch (_) {}
      }

      /**
       * 把可折叠的已完成轮次设为「整轮展开」（按钮本身被样式隐藏）。
       * 这样每轮的过程内容按组显示为一个个折叠条，而不是被整轮按钮收成一坨。
       */
      function revealCompletedTurns() {
        const buttons = document.querySelectorAll('button[data-turn-process][aria-expanded="false"]:not(:disabled)')
        for (const btn of buttons) clickWithoutFocus(btn)
      }

      // —— 推荐操作：模型在回复末尾用 ```qoder-suggest JSON 围栏推荐一个下一步操作。
      //    围栏在界面里隐藏；输入框为空时显示「Tab 填入」提示，按 Tab 把 text 填进输入框。
      const SUGGEST_LANG = 'qoder-suggest'
      const suggestionCache = new WeakMap()

      function composerInput() {
        return document.querySelector('[data-composer-input]')
      }

      function composerEmpty(ed) {
        if (!ed) return false
        const txt = (ed.innerText || '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim()
        if (txt) return false
        // 输入框里可能有 chip / 附件 / 图片（Lexical 的非文本节点），同样视为非空
        return !ed.querySelector('[contenteditable="false"], img, [data-lexical-decorator]')
      }

      /**
       * 推荐协议 v2：{"qoder-suggest":{"label":"…","text":"…"}}。
       * 顶层键唯一，避免把正文里普通的 {label,text} JSON 示例误判成推荐。
       * 旧版 {"label":"…","text":"…"}（仅这两个键）仍然识别，用于兼容历史消息。
       */
      function suggestionOf(data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) return null
        const keys = Object.keys(data)
        let payload = null
        if (keys.length === 1 && keys[0] === SUGGEST_LANG) payload = data[SUGGEST_LANG]
        else if (keys.length === 2 && keys.includes('label') && keys.includes('text')) payload = data
        if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null
        const payloadKeys = Object.keys(payload)
        if (payloadKeys.some((k) => k !== 'label' && k !== 'text')) return null
        const text = typeof payload.text === 'string' ? payload.text.trim() : ''
        if (!text || text.length > 2000) return null
        let label = typeof payload.label === 'string' ? payload.label.trim() : ''
        if (label.length > 24) label = label.slice(0, 24) + '…'
        return { text, label: label || text.slice(0, 16) }
      }

      function parseSuggestion(block) {
        const codeEl = block.querySelector('pre code') || block.querySelector('code')
        if (!codeEl) return null
        const raw = (codeEl.textContent || '').replace(/\u200B/g, '').trim()
        const cached = suggestionCache.get(block)
        if (cached && cached.raw === raw) return cached.parsed
        let parsed = null
        // 0.4.x 的代码块工具栏对未知语言统一显示「代码块」，不再暴露 qoder-suggest 字样，
        // 所以按约定 JSON 结构识别；长度上限避免对普通大段 JSON 做无谓解析。
        if (raw && raw.length <= 16000 && raw.charCodeAt(0) === 123 && raw.charCodeAt(raw.length - 1) === 125) {
          try { parsed = suggestionOf(JSON.parse(raw)) } catch (_) { parsed = null }
        }
        suggestionCache.set(block, { raw, parsed })
        return parsed
      }

      function findSuggestion() {
        const all = Array.from(document.querySelectorAll('[data-chat-flow] .md-code-block'))
        const blocks = []
        for (const b of all) {
          const valid = parseSuggestion(b) !== null
          const marked = b.hasAttribute('data-qoder-suggest-block')
          // 推荐块无论是否可用都不显示在正文里；不再符合结构的块恢复显示
          if (valid && !marked) b.setAttribute('data-qoder-suggest-block', '')
          else if (!valid && marked) b.removeAttribute('data-qoder-suggest-block')
          if (valid) blocks.push(b)
        }
        if (blocks.length === 0) return null
        const block = blocks[blocks.length - 1]
        // 只认当前这一轮（最后一条用户消息之后）的建议，旧轮次的不再显示
        const users = document.querySelectorAll('[data-chat-flow-kind="user"]')
        const lastUser = users.length ? users[users.length - 1] : null
        if (lastUser) {
          const rel = lastUser.compareDocumentPosition(block)
          if (!(rel & Node.DOCUMENT_POSITION_FOLLOWING)) return null
        }
        const parsed = parseSuggestion(block)
        return parsed ? { ...parsed, block } : null
      }

      function removeHint() {
        if (hintEl) { hintEl.remove(); hintEl = null }
        if (document.body) document.body.removeAttribute('data-qoder-suggest-active')
      }

      function renderSuggestion() {
        const found = findSuggestion()
        suggestion = found
        const ed = composerInput()
        if (!found || !ed || !composerEmpty(ed)) { removeHint(); return }
        if (!hintEl) {
          hintEl = document.createElement('div')
          hintEl.setAttribute('data-qoder-suggest-hint', '')
          document.body.appendChild(hintEl)
        }
        const nextText = 'Tab 填入：' + found.label
        if (hintEl.textContent !== nextText) hintEl.textContent = nextText
        if (document.body) document.body.setAttribute('data-qoder-suggest-active', '')
        // 放在输入框内原生占位文案（「发消息或创建任务…」）的位置，替代它显示。
        const placeholder = ed.parentElement ? ed.parentElement.querySelector('[data-composer-placeholder]') : null
        // 纯文字，不带任何框体；字体、字号、行高直接取原生占位元素的实测计算值，颜色共用同一个主题变量。
        const fontSource = placeholder && placeholder.getClientRects().length > 0 ? placeholder : ed
        const textStyle = getComputedStyle(fontSource)
        for (const prop of ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'fontVariant', 'letterSpacing', 'lineHeight']) {
          hintEl.style[prop] = textStyle[prop]
        }
        if (placeholder && placeholder.getClientRects().length > 0) {
          const r = placeholder.getBoundingClientRect()
          hintEl.style.maxWidth = Math.max(80, Math.round(r.width)) + 'px'
          hintEl.style.left = Math.round(r.left) + 'px'
          hintEl.style.top = Math.round(r.top) + 'px'
        } else {
          // 个别状态下原生占位节点没有渲染：退回到输入区自身的内边距位置。
          const r = ed.getBoundingClientRect()
          const pl = parseFloat(textStyle.paddingLeft) || 0
          const pr = parseFloat(textStyle.paddingRight) || 0
          const pt = parseFloat(textStyle.paddingTop) || 0
          hintEl.style.maxWidth = Math.max(80, Math.round(r.width - pl - pr)) + 'px'
          hintEl.style.left = Math.round(r.left + pl) + 'px'
          hintEl.style.top = Math.round(r.top + pt) + 'px'
        }
      }

      function onSuggestionKeyDown(ev) {
        if (ev.key !== 'Tab' || ev.shiftKey || ev.ctrlKey || ev.altKey || ev.metaKey || ev.defaultPrevented) return
        const target = ev.target instanceof Element ? ev.target : null
        const ed = target ? target.closest('[data-composer-input]') : null
        if (!ed || !composerEmpty(ed)) return
        const s = findSuggestion()
        if (!s) return
        ev.preventDefault()
        ev.stopPropagation()
        ed.focus()
        let ok = false
        try { ok = document.execCommand('insertText', false, s.text) } catch (_) {}
        if (!ok) {
          try {
            const dt = new DataTransfer()
            dt.setData('text/plain', s.text)
            ed.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }))
          } catch (_) {}
        }
        schedule()
      }

      function evaluate() {
        if (disposed) return
        markLayout()
        renderSuggestion()
        const running = document.querySelector('[data-chat-running]:not([data-holding])') !== null
        revealCompletedTurns()
        labelGroups()
        if (running) {
          const visible = Array.from(document.querySelectorAll('[data-step-process]')).filter(isVisible)
          if (visible.length === 0) return
          const latest = visible[visible.length - 1]
          const turn = latest.getAttribute('data-chat-turn')
          const key = latest.getAttribute('data-chat-group-key') || latest.getAttribute('data-chat-flow-key') || ''
          if (key === latestKey && turn === runningTurn) return
          latestKey = key
          runningTurn = turn
          // 只展开最新组；同轮更早的组和仍可见的历史轮次组都折叠
          for (const g of visible) setExpanded(g, g === latest)
          return
        }
        if (latestKey !== null || runningTurn !== null) {
          // 运行结束：所有仍可见的过程组全部折叠（含因插话而强制展开的历史轮次）
          const groups = Array.from(document.querySelectorAll('[data-step-process]')).filter(isVisible)
          for (const g of groups) setExpanded(g, false)
        }
        latestKey = null
        runningTurn = null
      }

      function schedule() {
        if (disposed || scheduled) return
        scheduled = true
        raf = requestAnimationFrame(() => { scheduled = false; evaluate() })
      }

      // —— 侧栏拖拽：拦截原生手柄的 pointerdown，由插件直接改宽度；双击恢复默认 220px ——
      const sidebarHandleOf = (target) => (target instanceof Element
        ? target.closest('[data-qoder-frame][data-qoder-resizable] [data-side="sidebar"]')
        : null)
      function onPointerDown(ev) {
        if (ev.button !== 0) return
        const handle = sidebarHandleOf(ev.target)
        if (!handle) return
        ev.preventDefault()
        ev.stopPropagation()
        drag = { startX: ev.clientX, startWidth: sidebarWidth, pointerId: ev.pointerId, handle }
        try { handle.setPointerCapture(ev.pointerId) } catch (_) {}
        document.body.setAttribute('data-qoder-resizing', '')
      }
      function onPointerMove(ev) {
        if (!drag || ev.pointerId !== drag.pointerId) return
        ev.preventDefault()
        setSidebarWidth(drag.startWidth + ev.clientX - drag.startX)
      }
      function endSidebarDrag(ev) {
        if (!drag || (ev && ev.pointerId !== undefined && ev.pointerId !== drag.pointerId)) return
        const handle = drag.handle
        drag = null
        document.body.removeAttribute('data-qoder-resizing')
        try {
          if (ev && handle.hasPointerCapture && handle.hasPointerCapture(ev.pointerId)) handle.releasePointerCapture(ev.pointerId)
        } catch (_) {}
        persistSidebarWidth()
        schedule()
      }
      function onDoubleClick(ev) {
        if (!sidebarHandleOf(ev.target)) return
        ev.preventDefault()
        setSidebarWidth(SIDEBAR_WIDTH_DEFAULT)
        persistSidebarWidth()
      }
      document.addEventListener('pointerdown', onPointerDown, true)
      document.addEventListener('dblclick', onDoubleClick, true)
      document.addEventListener('keydown', onSuggestionKeyDown, true)
      window.addEventListener('pointermove', onPointerMove, true)
      window.addEventListener('pointerup', endSidebarDrag, true)
      window.addEventListener('pointercancel', endSidebarDrag, true)
      window.addEventListener('blur', endSidebarDrag)

      observer = new MutationObserver(schedule)
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-chat-running', 'data-holding', 'hidden'],
      })
      window.addEventListener('resize', schedule)
      schedule()

      return () => {
        disposed = true
        if (observer) observer.disconnect()
        if (raf) cancelAnimationFrame(raf)
        window.removeEventListener('resize', schedule)
        document.removeEventListener('pointerdown', onPointerDown, true)
        document.removeEventListener('dblclick', onDoubleClick, true)
        document.removeEventListener('keydown', onSuggestionKeyDown, true)
        window.removeEventListener('pointermove', onPointerMove, true)
        window.removeEventListener('pointerup', endSidebarDrag, true)
        window.removeEventListener('pointercancel', endSidebarDrag, true)
        window.removeEventListener('blur', endSidebarDrag)
        document.body.removeAttribute('data-qoder-resizing')
        removeHint()
        for (const el of document.querySelectorAll('[data-qoder-suggest-block]')) el.removeAttribute('data-qoder-suggest-block')
        for (const el of document.querySelectorAll('[data-qoder-frame]')) {
          el.removeAttribute('data-qoder-frame')
          el.removeAttribute('data-qoder-resizable')
          el.style.removeProperty('--qoder-cols')
          el.style.removeProperty('--qoder-sidebar-w')
        }
        for (const el of document.querySelectorAll('[data-qoder-sidebar]')) el.removeAttribute('data-qoder-sidebar')
      }
    }

    return {
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style')
          style.setAttribute(STYLE_ATTR, '')
          style.textContent = CSS
          document.head.appendChild(style)
          let stop = () => {}
          const cancelWait = whenBody(() => { stop = startAutoFold() })
          return () => {
            if (cancelWait) cancelWait()
            stop()
            style.remove()
          }
        }, 'qoder-theme: styles and process folding')
      },
    }
  },
})
