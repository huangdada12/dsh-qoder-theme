/**
 * Qoder 风格对话主题（Host 半侧）。
 *
 * 样式、过程折叠和推荐操作提示都在 client.js 里完成。Host 半侧只注册一个小的
 * system prompt section，告诉模型如何输出可选的 qoder-suggest 围栏：
 * 客户端会隐藏这个围栏，在输入框为空时显示「Tab 填入：<label>」，
 * 按 Tab 只把 text 填进输入框，不自动发送。
 *
 * 模型没有推荐时不必输出该围栏；停用插件后 section 随之移除。
 */
const SUGGEST_PROTOCOL = [
  '【推荐操作 · Tab 填入】',
  '当回答结束时，如果你确实推荐了一个明确的下一步操作，在最终回答的最后追加且只追加一个围栏代码块（没有推荐就不要写）：',
  '```qoder-suggest',
  '{"qoder-suggest":{"label":"不超过 12 个字的名称","text":"按 Tab 后填入输入框的完整请求"}}',
  '```',
  '- JSON 必须且只能有 `qoder-suggest` 这一个顶层键，其值包含 `label` 和 `text`；不要输出其他键。',
  '- label 用用户的语言，简短（如「运行测试」「继续排查」）。',
  '- text 是可以直接发送的完整请求，具体、可执行，用用户的语言，不超过 200 字。',
  '- 代码块会被界面隐藏并显示为「Tab 填入」提示；按 Tab 只会填入输入框，不会自动发送。',
  '- 只写在最终回答的末尾，不要放进思考、引用块或工具调用参数里。',
].join('\n')

export const inject = ['systemPrompt']

export function apply(ctx) {
  ctx.effect(() => ctx.systemPrompt.section({
    name: 'qoder-theme:qoder-suggest-protocol',
    order: 20002,
    text: SUGGEST_PROTOCOL,
    interpolate: false,
    replacement: '以下为更新后的推荐操作协议，替换先前的同来源协议。',
    retirement: '先前的推荐操作协议已停用。',
  }))
}
