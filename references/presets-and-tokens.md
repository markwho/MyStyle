# 预设套餐、色板与字体规范

本文件定义 `MyStyle` 支持的所有色板（`data-palette`）、字体气质（`data-font`）与快捷预设组合。所有规则均已在 [concept.css](../resources/concept.css) 与 [handdrawn.css](../resources/handdrawn.css) 中实现，只需在 `<body>` 上设置属性即可生效。

---

## 1. 快捷预设一览

| 预设 | `<body>` 属性 | 背景 `data-bg` | 气质与典型用途 |
| :--- | :--- | :--- | :--- |
| **`classic`**（默认） | `data-palette="indigo" data-font="kaiti"` | `paperboat` | 经典第 06 课风：明快专注、带学习感；适合教程、概念精讲、课程页 |
| **`forest-note`** | `data-palette="forest" data-font="serif"` | `none` | 暖纸墨绿书卷风：温和耐读；适合读书笔记、论文拆解、深度随笔 |
| **`terracotta-guide`** | `data-palette="terracotta" data-font="kaiti"` | `bubbles` | 陶土暖橙手账风：活泼有亲和力；适合团队分享、方法论、操作指南 |
| **`ocean-tech`** | `data-palette="ocean" data-font="sans"` | `servers` | 深海青蓝清爽工程风：结构利落；适合技术方案、架构说明、速查卡 |

> 预设只是快捷起点。用户可自由混搭，例如：`data-palette="forest" data-font="kaiti" data-bg="paperboat"`。

---

## 2. 色板 Token 对照表（均为浅色纸面）

| Token | `indigo`（默认） | `forest`（暖纸墨绿） | `terracotta`（陶土暖橙） | `ocean`（深海青蓝） |
| :--- | :--- | :--- | :--- | :--- |
| 页面底色 `--c-bg` | `#fbfcfe` | `#faf7f0` | `#fcfaf7` | `#f8fafc` |
| 卡片底色 `--c-card` | `#ffffff` | `#fffdf9` | `#ffffff` | `#ffffff` |
| 标题深墨 `--c-ink` | `#130b43` | `#173326` | `#3c1c12` | `#0f2940` |
| 主强调色 `--c-primary` | `#5b3df5` | `#1f6f4a` | `#c2512d` | `#1b5e8a` |
| 主色浅底 `--c-primary-soft` | `#ece8fe` | `#e5f3eb` | `#fcece5` | `#e4f1fa` |
| 面包屑带 `--c-band` | `#eef1fb` | `#eff3ec` | `#f9efe7` | `#eaf2f9` |
| 贴纸描边 `--c-h-ink` | `#2b2440` | `#1d392b` | `#432217` | `#16324a` |

### 联动说明
- `h2::after` 手绘波浪下划线使用 CSS `mask-image` + `background-color: var(--c-primary)`，切换色板时自动变色。
- [backgrounds.js](../resources/backgrounds.js) 渲染留白涂鸦时自动读取 `--c-bg-stroke` / `--c-bg-stroke-soft` / `--c-bg-fill`，确保背景线条与纸面色温一致。
- 若用户需要以上 4 套之外的自定义色板（如“薰衣草紫”或“暖灰石青”），只需在页面 `<style>` 中覆写上述核心 CSS 变量即可，无需改动组件结构。

---

## 3. 字体气质（`data-font`）

| 属性值 | 标题 / 磁贴 / 贴纸标题字体 | 正文字体 | 适用感官 |
| :--- | :--- | :--- | :--- |
| `kaiti`（默认） | 楷体手写栈（`KaiTi / STKaiti / 楷体`） | 现代无衬线（`Poppins / Segoe UI / Microsoft YaHei / PingFang SC`） | 第 06 课原味：活泼手绘标题 + 利落易扫读正文 |
| `sans` | 现代无衬线（`Inter / Segoe UI / PingFang SC / Microsoft YaHei`） | 现代无衬线 | 工程感强、紧凑干练，适合架构文档与速查表 |
| `serif` | 书卷衬线（`Source Han Serif SC / Noto Serif CJK SC / Songti SC`） | 书卷衬线 | 沉静纸书感，适合长文笔记与深度思考 |
