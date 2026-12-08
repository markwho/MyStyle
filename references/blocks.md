# 页面区块开关与 HTML 骨架

`MyStyle` 将页面拆为**默认骨架区块**与**按需可插拔区块**。本 Skill 仅提供样式与前端组件能力，不干预页面内容的写作结构；所有可选区块（包括参考芯片与各类教学区块）均按页面实际内容或上游指令按需启用，不为了凑版式而硬加空白或虚构内容。

---

## 1. 区块开关清单

| 区块 | CSS 类 / 组件 | 默认状态 | 说明 |
| :--- | :--- | :---: | :--- |
| **顶部粘性导航** | `.topbar` | **默认开** | 左侧标题/品牌，右侧当前定位与章节锚点快捷链接 |
| **概念磁贴 Hero** | `.c-hero` + `.c-tile` | **默认开** | 左侧手绘贴纸方块（通常 2 字关键词）+ 右侧 H1、所属专题胶囊（`.c-belong`）与统计元信息（`.c-stats`） |
| **正文白卡片** | `article.c-card` | **默认开** | 承载核心正文及所选样式组件 |
| **页脚元信息** | `footer.lesson-foot` | **默认开** | 页面底部的文档出处、版本或元信息说明 |
| **面包屑带** | `.c-band` | 按需 | 多层级路径导航；未启用时在 `<body>` 添加 `class="no-band"` |
| **自动目录** | `nav.toc[data-toc]` + `toc.js` | 按需 | 自动扫描 `.c-card > h2` 生成双栏目录 |
| **折叠思考 / 检查点** | `details.recall` / `details.checkpoint` | 按需 | 手绘贴纸折叠展开面板（可用于回忆、FAQ 或检查点） |
| **即时反馈自测** | `.quiz` + `quiz.js` | 按需 | 声明式 JSON 选择题渲染、即时正误反馈、自动计分与重做 |
| **实战任务 / 间隔复习** | `.task` / `.spaced` | 按需 | 贴纸框输出任务、行动清单或复盘内容 |
| **了解更多 / 参考芯片** | `.c-more` + `.c-chips` | 按需 | 仅在确实有参考资料或关联页面时展示，不凭空凑链接 |
| **学习进度条** | `.c-unlock` | 按需 | 展示 `X / N` 进度与下一阶段说明 |
| **提问 / 互动提示框** | `.ask` | 按需 | 互动提示或交流引导框 |
| **上下页导航** | `.lesson-nav` | 按需 | 多页系列中的上一页 · 目录 · 下一页 |

---

## 2. 标准 HTML 最小骨架

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>页面标题</title>
<link rel="stylesheet" href="assets/base.css">
<link rel="stylesheet" href="assets/concept.css">
<link rel="stylesheet" href="assets/handdrawn.css">
</head>
<body data-palette="indigo" data-font="xingkai" class="no-band">
<svg id="doodles" data-bg="paperboat" aria-hidden="true"></svg>

<div class="topbar">
  <a class="topbar-brand" href="#">专题或文档名</a>
  <nav class="topbar-links">
    <span class="topbar-pos">当前定位</span>
    <a href="#sec-1">核心概念</a>
    <a href="#sec-2">实战要点</a>
  </nav>
</div>

<!-- 若启用面包屑带，移除 body 上的 no-band，并在此放入 .c-band -->

<div class="page">
  <header class="c-hero">
    <div class="c-tile">主题</div>
    <div class="c-hero-text">
      <h1>页面主标题</h1>
      <div class="c-belong">属于 <a class="c-track-chip" href="#">专题标签</a></div>
      <div class="c-stats">
        <span>约 15 分钟</span>
        <span>3 张图解</span>
      </div>
    </div>
  </header>

  <main>
    <!-- 可选自动目录：按需启用，并引入 toc.js -->
    <!-- <nav class="toc" data-toc data-toc-title="本页目录" data-toc-scope=".c-card > h2"></nav> -->

    <article class="c-card">
      <h2 id="sec-1">小节标题</h2>
      <p>正文内容，可按实际需要自由选用下方样式组件（如 <code>行内代码胶囊</code>、圆标步骤、提示卡、表格或画框 SVG 等）。</p>
    </article>

    <!-- 可选参考与延伸：仅在确实有参考资料或关联页时启用 -->
    <!--
    <section class="c-more">
      <h3>参考与延伸</h3>
      <div class="c-chips">
        <a class="c-chip" href="#"><span class="dot"></span>参考资料</a>
      </div>
    </section>
    -->

    <footer class="lesson-foot">文档元信息与版本说明</footer>
  </main>
</div>

<script src="assets/backgrounds.js"></script>
<!-- 按需引入：<script src="assets/toc.js"></script> / <script src="assets/quiz.js"></script> -->
</body>
</html>
```

---

## 3. 常用样式组件速查（按需选用，不强加结构）

- **导语与圆标步骤**：`.c-lead`（首段导语样式）、`ol.c-steps`（带主题色圆圈编号的步骤列表）。
- **提示卡三种语义**：`.callout.key`（强调，主色浅底）、`.callout.tip`（技巧与补充，绿色浅底）、`.callout.warn`（避坑与边界，红色浅底）。
- **折叠卡两种语义**：`details.recall`（回忆 / FAQ，左侧主色条）、`details.checkpoint`（检查点 / 验证，左侧绿色条）。
- **画框 SVG 语义类**：在 `<figure><svg viewBox="0 0 680 240">` 中使用 `.svg-box-strong`、`.svg-box-alt`、`.svg-box-muted`、`.svg-line`、`.svg-dash`、`.svg-arrow`、`.svg-title`、`.svg-text`、`.svg-small`，切色板时自动适配。
