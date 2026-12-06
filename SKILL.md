---
name: my-style
description: >-
  Generate clean, readable HTML pages in the user's signature light-paper
  concept-card + hand-drawn sticker style (modeled on Lesson 06), with optional
  preset and fine-grained customization for color palette, margin background
  pattern, typography, and page blocks. Use when the user asks to generate or
  style an HTML page, article, study note, cheatsheet, or MyTeach lesson using
  MyStyle, Lesson 6 style, or hand-drawn concept-card styling.
---

# MyStyle — 手绘贴纸概念页 HTML 风格指南

本 Skill 用于生成兼具**清晰结构**与**手绘贴纸温度**的浅色纸面 HTML 页面，适用于通用技术文档、读书笔记、分享稿、速查卡，并无缝兼容 `MyTeach` 课程页面。

> 如需直观对比所有色板、字体、留白背景与区块效果，可打开 [preview.html](./resources/preview.html)。

---

## 1. 风格灵魂（默认保留，不可丢失）

无论选择哪套预设，页面始终保持以下核心识别度：

- **浅色纸面阅读气质**：默认浅底 + 居中白卡片（`.c-card`，最大宽 `1080px`），不启用暗黑模式，保证长文舒适与打印友好。
- **手绘贴纸视觉层**：`2.5px` 粗墨描边 + 不规则圆角（`--h-wobble`）+ 偏移实心阴影的贴纸质感卡片/按钮，以及 `h2` 底部自动跟随主色板变色的波浪下划线。
- **信息层次克制**：先总览再展开，善用圆标步骤（`.c-steps`）、行内代码胶囊、提示卡（`.callout`）、折叠卡（`details.recall` / `details.checkpoint`）与浅底画框 SVG 图示。

---

## 2. 四套快捷预设与四个可调维度

除默认直接套用 **`classic`（经典第 6 课）** 外，支持用户任选预设或单独微调 **4 个维度**：**配色方案**、**两侧留白背景**、**字体气质**、**页面区块**。

| 预设名 | 适用场景 | `data-palette` | `data-font` | `data-bg` | 默认推荐区块 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`classic`（默认）** | 课程页、概念精讲 | `indigo`（靛蓝） | `xingkai`（马善政行楷+MiSans） | `paperboat` | 顶栏 + 面包屑 + 概念磁贴 + 正文卡 + 折叠/自测/进度条 |
| **`forest-note`** | 读书笔记、长文随笔 | `forest`（暖纸墨绿） | `serif`（思源宋体） | `none` | 顶栏 + 自动目录 + 磁贴标题 + 正文卡 + 折叠思考 |
| **`terracotta-guide`** | 实战指南、分享稿 | `terracotta`（陶土暖橙） | `xingkai`（马善政行楷+MiSans） | `bubbles` | 顶栏 + 磁贴标题 + 圆标步骤 + 对比/警示卡 + 行动清单 |
| **`ocean-tech`** | 工程文档、速查卡 | `ocean`（深海青蓝） | `sans`（MiSans 无衬线） | `servers` | 顶栏 + 自动目录 + 紧凑表格/代码块/画框 SVG + 了解更多 |

> 完整色板变量与字体细节见 [presets-and-tokens.md](./references/presets-and-tokens.md)；区块开关与 HTML 骨架见 [blocks.md](./references/blocks.md)；留白背景与按主题手绘自定义 SVG 规则见 [backgrounds.md](./references/backgrounds.md)。

### 交互调参策略（不啰嗦、可随时微调）

1. **用户未提风格要求时**：直接套用 **`classic`**（或按内容类型匹配最合适的预设并简短告知），**不要**每次都弹出冗长问卷打断流程。
2. **用户表达“想调一下风格 / 换个配色 / 换个感觉”时**：用 2–4 行简明列出 4 套预设及 4 个可调旋钮（色板、背景、字体、区块），让用户选一套预设或单点指定（例如“用 `forest-note`，但标题改回楷体、加自动目录”）。
3. **同项目多次生成**：若当前工作区存在 `NOTES.md` 或已有同类页面，优先沿用项目既有风格选择，除非用户明确切换。

---

## 3. 智能双模式资源组织

生成 HTML 前，先判断当前任务属于**多页项目**还是**单页交付**：

### 模式 A：多页项目 / 持续工作区（如 `MyTeach` 课程、专题文档站）
1. 先检查当前工作区是否已有 `./assets/`（如已存在 `style.css` / `base.css`、`concept.css`、`handdrawn.css`、`backgrounds.js` 等）：
   - **已有兼容资产**：优先直接复用，不覆盖项目既有定制，只在缺失新样式时做增量补充。
   - **尚无资产**：按实际用到的文件，从本 Skill 的 `./resources/` 复制到工作区 `./assets/`，HTML 通过相对路径外链引用（顺序固定为 `base.css` → `concept.css` → `handdrawn.css`）。
2. 只复制与引用本页实际用到的 JS（例如无自测题时不引入 `quiz.js`，无自动目录时不引入 `toc.js`，`data-bg="none"` 时可不引入 `backgrounds.js`）。

### 模式 B：单页独立交付（如单篇文章、单张速查卡、发给他人双击即看）
1. 输出**单个自包含 HTML 文件**：将所需的 `base.css`、`concept.css`、`handdrawn.css` 规则（可只保留当前选中的 `data-palette` 与 `data-font` 对应规则以保持文件精简）内联写入 `<style>`，并将实际用到的 `backgrounds.js` / `toc.js` / `quiz.js` 内联写入底部 `<script>`。
2. 确保脱网、无外部 CDN、本地双击即可完整呈现与打印。

---

## 4. 生成流程与自检清单

### 执行步骤
1. **确定风格配置**：确定 `data-palette`、`data-font`、`data-bg` 与需要开启的区块（参见 [blocks.md](./references/blocks.md)）。
2. **准备资源**：按第 3 节决定走多页外链（`./assets/`）还是单文件内联。
3. **编写页面骨架**：
   - 在 `<body>` 上标明 `data-palette="..."` 与 `data-font="..."`；若关闭面包屑带 `.c-band`，在 `<body>` 加上 `class="no-band"`。
   - 若开启留白背景，在 `<body>` 顶部放置 `<svg id="doodles" data-bg="..." aria-hidden="true"></svg>`。
   - 保持语言清晰、短句分段；每张内联 SVG 图都放在 `<figure>` 中并使用 `.svg-box-strong` / `.svg-box-alt` / `.svg-box-muted` 等语义类，确保颜色自动适配当前色板。
   - 若启用 `quiz.js`，确保每题选项字数尽量等长，正确答案位置在各题间均匀轮换。
4. **交付前自检**：
   - 检查 HTML 中引用的本地 CSS/JS 与站内链接均存在；
   - 若包含自测 JSON 或自定义 JS 脚本，校验 JSON 可解析、JS 无语法错误；
   - 如条件允许，用 CLI 命令打开生成的 HTML 供用户预览。
