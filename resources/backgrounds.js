/* MyStyle 两侧留白阅读背景组件（backgrounds.js）
 * 元素只落在两侧留白区（x < 200 或 x > 1080），不压正文；
 * 颜色自动读取当前色板 CSS 变量（--c-bg-stroke / --c-bg-stroke-soft / --c-bg-fill），低密度、无动画。
 * 用法：<svg id="doodles" data-bg="paperboat" aria-hidden="true"></svg>
 * 内置图案：paperboat | servers | logcells | bubbles | characters | none
 */
(function () {
  "use strict";

  var W = 1280, H = 800;
  var BAND = 200;

  function paletteColors() {
    var cs = window.getComputedStyle(document.body);
    return {
      ink: (cs.getPropertyValue("--c-bg-stroke") || "").trim() || "#b9bccb",
      soft: (cs.getPropertyValue("--c-bg-stroke-soft") || "").trim() || "#d3d6e2",
      fill: (cs.getPropertyValue("--c-bg-fill") || "").trim() || "#eceef5"
    };
  }

  function rng(seed) {
    var s = seed;
    return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
  }

  function scatter(rand, count) {
    var pts = [];
    for (var i = 0; i < count; i++) {
      var left = i % 2 === 0;
      pts.push({
        x: left ? 18 + rand() * (BAND - 36) : W - BAND + 18 + rand() * (BAND - 36),
        y: 18 + rand() * (H - 36)
      });
    }
    return pts;
  }

  function open(x, y, s, rot, ink) {
    return '<g transform="translate(' + x.toFixed(1) + "," + y.toFixed(1) + ") rotate(" + rot.toFixed(1) + ") scale(" + s.toFixed(2) + ')" fill="none" stroke="' + ink + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">';
  }

  function none() { return ""; }

  function characters(rand, c) {
    var pts = scatter(rand, 40), g = "";
    for (var a = 0; a < pts.length; a++) {
      for (var b = a + 1; b < pts.length; b++) {
        var dx = pts[a].x - pts[b].x, dy = pts[a].y - pts[b].y;
        if (Math.sqrt(dx * dx + dy * dy) < 165) {
          g += '<line x1="' + pts[a].x.toFixed(1) + '" y1="' + pts[a].y.toFixed(1) + '" x2="' + pts[b].x.toFixed(1) + '" y2="' + pts[b].y.toFixed(1) + '" stroke="' + c.soft + '" stroke-width="1"/>';
        }
      }
    }
    pts.forEach(function (p) {
      var s = 0.55 + rand() * 0.4;
      g += open(p.x, p.y, s, 0, c.ink) +
        '<circle cx="0" cy="-11" r="12" fill="#fff" stroke="' + c.ink + '" stroke-width="2"/>' +
        '<circle cx="-4" cy="-13" r="1.6" fill="' + c.ink + '"/><circle cx="4" cy="-13" r="1.6" fill="' + c.ink + '"/>' +
        '<path d="M0 1 v18 M0 19 l-7 10 M0 19 l7 10 M0 6 l-9 4 M0 6 l9 4" stroke="' + c.ink + '" stroke-width="2"/>' +
        "</g>";
    });
    return g;
  }

  function paperboat(rand, c) {
    var pts = scatter(rand, 16), g = "";
    pts.forEach(function (p, i) {
      var s = 0.7 + rand() * 0.5;
      var rot = -12 + rand() * 24;
      g += open(p.x, p.y, s, rot, c.ink) +
        '<path d="M-18 4 L18 4 L12 14 L-12 14 Z"/>' +
        '<path d="M0 4 L0 -14"/>' +
        '<path d="M0 -14 L12 0 L0 0 Z"/>' +
        "</g>";
      var w = 40 + rand() * 40;
      g += '<path d="M' + (p.x - w / 2).toFixed(1) + " " + (p.y + 26 * s).toFixed(1) +
        " q" + (w / 4).toFixed(1) + " -7 " + (w / 2).toFixed(1) + " 0 t" + (w / 2).toFixed(1) + ' 0"' +
        ' fill="none" stroke="' + c.soft + '" stroke-width="1.4" stroke-linecap="round"/>';
      if (i % 3 === 0) {
        g += '<path d="M' + (p.x - w / 2 + 8).toFixed(1) + " " + (p.y + 36 * s).toFixed(1) +
          " q" + (w / 4).toFixed(1) + " -7 " + (w / 2).toFixed(1) + " 0 t" + (w / 2).toFixed(1) + ' 0"' +
          ' fill="none" stroke="' + c.soft + '" stroke-width="1.2" stroke-linecap="round"/>';
      }
    });
    return g;
  }

  function servers(rand, c) {
    var pts = scatter(rand, 20), g = "";
    pts.forEach(function (p) {
      var s = 0.75 + rand() * 0.45;
      g += open(p.x, p.y, s, 0, c.ink) +
        '<rect x="-17" y="-10" width="34" height="20" rx="3"/>' +
        '<path d="M-11 -4 h13 M-11 3 h13"/>' +
        '<circle cx="10" cy="-4" r="1.7" fill="' + c.ink + '"/>' +
        '<circle cx="10" cy="3" r="1.7" fill="' + c.fill + '"/>' +
        "</g>";
      if (rand() < 0.45) {
        g += open(p.x, p.y + 24 * s, s, 0, c.ink) +
          '<rect x="-17" y="-10" width="34" height="20" rx="3"/>' +
          '<path d="M-11 -4 h13 M-11 3 h13"/>' +
          '<circle cx="10" cy="-4" r="1.7" fill="' + c.fill + '"/>' +
          '<circle cx="10" cy="3" r="1.7" fill="' + c.ink + '"/>' +
          "</g>";
      }
    });
    return g;
  }

  function logcells(rand, c) {
    var pts = scatter(rand, 22), g = "";
    pts.forEach(function (p) {
      var n = 3 + Math.floor(rand() * 3);
      var s = 0.75 + rand() * 0.4;
      var inner = "";
      for (var i = 0; i < n; i++) {
        var filled = rand() < 0.28;
        inner += '<rect x="' + (i * 20) + '" y="0" width="16" height="16" rx="3"' + (filled ? ' fill="' + c.fill + '"' : "") + "/>";
      }
      g += open(p.x - (n * 20) / 2, p.y, s, 0, c.ink) + inner + "</g>";
    });
    return g;
  }

  function bubbles(rand, c) {
    var pts = scatter(rand, 20), g = "";
    pts.forEach(function (p) {
      var s = 0.75 + rand() * 0.45;
      var n = 2 + Math.floor(rand() * 2);
      var lines = "";
      for (var i = 0; i < n; i++) {
        lines += '<path d="M-11 ' + (-5 + i * 6) + " h" + (11 + Math.floor(rand() * 9)) + '"/>';
      }
      g += open(p.x, p.y, s, 0, c.ink) +
        '<path d="M-17 -11 h34 a5 5 0 0 1 5 5 v13 a5 5 0 0 1 -5 5 h-21 l-8 8 v-8 h-5 a5 5 0 0 1 -5 -5 v-13 a5 5 0 0 1 5 -5z"/>' +
        lines +
        "</g>";
    });
    return g;
  }

  var PATTERNS = {
    paperboat: paperboat,
    servers: servers,
    logcells: logcells,
    bubbles: bubbles,
    characters: characters,
    none: none
  };

  function render(svg, name) {
    if (!svg) return;
    var key = name || svg.getAttribute("data-bg") || "paperboat";
    var fn = PATTERNS[key] || PATTERNS.paperboat;
    svg.setAttribute("data-bg", key);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.innerHTML = fn(rng(11), paletteColors());
  }

  function refresh() {
    var svgs = document.querySelectorAll("svg[data-bg]");
    Array.prototype.forEach.call(svgs, function (s) {
      render(s, s.getAttribute("data-bg"));
    });
  }

  window.PageBackgrounds = {
    patterns: Object.keys(PATTERNS),
    render: render,
    refresh: refresh
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refresh);
  } else {
    refresh();
  }
})();
