# 预设套餐、色板与字体规范

本文件定义 `MyStyle` 支持的所有色板（`data-palette`）、字体气质（`data-font`）与快捷预设组合。所有规则均已在 [concept.css](../resources/concept.css) 与 [handdrawn.css](../resources/handdrawn.css) 中实现，只需在 `<body>` 上设置属性即可生效。

---

## 1. 快捷预设一览

| 预设 | `<body>` 属性 | 背景 `data-bg` | 气质与典型用途 |
| :--- | :--- | :--- | :--- |
| **`classic`**（默认） | `data-palette="indigo" data-font="xingkai"` | `paperboat` | 经典第 06 课升级版：马善政行楷标题/磁贴/中文引用 + MiSans 正文 + 霞鹜文楷英文引用；适合教程、概念精讲、课程页 |
| **`forest-note`** | `data-palette="forest" data-font="serif"` | `none` | 暖纸墨绿书卷风：温和耐读；适合读书笔记、论文拆解、深度随笔 |
| **`terracotta-guide`** | `data-palette="terracotta" data-font="xingkai"` | `bubbles` | 陶土暖橙手账风：活泼有亲和力；适合团队分享、方法论、操作指南 |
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

| 属性值 | 标题 / 磁贴 / 贴纸标题 | 正文字体 | 引用块（`blockquote p`） | 适用感官 |
| :--- | :--- | :--- | :--- | :--- |
| `xingkai`（默认） | 马善政毛笔行楷（`Ma Shan Zheng`，`font-weight: 400` 防假粗体） | `MiSans` → `Noto Sans SC` | 中文 `Ma Shan Zheng`，英文通过 `unicode-range` 自动用 `LXGW WenKai Screen`（霞鹜文楷） | 书法气韵 + 现代屏显清晰度 + 英文引用温润自然 |
| `kaiti` | 系统楷体（`KaiTi / STKaiti`） | `MiSans` → `Noto Sans SC` | 中文楷体，英文霞鹜文楷 | 传统第 06 课清秀手写风 |
| `sans` | `MiSans` 现代无衬线 | `MiSans` → `Noto Sans SC` | 英文霞鹜文楷，中文 `MiSans` | 工程感强、紧凑干练，适合架构文档与速查表 |
| `serif` | `Georgia` + 思源宋体（`Noto Serif SC`） | `Georgia` + 思源宋体 | 英文霞鹜文楷，中文思源宋体 | 沉静纸书感，适合长文笔记与深度思考 |

> 本地免联网加速：推荐将 `Ma Shan Zheng`、`MiSans`、`LXGW WenKai Screen` 安装到操作系统字体库，页面即可零延迟离线渲染；未安装的机器会自动平滑回退到 `KaiTi` / `Noto Sans SC` / `Microsoft YaHei`。
