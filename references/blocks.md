# 页面区块开关与 HTML 骨架

`MyStyle` 将页面拆为**核心骨架**与**可插拔区块**。生成通用文档时只保留必要区块，避免出现多余的课程痕迹；生成 `MyTeach` 课程页时再开启教学模块。

---

## 1. 区块开关清单

| 区块 | CSS 类 / 组件 | 通用文档默认 | 课程页默认 | 说明 |
| :--- | :--- | :---: | :---: | :--- |
| **顶部粘性导航** | `.topbar` | 开 | 开 | 左侧标题/品牌，右侧章节或锚点快捷链接 |
| **面包屑带** | `.c-band` | 关（加 `body.no-band`） | 开 | 多层级路径导航；单页文档关闭更利落 |
| **概念磁贴 Hero** | `.c-hero` + `.c-tile` | 开（磁贴可选 2 字关键词） | 开 | 左侧手绘贴纸方块 + 右侧 H1、标签与统计元信息 |
| **自动目录** | `nav.toc[data-toc]` + `toc.js` | 长文开 | 按需 | 自动扫描 `.c-card > h2` 生成双栏目录 |
| **正文白卡片** | `article.c-card` | 开 | 开 | 承载核心正文、圆标步骤、提示卡、表格与 SVG 图 |
| **折叠思考 / 检查点** | `details.recall` / `details.checkpoint` | 按需（QA/FAQ 极佳） | 开 | 先思考再展开，手绘贴纸折叠条 |
| **分步交互推演器** | `.rc` / `.cx` + `.sim-*` | 按需 | 按需 | 支持模式切换、步骤前后翻页与 2/3/5 列节点卡 |
| **即时反馈自测** | `.quiz` + `quiz.js` | 关 | 开 | 选项等长、答案位置轮换、自动计分与重做 |
| **实战任务 / 间隔复习** | `.task` / `.spaced` | 关（可作行动清单） | 开 | 贴纸框输出任务或复盘清单 |
| **了解更多芯片** | `.c-more` + `.c-chips` | 开（作参考链接） | 开 | 胶囊式外部资料与关联页面入口 |
| **学习进度条** | `.c-unlock` | 关 | 开 | 展示 `X / N` 进度与下一章预告 |
| **提问 / 互动提示框** | `.ask` | 关 | 开 | 提醒学习者把疑问或作品发回交流 |
| **上下页导航** | `.lesson-nav` | 多页开 / 单页关 | 开 | 上一页 · 目录 · 下一页 |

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
    <!-- 可选自动目录：需引入 toc.js -->
    <nav class="toc" data-toc data-toc-title="本页目录" data-toc-scope=".c-card > h2"></nav>

    <article class="c-card">
      <h2>关于 本页主题</h2>
      <p class="c-lead">一两句话说明这份页面解决什么问题。</p>

      <div class="callout key">
        <span class="callout-title">如果只记三句话</span>
        <ol>
          <li>核心结论一。</li>
          <li>核心结论二。</li>
          <li>核心结论三。</li>
        </ol>
      </div>

      <h2>1. 正文小节</h2>
      <p>正文内容，搭配 <code>行内代码胶囊</code> 与清晰的短句。</p>
      <ol class="c-steps">
        <li>圆标步骤一</li>
        <li>圆标步骤二</li>
      </ol>
    </article>

    <section class="c-more">
      <h3>参考与延伸</h3>
      <div class="c-chips">
        <a class="c-chip" href="#"><span class="dot"></span>一手参考资料</a>
      </div>
    </section>

    <footer class="lesson-foot">文档元信息与版本说明</footer>
  </main>
</div>

<script src="assets/backgrounds.js"></script>
<script src="assets/toc.js"></script>
</body>
</html>
```

---

## 3. 常用内容组件速查

- **提示卡三种语义**：`.callout.key`（核心总结，主色浅底）、`.callout.tip`（技巧与补充，绿色浅底）、`.callout.warn`（避坑与边界，红色浅底）。
- **折叠卡两种语义**：`details.recall`（回忆 / FAQ，左侧主色条）、`details.checkpoint`（检查点 / 验证，左侧绿色条）。
- **画框 SVG 语义类**：在 `<figure><svg viewBox="0 0 680 240">` 中使用 `.svg-box-strong`、`.svg-box-alt`、`.svg-box-muted`、`.svg-line`、`.svg-dash`、`.svg-arrow`、`.svg-title`、`.svg-text`、`.svg-small`，切色板时自动适配。
- **分步推演器**：在 `.rc` 或 `.cx` 容器中渲染 `.sim-head`、`.sim-switch`、`.sim-quorum`、`.sim-nodes`（默认 3 列，可加 `.is-two` 或 `.is-five`）、`.sim-note`、`.sim-key`、`.sim-btns`。
