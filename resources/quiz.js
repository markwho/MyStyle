/* MyStyle 即时反馈选择题组件（quiz.js）
 * 用法：
 *   <div class="quiz">
 *     <script type="application/json">
 *     { "title": "自测", "questions": [
 *       { "q": "题干", "options": ["A", "B", "C", "D"], "answer": 0, "why": "解析" }
 *     ] }
 *     </script>
 *   </div>
 * 选项文案应保持等长，正确答案位置在各题之间交替，避免格式或顺序泄露答案。
 */
(function () {
  "use strict";
  var LABELS = ["A", "B", "C", "D", "E", "F"];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function buildQuiz(root, jsonText) {
    var data;
    try {
      data = JSON.parse(jsonText);
    } catch (e) {
      root.appendChild(el("p", "quiz-error", "测验数据解析失败：" + e.message));
      return;
    }

    var questions = data.questions || [];
    var total = questions.length;
    var answered = 0;
    var correct = 0;

    var head = el("div", "quiz-head");
    head.appendChild(el("h3", "quiz-title", data.title || "自测"));
    var score = el("p", "quiz-score");
    head.appendChild(score);
    root.appendChild(head);

    var list = el("ol", "quiz-list");
    root.appendChild(list);

    var foot = el("div", "quiz-foot");
    var retry = el("button", "quiz-retry", "重做一遍");
    retry.type = "button";
    retry.hidden = true;
    foot.appendChild(retry);
    root.appendChild(foot);

    function updateScore() {
      var text = "共 " + total + " 题，已答 " + answered + " 题，答对 " + correct + " 题";
      if (answered === total && total > 0) {
        if (correct === total) text += " — 全部答对。";
        else if (correct / total >= 0.6) text += " — 基本掌握了，把答错的题回看解析。";
        else text += " — 建议回到正文复看对应小节，再重做一次。";
      }
      score.textContent = text;
    }

    function render() {
      list.innerHTML = "";
      answered = 0;
      correct = 0;
      retry.hidden = true;
      updateScore();

      questions.forEach(function (q) {
        var item = el("li", "quiz-item");
        item.appendChild(el("p", "quiz-q", q.q));
        var box = el("div", "quiz-options");
        var buttons = [];

        q.options.forEach(function (opt, idx) {
          var btn = el("button", "quiz-option");
          btn.type = "button";
          btn.appendChild(el("span", "quiz-label", LABELS[idx] || String(idx + 1)));
          btn.appendChild(el("span", "quiz-text", opt));
          btn.addEventListener("click", function () {
            if (item.dataset.done) return;
            item.dataset.done = "1";
            answered += 1;
            var ok = idx === q.answer;
            if (ok) correct += 1;
            buttons.forEach(function (b, i) {
              b.disabled = true;
              if (i === q.answer) b.classList.add("is-correct");
              else if (i === idx) b.classList.add("is-wrong");
            });
            if (q.why) {
              item.appendChild(el("p", "quiz-why", (ok ? "正确。" : "选错。") + q.why));
            }
            if (answered === total) retry.hidden = false;
            updateScore();
          });
          buttons.push(btn);
          box.appendChild(btn);
        });

        item.appendChild(box);
        list.appendChild(item);
      });
    }

    retry.addEventListener("click", render);
    render();
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".quiz"), function (root) {
      var script = root.querySelector('script[type="application/json"]');
      if (!script) return;
      var text = script.textContent;
      root.innerHTML = "";
      buildQuiz(root, text);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
