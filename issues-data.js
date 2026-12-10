// 副首都新聞 号データ（新しい順）
// 新号の投函手順は README.md を参照。要点:
//   1. issues/ に no<N>-1.jpg〜no<N>-5.jpg と no<N>.pdf を置く
//   2. この配列の先頭に1件追加する（articles に記事本文テキストも入れる）
//   3. issues/latest-1.jpg と issues/latest.pdf を新号に差し替える
//   4. python3 gen_pages.py で記事ページと sitemap.xml を再生成する
//   5. 解説動画ができたら "video" に {no,title,src,poster,page} を入れる
//      （毎回、紙面と解説動画の両方を貼る。動画ファイルは応援サイト側の
//        公開URLを参照し、こちらへコピーしない。無い号は null で非表示）
//   6. index.html / reader.html の静的フォールバック動画も最新号に差し替える
// このファイルは JSON として読める形（キーは引用符つき）を維持すること。
const ISSUES = [
  {
    "no": 2,
    "date": "2026年12月11日（金）",
    "dateISO": "2026-12-11",
    "edition": "朝刊・全5ページ",
    "headline": "「つなぎ連携協約」は後退ではない",
    "sub": "2028年に副首都として始めて、2031年の特別区へつなぐ二段構え",
    "pdf": "issues/no2.pdf",
    "video": {
      "no": 131,
      "title": "副首都新聞 第2号 新聞解説 ― 「つなぎ連携協約」は後退ではない",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-2.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-2-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-131"
    },
    "pages": [
      { "label": "1面", "kicker": "一面", "headline": "「つなぎ連携協約」は後退ではない", "img": "issues/no2-1.jpg" },
      { "label": "2面", "kicker": "特集", "headline": "「つなぎ」は段取りだ　2028年に始めて、2031年へ", "img": "issues/no2-2.jpg" },
      { "label": "3面", "kicker": "検証", "headline": "市民が失うものは何か？　10項目を確かめました", "img": "issues/no2-3.jpg" },
      { "label": "4面", "kicker": "数字と段取り", "headline": "4つの特別区と、これからの日程", "img": "issues/no2-4.jpg" },
      { "label": "5面", "kicker": "読みもの", "headline": "気になる3問に答えます", "img": "issues/no2-5.jpg" }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "大阪の副首都構想、「つなぎ連携協約」は後退ではない",
        "body": [
          "大阪の副首都構想をめぐり、2028年4月から連携協約で副首都として始め、2031年1月1日の特別区設置へつなぐ「二段構え」が示されています。「つなぎ連携協約」という言葉に「後退や」「形だけや」という声も上がっていますが、中身を見ると、これは副首都を早く始めるための段取りです。",
          "連携協約は地方自治法252条の2に基づく正式な協定で、結ぶにも変えるにも大阪府議会と大阪市会、両方の議決が必要です。副首都の指定を受けると、基本計画の共同策定、共同組織の設置、協議会の年2回以上の開催と議会への報告・公表が求められます。",
          "一方で、連携協約には財政調整がなく、公選の区長も生まれません。協定に依存する分、壊れやすい仕組みでもあります。だからこそ本命は特別区で、連携協約は特別区までの空白を埋める「つなぎ」です。詳しくは2面の特集で読み解きます。"
        ],
        "links": [
          { "label": "ブログ第200回「『つなぎ連携協約』は後退なのか？」", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/blog-article.html?no=200" },
          { "label": "Q&A：連携協約と特別区の違い", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html" }
        ]
      },
      {
        "kicker": "特集",
        "headline": "「つなぎ」は段取りだ　2028年に始めて、2031年の特別区へ",
        "body": [
          "特別区の設置は、住民投票で賛成されても2031年1月1日です。一方、副首都の指定申請は2027年6〜9月、指定は同年秋ごろの見通しです。何もなければ、指定から特別区まで約3年の空白ができます。",
          "連携協約なら、大阪市を残したまま2028年4月から副首都として動き出せます。「特別区の前に、まず副首都を始める」。これが二段構えの狙いです。",
          "ただし、連携協約は両議会の議決で変えたり廃止したりできます。財政調整（税収の75.1％が特別区側へ配分される試算の仕組み）も、公選区長も、連携協約の段階ではありません。早く始められるが協定依存で壊れやすいのが連携協約、2031年から財政調整と公選区長が付くのが特別区です。",
          "なお、連携協約の段階では特別区はまだなく、大阪市は存続します。住民投票で否決された場合、副首都指定の扱い（取消しの可能性を含む）は未確定です。"
        ],
        "links": [
          { "label": "判定所：主張をひとつずつ検証", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim-article.html?id=claim-40" },
          { "label": "大阪副首都構想の道のり", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/michinori.html" }
        ]
      },
      {
        "kicker": "検証",
        "headline": "大阪市民が失うものは何か？　暮らしの10項目を確かめました",
        "body": [
          "「大阪市がなくなる」と聞くと、不安になるのは当然です。暮らしの項目をひとつずつ資料で確かめると、結論は「暮らしで失うものはなく、変わるのは仕組みの方」です。",
          "住所の表記は「特別区名＋今の区名＋町名」になり、今の区名は住所の中に残ります。「大阪」の名前は大阪府としてそのままです。区役所は今の場所で窓口を続け、今の24区は地域自治区として残ります。学校は引き継がれ、ごみ収集も水道も続きます。民営化を定める規定はありません。",
          "税金・保険料は納める相手が特別区に変わります。敬老パスなどの福祉が自動で廃止される仕組みもありません。財産12兆6,088億円と市債2兆7,569億円は引き継がれます。区長と区議会を住民が選ぶようになるのは、増える変化です。",
          "正直に書きます。大阪市という自治体はなくなります。住所の表記も変わります。免許証や銀行口座の手続きが要るかどうかは、まだ決まっていません。給食無償化などの最終判断は、各特別区の議会と予算によります。だからこそ「何が変わって、何が変わらないか」を分けて見ることが大事です。"
        ],
        "links": [
          { "label": "ブログ第199回「市民が失うものは何か？」", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/blog-article.html?no=199" },
          { "label": "変わらないこと一覧", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/kawaranai.html" }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "大阪の4つの特別区と、副首都までの日程",
        "body": [
          "特別区は4つです。淀川区526,548人・区議定数13、北区710,023人・17、中央区678,219人・18、天王寺区892,745人・22。合計2,807,535人、区議定数は合計70です。",
          "お金の数字では、財政調整は75.1％が特別区側へ配分される試算（2023〜2025年度平均）です。財産は12兆6,088億円（特別区8兆9,617億円／府3兆6,471億円）、初期コストは624億円と試算されています。財政シミュレーションでは特別区案は10年間すべて黒字で累計8,833億円ですが、府・市の試算であり前提により変動します。",
          "日程は、2026年11月26日に協定書案が決定済み、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票、2027年6〜9月に副首都の指定申請、2027年秋ごろに指定の見通し、2028年4月に連携協約で副首都として始動、賛成の場合は2031年1月1日に特別区が設置されます。住民投票まであと121日です（2026年12月11日時点）。"
        ],
        "links": [
          { "label": "数字で見る大阪", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html" },
          { "label": "イベントカレンダー", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/calendar.html" }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "大阪の副首都構想、気になる3問に答えます",
        "body": [
          "Q：住所はどう変わるの？　A：「大阪市○○区」から「○○特別区○○」の形になります。今の区名は住所の中に残るので、地名が消えるわけではありません。手続きが要るかどうかは未確定です。",
          "Q：コストはいくらかかるの？　A：初期コストは624億円と試算されています。「1,340億円」という数字は2020年案のもので、今の案とは違います。",
          "Q：連携協約で十分なら、特別区は要らないのでは？　A：連携協約は両議会の議決で変えたり廃止したりでき、財政調整も公選区長もありません。早く始めるための「つなぎ」で、本命は特別区です。",
          "サイトのトップでは、ぐるりんの「今日の一問」として副首都クイズを毎日1問出しています。ポッドキャストは現在18回まで公開中、4コママンガは241話、長編「まち日記」は35話まで。毎日朝と夜に更新しています。"
        ],
        "links": [
          { "label": "Q&A 110問", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html" },
          { "label": "大阪副首都構想 応援サイト（非公式）トップ", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/" }
        ]
      }
    ]
  },
  {
    "no": 1,
    "date": "2026年12月9日（水）",
    "dateISO": "2026-12-09",
    "edition": "創刊号・全2ページ",
    "headline": "住民投票は2027年4月11日（予定）",
    "sub": "協定書案が決まり、手続きは最終段階へ",
    "pdf": "issues/no1.pdf",
    "video": {
      "no": 132,
      "title": "副首都新聞 第1号 新聞解説 ― 住民投票までのロードマップ",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-1.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-1-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-132"
    },
    "pages": [
      { "label": "1面", "kicker": "一面", "headline": "住民投票は2027年4月11日（予定）　協定書案が決まり、手続きは最終段階へ", "img": "issues/no1-1.jpg" },
      { "label": "2面", "kicker": "数字とQ&A", "headline": "数字コーナーと、よくある質問3問", "img": "issues/no1-2.jpg" }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "大阪の住民投票は2027年4月11日（予定）　協定書案が決まり、手続きは最終段階へ",
        "body": [
          "大阪市を廃止して4つの特別区に分けるかどうかを決める「特別区設置協定書」の案が、2026年11月26日に法定協議会で決まりました。残る手続きは、2027年2月の大阪府議会・大阪市会での承認と、最後に大阪市民の住民投票（2027年4月11日・予定）です。可決されれば、2031年1月1日に特別区が設置される予定です。",
          "土台となる副首都法は2026年7月24日に成立し、同年10月30日に施行されました。副首都の指定申請は2027年6月以降に可能になり、運用開始は2028年4月ごろの想定です。",
          "過去の住民投票は2015年と2020年の2回とも僅差で否決されました。3回目となる今回は、協定書案の中身をよく知ったうえで判断することが大切です。4特別区は淀川区・北区・中央区・天王寺区で、今の24行政区が4つの特別区にまとまります。"
        ],
        "links": [
          { "label": "大阪副首都構想の道のり", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/michinori.html" },
          { "label": "数字で見る大阪", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html" }
        ]
      },
      {
        "kicker": "数字とQ&A",
        "headline": "大阪の数字コーナーと、よくある質問3問",
        "body": [
          "数字コーナーでは、財政調整75.1％、初期費用624億円、財産12兆6,088億円など、協定書案など公表資料に基づく検証済みの数字だけを使っています。",
          "Q&Aでは住所、コスト、税金の吸い上げといった、市民からよく寄せられる疑問に答えています。詳しい解説は応援サイトのQ&Aと判定所でどうぞ。"
        ],
        "links": [
          { "label": "Q&A 110問", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html" },
          { "label": "判定所：主張をひとつずつ検証", "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim-article.html?id=claim-40" }
        ]
      }
    ]
  }
];
