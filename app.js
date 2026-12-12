// 副首都新聞 サイト共通スクリプト
// 静的HTMLを既定表示とし、データが読めた場合だけ描画を差し替える（RC-26）。
(function () {
  "use strict";
  var SITE = "https://ryonaidn.github.io/fukusyuto-shimbun/";
  if (typeof ISSUES === "undefined" || !ISSUES.length) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function label(issue) { return issue.label || ("第" + issue.no + "号"); }
  function slug(issue) { return issue.slug || ("no" + issue.no); }
  function key(issue) { return issue.slug || issue.no; }
  function shareText(issue) {
    return "📰 副首都新聞 " + label(issue) + "（" + issue.date + "）「" +
      issue.headline + "」 #大阪副首都構想 #都構想 #大阪";
  }
  function shareUrl(issue) { return SITE + "?no=" + key(issue); }
  function xHref(issue) {
    return "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(shareText(issue)) + "&url=" + encodeURIComponent(shareUrl(issue));
  }
  function lineHref(issue) {
    return "https://social-plugins.line.me/lineit/share?url=" +
      encodeURIComponent(shareUrl(issue)) + "&text=" + encodeURIComponent(shareText(issue));
  }
  function videoBoxHtml(issue) {
    var v = issue.video;
    if (!v || !v.src) return "";
    return '<div class="video-box">' +
      "<h2>🎬 新聞解説動画（" + label(issue) + "）</h2>" +
      '<p class="v-note">動画を見聞きしながら、新聞も読めます。</p>' +
      '<video controls preload="metadata"' +
      (v.poster ? ' poster="' + esc(v.poster) + '"' : "") +
      ' src="' + esc(v.src) + '"></video>' +
      (v.page ? '<div class="btns"><a class="btn" href="' + esc(v.page) +
        '">応援サイトの動画ページで見る</a></div>' : "") +
      "</div>";
  }
  function issueByNo(no) {
    for (var i = 0; i < ISSUES.length; i++) if (String(key(ISSUES[i])) === String(no)) return ISSUES[i];
    return null;
  }

  /* ===== トップ：最新号＋紙面リスト＋新着 ===== */
  var topEl = document.getElementById("top-story");
  if (topEl) {
    var latest = ISSUES[0];
    topEl.innerHTML =
      '<p class="meta"><b>最新号</b>　' + label(latest) + "　" + esc(latest.date) +
      "　" + esc(latest.edition) + "</p>" +
      '<h2 class="headline">' + esc(latest.headline) + "</h2>" +
      '<p class="sub">' + esc(latest.sub || "") + "</p>" +
      '<figure class="front-img"><a href="reader.html?no=' + key(latest) + '">' +
      '<img src="' + esc(latest.pages[0].img) + '" alt="副首都新聞 ' + label(latest) +
      ' 一面"></a><figcaption>' + label(latest) + " 一面（タップで紙面を読む）</figcaption></figure>" +
      '<div class="btns">' +
      '<a class="btn solid" href="reader.html?no=' + key(latest) + '">紙面を読む</a>' +
      '<a class="btn" href="' + esc(latest.pdf) + '" download>PDFをダウンロード</a>' +
      '<a class="btn" href="' + esc(latest.pages[0].img) + '" download>一面画像</a>' +
      '<a class="btn" href="' + xHref(latest) + '" target="_blank" rel="noopener">Xで共有</a>' +
      '<a class="btn" href="' + lineHref(latest) + '" target="_blank" rel="noopener">LINEで共有</a>' +
      "</div>";

    var kv = document.getElementById("kaisetsu-video");
    if (kv) {
      if (latest.video && latest.video.src) kv.innerHTML = videoBoxHtml(latest);
      else kv.style.display = "none";
    }

    var flash = document.getElementById("flash-text");
    if (flash) {
      flash.innerHTML = '<a href="reader.html?no=' + key(latest) + '">副首都新聞 ' +
        label(latest) + "（" + esc(latest.date) + "）を発行しました</a>";
    }

    var pageList = document.getElementById("page-list");
    if (pageList) {
      pageList.innerHTML = latest.pages.map(function (p, i) {
        return '<li><a href="reader.html?no=' + key(latest) + "&p=" + (i + 1) + '">' +
          '<img class="thumb" src="' + esc(p.img) + '" alt="" loading="lazy">' +
          '<span class="body"><span class="k">' + esc(p.label) + "　" + esc(p.kicker) +
          '</span><br><span class="t">' + esc(p.headline) + "</span>" +
          '<span class="d">' + label(latest) + "　" + esc(latest.date) + "</span></span></a></li>";
      }).join("");
    }

    var rank = document.getElementById("issue-rank");
    if (rank) {
      rank.innerHTML = ISSUES.slice(0, 5).map(function (issue) {
        return '<li><a href="reader.html?no=' + key(issue) + '">' +
          '<span class="n">' + (issue.slug ? "夕" : issue.no) + '</span><span><span class="t">' + label(issue) +
          "　" + esc(issue.headline) + '</span><br><span class="d">' + esc(issue.date) +
          "　" + esc(issue.edition) + "</span></span></a></li>";
      }).join("");
    }
  }

  /* ===== バックナンバー ===== */
  var archive = document.getElementById("archive-list");
  if (archive) {
    archive.innerHTML = ISSUES.map(function (issue) {
      return '<li><a href="issues/' + slug(issue) + '.html">' +
        '<img class="thumb" src="' + esc(issue.pages[0].img) + '" alt="" loading="lazy">' +
        '<span class="body"><span class="k">' + label(issue) + "　" + esc(issue.edition) +
        '</span><br><span class="t">' + esc(issue.headline) + "</span>" +
        '<span class="d">' + esc(issue.date) + "</span></span></a></li>";
    }).join("");
  }

  /* ===== 紙面リーダー ===== */
  var reader = document.getElementById("reader");
  if (reader) {
    var params = new URLSearchParams(location.search);
    var issue = issueByNo(params.get("no")) || ISSUES[0];
    var page = Math.min(Math.max(parseInt(params.get("p"), 10) || 1, 1), issue.pages.length);

    document.title = "副首都新聞 " + label(issue) + "（" + issue.date + "）";
    var rv = document.getElementById("reader-video");
    if (rv) {
      if (issue.video && issue.video.src) rv.innerHTML = videoBoxHtml(issue);
      else rv.style.display = "none";
    }
    var meta = document.getElementById("reader-meta");
    if (meta) {
      meta.innerHTML = "<b>" + label(issue) + "</b>　" + esc(issue.date) + "　" +
        esc(issue.edition) + "<br>" + esc(issue.headline);
    }
    var tabs = document.getElementById("page-tabs");
    var sheet = document.getElementById("sheet");
    var pos = document.getElementById("pager-pos");
    var prev = document.getElementById("pager-prev");
    var next = document.getElementById("pager-next");
    var dlPage = document.getElementById("dl-page");
    var dlPdf = document.getElementById("dl-pdf");
    var shX = document.getElementById("share-x");
    var shLine = document.getElementById("share-line");
    if (dlPdf) dlPdf.href = issue.pdf;
    if (shX) shX.href = xHref(issue);
    if (shLine) shLine.href = lineHref(issue);

    tabs.innerHTML = issue.pages.map(function (p, i) {
      return '<button type="button" data-p="' + (i + 1) + '">' + esc(p.label) + "</button>";
    }).join("");

    function show(p) {
      page = Math.min(Math.max(p, 1), issue.pages.length);
      var pg = issue.pages[page - 1];
      sheet.innerHTML = '<a href="' + esc(pg.img) + '"><img src="' + esc(pg.img) +
        '" alt="副首都新聞 ' + label(issue) + " " + esc(pg.label) + "「" +
        esc(pg.headline) + '」"></a>';
      pos.textContent = pg.label + " / 全" + issue.pages.length + "ページ";
      prev.disabled = page <= 1;
      next.disabled = page >= issue.pages.length;
      if (dlPage) dlPage.href = pg.img;
      Array.prototype.forEach.call(tabs.children, function (b, i) {
        b.classList.toggle("on", i === page - 1);
      });
      var url = "reader.html?no=" + key(issue) + "&p=" + page;
      history.replaceState(null, "", url);
    }
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-p]");
      if (b) show(parseInt(b.dataset.p, 10));
    });
    prev.addEventListener("click", function () { show(page - 1); });
    next.addEventListener("click", function () { show(page + 1); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(page - 1);
      if (e.key === "ArrowRight") show(page + 1);
    });
    show(page);
  }
})();
