# MyStyle

一个用于 AI Agent（Antigravity / Codex / Claude Code 等支持 `.agents/skills/` 的工具）的 HTML 视觉风格 Skill：基于**浅色纸面概念卡片 + 手绘贴纸质感**，支持预设套餐与细粒度风格微调，兼顾通用技术文档、读书笔记、速查卡与 `MyTeach` 课程页面。

## 核心特点

- **固定视觉灵魂**：浅色纸面阅读气质 + 居中白卡片 + `2.5px` 粗墨描边、不规则圆角、偏移实心阴影与色板联动的波浪下划线。
- **4 套快捷预设**（支持单点自由混搭）：
  - `classic`（默认）：靛蓝 `indigo` + 马善政行楷标题 / MiSans 正文 / 霞鹜文楷英文引用 `xingkai` + 纸船水纹 `paperboat`
  - `forest-note`：暖纸墨绿 `forest` + 思源宋体 `serif` + 纯白留白 `none`
  - `terracotta-guide`：陶土暖橙 `terracotta` + 马善政行楷 / MiSans `xingkai` + 气泡 `bubbles`
  - `ocean-tech`：深海青蓝 `ocean` + MiSans 无衬线 `sans` + 机架 `servers`
- **4 个可调维度**：配色方案（`data-palette`）、字体气质（`data-font`）、两侧留白背景（`data-bg`，含 6 种内置图案及按主题手绘规范）、页面区块开关。
- **智能双模式资源**：多页项目复用/初始化共享 `./assets/`，单页交付则内联打包为单个可离线双击阅读与打印的 HTML。

## 目录结构

```text
MyStyle/
├── SKILL.md                       # Skill 主说明与触发规则
├── references/
│   ├── presets-and-tokens.md      # 预设套餐、色板 Token 与字体组合
│   ├── blocks.md                  # 页面区块开关与标准 HTML 骨架
│   └── backgrounds.md             # 两侧留白背景清单与自定义手绘规范
├── resources/
│   ├── base.css                   # 基础排版与打印样式
│   ├── concept.css                # 概念页骨架（支持 data-palette / data-font）
│   ├── handdrawn.css              # 手绘贴纸视觉层（描边、圆角、波浪下划线与留白画布）
│   ├── backgrounds.js             # 两侧留白 SVG 涂鸦背景组件
│   ├── toc.js                     # 可选自动目录组件
│   ├── quiz.js                    # 可选即时反馈选择题组件
│   └── preview.html               # 本地交互式风格调音台预览页
└── examples/
    └── http-cache-cheatsheet.html # 单页自包含模式实测样例（ocean-tech）
```

## 安装与使用

将本仓库克隆到全局或项目的 `.agents/skills/` 目录即可：

```bash
git clone https://github.com/markwho/MyStyle.git ~/.agents/skills/MyStyle
```

本地预览所有色板、字体、留白背景与区块组合：直接在浏览器打开 `resources/preview.html`。
