// ==UserScript==
// @name         WiderWebLLM (formerly Wider Gemini)
// @name:zh-CN   WiderWebLLM - 加宽 AI 对话区（原加宽 Gemini）
// @namespace    http://tampermonkey.net/
// @version      4.0
// @description  Widen the conversation area on Gemini, ChatGPT, Claude, Yuanbao, Grok, DeepSeek and Qwen
// @description:zh-CN  加宽 Gemini、ChatGPT、Claude、腾讯元宝、Grok、DeepSeek 和通义千问网页版的对话显示区域
// @author       dean
// @match        https://gemini.google.com/*
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @match        https://claude.ai/*
// @match        https://yuanbao.tencent.com/*
// @match        https://grok.com/*
// @match        https://x.com/i/grok*
// @match        https://chat.deepseek.com/*
// @match        https://chat.qwen.ai/*
// @match        https://chat.qwenlm.ai/*
// @match        https://www.qianwen.com/*
// @match        https://qianwen.com/*
// @match        https://tongyi.aliyun.com/*
// @match        https://tongyi.com/*
// @match        https://www.tongyi.com/*
// @run-at       document-start
// @grant        GM_addStyle
// @license      MIT
// @downloadURL https://update.greasyfork.org/scripts/552886/Wider%20Gemini.user.js
// @updateURL https://update.greasyfork.org/scripts/552886/Wider%20Gemini.meta.js
// ==/UserScript==

(function () {
    'use strict';

    const CONFIG = {
        width: '92%',
        max: '1800px',
        ultraWideMax: '2000px',
        promptMax: '1200px'
    };

    const customCSS = `
        /* ------------------------------
         * Gemini
         * ------------------------------ */
        :root,
        body {
            --bard-chat-window-max-width-default: ${CONFIG.max} !important;
            --bard-chat-window-content-width-default: ${CONFIG.max} !important;
        }

        mat-sidenav-content {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
        }

        .input-area-container,
        .initial-input-area .initial-input-area-container,
        .bottom-bar-container {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            box-sizing: border-box !important;
            margin-inline: auto !important;
        }

        input-container input-area-v2 {
            width: 100% !important;
        }

        .conversation-container {
            width: 100% !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
        }

        .conversation-container > user-query {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        /* Gemini caps direct Markdown blocks at 708px. Widen the actual answer text. */
        .conversation-container model-response .md-content > :not(#_) {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            box-sizing: border-box !important;
            margin-inline: auto !important;
        }

        /* Gemini Luminous 2026 compact tables add centering padding on .table-content */
        .conversation-container model-response .md-content > .horizontal-scroll-wrapper:not(#_),
        .conversation-container model-response .table-block .table-content {
            padding-inline: 0 !important;
        }

        .conversation-container model-response .table-block table {
            min-width: 100% !important;
            max-width: none !important;
        }

        .conversation-container model-response .response-container-header,
        .conversation-container model-response .response-footer,
        .conversation-container model-response .response-container-footer,
        .conversation-container model-response model-response-disclaimers {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            box-sizing: border-box !important;
            margin-inline: auto !important;
        }

        .conversation-container .user-query-bubble-with-background:not(.edit-mode) {
            max-width: min(70%, ${CONFIG.promptMax}) !important;
        }

        /* ------------------------------
         * ChatGPT (支持新版 Tailwind v4 动态变量与各种容器布局)
         * ------------------------------ */
        :root,
        body,
        #__next,
        .composer-parent {
            --thread-content-max-width: ${CONFIG.max} !important;
            --thread-max-width: ${CONFIG.max} !important;
            --composer-max-width: ${CONFIG.max} !important;
            --conversation-width: ${CONFIG.max} !important;
        }

        /* 覆盖现代 ChatGPT 的核心宽度约束容器（同时包含对话列表与底部输入框） */
        [class*="--thread-content-max-width"],
        [class*="--thread-max-width"],
        .max-w-\\(--thread-content-max-width\\),
        .max-w-\\(--thread-max-width\\),
        .max-w-\\[var\\(--thread-content-max-width\\)\\] {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        /* 覆盖各种历史/备用 Tailwind 宽度类 */
        [class*="max-w-3xl"],
        [class*="max-w-4xl"],
        [class*="max-w-2xl"],
        [class*="max-w-5xl"],
        [class*="max-w-xl"],
        [class*="max-w-[48rem]"],
        [class*="max-w-[40rem]"],
        [class*="xl:max-w-"],
        [class*="lg:max-w-"],
        [class*="md:max-w-"] {
            max-width: ${CONFIG.max} !important;
            width: 100% !important;
        }

        /* 会话轮次元素 */
        main article,
        main [data-testid^="conversation-turn-"],
        [data-testid^="conversation-turn-"],
        article:has([data-message-author-role]),
        main ol > li {
            width: 100% !important;
            max-width: 100% !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        main article > div,
        main article .text-base,
        main [data-testid^="conversation-turn-"] > div,
        main [data-testid^="conversation-turn-"] .text-base,
        [data-testid^="conversation-turn-"] .text-base {
            max-width: 100% !important;
            width: 100% !important;
            box-sizing: border-box !important;
        }

        /* AI 回复正文与 Markdown 块 */
        [data-message-author-role="assistant"],
        [data-message-author-role="assistant"] .markdown,
        article:has([data-message-author-role="assistant"]) .markdown,
        .markdown {
            width: 100% !important;
            max-width: 100% !important;
        }

        [data-message-author-role="assistant"] :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table),
        article:has([data-message-author-role="assistant"]) .markdown :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table),
        .markdown :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table) {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        /* 用户提问气泡宽度限制 */
        [data-message-author-role="user"] {
            max-width: min(75%, ${CONFIG.promptMax}) !important;
        }

        /* 底部输入框容器 */
        form:has(#prompt-textarea),
        main form,
        .composer-parent form {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        form:has(#prompt-textarea) > div,
        main form > div {
            width: 100% !important;
            max-width: 100% !important;
        }

        /* 未登录 / 无痕态 ChatGPT (unauth-mweb #web-mobile-root StyleX 布局) */
        #web-mobile-root main[data-slot="conversation"] > div:has([data-web-mobile-conversation]) {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        #web-mobile-root [data-web-mobile-conversation],
        #web-mobile-root [data-mobile-thread],
        #web-mobile-root [data-mobile-thread-content],
        #web-mobile-root [data-conversation-transcript],
        #web-mobile-root [data-conversation-transcript] > li,
        #web-mobile-root [data-message-role] {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        #web-mobile-root [data-message-role="assistant"] > div,
        #web-mobile-root [data-assistant-markdown],
        #web-mobile-root [data-assistant-markdown] > div,
        #web-mobile-root [data-assistant-markdown] section[dir],
        #web-mobile-root [data-assistant-markdown] :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table) {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        #web-mobile-root [data-submit-message-animation-target] > div:has([data-user-message-bubble]) {
            max-width: min(75%, ${CONFIG.promptMax}) !important;
        }

        #web-mobile-root [data-slot="composer"] {
            width: 100% !important;
            max-width: none !important;
        }

        #web-mobile-root [data-slot="composer-replacement"],
        #web-mobile-root [data-slot="composer"] > div:has(form) {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        #web-mobile-root [data-slot="composer-replacement"] form,
        #web-mobile-root [data-slot="composer"] > div:has(form) form {
            width: 100% !important;
            max-width: 100% !important;
        }

        /* ------------------------------
         * Tencent Yuanbao
         * ------------------------------ */
        .agent-dialogue,
        .agent-dialogue__content-wrapper,
        .agent-dialogue__content,
        .agent-dialogue__content--common,
        .agent-dialogue__content--common__content,
        #chat-content {
            width: 100% !important;
            max-width: none !important;
        }

        .agent-dialogue__content--common__homepage,
        .agent-chat__conv--agent-homepage-v2,
        .agent-chat__list__content-wrapper,
        .agent-dialogue__content--common__input__content,
        .agent-dialogue__content--common__input-box {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            box-sizing: border-box !important;
            margin-inline: auto !important;
        }

        .agent-chat__list__content {
            width: 100% !important;
            max-width: none !important;
        }

        .agent-chat__list__item,
        .agent-chat__list__item--ai,
        .agent-chat__list__item__content,
        .agent-chat__bubble--ai,
        .agent-chat__bubble--ai .agent-chat__bubble__content,
        .agent-chat__bubble--ai .agent-chat__bubble__content > .hyc-component-text {
            width: 100% !important;
            max-width: ${CONFIG.max} !important;
            box-sizing: border-box !important;
        }

        /* ------------------------------
         * Grok (grok.com & x.com/i/grok)
         * ------------------------------ */
        :root {
            --content-max-width: ${CONFIG.max} !important;
        }

        /* 新版 grok.com StyleX 布局变量（覆盖 #grok-page-content 上的宽度限制） */
        :root,
        [data-chat-width],
        #grok-app-root,
        #grok-content-area,
        #grok-page-content {
            --grok-page-max-width: calc(min(92cqw, calc(100cqw - 3rem), ${CONFIG.max}) + 2.25rem) !important;
            --grok-table-max-width: ${CONFIG.max} !important;
            --grok-v28sfo: min(92cqw, calc(100cqw - 3rem), ${CONFIG.max}) !important;
            --grok-1wn715v: min(92cqw, calc(100cqw - 3rem), ${CONFIG.max}) !important;
            --grok-36hsss: min(92cqw, calc(100cqw - 3rem), ${CONFIG.max}) !important;
        }

        /* 新版 grok.com 首页空对话输入区容器 */
        #grok-content-area [data-empty-chat-hero] > div:has([data-composer]) {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        /* 新版 grok.com 会话消息轮次与底部输入框（语义锚点，抗 StyleX 哈希变动） */
        #grok-page-content div:has(> [role="article"]),
        #grok-page-content div:has(> [data-message-bubble]),
        #grok-page-content .grok--default-marker:has([role="article"], [data-message-bubble], [data-composer]) {
            width: 100% !important;
            max-width: min(92cqw, calc(100cqw - 3rem), ${CONFIG.max}) !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        #grok-page-content form[data-composer] {
            width: 100% !important;
            max-width: 100% !important;
        }

        /* 新版 grok.com 用户气泡限制与 AI 回复正文全宽展开 */
        #grok-page-content [data-testid="user-message"],
        #grok-page-content [data-testid="user-message"][data-message-bubble] {
            max-width: min(75%, ${CONFIG.promptMax}) !important;
        }

        #grok-page-content [role="article"]:not([data-testid="user-message"]) {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        #grok-page-content [role="article"]:not([data-testid="user-message"]) :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table) {
            max-width: 100% !important;
        }

        /* 旧版 grok.com & x.com/i/grok 主内容与消息气泡宽度 */
        [class*="--content-max-width"],
        .max-w-\\[--content-max-width\\] {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        /* 对话流居中容器与消息条目 (排除右侧固定控件) */
        .flex.flex-col.items-center > div:not([class*="absolute"]) {
            width: 100% !important;
            max-width: ${CONFIG.max} !important;
            box-sizing: border-box !important;
        }

        /* 外层主框架解除限制 */
        .breakout,
        .relative.flex.h-full.flex-col.items-center {
            width: 100% !important;
            max-width: none !important;
        }

        /* 输入区域与输入框 */
        div:has(> textarea),
        div:has(> [contenteditable="true"]) {
            max-width: 100% !important;
        }

        /* ------------------------------
         * DeepSeek (chat.deepseek.com)
         * ------------------------------ */
        :root,
        :host,
        body,
        #root {
            --dsh-chat-content-width: ${CONFIG.max} !important;
            --dsh-composer-card-max-width: ${CONFIG.max} !important;
            --message-list-max-width: ${CONFIG.max} !important;
        }

        /* 主对话容器与消息列表宽度 */
        [class*="chat-container"],
        [class*="message-container"],
        [class*="chat-content"],
        [class*="mainContent"],
        [class*="fbbswY_root"],
        [class*="wSkVaW_root"],
        [style*="--dsh-chat-content-width"],
        [style*="--message-list-max-width"] {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        /* Markdown 回复正文、代码块与表格 */
        .ds-markdown,
        .ds-markdown--block,
        .ds-markdown-paragraph,
        div[class*="ds-markdown"] {
            width: 100% !important;
            max-width: 100% !important;
        }

        .ds-markdown :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table),
        .ds-markdown--block :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table) {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        /* 底部输入框容器与输入区域 */
        [class*="chat-input"],
        [class*="input-container"],
        [class*="composer-card"],
        div:has(> textarea[placeholder]) {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        div:has(> textarea[placeholder]) textarea {
            width: 100% !important;
            box-sizing: border-box !important;
        }

        /* ------------------------------
         * Qwen (chat.qwen.ai, chat.qwenlm.ai, qianwen.com, tongyi.aliyun.com)
         * ------------------------------ */
        :root,
        body,
        #root,
        #app,
        #__next {
            --qianwen-main-area-content-max-width: ${CONFIG.max} !important;
            --max-message-list-width: ${CONFIG.max} !important;
            --message-content-width: ${CONFIG.max} !important;
            --chat-input-visible-shell-max-width: ${CONFIG.max} !important;
            --content-max-width: ${CONFIG.max} !important;
        }

        /* 国际版 (chat.qwen.ai) 对话主消息流与容器 */
        .qwen-chat-message,
        .qwen-chat-message.qwen-chat-message-dual-message,
        .qwen-chat-message.qwen-chat-message-multi-message,
        .pcht,
        .pch,
        .placeholder-logo-pc-container .placeholder-logo-pc-container-multi-model,
        .placeholder-logo-pc-container .placeholder-logo-text,
        .qwen-chat-message-select-turn-active,
        .share-layout .share-layout-header-wrapper,
        .share-layout .qwen-chat-message {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        /* 国际版 (chat.qwen.ai) 底部与首页输入框容器 */
        .message-input-wrapper,
        .agent-mode-feedback-gate,
        .chat-message-input-fixed .chat-message-input-fixed-container,
        .pct__header .message-input-wrapper {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        .agent-mode-feedback-gate .message-input-wrapper,
        .chat-message-input-fixed .message-input-wrapper {
            width: 100% !important;
            max-width: 100% !important;
        }

        .message-input-container,
        .message-input-container-area,
        .message-input-textarea {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        /* 国际版回复内容与 Markdown 块 */
        .chat-response-message,
        .response-message-content,
        .custom-qwen-markdown,
        .qwen-markdown {
            width: 100% !important;
            max-width: 100% !important;
        }

        .chat-user-message-container .chat-user-message-wrapper .chat-user-message {
            max-width: min(75%, ${CONFIG.promptMax}) !important;
        }

        /* 国内版 (qianwen.com, tongyi.aliyun.com) 外层解限与主对话流 */
        .chat-container-wrapper,
        [class*="chat-room-outer-wrap"],
        [class*="chatRoom"],
        #pc-center-wrapper {
            width: 100% !important;
            max-width: none !important;
        }

        [class*="auto-center-wrapper"],
        [class*="guideContainer"],
        [class*="main-area-content"] {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        /* 国内版会话轮次与卡片全宽填充 */
        .chat-round,
        .chat-question-wrap,
        .chat-answers-card-wrap,
        .message-card-wrap {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        /* 国内版提问气泡限制 */
        .chat-round .question-text-card {
            max-width: min(75%, ${CONFIG.promptMax}) !important;
        }

        /* 国内版输入框容器 (含带行内样式的动态容器) */
        [class*="inputMotionCarrier"],
        [class*="text-area-slot-container"],
        [class*="inputOutWrap"] {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        /* 国内版 Markdown、内容与引用卡片 */
        .qk-markdown,
        .markdown-pc-special-class,
        [class*="thinkingContent"] {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        [class*="container-ombMM0"],
        [class*="ref-card-wrap"] {
            max-width: 100% !important;
        }

        .qk-markdown :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table),
        .qwen-markdown :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table) {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        /* ------------------------------
         * Claude (claude.ai)
         * ------------------------------ */
        main[data-testid="chat-column"] [data-testid="transcript-row"],
        main[data-testid="chat-column"] .shell-turn,
        main[data-testid="chat-column"] .among-rows {
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        main[data-testid="chat-column"] [data-testid="transcript-row"] > article,
        main[data-testid="chat-column"] .shell-turn > article,
        main[data-testid="chat-column"] [data-testid="assistant-message"],
        main[data-testid="chat-column"] [data-testid="assistant-message"] .prose,
        main[data-testid="chat-column"] [data-testid="assistant-message"] .standard-markdown {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        main[data-testid="chat-column"] .standard-markdown :is(p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, pre, table) {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        main[data-testid="chat-column"] [class*="group/bubble"]:has([data-testid="user-message"]) {
            max-width: min(75%, ${CONFIG.promptMax}) !important;
        }

        main#main-content div:has(> form [data-testid="chat-input"]) {
            max-width: none !important;
        }

        main[data-testid="chat-column"] #dock > form,
        main#main-content form:has([data-testid="chat-input"]) {
            grid-column: 1 / -1 !important;
            width: ${CONFIG.width} !important;
            max-width: ${CONFIG.max} !important;
            margin-inline: auto !important;
            box-sizing: border-box !important;
        }

        main[data-testid="chat-column"] #dock > form > fieldset,
        main[data-testid="chat-column"] #dock > form > fieldset > div,
        main#main-content form:has([data-testid="chat-input"]) > fieldset,
        main#main-content form:has([data-testid="chat-input"]) > fieldset > div {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        @media (min-width: 2560px) {
            :root,
            body,
            #__next,
            .composer-parent {
                --thread-content-max-width: ${CONFIG.ultraWideMax} !important;
                --thread-max-width: ${CONFIG.ultraWideMax} !important;
                --composer-max-width: ${CONFIG.ultraWideMax} !important;
                --conversation-width: ${CONFIG.ultraWideMax} !important;
                --content-max-width: ${CONFIG.ultraWideMax} !important;
                --dsh-chat-content-width: ${CONFIG.ultraWideMax} !important;
                --dsh-composer-card-max-width: ${CONFIG.ultraWideMax} !important;
                --message-list-max-width: ${CONFIG.ultraWideMax} !important;
                --qianwen-main-area-content-max-width: ${CONFIG.ultraWideMax} !important;
                --message-content-width: ${CONFIG.ultraWideMax} !important;
                --chat-input-visible-shell-max-width: ${CONFIG.ultraWideMax} !important;
                --bard-chat-window-max-width-default: ${CONFIG.ultraWideMax} !important;
                --bard-chat-window-content-width-default: ${CONFIG.ultraWideMax} !important;
            }

            :root,
            [data-chat-width],
            #grok-app-root,
            #grok-content-area,
            #grok-page-content {
                --grok-page-max-width: calc(min(92cqw, calc(100cqw - 3rem), ${CONFIG.ultraWideMax}) + 2.25rem) !important;
                --grok-table-max-width: ${CONFIG.ultraWideMax} !important;
                --grok-v28sfo: min(92cqw, calc(100cqw - 3rem), ${CONFIG.ultraWideMax}) !important;
                --grok-1wn715v: min(92cqw, calc(100cqw - 3rem), ${CONFIG.ultraWideMax}) !important;
                --grok-36hsss: min(92cqw, calc(100cqw - 3rem), ${CONFIG.ultraWideMax}) !important;
            }

            #grok-page-content div:has(> [role="article"]),
            #grok-page-content div:has(> [data-message-bubble]),
            #grok-page-content .grok--default-marker:has([role="article"], [data-message-bubble], [data-composer]) {
                max-width: min(92cqw, calc(100cqw - 3rem), ${CONFIG.ultraWideMax}) !important;
            }

            mat-sidenav-content,
            .input-area-container,
            .initial-input-area .initial-input-area-container,
            .bottom-bar-container,
            .conversation-container,
            .conversation-container > user-query,
            .conversation-container model-response .md-content > :not(#_),
            .conversation-container model-response .response-container-header,
            .conversation-container model-response .response-footer,
            .conversation-container model-response .response-container-footer,
            .conversation-container model-response model-response-disclaimers,
            [class*="--thread-content-max-width"],
            [class*="--thread-max-width"],
            .max-w-\\(--thread-content-max-width\\),
            .max-w-\\(--thread-max-width\\),
            main article,
            main [data-testid^="conversation-turn-"],
            [data-testid^="conversation-turn-"],
            article:has([data-message-author-role]),
            main ol > li,
            main form,
            form:has(#prompt-textarea),
            .composer-parent form,
            #web-mobile-root main[data-slot="conversation"] > div:has([data-web-mobile-conversation]),
            #web-mobile-root [data-slot="composer-replacement"],
            #web-mobile-root [data-slot="composer"] > div:has(form),
            #grok-content-area [data-empty-chat-hero] > div:has([data-composer]),
            [class*="--content-max-width"],
            .max-w-\\[--content-max-width\\],
            .flex.flex-col.items-center > div:not([class*="absolute"]),
            [class*="chat-container"],
            [class*="message-container"],
            [class*="chat-content"],
            [class*="mainContent"],
            [class*="chat-input"],
            [class*="input-container"],
            [class*="composer-card"],
            [style*="--dsh-chat-content-width"],
            [style*="--message-list-max-width"],
            div:has(> textarea[placeholder]),
            .agent-dialogue__content--common__homepage,
            .agent-chat__conv--agent-homepage-v2,
            .agent-chat__list__content-wrapper,
            .agent-chat__list__content,
            .agent-dialogue__content--common__input__content,
            .agent-dialogue__content--common__input-box,
            .agent-chat__list__item,
            .agent-chat__list__item--ai,
            .agent-chat__list__item__content,
            .agent-chat__bubble--ai,
            .agent-chat__bubble--ai .agent-chat__bubble__content,
            .agent-chat__bubble--ai .agent-chat__bubble__content > .hyc-component-text,
            .qwen-chat-message,
            .qwen-chat-message.qwen-chat-message-dual-message,
            .qwen-chat-message.qwen-chat-message-multi-message,
            .pcht,
            .pch,
            .placeholder-logo-pc-container .placeholder-logo-pc-container-multi-model,
            .placeholder-logo-pc-container .placeholder-logo-text,
            .message-input-wrapper,
            .agent-mode-feedback-gate,
            .chat-message-input-fixed .chat-message-input-fixed-container,
            .pct__header .message-input-wrapper,
            [class*="auto-center-wrapper"],
            [class*="guideContainer"],
            [class*="main-area-content"],
            main[data-testid="chat-column"] [data-testid="transcript-row"],
            main[data-testid="chat-column"] .shell-turn,
            main[data-testid="chat-column"] .among-rows,
            main[data-testid="chat-column"] #dock > form,
            main#main-content form:has([data-testid="chat-input"]) {
                max-width: ${CONFIG.ultraWideMax} !important;
            }
        }
    `;

    try {
        if (typeof GM_addStyle === 'function') {
            GM_addStyle(customCSS);
        } else {
            const style = document.createElement('style');
            style.textContent = customCSS;
            (document.head || document.documentElement).appendChild(style);
        }
        console.log('WiderWebLLM v3.9 applied.');
    } catch (e) {
        console.error('WiderWebLLM script error:', e);
    }
})();



