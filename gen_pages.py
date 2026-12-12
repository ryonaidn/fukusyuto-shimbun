#!/usr/bin/env python3
"""issues-data.js から号ごとの記事ページ (issues/no<N>.html) と
sitemap.xml を生成する。新しい号を追加したら必ず実行すること。

使い方: python3 gen_pages.py
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SITE = "https://ryonaidn.github.io/fukusyuto-shimbun/"
SUPPORT = "https://ryonaidn.github.io/osaka-fukushuto-ouen/"
GA4 = "G-116560TLS8"

GA_SNIPPET = f"""<script async src="https://www.googletagmanager.com/gtag/js?id={GA4}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','{GA4}');</script>"""


def load_issues():
    text = (ROOT / "issues-data.js").read_text(encoding="utf-8")
    m = re.search(r"const ISSUES = (\[.*\]);", text, re.S)
    if not m:
        raise SystemExit("issues-data.js から ISSUES を読み取れませんでした")
    return json.loads(m.group(1))


def label(issue):
    return issue.get("label") or f"第{issue['no']}号"


def slug(issue):
    return issue.get("slug") or f"no{issue['no']}"


def key(issue):
    return issue.get("slug") or issue["no"]


def esc(s):
    return html.escape(str(s), quote=True)


def header(title, desc, og_image, canonical, active=""):
    nav = [
        ("../index.html", "トップ"),
        ("../archive.html", "バックナンバー"),
        ("../about.html", "この新聞について"),
        (SUPPORT + "assets/shimbun.html", "応援サイトの新聞タブ"),
    ]
    nav_html = "".join(
        f'<a href="{esc(u)}"{" class=on" if label == active else ""}>{esc(label)}</a>'
        for u, label in nav
    )
    return f"""<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{esc(canonical)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="副首都新聞">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{esc(og_image)}">
<meta property="og:url" content="{esc(canonical)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="../style.css">
{GA_SNIPPET}
</head>
<body>
<div class="wrap">
<header>
<div class="dateline"><span>大阪副首都構想 応援サイト（非公式）発行</span><span>朝刊・夕刊 毎日発行・無料</span></div>
<div class="masthead">
<div class="kicker">大阪の副首都構想を伝える</div>
<h1><a href="../index.html">副首都新聞</a></h1>
<div class="tagline">見やすい・わかりやすい・見ていて楽しい</div>
</div>
<div class="rule-double"></div>
<nav class="tabs">{nav_html}</nav>
</header>
"""


FOOTER = f"""<footer>
<div class="f-title">副首都新聞</div>
<p>大阪の副首都構想と大阪に関することだけを伝える、朝刊・夕刊 全5ページのミニ新聞です。毎日発行、画像・PDFは無料で拡散歓迎です。</p>
<nav>
<a href="../index.html">トップ</a>
<a href="../archive.html">バックナンバー</a>
<a href="../about.html">この新聞について</a>
<a href="{SUPPORT}">大阪副首都構想 応援サイト（非公式）</a>
<a href="{SUPPORT}assets/shimbun.html">応援サイトの新聞タブ</a>
</nav>
<div class="disc">非公式の応援サイトです。大阪維新の会の公式サイトではありません。住民投票は2027年4月11日（予定）です。</div>
<div class="ver">バージョン v2.6</div>
</footer>
</div>
</body>
</html>
"""


def issue_page(issue, prev_issue, next_issue):
    no = issue["no"]
    lab = label(issue)
    title = f"副首都新聞 {lab}（{issue['date']}）{issue['headline']}｜大阪の副首都構想"
    desc = (f"副首都新聞 {lab} {issue['date']} {issue['edition']}。"
            f"大見出し「{issue['headline']}」。{issue.get('sub', '')}"
            "大阪の副首都構想と大阪に関することだけを伝える新聞です。")
    canonical = f"{SITE}issues/{slug(issue)}.html"
    og_image = SITE + issue["pages"][0]["img"]
    share_text = (f"📰 副首都新聞 {lab}（{issue['date']}）「{issue['headline']}」"
                  " #大阪副首都構想 #都構想 #大阪")
    from urllib.parse import quote
    x_url = ("https://twitter.com/intent/tweet?text=" + quote(share_text)
             + "&url=" + quote(canonical, safe=""))
    line_url = ("https://social-plugins.line.me/lineit/share?url="
                + quote(canonical, safe="") + "&text=" + quote(share_text))

    parts = [header(title, desc, og_image, canonical)]
    ld = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": issue["headline"],
        "datePublished": issue.get("dateISO", ""),
        "image": [og_image],
        "author": {"@type": "Organization", "name": "大阪副首都構想 応援サイト（非公式）"},
        "publisher": {"@type": "Organization", "name": "副首都新聞"},
        "mainEntityOfPage": canonical,
    }
    parts.append(
        '<script type="application/ld+json">'
        + json.dumps(ld, ensure_ascii=False) + "</script>")

    parts.append(f"""<section class="top-story">
<p class="meta"><b>{lab}</b>　{esc(issue['date'])}　{esc(issue['edition'])}</p>
<h2 class="headline">{esc(issue['headline'])}</h2>
<p class="sub">{esc(issue.get('sub', ''))}</p>
<figure class="front-img"><a href="../reader.html?no={key(issue)}">
<img src="../{esc(issue['pages'][0]['img'])}" alt="副首都新聞 {lab} 一面「{esc(issue['headline'])}」"></a>
<figcaption>{lab} 一面（タップで紙面を読む）</figcaption></figure>
<div class="btns">
<a class="btn solid" href="../reader.html?no={key(issue)}">紙面で読む</a>
<a class="btn" href="../{esc(issue['pdf'])}" download>PDFをダウンロード</a>
<a class="btn" href="{esc(x_url)}" target="_blank" rel="noopener">Xで共有</a>
<a class="btn" href="{esc(line_url)}" target="_blank" rel="noopener">LINEで共有</a>
</div>
</section>""")

    v = issue.get("video")
    if v and v.get("src"):
        vld = {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "name": v.get("title", f"副首都新聞 {lab} 新聞解説"),
            "description": desc,
            "thumbnailUrl": [v["poster"]] if v.get("poster") else [og_image],
            "uploadDate": issue.get("dateISO", ""),
            "contentUrl": v["src"],
        }
        parts.append(
            '<script type="application/ld+json">'
            + json.dumps(vld, ensure_ascii=False) + "</script>")
        poster_attr = f' poster="{esc(v["poster"])}"' if v.get("poster") else ""
        page_btn = (f'<div class="btns"><a class="btn" href="{esc(v["page"])}">'
                    "応援サイトの動画ページで見る</a></div>") if v.get("page") else ""
        parts.append(f"""<section>
<div class="video-box">
<h2>🎬 新聞解説動画（{lab}）</h2>
<p class="v-note">動画を見聞きしながら、新聞も読めます。</p>
<video controls preload="metadata"{poster_attr} src="{esc(v['src'])}"></video>
{page_btn}
</div>
</section>""")

    for art in issue.get("articles", []):
        body = "".join(f"<p>{esc(p)}</p>" for p in art["body"])
        links = ""
        if art.get("links"):
            items = "".join(
                f'<li><a href="{esc(l["url"])}" style="color:var(--green2);font-weight:700">{esc(l["label"])}</a></li>'
                for l in art["links"])
            links = f"<p>関連ページ（応援サイト）：</p><ul>{items}</ul>"
        parts.append(f"""<article class="prose">
<h2><span style="color:var(--red);font-size:14px;letter-spacing:.15em">{esc(art['kicker'])}</span><br>{esc(art['headline'])}</h2>
{body}{links}
</article>""")

    # 紙面リスト
    items = "".join(
        f'<li><a href="../reader.html?no={key(issue)}&p={i + 1}">'
        f'<img class="thumb" src="../{esc(p["img"])}" alt="" loading="lazy">'
        f'<span class="body"><span class="k">{esc(p["label"])}　{esc(p["kicker"])}</span><br>'
        f'<span class="t">{esc(p["headline"])}</span></span></a></li>'
        for i, p in enumerate(issue["pages"]))
    parts.append(f"""<section>
<div class="sec-head"><h2>この号の紙面</h2><a class="more" href="../archive.html">バックナンバー ›</a></div>
<ul class="list">{items}</ul>
</section>""")

    nav_parts = []
    if prev_issue:
        nav_parts.append(f'<a class="btn" href="{slug(prev_issue)}.html">‹ {label(prev_issue)}</a>')
    if next_issue:
        nav_parts.append(f'<a class="btn" href="{slug(next_issue)}.html">{label(next_issue)} ›</a>')
    if nav_parts:
        parts.append('<section><div class="btns">' + "".join(nav_parts) + "</div></section>")

    parts.append(FOOTER)
    return "".join(parts)


def main():
    issues = load_issues()
    urls = [
        (SITE, issues[0].get("dateISO", "")),
        (SITE + "archive.html", issues[0].get("dateISO", "")),
        (SITE + "about.html", issues[0].get("dateISO", "")),
        (SITE + "reader.html", issues[0].get("dateISO", "")),
    ]
    for i, issue in enumerate(issues):
        prev_issue = issues[i + 1] if i + 1 < len(issues) else None
        next_issue = issues[i - 1] if i > 0 else None
        out = ROOT / "issues" / f"{slug(issue)}.html"
        out.write_text(issue_page(issue, prev_issue, next_issue), encoding="utf-8")
        urls.append((f"{SITE}issues/{slug(issue)}.html", issue.get("dateISO", "")))
        print("generated", out.relative_to(ROOT))

    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for url, lastmod in urls:
        sm.append("  <url>")
        sm.append(f"    <loc>{html.escape(url)}</loc>")
        if lastmod:
            sm.append(f"    <lastmod>{lastmod}</lastmod>")
        sm.append("  </url>")
    sm.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
    print("generated sitemap.xml", len(urls), "urls")


if __name__ == "__main__":
    main()
