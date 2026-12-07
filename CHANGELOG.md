# Changelog

## [4.0] - 2026-12-08

- 脚本更名为 `WiderWebLLM (formerly Wider Gemini)` / `WiderWebLLM - 加宽 AI 对话区（原加宽 Gemini）`；保留 GreasyFork 原脚本 ID（`552886`）与 `@namespace` 以确保老用户平滑自动更新（如手动重装出现两个脚本，删除旧版 `Wider Gemini` 即可）。
- 修复 Claude（`claude.ai`）网页版适配。
- 针对对话列 `main[data-testid="chat-column"]` 内的 `[data-testid="transcript-row"]`、`.shell-turn`、`.among-rows` 解除 `768px` 宽度上限，并展开 `[data-testid="assistant-message"]`、`.prose`、`.standard-markdown` 正文、代码块与表格。
- 限制用户提问气泡 `[class*="group/bubble"]:has([data-testid="user-message"])` 最大宽度，保持右对齐与紧凑阅读体验。
- 适配底部与新建页输入框 `#dock > form` / `fieldset`（不破坏输入框内左右按钮栏），兼容 Artifacts 分屏布局与超宽屏（≥2560px）。

## [3.8] - 2026-12-07

- 适配新版 Grok（`grok.com`）StyleX（`grok-*`）前端架构，修复旧版 `--content-max-width` 规则失效的问题。
- 在 `#grok-app-root`、`#grok-content-area`、`#grok-page-content` 上覆写 `--grok-page-max-width`、`--grok-table-max-width` 及 `--grok-v28sfo` 等容器宽度变量。
- 通过 `[data-empty-chat-hero]`、`[data-composer]`、`[role="article"]`、`[data-message-bubble]` 等语义锚点加宽首页输入框、会话轮次、表格与回复正文，并支持超宽屏（≥2560px）。
- 移除不再需要的移动端（`<= 600px`）媒体查询规则，聚焦桌面端场景。

## [3.7] - 2026-11-24

- 修复 ChatGPT 未登录 / 无痕模式下脚本失效的问题：适配新版无痕/未登录端（`unauth-mweb` `#web-mobile-root` StyleX 架构）的 `main[data-slot="conversation"]`、`[data-web-mobile-conversation]`、`[data-assistant-markdown]` 与 `[data-slot="composer-replacement"]`。
- 完善 Gemini 未登录态与 Luminous 2026 布局适配：覆写 `--bard-chat-window-max-width-default` 等动态变量，对齐 `user-query`、`.response-container-header`、`model-response-disclaimers` 及 `.initial-input-area-container`，并清除 `.table-block .table-content` 居中内边距实现表格全宽对齐。
- 同步更新超宽屏（≥2560px）与移动端（≤600px）响应式规则。

## [3.6] - 2026-10-16

- 深度适配通义千问 Qwen 国际版（`chat.qwen.ai`、`chat.qwenlm.ai`）与国内版（`qianwen.com`、`tongyi.aliyun.com`）。
- 国际版：精准适配 `.qwen-chat-message`、`.message-input-wrapper`、`.agent-mode-feedback-gate` 等会话流与底部输入框。
- 国内版：精准解限 `[class*="auto-center-wrapper"]`、`[class*="guideContainer"]`、`[class*="inputMotionCarrier"]`，覆盖 `--qianwen-main-area-content-max-width` 等变量与行内样式。
- 修复上一版本选择器未命中导致无法生效的问题，全面支持首屏与会话态。

## [3.5] - 2026-10-16

- 新增通义千问 Qwen 国际版（`chat.qwen.ai`）与国内版（`qianwen.com` / `tongyi.aliyun.com`）网页端适配。
- 覆盖 Qwen 对话主容器、消息列表与底部输入区域（`textarea` 容器）。
- 增加 Qwen 的超宽屏（≥2560px）与移动端响应式适配。

## [3.4] - 2026-10-15

- 新增 DeepSeek（`chat.deepseek.com`）网页版适配。
- 覆盖 DeepSeek 的 `--dsh-chat-content-width`、`--dsh-composer-card-max-width` 与 `--message-list-max-width` 动态变量。
- 针对 DeepSeek 的 `.ds-markdown` 回复正文、代码块、表格及底部输入框进行全宽对齐加宽。
- 增加 DeepSeek 的超宽屏（≥2560px）与移动端响应式适配。

## [3.3] - 2026-10-15

- 新增 Grok（`grok.com` 与 `x.com/i/grok`）网页版适配。
- 覆盖 Grok 的 `--content-max-width` 动态变量与居中对话气泡容器，全面加宽对话内容与输入区域。
- 增加 Grok 的超宽屏（≥2560px）与移动端响应式适配。

## [3.2] - 2026-10-15

- 修复现代 ChatGPT 登录态使用 Tailwind v4 动态 CSS 变量（`--thread-content-max-width` / `max-w-(--thread-content-max-width)`）导致未生效的问题。
- 在 `:root` 与核心容器上全局覆盖 `--thread-content-max-width` 等变量，并针对新版类名进行通配。
- 增加 `@run-at document-start` 与原生 `<style>` 回退注入，保证样式尽早渲染。
- 去除选择器中对 `main` 父容器标签的严格限制，增强跨版本鲁棒性。

## [3.1] - 2026-10-15

- 修复 ChatGPT 登录状态下脚本失效的问题。
- 移除对特定语言 `aria-label`（如英文 `Conversation`、`Response actions`）的选择器依赖，跨语言（中文、英文等）完全兼容。
- 适配 ChatGPT 登录态的 `<article>` 会话组件结构，覆盖 Tailwind `max-w-3xl` 等宽度限制。
- 适配 ChatGPT 底部输入框（Composer），使其与对话内容等宽对齐并居中。
- 完善超宽屏与移动端对 ChatGPT 登录界面的响应式适配。

## [3.0] - 2026-10-15

- 新增 ChatGPT 网页版适配。
- 新增腾讯元宝网页版适配。
- 加宽 Gemini 实际 Markdown 回复正文，而不只是外层容器。
- 覆盖 Gemini 新版正文默认的 `708px` 最大宽度限制。
- 加宽 ChatGPT 回复中的段落、标题、列表、代码块和表格。
- 加宽腾讯元宝 AI 回复内容和输入区域。
- 增加超宽屏和移动端适配，避免横向滚动。
- 统一用户脚本的站点匹配规则。

## [2.6] - 2026-10-15

- 修复 Gemini 新版页面结构导致脚本失效的问题。
- 加宽 Gemini 实际返回内容正文。
- 覆盖 Markdown 正文的 `708px` 宽度限制。

## [2.2]

- 初始版本，适配 Gemini 旧版页面结构。
