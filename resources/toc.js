/* MyStyle 自动目录组件（toc.js）
 * 用法：<nav class="toc" data-toc data-toc-title="本页目录" data-toc-scope=".c-card > h2"></nav>
 * 默认扫描范围：main h2（跳过目录自身标题与带 data-toc-skip 的标题）
 */
(function () {
  "use strict";

  function textOf(h) {
    var clone = h.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll(".optional-tag"), function (t) { t.remove(); });
    return (clone.textContent || "").replace(/\s+/g, " ").trim();
  }

  function build(nav) {
    var scope = nav.getAttribute("data-toc-scope") || "main h2";
    var heads;
    try {
      heads = document.querySelectorAll(scope);
    } catch (e) {
      return;
    }
    var ol = document.createElement("ol");
    var count = 0;
    Array.prototype.forEach.call(heads, function (h, i) {
      if (nav.contains(h) || h.hasAttribute("data-toc-skip")) return;
      if (!h.id) h.id = "sec-" + (i + 1);
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = textOf(h);
      li.appendChild(a);
      ol.appendChild(li);
      count += 1;
    });
    if (!count) {
      nav.hidden = true;
      return;
    }
    nav.innerHTML = "";
    var title = document.createElement("h2");
    title.textContent = nav.getAttribute("data-toc-title") || "本页目录";
    nav.appendChild(title);
    nav.appendChild(ol);
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-toc]"), build);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
