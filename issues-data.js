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
    "no": 25,
    "date": "2027年1月3日（日）",
    "dateISO": "2027-01-03",
    "edition": "朝刊・全5ページ",
    "headline": "区長は選挙で選ぶ、決める人が近くに",
    "sub": "区長は各区に1人、区議は合計70人、住民投票まであと98日",
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "区長は選挙で選ぶ、決める人が近くに",
        "img": "issues/no25-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "区長を選挙で",
        "img": "issues/no25-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "区長は誰が選ぶ？",
        "img": "issues/no25-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと98日　98日を数える",
        "img": "issues/no25-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no25-5.jpg"
      }
    ],
    "pdf": "issues/no25.pdf",
    "video": {
      "no": 202,
      "title": "副首都新聞 第25号 新聞解説 ― 区長は選挙で選ぶ、決める人が近くに",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-25.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-25-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-202"
    },
    "articles": [
      {
        "kicker": "一面",
        "headline": "区長は選挙で選ぶ、決める人が近くに",
        "body": [
          "今の区長は市長が任命した職員で、選挙では選べない。特別区の区長は選挙で選び、区議は合計70人になる。住民投票は2027年4月11日（予定）で、2027年1月3日からあと98日。",
          "過去2回の住民投票の票差は10,741票と17,167票だった。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "区長を選挙で　選び方を並べる",
        "body": [
          "区長は各区に1人、区議は淀川13・北17・中央18・天王寺22の合計70人である。職員配置の目安は約12,800人である。",
          "2027年2月に府・市両議会で審議し、住民投票は2027年4月11日（予定）である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "区長は誰が選ぶ？　選び方を分ける",
        "body": [
          "今の区長は市長が任命した職員で、特別区の区長は選挙で選ぶ。個別料金の将来額は未確定である。",
          "財政調整75.1％は2023〜2025年度平均の試算、初期費用約624億円・毎年約80億円も試算である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと98日　98日を数える",
        "body": [
          "特別区は4区、区議は合計70人、日常の窓口は24か所そのまま。過去2回の投票率は66.83％から62.35％だった。",
          "2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票、賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　区長・区議会・あと98日",
        "body": [
          "区長は選挙で選ぶ。今の区長は市長が任命した職員で、選挙では選べない。",
          "2月に両議会で審議し、4月11日（予定）に住民投票。有効投票の過半数で決まる。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 22,
    "slug": "yukan22",
    "label": "夕刊 第22号",
    "date": "2027年1月2日（土）",
    "dateISO": "2027-01-02",
    "edition": "夕刊・全5ページ",
    "headline": "美術館も、うめきたも",
    "sub": "美術館・博物館は専門の法人が守る、あと99日",
    "pdf": "issues/yukan22.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "美術館も、うめきたも",
        "img": "issues/yukan22-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "美術館と、うめきた　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan22-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　美術館もうめきたも、大阪の顔",
        "img": "issues/yukan22-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと99日　進み方を数える",
        "img": "issues/yukan22-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan22-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "美術館も、うめきたも　大阪の顔",
        "body": [
          "応援サイトは2日、一枚絵2枚を追加した。美術館・博物館と、グラングリーン大阪の話だ。身近な仕事は特別区へ、広い仕事は府へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと99日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "美術館と、うめきた　文化と緑の形",
        "body": [
          "美術館・博物館は専門の法人が守り続け、グラングリーン大阪でうめきたは緑に包まれていく。窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "身近な暮らしは特別区へ、広域の仕事は府で支える。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと99日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと99日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画139本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜早い時間に弱い雨で最低1℃、明日1月3日は晴れ時々曇りで最高7℃・最低0℃・降水確率0％（weather.com、2日確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全139本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 24,
    "date": "2027年1月2日（土）",
    "dateISO": "2027-01-02",
    "edition": "朝刊・全5ページ",
    "headline": "窓口は今の場所のまま、仕組みは新しく",
    "sub": "窓口24か所は今の場所、相談は今の場所で続く、住民投票まであと99日",
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "窓口は今の場所のまま、仕組みは新しく",
        "img": "issues/no24-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "窓口を行き先で",
        "img": "issues/no24-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "窓口は遠くなる？",
        "img": "issues/no24-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと99日　99日を数える",
        "img": "issues/no24-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no24-5.jpg"
      }
    ],
    "pdf": "issues/no24.pdf",
    "video": {
      "no": 199,
      "title": "副首都新聞 第24号 新聞解説 ― 窓口は今の場所のまま、仕組みは新しく",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-24.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-24-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-199"
    },
    "articles": [
      {
        "kicker": "一面",
        "headline": "窓口は今の場所のまま、仕組みは新しく",
        "body": [
          "特別区になっても窓口24か所は今の場所のままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、2027年1月2日からあと99日。",
          "過去2回の住民投票の票差は10,741票と17,167票だった。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "窓口を行き先で　身近な仕事は特別区へ",
        "body": [
          "身近な仕事は特別区へ、広い仕事は府へ。窓口24か所は今の場所のまま、職員配置の目安は約12,800人である。",
          "2027年2月に府・市両議会で審議し、住民投票は2027年4月11日（予定）である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "窓口は遠くなる？　行き先を分ける",
        "body": [
          "窓口24か所は今の場所のままで、相談は今の場所で続く。個別料金の将来額は未確定である。",
          "財政調整75.1％は2023〜2025年度平均の試算、初期費用約624億円・毎年約80億円も試算である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと99日　99日を数える",
        "body": [
          "特別区は4区、区議は合計70人、日常の窓口は24か所そのまま。過去2回の投票率は66.83％から62.35％だった。",
          "2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票、賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　窓口・相談・あと99日",
        "body": [
          "窓口は遠くならない。窓口24か所は今の場所のままで、相談は今の場所で続く。",
          "2月に両議会で審議し、4月11日（予定）に住民投票。有効投票の過半数で決まる。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 21,
    "slug": "yukan21",
    "label": "夕刊 第21号",
    "date": "2027年1月1日（金）",
    "dateISO": "2027-01-01",
    "edition": "夕刊・全5ページ",
    "headline": "大阪城も、なにわ筋線も",
    "sub": "大阪城公園は民間の力で輝く、あと100日",
    "pdf": "issues/yukan21.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "大阪城も、なにわ筋線も",
        "img": "issues/yukan21-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "大阪城公園と、なにわ筋線　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan21-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　大阪城もなにわ筋線も、未来へ",
        "img": "issues/yukan21-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと100日　進み方を数える",
        "img": "issues/yukan21-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan21-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "大阪城も、なにわ筋線も　元日の大阪",
        "body": [
          "応援サイトは元日、一枚絵2枚を追加した。大阪城公園と、なにわ筋線の話だ。身近な仕事は特別区へ、広い仕事は府へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと100日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "大阪城公園と、なにわ筋線　未来へ進む形",
        "body": [
          "大阪城公園は民間の力も取り入れて輝きを増し、なにわ筋線はキタとミナミを直結する。窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "身近な暮らしは特別区へ、広域の仕事は府で支える。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと100日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと100日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画134本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜早い時間ににわか雨で最低2℃・降水確率70％、明日1月2日は晴れ時々曇りで最高7℃・最低2℃・降水確率0％（weather.com、1日確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全134本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 23,
    "date": "2027年1月1日（金）",
    "dateISO": "2027-01-01",
    "edition": "朝刊・全5ページ",
    "headline": "2027年、あと100日。大阪の一票までカウントダウン",
    "sub": "住民投票は2027年4月11日（予定）、2月に両議会審議、あと100日",
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "2027年、あと100日。大阪の一票までカウントダウン",
        "img": "issues/no23-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "100日で何が起きる",
        "img": "issues/no23-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "一票で決まること",
        "img": "issues/no23-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと100日　100日を数える",
        "img": "issues/no23-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no23-5.jpg"
      }
    ],
    "pdf": "issues/no23.pdf",
    "video": {
      "no": 196,
      "title": "副首都新聞 第23号 新聞解説 ― 2027年、あと100日。大阪の一票までカウントダウン",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-23.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-23-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-196"
    },
    "articles": [
      {
        "kicker": "一面",
        "headline": "2027年、あと100日。大阪の一票までカウントダウン　元日号",
        "body": [
          "住民投票は2027年4月11日（予定）で、2027年1月1日からあと100日。2027年2月に府・市両議会で審議する。",
          "過去2回の住民投票の票差は10,741票と17,167票だった。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "100日で何が起きる　段取りを並べる",
        "body": [
          "2027年2月に府・市両議会で審議し、住民投票は2027年4月11日（予定）、副首都の指定申請は2027年6月以降の見通しである。",
          "窓口24か所は今の場所のまま、職員配置の目安は約12,800人である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "一票で決まること　決まる範囲を分ける",
        "body": [
          "住民投票で決まるのは特別区設置の是非である。副首都の指定先、投票用紙の文言、個別料金の将来額は別の手続きや未決である。",
          "財政調整75.1％は2023〜2025年度平均の試算、初期費用約624億円・毎年約80億円も試算である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと100日　100日を数える",
        "body": [
          "特別区は4区、区議は合計70人、日常の窓口は24か所そのまま。過去2回の投票率は66.83％から62.35％だった。",
          "2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票、2027年6月以降に指定申請、賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　元日・100日・2月議会",
        "body": [
          "元日になっても制度は変わらない。まずは2027年2月の両議会審議と4月の住民投票が本番である。",
          "有効投票の過半数で決まる。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 20,
    "slug": "yukan20",
    "label": "夕刊 第20号",
    "date": "2026年12月31日（木）",
    "dateISO": "2026-12-31",
    "edition": "夕刊・全5ページ",
    "headline": "大みそか、来年は決める年",
    "sub": "動物園もごみ処理も行き先あり、あと101日",
    "pdf": "issues/yukan20.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "大みそか、来年は決める年",
        "img": "issues/yukan20-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "動物園と、ごみ処理の行き先　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan20-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　動物園もごみ処理も、行き先あり",
        "img": "issues/yukan20-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと101日　進み方を数える",
        "img": "issues/yukan20-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan20-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "大みそか、来年は決める年　2027年が始まる",
        "body": [
          "応援サイトは31日、一枚絵2枚を追加した。天王寺動物園と、ごみ処理組合の話だ。身近な仕事は特別区へ、広い仕事は府へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと101日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "動物園と、ごみ処理の行き先　行き先は整理されている",
        "body": [
          "天王寺動物園のような身近な施設は特別区が引き継ぐ暮らしの仕事として整理され、ごみ処理のような広域の仕事は組合や府の形で支え続ける。窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "動物園など身近な施設は特別区へ、ごみ処理など広域の仕事は組合と府で支える。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと101日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと101日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画129本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜雨のち止みで最低6℃・降水確率100％、明日1月1日は午前ににわか雨で最高9℃・最低2℃・降水確率50％（weather.com、31日確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全129本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 22,
    "date": "2026年12月31日（木）",
    "dateISO": "2026-12-31",
    "edition": "朝刊・全5ページ",
    "headline": "2026年に決まったこと、2027年に決めること",
    "sub": "協定書案と副首都法は決まった、決めるのは2027年、あと101日",
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "2026年に決まったこと、2027年に決めること",
        "img": "issues/no22-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "2026年の大阪をふりかえる",
        "img": "issues/no22-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "まだ決まっていないこと",
        "img": "issues/no22-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと101日　2027年を数える",
        "img": "issues/no22-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no22-5.jpg"
      }
    ],
    "pdf": "issues/no22.pdf",
    "video": {
      "no": 193,
      "title": "副首都新聞 第22号 新聞解説 ― 2026年に決まったこと、2027年に決めること",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-22.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-22-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-193"
    },
    "articles": [
      {
        "kicker": "一面",
        "headline": "2026年に決まったこと、2027年に決めること　大晦日の総括",
        "body": [
          "特別区設置協定書案は2026年11月26日に決定し、副首都法は法律第78号として2026年10月30日に施行された。",
          "住民投票は2027年4月11日（予定）で、2026年12月31日からあと101日。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "2026年の大阪をふりかえる　法と協定書案の時系列",
        "body": [
          "副首都法は2026年7月24日に成立し参議院では賛成123・反対121、公布は7月31日、施行は10月30日。政府の基本的考え方は11月27日に決定された。",
          "窓口24か所は今の場所のまま、職員配置の目安は約12,800人である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "まだ決まっていないこと　未決を隠さず並べる",
        "body": [
          "副首都の指定先と整備費用の全体像、投票用紙の正確な文言、同日実施の最終日程、個別料金の将来額はまだ決まっていない。",
          "財政調整75.1％は2023〜2025年度平均の試算、初期費用約624億円・毎年約80億円も試算である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと101日　2027年を数える",
        "body": [
          "特別区は4区、区議は合計70人、日常の窓口は24か所そのまま。過去2回の投票率は66.83％から62.35％だった。",
          "2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票、2027年6月以降に指定申請、賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　元日・投票率・年末年始",
        "body": [
          "元日になっても制度は変わらない。まずは2027年2月の両議会審議と4月の住民投票が本番である。",
          "投票率の下限は設けられておらず、有効投票の過半数で決まる。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 19,
    "slug": "yukan19",
    "label": "夕刊 第19号",
    "date": "2026年12月30日（水）",
    "dateISO": "2026-12-30",
    "edition": "夕刊・全5ページ",
    "headline": "高校も地下鉄も、もう形がある",
    "sub": "高校は府立に一本化済み、地下鉄は大阪メトロが走り続ける、あと102日",
    "pdf": "issues/yukan19.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "高校も地下鉄も、もう形がある",
        "img": "issues/yukan19-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "高校と地下鉄の行き先　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan19-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　高校も地下鉄も、行き先あり",
        "img": "issues/yukan19-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと102日　進み方を数える",
        "img": "issues/yukan19-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan19-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "高校も地下鉄も、もう形がある　形は先にできている",
        "body": [
          "応援サイトは30日、一枚絵2枚を追加した。「高校は、もう府立に一本化」と「地下鉄は、大阪メトロが走り続ける」だ。広い仕事は府へ、身近な仕事は特別区へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと102日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "高校と地下鉄の行き先　行き先は決まっている",
        "body": [
          "大阪市立高等学校22校と中学校2校は2022年4月に大阪府へ移管され、小中学校は特別区が担う。大阪市営地下鉄は2018年4月に大阪メトロとして民営化され、地下鉄と市バスは運営を続ける。窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "高校は府立に一本化済みで、地下鉄は大阪メトロが走り続ける。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと102日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと102日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画124本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜弱い雨で最低4℃・降水確率40％、明日31日は午後から雨で最高8℃・最低7℃・降水確率100％（weather.com、30日確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全124本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 21,
    "date": "2026年12月30日（水）",
    "dateISO": "2026-12-30",
    "edition": "朝刊・全5ページ",
    "headline": "堺市や他市町村、影響はある？",
    "sub": "特別区は大阪市だけ、副首都指定は大阪府全体、あと102日",
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "堺市や他市町村、影響はある？",
        "img": "issues/no21-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "誰が決め、どこが変わる",
        "img": "issues/no21-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "税金は他市へ？",
        "img": "issues/no21-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと102日　境界線を数える",
        "img": "issues/no21-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no21-5.jpg"
      }
    ],
    "pdf": "issues/no21.pdf",
    "video": {
      "no": 190,
      "title": "副首都新聞 第21号 新聞解説 ― 堺市や他市町村、影響はある？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-21.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-21-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-190"
    },
    "articles": [
      {
        "kicker": "一面",
        "headline": "堺市や他市町村、影響はある？　特別区は大阪市だけ、指定は府全体",
        "body": [
          "住民投票の対象は大阪市民だけで、堺市など他市町村が特別区になる話ではない。他市の住民サービスや税金は直接変わらない。",
          "住民投票は2027年4月11日（予定）で、2026年12月30日からあと102日。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "誰が決め、どこが変わる　大阪市と大阪府全体の境界",
        "body": [
          "住民投票で決めるのは大阪市の特別区再編で、窓口24か所は今の場所に残る。副首都指定の枠組みは大阪府全体が対象である。",
          "連携協約は地方自治法第252条の2に基づく法制度で、副首都用には8分野の具体化など上乗せ要件があり、府・市双方の議会の議決が最低でも3回通る。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "税金は他市へ？　交付金の宛先を分けて読む",
        "body": [
          "固定資産税や法人市民税など府に移った税は、特別区財政調整交付金として法律上、特別区にしか配れない。堺市や東大阪市の予算に回る仕組みではない。",
          "2026年協定書案の試算（2023〜2025年度平均）では、府に移った税の75.1％が交付金として特別区に戻る設計である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所 61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/hantei.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと102日　境界線を数える",
        "body": [
          "特別区は4区、日常の窓口は24か所そのまま。初期費用は約624億円、毎年の経費は約80億円で、いずれも試算である。",
          "2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票、2027年6月以降に指定申請、賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　堺市・お金・他地域",
        "body": [
          "堺市や東大阪市に住む人は住民投票の対象ではなく、税金や窓口も直接は変わらない。",
          "副首都の枠組みは法律上、大阪一つに限らない多極分散の形で、要件を満たす複数地域が候補になる。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 18,
    "slug": "yukan18",
    "label": "夕刊 第18号",
    "date": "2026年12月29日（火）",
    "dateISO": "2026-12-29",
    "edition": "夕刊・全5ページ",
    "headline": "子育ては近く、学びは大きく",
    "sub": "保育所は特別区が引き継ぎ、大学は府と市が作った形、あと103日",
    "pdf": "issues/yukan18.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "子育ては近く、学びは大きく",
        "img": "issues/yukan18-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "保育と、大学の行き先　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan18-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　子育ても、行き先あり",
        "img": "issues/yukan18-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと103日　進み方を数える",
        "img": "issues/yukan18-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan18-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "子育ては近く、学びは大きく　保育は近く、学びは大きく",
        "body": [
          "応援サイトは29日、一枚絵2枚を追加した。「保育所は、特別区が引き継ぐ」と「大阪公立大学は、府と市が作った大学」だ。身近な仕事は特別区へ、広い仕事は府へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと103日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "保育と、大学の行き先　行き先は決まっている",
        "body": [
          "保育所の仕事は子育て支援と並んで特別区が担い、地域の実情に合わせて進める。公立大学法人大阪は2019年4月に大阪府と大阪市が共同で設立し、2022年4月に大阪公立大学が開学した。窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "保育所は特別区が引き継ぎ、大学は府と市が作った形で育つ。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと103日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと103日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画119本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜晴れ間があり最低2℃・降水確率10％、明日30日は雲が多めで最高11℃・最低4℃・降水確率10％（weather.com、29日確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全119本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 20,
    "date": "2026年12月29日（火）",
    "dateISO": "2026-12-29",
    "edition": "朝刊・全5ページ",
    "headline": "副首都法って、誰のための法律？",
    "sub": "国全体の継続と大阪の備え、申請は2027年6月から、あと103日",
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "副首都法って、誰のための法律？",
        "img": "issues/no20-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "決まったこと・まだのこと",
        "img": "issues/no20-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "大阪だけの法律？",
        "img": "issues/no20-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと103日　法律の段取りを数える",
        "img": "issues/no20-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no20-5.jpg"
      }
    ],
    "pdf": "issues/no20.pdf",
    "video": {
      "no": 187,
      "title": "副首都新聞 第20号 新聞解説 ― 副首都法って、誰のための法律？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-20.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-20-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-187"
    },
    "articles": [
      {
        "kicker": "一面",
        "headline": "副首都法って、誰のための法律？　国全体の継続と、大阪の備え",
        "body": [
          "副首都法は国家社会機能の継続と副首都の整備を進める法律で、2026年10月30日に施行された。大阪だけを対象にした法律ではなく、指定の枠組みを定める。",
          "住民投票は2027年4月11日（予定）で、2026年12月29日からあと103日。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "決まったこと・まだのこと　申請は2027年6月から",
        "body": [
          "副首都法は令和8年法律第78号で、2026年7月24日に成立し、7月31日に公布、10月30日に施行された。",
          "副首都の指定申請は2027年6月以降に行え、指定の効力発生は2028年4月頃が想定されている。指定先はまだ決まっていない。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "大阪だけの法律？　枠組みと対象を分けて読む",
        "body": [
          "副首都法は大阪だけを対象にした法律ではなく、一般の枠組み法である。候補には北海道・愛知・福岡も挙がる。",
          "特別区の設置は必須ではなく、必要な地方行政体制として特別区の設置または連携協約の締結等が挙げられている。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所 61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/hantei.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと103日　法律の段取りを数える",
        "body": [
          "副首都法の成立時、参議院では賛成123・反対121だった。政府の基本的考え方は2026年11月27日に正式決定された。",
          "2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票、2027年6月以降に指定申請、賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　指定・特別区・お金",
        "body": [
          "大阪はまだ副首都に決まっていない。指定申請は2027年6月以降で、効力発生は2028年4月頃が想定されている。",
          "特別区の設置は必須ではなく連携協約の道も挙げられている。整備費用の全体像は現時点では示されておらず、金額は今後の計画と国会の予算審議で決まる。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 17,
    "slug": "yukan17",
    "label": "夕刊 第17号",
    "date": "2026年12月28日（月）",
    "dateISO": "2026-12-28",
    "edition": "夕刊・全5ページ",
    "headline": "下水も川も、行き先あり",
    "sub": "下水道は府で一つの流れに、川は大きさで分担、あと104日",
    "pdf": "issues/yukan17.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "下水も川も、行き先あり",
        "img": "issues/yukan17-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "下水と、川の行き先　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan17-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　水まわりも、行き先あり",
        "img": "issues/yukan17-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと104日　進み方を数える",
        "img": "issues/yukan17-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan17-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "下水も川も、行き先あり　下水は府、川は分担",
        "body": [
          "応援サイトは28日、一枚絵2枚を追加した。「下水道は、府で一つの流れに」と「川は、大きさで分担する」だ。広い仕事は府へ、身近な仕事は特別区へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと104日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "下水と、川の行き先　行き先は決まっている",
        "body": [
          "下水道の事業財産は大阪府がまとめて引き継ぎ、上下水道は広域の仕事として府が担う。大きな川は国や府、身近な小さな川と避難所の備えは特別区が担い、窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "下水道は府で一つの流れにし、川は大きさで分担する。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと104日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと104日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画114本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜雲が多めで最低4℃・降水確率20％、明日29日は雲のち晴れで最高11℃・最低2℃・降水確率10％（weather.com、28日確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全114本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "articles": [
      {
        "body": [
          "住民投票は特別区を設置するかどうかという制度の是非を問う。賛成多数なら設置へ進み、反対多数なら設置されない。",
          "選挙は区長と区議という人を選ぶ。住民投票は2027年4月11日（予定）で、2026年12月28日からあと104日。"
        ],
        "headline": "選挙と住民投票、どう違う？　人を選ぶ一票と制度を決める一票",
        "kicker": "一面",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "特別区になると、区長は市長任命の職員から住民の直接選挙で選ぶ公選に変わる。",
          "区議定数は淀川13・北17・中央18・天王寺22で合計70人。今の大阪市議会81人と比べても増える設計ではない。"
        ],
        "headline": "人を選ぶ選挙・制度を決める投票　区長は公選に変わる",
        "kicker": "特集",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "法律は選挙と住民投票の同日実施を認めている。一方で総務省は2026年10月、期日を重ねないよう求める技術的助言の通知を出した。",
          "選挙期間中、候補者を擁立していない政党や政治団体の街頭演説・ポスター・ビラ配布などは制限される。個人の政治活動や電話・インターネットは規制対象外で、同日実施の日程は正式決定していない。"
        ],
        "headline": "同日実施の論点　メリットと制限を分けて読む",
        "kicker": "検証",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所 61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/hantei.html"
          }
        ]
      },
      {
        "body": [
          "区議は4区合計70人、今の大阪市議会は81人。職員配置の目安は4区計約12,800人で、業務増760人・効率化減140人の差引620人増という公式試算である。",
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われる。賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "headline": "あと104日　選ぶと決めるを数える",
        "kicker": "数字と段取り",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "町名は原則として特別区名と今の行政区名と今の町名を並べる形で、正式決定前に住民の意見を聞く手続きが協定書案に盛り込まれている。",
          "同日投票は投票率向上が期待される一方で分かりにくいとの声もあり、日程は正式決定していない。職員は業務に沿って特別区や府へ移り、給与は条例と人事委員会勧告に基づく。"
        ],
        "headline": "気になる問いに答えます　町名・同日投票・職員と給与",
        "kicker": "読みもの",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ],
    "date": "2026年12月28日（月）",
    "dateISO": "2026-12-28",
    "edition": "朝刊・全5ページ",
    "headline": "選挙と住民投票、どう違う？",
    "no": 19,
    "pages": [
      {
        "headline": "選挙と住民投票、どう違う？",
        "img": "issues/no19-1.jpg",
        "kicker": "一面",
        "label": "1面"
      },
      {
        "headline": "人を選ぶ選挙・制度を決める投票",
        "img": "issues/no19-2.jpg",
        "kicker": "特集",
        "label": "2面"
      },
      {
        "headline": "同日実施の論点",
        "img": "issues/no19-3.jpg",
        "kicker": "検証",
        "label": "3面"
      },
      {
        "headline": "あと104日　選ぶと決めるを数える",
        "img": "issues/no19-4.jpg",
        "kicker": "数字と段取り",
        "label": "4面"
      },
      {
        "headline": "気になる問いに答えます",
        "img": "issues/no19-5.jpg",
        "kicker": "読みもの",
        "label": "5面"
      }
    ],
    "pdf": "issues/no19.pdf",
    "sub": "人を選ぶ一票と制度を決める一票、区長は公選に変わる、あと104日",
    "video": {
      "no": 184,
      "title": "副首都新聞 第19号 新聞解説 ― 選挙と住民投票、どう違う？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-19.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-19-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-184"
    }
  },
  {
    "no": 16,
    "slug": "yukan16",
    "label": "夕刊 第16号",
    "date": "2026年12月27日（日）",
    "dateISO": "2026-12-27",
    "edition": "夕刊・全5ページ",
    "headline": "緑も大切な場所も、近くで支える",
    "sub": "公園は大きさで分担、斎場・霊園は特別区、あと105日",
    "pdf": "issues/yukan16.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "緑も大切な場所も、近くで支える",
        "img": "issues/yukan16-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "公園と、斎場の行き先　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan16-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　公園も斎場も、行き先あり",
        "img": "issues/yukan16-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと105日　進み方を数える",
        "img": "issues/yukan16-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan16-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "緑も大切な場所も、近くで支える　公園は分担、斎場は特別区",
        "body": [
          "応援サイトは27日、一枚絵2枚を追加した。「公園は、大きさで分担する」と「斎場・霊園は、特別区が引き継ぐ」だ。広い仕事は府へ、身近な仕事は特別区へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと105日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "公園と、斎場の行き先　行き先は決まっている",
        "body": [
          "鶴見緑地・大阪城など大きな公園は大阪府が所管し、身近な地域公園は特別区が維持管理する。斎場・霊園の管理運営は特別区が担い、窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "公園は大きさで分担し、斎場・霊園は特別区が引き継ぐ。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと105日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと105日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画109本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜概ね晴れで最低0℃・降水確率10％、明日28日は曇りのち晴れで最高10℃・最低4℃・降水確率20％（weather.com、27日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全109本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "articles": [
      {
        "body": [
          "今の府市連携には成果がある。ただ首長同士の関係に頼る形で、連携協約も府・市双方の議会の議決で覆しうる。",
          "特別区は広域は府・身近は4特別区と、自治体の形として固定する設計だ。住民投票は2027年4月11日（予定）で、2026年12月27日からあと105日。"
        ],
        "headline": "「今のままの連携」と、何が違う？　首長同士の約束か、自治体の仕組みか",
        "kicker": "一面",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "いわゆるバーチャル大阪都は法律上の制度名ではなく、今の体制を指す呼び名である。連携協約は首長合意だけでは結べず、双方議会の議決が必須で最低でも3回必要だ。",
          "府市が競った時代の損失として、フェスティバルゲート340億円、なにわの海の時空間253億円、阿倍野再開発4,800億円、ATC3,065億円も並べる。"
        ],
        "headline": "3つの体制を比べる　今の連携・連携協約・特別区",
        "kicker": "特集",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "連携協約の始動は2028年4月ごろで、特別区の2031年1月1日より早いのは事実である。ただし副首都の指定に先着順も数上限もない。",
          "東京は区55.1％・都44.9％の条例固定、大阪案は区75.1％・府24.9％の積上げ試算である。将来トップが変わった時に仕組みとして残るかまで見る。"
        ],
        "headline": "早い・安い・うまい？　早さと強さを分けて読む",
        "kicker": "検証",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所 61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/hantei.html"
          }
        ]
      },
      {
        "body": [
          "特別区は4区、地域自治区の窓口は24か所、区議は4区合計70人。財政調整交付金は75.1％（2023〜2025年度平均の試算）である。過去2回の票差は10,741票と17,167票だった。",
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われる。賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "headline": "あと105日　比べ方を数える",
        "kicker": "数字と段取り",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "今回の対象は大阪市だけで、堺市など隣接市町村の参加には別途の法定協・議会承認・住民投票が必要である。児童相談所は身近な事務として特別区が担う設計だ。",
          "協定書案にごみ収集の民営化の定めはなく、特別区の身近な仕事として続く。回収日や分別の細部は準備期間に確定する。"
        ],
        "headline": "気になる問いに答えます　堺市・児童相談所・ごみ収集",
        "kicker": "読みもの",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ],
    "date": "2026年12月27日（日）",
    "dateISO": "2026-12-27",
    "edition": "朝刊・全5ページ",
    "headline": "「今のままの連携」と、何が違う？",
    "no": 18,
    "pages": [
      {
        "headline": "「今のままの連携」と、何が違う？",
        "img": "issues/no18-1.jpg",
        "kicker": "一面",
        "label": "1面"
      },
      {
        "headline": "3つの体制を比べる",
        "img": "issues/no18-2.jpg",
        "kicker": "特集",
        "label": "2面"
      },
      {
        "headline": "早い・安い・うまい？",
        "img": "issues/no18-3.jpg",
        "kicker": "検証",
        "label": "3面"
      },
      {
        "headline": "あと105日　比べ方を数える",
        "img": "issues/no18-4.jpg",
        "kicker": "数字と段取り",
        "label": "4面"
      },
      {
        "headline": "気になる問いに答えます",
        "img": "issues/no18-5.jpg",
        "kicker": "読みもの",
        "label": "5面"
      }
    ],
    "pdf": "issues/no18.pdf",
    "sub": "首長同士の約束か、自治体の仕組みか、連携協約は議決が最低3回、あと105日",
    "video": {
      "no": 181,
      "title": "副首都新聞 第18号 新聞解説 ― 「今のままの連携」と、何が違う？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-18.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-18-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-181"
    }
  },
  {
    "no": 15,
    "slug": "yukan15",
    "label": "夕刊 第15号",
    "date": "2026年12月26日（土）",
    "dateISO": "2026-12-26",
    "edition": "夕刊・全5ページ",
    "headline": "海の玄関は、一つになる",
    "sub": "港湾は府で一つの玄関に、道は広さで分担、あと106日",
    "pdf": "issues/yukan15.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "海の玄関は、一つになる",
        "img": "issues/yukan15-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "港と、道の行き先　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan15-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　港も道も、行き先あり",
        "img": "issues/yukan15-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと106日　進み方を数える",
        "img": "issues/yukan15-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan15-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "海の玄関は、一つになる　港は府で一つに",
        "body": [
          "応援サイトは26日、一枚絵2枚を追加した。「港湾は、府で一つの玄関に」と「道路は、広い道は府・身近な道は特別区」だ。広い仕事は府へ、身近な仕事は特別区へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと106日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "港と、道の行き先　行き先は決まっている",
        "body": [
          "港湾の事業財産は大阪府がまとめて引き継ぎ、道路は国道・府道が府、市道が特別区と広さで分担する。窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "港は府で一つに、道は広さで分担する。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと106日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと106日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画104本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜雨のち雪まじりで最低1℃・降水確率70％、明日27日は晴れ時々曇りで最高6℃・最低0℃・降水確率0％（weather.com、26日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全104本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 17,
    "date": "2026年12月26日（土）",
    "dateISO": "2026-12-26",
    "edition": "朝刊・全5ページ",
    "headline": "暮らしの支援は、消えない",
    "sub": "子育て・福祉・敬老パスは身近な特別区へ、窓口は24か所そのまま、あと106日",
    "pdf": "issues/no17.pdf",
    "video": {
      "no": 178,
      "title": "副首都新聞 第17号 新聞解説 ― 暮らしの支援は、消えない",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-17.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-17-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-178"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "暮らしの支援は、消えない",
        "img": "issues/no17-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "支援の置き場所",
        "img": "issues/no17-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "区で差が出る？",
        "img": "issues/no17-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと106日　支援を数える",
        "img": "issues/no17-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no17-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "暮らしの支援は、消えない　身近な仕事は特別区へ",
        "body": [
          "子育て・福祉など暮らしの支援は、消えると決まったものではない。身近な仕事は4つの特別区が担い、窓口は今の24か所に残る。",
          "支援の中身は、選挙で選ぶ区長と区議会が予算で決める。住民投票は2027年4月11日（予定）で、2026年12月26日からあと106日。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "支援の置き場所　子育て・福祉・敬老パス",
        "body": [
          "保育・子育て・高齢者支援・敬老パスは身近な特別区が担い、広域の仕事は府へ一本化する。日常の窓口24か所は今の場所に残る。",
          "財政調整交付金は特別区側へ75.1％（2023〜2025年度平均の試算）で、区の財源を平準化して身近な支援を支える。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "区で差が出る？　平準化と工夫を分けて読む",
        "body": [
          "区ごとに工夫できる分、支援の中身に違いが出る余地はある。ただし財源は財政調整で平準化され、消えると決まった支援はない。",
          "保険料の額など制度の細部は準備期間に具体化する。決まっていないことは未確定として書く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと106日　支援を数える",
        "body": [
          "特別区は4区、地域自治区の窓口は24か所、区議は4区合計70人。財政調整交付金は75.1％（2023〜2025年度平均の試算）である。",
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われる。賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　支援・敬老パス・窓口",
        "body": [
          "暮らしの支援は消えると決まったものではない。敬老パスのような住民サービスも特別区が担う身近な仕事で、消えると決まった事実はない。",
          "窓口は遠くならない。今の24区役所は地域自治区の窓口として残り、相談や手続きは今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 14,
    "slug": "yukan14",
    "label": "夕刊 第14号",
    "date": "2026年12月25日（金）",
    "dateISO": "2026-12-25",
    "edition": "夕刊・全5ページ",
    "headline": "人は仕事と一緒に移る",
    "sub": "中央卸売市場は府で一つの台所に、窓口は24か所そのまま、あと107日",
    "pdf": "issues/yukan14.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "人は仕事と一緒に移る",
        "img": "issues/yukan14-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "台所と、働く人　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan14-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　台所も人も、行き先あり",
        "img": "issues/yukan14-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと107日　進み方を数える",
        "img": "issues/yukan14-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan14-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "人は仕事と一緒に移る　台所は府で一つに",
        "body": [
          "応援サイトは25日、一枚絵2枚を追加した。「中央卸売市場は、府で一つの台所に」と「職員は、仕事と一緒に移る」だ。広い仕事は府へ、身近な仕事は特別区へ。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと107日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "台所と、働く人　行き先は決まっている",
        "body": [
          "中央卸売市場の財産は大阪府が一括して引き継ぎ、職員は仕事の分担に沿って大阪府か特別区へ移る。窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　止まらない形",
        "body": [
          "市場は府で一つに、職員は仕事と一緒に移る。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと107日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと107日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画99本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜曇りで最低4℃・降水確率20％、明日26日は午後に雨で最高5℃・最低1℃・降水確率60％（weather.com、25日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全99本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "articles": [
      {
        "body": [
          "災害対策本部は4か所だけではない。2020年の法定協議会や市の資料で24区役所単位の方針が確認されてきて、2026年案でも24地域自治区の窓口は今の場所のまま残る。",
          "保健所は今の大阪市1か所から、4つの特別区それぞれに置く設計だ。住民投票は2027年4月11日（予定）で、2026年12月25日からあと107日。"
        ],
        "headline": "もしもの時、どこが動く？　保健所は4区ごとへ",
        "kicker": "一面",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "災害対策本部は24区役所単位の方針で、最終配置は各特別区の地域防災計画で確定する。日常の窓口24か所は今の場所に残る。",
          "「大阪警視庁」と「大阪消防庁」はどちらも仮称で、国へ提起している段階だ。副首都の役目は、東京が止まっても国が止まらないバックアップと、もう一つの成長エンジンの二つである。"
        ],
        "headline": "もしもの備え　災害対策本部・保健所・副首都",
        "kicker": "特集",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "南海トラフ地震のリスクは事実だが、副首都の要件は首都直下地震の想定区域の外に置くことで、東京と同時に止まらないための備えである。",
          "副首都の候補は大阪だけではなく、北海道・愛知・福岡も挙がっている。連携協約8分野には防災も入り、府・市双方の議会議決が最低3回必要だ。"
        ],
        "headline": "大阪も止まる？　南海トラフと首都直下は別の災害",
        "kicker": "検証",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "特別区は4区、地域自治区の窓口は24か所、保健所は市1か所から4特別区ごとへ。財政調整交付金は75.1％（2023〜2025年度平均の試算）で身近な備えの財源を支える。",
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われる。賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "headline": "あと107日　もしもの備えを数える",
        "kicker": "数字と段取り",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "災害対策本部が4か所だけになる根拠はない。2020年の資料では24区役所単位の方針が確認されてきて、最終配置は各特別区の地域防災計画で確定する。",
          "保健所は遠くなるのではなく、市1か所から4特別区ごとへ近くなる。副首都の候補は大阪だけではなく、北海道・愛知・福岡も挙がっている。"
        ],
        "headline": "気になる問いに答えます　対策本部・保健所・候補",
        "kicker": "読みもの",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ],
    "date": "2026年12月25日（金）",
    "dateISO": "2026-12-25",
    "edition": "朝刊・全5ページ",
    "headline": "もしもの時、どこが動く？",
    "no": 16,
    "pages": [
      {
        "headline": "もしもの時、どこが動く？",
        "img": "issues/no16-1.jpg",
        "kicker": "一面",
        "label": "1面"
      },
      {
        "headline": "もしもの備え　動く場所を並べる",
        "img": "issues/no16-2.jpg",
        "kicker": "特集",
        "label": "2面"
      },
      {
        "headline": "大阪も止まる？　南海トラフの疑問",
        "img": "issues/no16-3.jpg",
        "kicker": "検証",
        "label": "3面"
      },
      {
        "headline": "あと107日　備えを数える",
        "img": "issues/no16-4.jpg",
        "kicker": "数字と段取り",
        "label": "4面"
      },
      {
        "headline": "気になる問いに答えます",
        "img": "issues/no16-5.jpg",
        "kicker": "読みもの",
        "label": "5面"
      }
    ],
    "pdf": "issues/no16.pdf",
    "sub": "対策本部は24区単位の方針、保健所は4特別区ごとへ、あと107日",
    "video": {
      "no": 175,
      "title": "副首都新聞 第16号 新聞解説 ― もしもの時、どこが動く？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-16.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-16-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-175"
    }
  },
  {
    "no": 12,
    "slug": "yukan13",
    "label": "夕刊 第13号",
    "date": "2026年12月24日（木）",
    "dateISO": "2026-12-24",
    "edition": "夕刊・全5ページ",
    "headline": "決めるのは、身近な議会",
    "sub": "区議会は合計70人、地域自治区は24区、あと108日",
    "pdf": "issues/yukan13.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "決めるのは、身近な議会",
        "img": "issues/yukan13-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "区議会と、地域自治区　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan13-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "決める人の心配に答える　区議会も地域も、身近に",
        "img": "issues/yukan13-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと108日　進み方を数える",
        "img": "issues/yukan13-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan13-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "決めるのは、身近な議会　区議会は合計70人",
        "body": [
          "応援サイトは24日、一枚絵2枚を追加した。「区議会は合計70人」と「地域自治区は24区」だ。決める議会も地域の単位も、身近な形でそろう。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと108日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "区議会と、地域自治区　決める人を身近に置く",
        "body": [
          "区議会は4つの特別区それぞれに置かれ区議は合計70人、区長と区議会は住民が選挙で選ぶ。今の24区は地域自治区として残り、窓口は24か所そのままで相談は今の場所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "決める人の心配に答える　遠くならない形",
        "body": [
          "区議会は合計70人、地域自治区は24区。連携協約は法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと108日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと108日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画94本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜遅くに雨で最低6℃・降水確率100％、明日25日は雨で最高10℃・最低5℃・降水確率100％（weather.com、24日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全94本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 15,
    "date": "2026年12月24日（木）",
    "dateISO": "2026-12-24",
    "edition": "朝刊・全5ページ",
    "headline": "財産12.6兆円、借金2.7兆円。行き先は表で決まっている",
    "sub": "財産の約7割は特別区側へ、市債は府が一括承継、あと108日",
    "pdf": "issues/no15.pdf",
    "video": {
      "no": 172,
      "title": "副首都新聞 第15号 新聞解説 ― 財産12.6兆円、借金2.7兆円。行き先は表で決まっている",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-15.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-15-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-172"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "財産12.6兆円、借金2.7兆円。行き先は表で決まっている",
        "img": "issues/no15-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "お金の仕分け表　財産の行き先を並べる",
        "img": "issues/no15-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "借金だけ残る？　市債2.7兆円の疑問",
        "img": "issues/no15-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと108日　仕分けを数える",
        "img": "issues/no15-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no15-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "財産12.6兆円、借金2.7兆円。行き先は表で決まっている　市債は府が一括承継",
        "body": [
          "一般会計などの財産は計12兆6,088億円。そのうち8兆9,617億円は4特別区と共同の広域連合へ、3兆6,471億円は大阪府へ。財産の約7割が特別区側に残る仕分けだ。",
          "市債2兆7,569億円のほぼ全額2兆7,550億円を、まず大阪府が引き継ぐ。返済費用は特別区65％・府35％で分け合う計算だ。住民投票は2027年4月11日（予定）で、2026年12月24日からあと108日。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "お金の仕分け表　一般会計・事業会計・メトロ株式",
        "body": [
          "一般会計などの財産は計12兆6,088億円で、約7割の8兆9,617億円が4特別区と共同の広域連合へ、3兆6,471億円が大阪府へ移る。金額は台帳価格などによる協定書案・別表の総括表だ。",
          "水道・下水道・中央卸売市場・港湾の事業会計の財産2兆1,155億円は府がまとめて引き継ぎ、大阪メトロの株式は4特別区で等分する。天王寺動物園と大阪市立美術館は地方独立行政法人の施設で承継対象外、長居スタジアムは市の施設として承継される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "借金だけ残る？　市債2.7兆円の返済の仕組み",
        "body": [
          "市債は計2兆7,569億円。そのほぼ全額にあたる2兆7,550億円を、債権者の保護と金融市場の秩序のため、まず大阪府が一括して引き継ぐ設計だ。借金だけが特別区に残る形ではない。",
          "返済費用は2024年度残高で算定した場合の計算で特別区65％・大阪府35％の分担。4特別区は府へ償還負担金を支払い、互いに連帯して債務を負う。財産の金額は台帳価格などによるもので時価とは差があり、将来の金利などは未確定だ。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと108日　財産と借金の行き先を数える",
        "body": [
          "一般会計などの財産12兆6,088億円のうち特別区側は8兆9,617億円、府は3兆6,471億円。事業会計の財産2兆1,155億円は府へ、大阪メトロの株式は4区で等分。市債2兆7,569億円のほぼ全額は府が引き継ぎ、返済は特別区65％・府35％の分担だ。",
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われる。賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　税金・サービス・備え",
        "body": [
          "特別区財政調整交付金は法律上、特別区にしか配れない設計で、府へ移った税の75.1％（2023〜2025年度平均の試算）が特別区に戻る。堺市や東大阪市など他の市町村へ吸い上げられる仕組みではない。",
          "子ども医療費助成や敬老パスは身近なサービスとして特別区が担い、自動では廃止にならない。副首都の要件は首都直下地震の想定区域の外に置くことで、大阪自身の南海トラフ対策は別枠で進める必要がある。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 12,
    "slug": "yukan12",
    "label": "夕刊 第12号",
    "date": "2026年12月23日（水）",
    "dateISO": "2026-12-23",
    "edition": "夕刊・全5ページ",
    "headline": "学びと相談は、身近に",
    "sub": "図書館は特別区が引き継ぐ、児童相談所も身近に、あと109日",
    "pdf": "issues/yukan12.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "学びと相談は、身近に",
        "img": "issues/yukan12-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "図書館と、児童相談所　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan12-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "学びの心配に答える　図書館も相談も、身近に",
        "img": "issues/yukan12-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと109日　進み方を数える",
        "img": "issues/yukan12-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan12-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "学びと相談は、身近に　図書館は特別区が引き継ぐ",
        "body": [
          "応援サイトは23日、一枚絵2枚を追加した。「図書館は、特別区が引き継ぐ」と「児童相談所は、特別区が担う」だ。学びの場所も子どもの相談も、身近な特別区で支える。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと109日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "図書館と、児童相談所　身近で支える分け方",
        "body": [
          "図書館は特別区が引き継ぎ、いつもの場所で本と出会える。大阪府立図書館は大阪府の施設のまま、広い範囲の読書を支える。児童相談所は保健所や保育などと並ぶ身近な事務として特別区が担い、相談先が地域の単位でそろう。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "学びの心配に答える　なくならない形",
        "body": [
          "図書館は特別区が引き継ぎ、児童相談所も特別区が担う。連携協約は地方自治法第252条の2に基づく法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと109日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと109日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画89本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜雨で最低8℃・降水確率100％、明日24日は晴れ時々曇りで最高15℃・最低7℃・降水確率10％（weather.com、23日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全89本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 14,
    "date": "2026年12月23日（水）",
    "dateISO": "2026-12-23",
    "edition": "朝刊・全5ページ",
    "headline": "4つの特別区と24の窓口、線引きの中身を見る",
    "sub": "24区は地域自治区に、窓口は今の場所、あと109日",
    "pdf": "issues/no14.pdf",
    "video": {
      "no": 169,
      "title": "副首都新聞 第14号 新聞解説 ― 4つの特別区と24の窓口、線引きの中身を見る",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-14.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-14-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-169"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "4つの特別区と24の窓口、線引きの中身を見る",
        "img": "issues/no14-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "4区はどう違う　定数・職員・庁舎の配置",
        "img": "issues/no14-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "心配に答える　窓口とバラバラの疑問",
        "img": "issues/no14-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと109日　線引きを数える",
        "img": "issues/no14-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no14-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "4つの特別区と24の窓口、線引きの中身を見る　24の窓口は残る",
        "body": [
          "協定書案の4特別区は淀川区・北区・中央区・天王寺区。今の24行政区は地域自治区として残り、事務所は今の区役所のまま。決める単位と窓口を分けるのが設計の狙いだ。区長と区議会は選挙で選び、身近な予算を地域で決める。",
          "住民票・戸籍・福祉・子育ての窓口は今の24区役所に残る。住民投票は2027年4月11日（予定）で、2026年12月23日からあと109日。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "4区はどう違う　定数・職員・庁舎の配置",
        "body": [
          "4特別区の人口は53万〜89万人ほどで合計2,807,535人。区議定数は淀川13人・北17人・中央18人・天王寺22人で合計70人、職員配置の目安は約12,800人（業務増760人・効率化減140人で差引620人増の試算）。",
          "新庁舎は建てず既存庁舎を使う。北区と中央区は区域内の既存庁舎で足り、淀川区と天王寺区は不足分（各約1万3千平方メートル見込み）を中之島庁舎で確保する計画で、将来の庁舎のあり方を区長や区議会に拘束しない注記もある。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "心配に答える　窓口が遠くなる？バラバラになる？",
        "body": [
          "住民票・戸籍・印鑑登録・福祉・子育ての窓口は今の24区役所（地域自治区の事務所）に残る。保健所は今の市1か所から各特別区に1か所ずつへ、児童相談所も特別区が担う設計だ。",
          "介護保険は4区共同の広域連合で保険料の仕組みを共通にし、国民健康保険は財政運営を大阪府・実務を特別区が担う。具体的な保険料額は現時点で未確定。財政調整交付金75.1％（2023〜2025年度平均の試算）も区ごとの差を抑える設計だ。地域協議会の運用や中之島庁舎との二拠点の分かりにくさは課題として残る。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと109日　窓口と庁舎の置き方を数える",
        "body": [
          "淀川区は人口526,548人・区議13人・職員約2,400人、北区は710,023人・17人・約3,100人、中央区は678,219人・18人・約3,300人、天王寺区は892,745人・22人・約4,000人。合計は人口2,807,535人、区議70人、職員約12,800人だ。",
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われる。賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　区名・中之島・保険料",
        "body": [
          "北区・中央区の名前は協定書案では維持する整理で、東京都北区長から再考の要請があった。正式に決まるのは住民投票で可決されてからだ。普段の手続きは今の24区役所のままで、中之島庁舎は本庁側の執務スペース不足分の計画だ。",
          "ごみ収集は特別区が継続して担い民営化の定めはない。介護保険は4区共同、国保は府が財政運営。具体的な保険料額は現時点で未確定だ。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 11,
    "slug": "yukan11",
    "label": "夕刊 第11号",
    "date": "2026年12月22日（火）",
    "dateISO": "2026-12-22",
    "edition": "夕刊・全5ページ",
    "headline": "安心は、続いていく",
    "sub": "介護保険は4区共同、国保は府と特別区で、あと110日",
    "pdf": "issues/yukan11.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "安心は、続いていく",
        "img": "issues/yukan11-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "介護保険と、国民健康保険　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan11-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "安心の心配に答える　介護も医療も、続いていく",
        "img": "issues/yukan11-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと110日　進み方を数える",
        "img": "issues/yukan11-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan11-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "安心は、続いていく　介護保険は4区共同で",
        "body": [
          "応援サイトは22日、一枚絵2枚を追加した。「介護保険は、4つの特別区が共同で」と「国民健康保険は、府と特別区で分担」だ。介護の安心は4区で支え、医療の安心は府と特別区で支える。",
          "窓口は24か所そのままで、相談は今の場所で続く。住民投票は2027年4月11日（予定）で、あと110日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "介護保険と、国民健康保険　安心を支える分け方",
        "body": [
          "介護保険は4つの特別区共同の広域連合で実施し、保険料の仕組みを4区共通で運営する。国民健康保険は財政運営を大阪府、資格管理や賦課・徴収の実務を身近な特別区が担い、府内統一の基準で運営する。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "安心の心配に答える　バラバラにならない形",
        "body": [
          "介護保険は4区共通、国民健康保険は府内統一の基準で、住む区で差が出ない形だ。連携協約は地方自治法第252条の2に基づく法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと110日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと110日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはぐるりん先生動画84本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜曇りのち晴れで最低4℃・降水確率10％、明日23日は午後から雨で最高14℃・最低8℃・降水確率60％（weather.com、22日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全84本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 13,
    "date": "2026年12月22日（火）",
    "dateISO": "2026-12-22",
    "edition": "朝刊・全5ページ",
    "headline": "「成長の果実」は、どう暮らしに返る？",
    "sub": "協定書案に住民還元を明記、試算は前提つき、あと110日",
    "pdf": "issues/no13.pdf",
    "video": {
      "no": 166,
      "title": "副首都新聞 第13号 新聞解説 ― 「成長の果実」は、どう暮らしに返る？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-13.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-13-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-166"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "「成長の果実」は、どう暮らしに返る？",
        "img": "issues/no13-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "広域で稼ぎ、身近で使う",
        "img": "issues/no13-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "前提を並べる　試算とIRの疑問",
        "img": "issues/no13-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと110日　還元を数える",
        "img": "issues/no13-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no13-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "「成長の果実」は、どう暮らしに返る？　協定書案に明記",
        "body": [
          "広域の成長は府が担い、身近な暮らしは特別区が担う。協定書案第8項「その他必要な事項」には「成長の果実を特別区の住民に還元する」と明記された。稼ぐ側と使う側を分けるのが設計の狙いだ。",
          "財政調整の試算は75.1％（2023〜2025年度平均をもとにした試算）で、前提つきで読む。住民投票は2027年4月11日（予定）で、2026年12月22日からあと110日。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "広域で稼ぎ、身近で使う　インフラ・メトロ・財源",
        "body": [
          "なにわ筋線や淀川左岸線など市域を越える事業は府が一元化して進める設計だ。大阪メトロの株式は「市民が築いた財産」として4特別区で等分して引き継ぎ、運賃は会社が手続きで決めるため自動変動しない。",
          "特別区の財源は法人市民税や固定資産税などの75.1％を特別区財政調整交付金として配る設計で、2023〜2025年度平均をもとにした試算だ。2025年万博の一般来場は約2,558万人、黒字見込みは最大約370億円の試算である。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "前提を並べる　試算は甘い？IR頼み？",
        "body": [
          "成長率約1％上乗せの試算について、副首都推進局自身が「根拠を持ち合わせていない」と説明した報道もある。試算は条件付きの計算で将来の保証ではない。",
          "IRからの納付金（年約650億円規模とされる試算）は特別区の場合と市存続の場合の両方に計上されている。試算の差はIRの有無ではなく成長率などの前提から生じる。効果額の内訳は公表され議会でも質疑が行われているが、市民に分かりやすく届ける課題は残る。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと110日　財産と市債の分け方を数える",
        "body": [
          "一般会計等の財産は計12兆6,088億円で、うち8兆9,617億円を4区と広域連合、3兆6,471億円を府が承継する。事業会計2兆1,155億円は府、メトロ株は4区等分だ。市債残高2兆7,569億円はほぼ全額を府が引き継ぎ、返済費用は事務分担に応じて分け合う。",
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われる。賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　運賃・予算・恩恵",
        "body": [
          "地下鉄の運賃は自動的には上がらない。大阪メトロは2018年に民営化済みで運行の担い手は変わらず、運賃は会社が手続きで決める。",
          "暮らしの予算は、身近な仕事を特別区が担い財政調整交付金75.1％（試算）で財源を配る設計だ。万博やIRの恩恵は広域の税収や経済効果が府の財源と交付金を通じて各区へ回る設計だが、試算は前提次第で変動する。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 10,
    "slug": "yukan10",
    "label": "夕刊 第10号",
    "date": "2026年12月21日（月）",
    "dateISO": "2026-12-21",
    "edition": "夕刊・全5ページ",
    "headline": "暮らしは、近くなる",
    "sub": "保健所は4区それぞれに、市営住宅も続く、あと111日",
    "pdf": "issues/yukan10.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "暮らしは、近くなる",
        "img": "issues/yukan10-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "保健所と、市営住宅　今日の一枚絵2枚で伝えた",
        "img": "issues/yukan10-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "暮らしの心配に答える　保健所も住宅も、続いていく",
        "img": "issues/yukan10-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと111日　進み方を数える",
        "img": "issues/yukan10-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan10-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "暮らしは、近くなる　保健所は4区それぞれに",
        "body": [
          "応援サイトは21日、一枚絵2枚を追加した。「保健所は、4つの特別区それぞれに」と「市営住宅は、特別区営住宅として続く」だ。身近な暮らしは特別区、広域は府。",
          "窓口は今の24区役所で続き、住所に今の区名が残る。住民投票は2027年4月11日（予定）で、あと111日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "保健所と、市営住宅　暮らしの窓口が近くなる",
        "body": [
          "保健所の仕事は、住民に身近な特別区が担い、4つの特別区それぞれに保健所が置かれる。市営住宅は特別区営住宅として続いていく。引っ越しは不要で、窓口も今の24区役所で続く。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "暮らしの心配に答える　窓口と住所で答える",
        "body": [
          "窓口は今の24区役所で続き、住所の原則は「特別区名＋今の行政区名＋今の町名」で今の区名が残る。連携協約は地方自治法第252条の2に基づく法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと111日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと111日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトは動画164本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜晴れ時々曇りで最低2℃・降水確率10％、明日22日は晴れで最高14℃・最低3℃・降水確率10％（weather.com、21日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全79本公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 12,
    "date": "2026年12月21日（月）",
    "dateISO": "2026-12-21",
    "edition": "朝刊・全5ページ",
    "headline": "3度目の住民投票、何が変わった？",
    "sub": "副首都法の成立、協定書の設計は新しく、投票率に下限はない、あと111日",
    "pdf": "issues/no12.pdf",
    "video": {
      "no": 163,
      "title": "副首都新聞 第12号 新聞解説 ― 3度目の住民投票、何が変わった？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-12.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-12-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-163"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "3度目の住民投票、何が変わった？",
        "img": "issues/no12-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "変わったこと　2020年案からの違い",
        "img": "issues/no12-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "疑問に答える　3度目と進め方",
        "img": "issues/no12-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと111日　票を数える",
        "img": "issues/no12-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no12-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "3度目の住民投票、何が変わった？　副首都法が土台に",
        "body": [
          "2015年・2020年に続き、住民投票は3度目になる。大都市法には投票回数や冷却期間の定めはない。今回は国の副首都法の成立を受け、協定書に「大阪がめざす副首都像」が書き込まれた。中身は過去2回と大きく違う。",
          "投票率に下限はなく、有効投票の過半数で決まる。住民投票は2027年4月11日（予定）で、2026年12月21日からあと111日。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "変わったこと　2020年案からの違いを並べる",
        "body": [
          "協定書の「その他」に「大阪がめざす副首都像」と「成長の果実を特別区の住民に還元する」が書き込まれた。2028年4月から特別区設置までは、つなぎ連携協約で先行して歩調を合わせる段取りだ。",
          "初期コスト試算は約624億円（システム改修561億円・庁舎48億円・移転5億円）、毎年約80億円。2020年案の試算（初期241億円・年30億円）とは前提が違い、物価高や人件費、システム規模の拡大を反映している。変わらない基本線は4特別区と24の窓口だ。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "疑問に答える　3度目と進め方の疑問",
        "body": [
          "2020年の否決後に「3度目はない」という趣旨の知事発言があったのは事実だ。その後、2025年の自維合意、2026年の出直しダブル選、副首都法の成立という経緯を経て、今回は「最後の機会」と位置づけられた。",
          "法定協議会は2026年6月から11月26日までの16回・約5カ月で、2020年案の約3年より短いのは事実だ。過去2回の蓄積の上に立つ点と、公明・自民の両会派が参加を見送った経緯もあわせて書く。現行法に政令市へ戻す手続きはない重みも正面から記す。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと111日　票と成立要件を数える",
        "body": [
          "成立要件は投票率の下限なし・有効投票の過半数。2015年は賛成694,844・反対705,585（差10,741票、投票率66.83％）、2020年は賛成675,829・反対692,996（差17,167票、投票率62.35％）で否決された（大阪市選管公表）。",
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われる。賛成の場合は2031年1月1日に特別区が設置される。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　投票率・投票用紙・対案",
        "body": [
          "投票率が低くても決まる。大都市法に投票率の下限はなく、有効投票の過半数で決まる。",
          "投票用紙は協定書への賛否を問う形で、2020年は「大阪市を廃止し特別区を設置することについて」だった。今回の正式な文言は手続きの中で決まり、現時点で未確定だ。",
          "大阪会議は2015年に3回開かれ2019年に廃止条例が可決された。総合区は2019年に方針転換し、2020年11月に白紙撤回が明言された。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
  {
    "no": 9,
    "slug": "yukan9",
    "label": "夕刊 第9号",
    "date": "2026年12月20日（日）",
    "dateISO": "2026-12-20",
    "edition": "夕刊・全5ページ",
    "headline": "待つだけでは、進まない",
    "sub": "国民民主大阪が反対を正式表明、協定書案は決まった、あと112日",
    "pdf": "issues/yukan9.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "待つだけでは、進まない",
        "img": "issues/yukan9-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "特別市と、特別区　副首都化には賛成という声が出た",
        "img": "issues/yukan9-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "反対の理由を点検　特別市との違いを分けて見る",
        "img": "issues/yukan9-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと112日　進み方を数える",
        "img": "issues/yukan9-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan9-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "待つだけでは、進まない　協定書案は決まった",
        "body": [
          "国民民主党大阪府連は19日、大阪都構想への反対方針を正式に表明した。副首都化には賛成し、特別市の制度化と副首都要件への追加を求める声明だ。特別市は制度化を求める段階で、特別区設置協定書案は2026年11月26日に決まっている。",
          "暮らしは4つの特別区、広域は府。住民投票は2027年4月11日（予定）で、あと112日。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "特別市と、特別区　決まっている案と、これからの案",
        "body": [
          "特別市は、国民民主大阪の声明が制度化を求めている段階の案だ。対して特別区は協定書案が決まり、区議は合計70人、職員配置の目安は約12,800人まで示されている。2027年2月に府・市両議会で審議し、住民投票は2027年4月11日（予定）。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "反対の理由を点検　進み具合で答える",
        "body": [
          "反対の動きも事実として正確に書き、賛成の立場から意味づける。連携協約は地方自治法第252条の2に基づく法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。協約は入口、特別区は土台だ。財政調整75.1％は2023〜2025年度平均の試算である。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと112日　段取りとサイトの数字",
        "body": [
          "住民投票は2027年4月11日（予定）で、あと112日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトは動画161本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜早い時間に雨で最低6℃、明日21日は晴れ時々曇りで最高12℃・最低2℃・降水確率10％（weather.com、20日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全74本公開中。明日の朝刊第12号「3度目の住民投票、何が変わった？」は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "articles": [
      {
        "body": [
          "住民投票で問われるのは、特別区設置協定書への賛否です。可決しても、すぐに「大阪都」にはならず、大阪府のままです。名称変更は自動ではなく、議会の議決と国会の承認による別の手続きで、今回の住民投票とは別です。",
          "住所の原則は「特別区名＋今の行政区名＋今の町名」で、例は「大阪市浪速区日本橋」から「中央区浪速日本橋」へ。窓口も今の24区役所で続きます。",
          "住民投票は2027年4月11日（予定）。2026年12月20日からあと112日です。"
        ],
        "headline": "「大阪都」には、変わらない　大阪府のまま",
        "kicker": "一面",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "引っ越しは不要で、家も今の場所のままです。住所表記の原則は「特別区名＋今の行政区名＋今の町名」で、特別区名と行政区名が同じ場合や西区など、一部に例外があります。町名の正式決定前には、住民の意見を聞く手続きが協定書案に盛り込まれています。",
          "今の24行政区は地域自治区として残り、事務所は今の区役所のまま使えます。免許証や銀行口座、マイナンバーカードなど、個別の住所変更手続きが必要かどうかは現時点で未確定です。"
        ],
        "headline": "住所の書き方　変わらない暮らしの場所",
        "kicker": "特集",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "東京都の北区長らから、避難情報などで混同の恐れがあるとして再考の要請が出た経緯があります。一方で2026年の協定書案では、北区・中央区という名称が維持されました。",
          "東京23区の権限は一般市と保健所設置市が中心で、大阪の4特別区は中核市をベースに身近な事務も担います。財政調整は東京が区55.1％・都44.9％の固定割合、大阪は特別区75.1％・府24.9％（2023〜2025年度平均の試算）です。規模も大阪4区は52万6,548人〜89万2,745人、東京23区は約6.9万人〜約92.9万人と違います。"
        ],
        "headline": "東京と、同じ？　北区・中央区と権限の違い",
        "kicker": "検証",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。",
          "4特別区の人口合計は2,807,535人、区議は合計70人、職員配置の目安は約12,800人です。今の24区は地域自治区として残り、窓口は今の場所で続きます。"
        ],
        "headline": "あと112日　名前と住所の数字を並べました",
        "kicker": "数字と段取り",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "body": [
          "今の区名は消えません。引っ越しは不要で家も今の場所のまま、原則は「特別区名＋今の行政区名＋今の町名」で今の区名も住所に残ります。",
          "附則で勝手に「大阪都」にはなりません。可決直後は大阪府のままで、名称変更は議会の議決と国会の承認による別の手続きです。",
          "免許証や銀行口座などの個別の住所変更手続きが必要かどうかは、現時点で未確定です。制度が確定したあと、行政から案内されます。"
        ],
        "headline": "気になる問いに答えます　区名・附則・住所変更",
        "kicker": "読みもの",
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ],
    "date": "2026年12月20日（日）",
    "dateISO": "2026-12-20",
    "edition": "朝刊・全5ページ",
    "headline": "「大阪都」には、変わらない",
    "no": 11,
    "pages": [
      {
        "headline": "「大阪都」には、変わらない",
        "img": "issues/no11-1.jpg",
        "kicker": "一面",
        "label": "1面"
      },
      {
        "headline": "住所の書き方　変わらない暮らしの場所",
        "img": "issues/no11-2.jpg",
        "kicker": "特集",
        "label": "2面"
      },
      {
        "headline": "東京と、同じ？　北区・中央区と権限の違い",
        "img": "issues/no11-3.jpg",
        "kicker": "検証",
        "label": "3面"
      },
      {
        "headline": "あと112日　名前を数える",
        "img": "issues/no11-4.jpg",
        "kicker": "数字と段取り",
        "label": "4面"
      },
      {
        "headline": "気になる問いに答えます",
        "img": "issues/no11-5.jpg",
        "kicker": "読みもの",
        "label": "5面"
      }
    ],
    "pdf": "issues/no11.pdf",
    "sub": "可決しても大阪府のまま、住所に今の区名が残る、あと112日",
    "video": {
      "no": 160,
      "title": "副首都新聞 第11号 新聞解説 ― 「大阪都」には、変わらない",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-11.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-11-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-160"
    }
  },
 {
   "no": 8,
   "slug": "yukan8",
   "label": "夕刊 第8号",
   "date": "2026年12月19日（土）",
   "dateISO": "2026-12-19",
   "edition": "夕刊・全5ページ",
   "headline": "税金は、暮らしへ",
   "sub": "75.1％が特別区側へ、24.9％は広域の仕事へ、あと113日",
   "pdf": "issues/yukan8.pdf",
   "video": null,
   "pages": [
     {
       "label": "1面",
       "kicker": "一面",
       "headline": "税金は、暮らしへ",
       "img": "issues/yukan8-1.jpg"
     },
     {
       "label": "2面",
       "kicker": "特集",
       "headline": "お財布の分け方　75.1％が特別区側へ",
       "img": "issues/yukan8-2.jpg"
     },
     {
       "label": "3面",
       "kicker": "検証",
       "headline": "吸い上げは起きる？　試算の前提を開示して点検を受ける",
       "img": "issues/yukan8-3.jpg"
     },
     {
       "label": "4面",
       "kicker": "数字と段取り",
       "headline": "あと113日　お財布を数える",
       "img": "issues/yukan8-4.jpg"
     },
     {
       "label": "5面",
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ",
       "img": "issues/yukan8-5.jpg"
     }
   ],
   "articles": [
     {
       "kicker": "一面",
       "headline": "税金は、暮らしへ　75.1％が特別区側へ",
       "body": [
         "朝刊第10号「税金は、どこへ行く？」を受けて、夕刊第8号はお財布で読む。財政調整では75.1％が特別区側へ配られる試算で、残る24.9％は府に残り、消防・水道など広域の仕事へ使われる。",
         "暮らしは4つの特別区、広域は府。住民投票は2027年4月11日（予定）で、あと113日。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "特集",
       "headline": "お財布の分け方　仕事とお財布を役割で分ける",
       "body": [
         "福祉・教育・子育てなど身近な仕事は4つの特別区が担い、財源は財政調整交付金で平準化される。試算（2023〜2025年度平均）では府税化した税の75.1％が特別区側へ配られ、24.9％は府に残って消防・水道・都市計画など広域へ。区議は合計70人、職員配置の目安は約12,800人だ。"
       ],
       "links": [
         {
           "label": "Q&A 110件",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
         }
       ]
     },
     {
       "kicker": "検証",
       "headline": "吸い上げは起きる？　前提を開示して返す",
       "body": [
         "75.1％は2023〜2025年度平均をもとにした試算で、確定した配分率ではない。国費の全体像も現時点で未確定だ。連携協約は地方自治法第252条の2に基づく法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。協約は入口、特別区は土台だ。"
       ],
       "links": [
         {
           "label": "判定所",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
         }
       ]
     },
     {
       "kicker": "数字と段取り",
       "headline": "あと113日　段取りとサイトの数字",
       "body": [
         "住民投票は2027年4月11日（予定）で、あと113日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトは動画158本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜曇りで夜10℃前後・遅く弱い雨、明日20日は弱い雨で最高10℃・最低6℃・降水確率70％（weather.com、19日夕方確認）。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
       "body": [
         "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全69本公開中。明日の朝刊第11号「「大阪都」には、変わらない」は6時、夕刊は17時発行。"
       ],
       "links": [
         {
           "label": "休憩室",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
         }
       ]
     }
   ]
 },
  {
    "no": 10,
    "date": "2026年12月19日（土）",
    "dateISO": "2026-12-19",
    "edition": "朝刊・全5ページ",
    "headline": "税金は、どこへ行く？",
    "sub": "個人市民税は特別区へ、75.1％試算が戻る、あと113日",
    "pdf": "issues/no10.pdf",
    "video": {
      "no": 157,
      "title": "副首都新聞 第10号 新聞解説 ― 税金は、どこへ行く？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-10.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-10-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-157"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "税金は、どこへ行く？",
        "img": "issues/no10-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "「吸い上げ」は起きる？",
        "img": "issues/no10-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "試算はどこまで？　前提と限界を正直に書く",
        "img": "issues/no10-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと113日　お財布を数える",
        "img": "issues/no10-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no10-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "税金は、どこへ行く？　お財布の分け方",
        "body": [
          "個人市民税は住んでいる特別区へ納めます。固定資産税や法人市民税は大阪府が受け取り、その75.1％（2023〜2025年度平均の試算）が特別区財政調整交付金として4区へ戻ります。残る24.9％（試算）は消防や水道など広域の仕事へ回ります。",
          "調整前の人口1人当たり税収は最大約2.3倍の差（試算）。府が間に入って配り直し、最大約1.1倍まで縮める設計が法定協議会で了承されています。",
          "住民投票は2027年4月11日（予定）。2026年12月19日からあと113日です。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "「吸い上げ」は起きる？　財政調整と財産の分け方",
        "body": [
          "交付金は法律上、特別区にしか配れないため、他の市町村へ吸い上げられる仕組みではありません。",
          "一般会計等の財産計12兆6,088億円のうち、8兆9,617億円は4特別区と広域連合へ、3兆6,471億円は府へ。事業会計2兆1,155億円は府へ引き継ぎ、市債はほぼ全額を府が引き継いで返済費用を事務分担に応じて分け合います。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "試算はどこまで？　前提と限界を正直に書く",
        "body": [
          "府市の試算は特別区設置時の成長率を市存続より約1％高く置いており、副首都推進局自身が根拠を持ち合わせていないと説明した報道もあります。試算は前提ならこうなるという条件付き計算で、将来の保証ではありません。",
          "2020年案の初期コスト1,340億円や大阪メトロ配当71億円前提と、2026年案の初期コスト約624億円・毎年約80億円（試算）を混同しないことが大事です。IR納付金は特別区と市存続の両方に計上されています。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと113日　お財布の数字を並べました",
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。",
          "財政調整では府に移った税の75.1％が特別区側へ配分される試算です（2023〜2025年度平均）。初期コストは624億円で約9割はシステム改修、庁舎の新築はありません。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　住民税・区の差・料金",
        "body": [
          "住民税の税率そのものは法律と条例で決まるため、制度変更の当日に自動で上がる仕組みではありません。将来の変更には特別区議会の議決が必要です。",
          "調整前は人口1人当たり最大約2.3倍の差（試算）がありますが、75.1％（試算）の財政調整交付金で最大約1.1倍まで縮める設計です。",
          "水道料金や市営交通の料金が制度変更でどうなるかは、現時点で決まっていません。未確定なことは未確定と書きます。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      }
    ]
  },
 {
   "no": 7,
   "slug": "yukan7",
   "label": "夕刊 第7号",
   "date": "2026年12月18日（金）",
   "dateISO": "2026-12-18",
   "edition": "夕刊・全5ページ",
   "headline": "止まらない大阪へ",
   "sub": "非常時の受け皿と第二の成長エンジン、暮らしは特別区、あと114日",
   "pdf": "issues/yukan7.pdf",
   "video": null,
   "pages": [
     {
       "label": "1面",
       "kicker": "一面",
       "headline": "止まらない大阪へ",
       "img": "issues/yukan7-1.jpg"
     },
     {
       "label": "2面",
       "kicker": "特集",
       "headline": "二つの柱　副首都は首都移転ではない",
       "img": "issues/yukan7-2.jpg"
     },
     {
       "label": "3面",
       "kicker": "検証",
       "headline": "もう決まった？　決まっていないことは、未確定と書く",
       "img": "issues/yukan7-3.jpg"
     },
     {
       "label": "4面",
       "kicker": "数字と段取り",
       "headline": "あと114日　二つの柱を数える",
       "img": "issues/yukan7-4.jpg"
     },
     {
       "label": "5面",
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ",
       "img": "issues/yukan7-5.jpg"
     }
   ],
   "articles": [
     {
       "kicker": "一面",
       "headline": "止まらない大阪へ　非常時の受け皿と第二の成長エンジン",
       "body": [
         "朝刊第9号「「副首都」って何をするまち？」を受けて、夕刊第7号は二つの柱で読む。副首都は首都移転ではない。東京が止まっても国が止まらない非常時の受け皿と、日本の経済発展に資する第二の成長エンジン。この二つを大阪が担う。",
         "暮らしは4つの特別区、広域は府。住民投票は2027年4月11日（予定）で、あと114日。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "特集",
       "headline": "二つの柱　非常時の受け皿と成長の柱",
       "body": [
         "首都機能が東京に集まる今、大きな災害などで東京が止まれば、国全体の動きも止まりかねない。副首都は、その受け皿を大阪に用意する構想だ。もう一つの柱は成長で、大阪が第二の成長エンジンとして日本の経済発展に資する機能を担う。福祉、子育て、窓口、学校など身近な仕事は4つの特別区へ。広域の仕事は大阪府へ一本化する。区議は合計70人、職員配置の目安は約12,800人だ。"
       ],
       "links": [
         {
           "label": "Q&A 110件",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
         }
       ]
     },
     {
       "kicker": "検証",
       "headline": "もう決まった？　未確定と明記して返す",
       "body": [
         "副首都の指定手続きはこれからで、国費の全体像は現時点で未確定だ。大阪警視庁・大阪消防庁も提案段階で、決まった話ではない。財政調整では75.1％が特別区側へ配られる試算で、残る24.9％は消防・水道など広域の仕事へ。連携協約は地方自治法第252条の2に基づく法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。協約は入口、特別区は土台だ。"
       ],
       "links": [
         {
           "label": "判定所",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
         }
       ]
     },
     {
       "kicker": "数字と段取り",
       "headline": "あと114日　段取りとサイトの数字",
       "body": [
         "住民投票は2027年4月11日（予定）で、あと114日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトは動画155本、ポッドキャスト78回まで積み上がっている。大阪の天気は今夜曇りで夜10℃前後・降水確率10％、明日19日は曇りで最高14℃・最低8℃、夜遅く弱い雨の可能性（weather.com、18日夕方確認）。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
       "body": [
         "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではぐるりん先生動画が全64本公開中。明日の朝刊第10号「税金は、どこへ行く？」は6時、夕刊は17時発行。"
       ],
       "links": [
         {
           "label": "休憩室",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
         }
       ]
     }
   ]
 },
  {
    "no": 9,
    "date": "2026年12月18日（金）",
    "dateISO": "2026-12-18",
    "edition": "朝刊・全5ページ",
    "headline": "「副首都」って何をするまち？",
    "sub": "首都移転ではない非常時の備えと第二の成長エンジン、あと114日",
    "pdf": "issues/no9.pdf",
    "video": {
      "no": 154,
      "title": "副首都新聞 第9号 新聞解説 ― 「副首都」って何をするまち？",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-9.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-9-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-154"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "「副首都」って何をするまち？",
        "img": "issues/no9-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "二つの柱と多極分散",
        "img": "issues/no9-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "もう決まった？　指定・災害・国費を確かめる",
        "img": "issues/no9-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと114日　手順を並べる",
        "img": "issues/no9-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no9-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "「副首都」って何をするまち？　首都移転ではない備え",
        "body": [
          "2026年に成立した副首都関連法では、副首都を首都機能の代替と日本の経済発展に資する機能を担う地域と定めています。国会や中央官庁が丸ごと引っ越す首都移転ではありません。東京が止まっても国が止まらない備えと、第二の成長の柱をつくる仕組みです。",
          "柱の一つは非常時のバックアップで、首都直下地震などで東京が止まったとき国会・政府機能を一時的に引き受けられる受け皿づくりです。もう一つは第二の成長エンジンで、東京以外の成長の柱を育てます。",
          "住民投票は2027年4月11日（予定）。2026年12月18日からあと114日です。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "二つの柱と多極分散　非常時の備えと成長の柱",
        "body": [
          "副首都が目指すのは、非常時の備えと平時の成長という二つの柱です。指定候補には大阪のほか北海道・愛知・福岡も挙がり、複数指定が可能な多極分散の設計です。ミニ東京を作る話ではありません。",
          "2026年の協定書案には「大阪警視庁」「大阪消防庁」（いずれも仮称）の設置を国に求める提起も盛り込まれました。あくまで国への提案段階です。窓口は今の24区役所が地域自治区として残ります。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "もう決まった？　南海トラフと国費を確かめる",
        "body": [
          "「大阪が副首都に決まったのか」という疑問を確かめました。法律は枠組みを定めた段階で、政府は2027年6月以降に申し出を受け付け、10〜11月に指定、2028年4月ごろ運用開始を想定していると報じられています。",
          "大阪にも南海トラフ地震のリスクがあるのは事実で、大阪自身の防災課題として対策が必須です。要件が首都直下地震の想定区域の外を求める趣旨は、首都と同時に機能停止しない場所であることです。",
          "整備費用の全体像は現時点で未確定で、今後の基本方針や個別計画、国会の予算審議で決まります。未確定なのは賛否双方同じ条件です。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと114日　指定と特別区の手順を並べました",
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。その後、2027年6月以降に副首都の申し出受付、同年10〜11月に指定の想定です。2028年4月から連携協約で副首都として始動し、賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。副首都指定と特別区は別の手続きです。",
          "4つの特別区は、淀川区（人口526,548人・区議13人・職員約2,400人）、北区（710,023人・17人・約3,100人）、中央区（678,219人・18人・約3,300人）、天王寺区（892,745人・22人・約4,000人）で、合計人口2,807,535人、区議70人、職員約12,800人です。人口は府・市資料、職員は協定書案の目安です。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "住民投票のページ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/vote.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　他市・暮らし・国費",
        "body": [
          "今回の住民投票と特別区の対象は大阪市だけです。副首都の枠組みでは府全体が指定対象になりますが、堺市など他市の住民サービスや税金が今回の案で直接変わることはありません。",
          "窓口は今の24区役所の場所で続きます。広域の防災や成長戦略の司令塔を一本化し、万博後の成長投資や非常時の安心につなげる狙いです。具体的な整備事業や国費配分は未確定です。",
          "整備費用の全体像は現時点で未確定です。今後の基本方針や個別計画、国会の予算審議で決まります。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "応援サイトのトップ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/"
          }
        ]
      }
    ]
  },
 {
   "no": 6,
   "slug": "yukan6",
   "label": "夕刊 第6号",
   "date": "2026年12月17日（木）",
   "dateISO": "2026-12-17",
   "edition": "夕刊・全5ページ",
   "headline": "決めるのは、地域だ",
   "sub": "区長も区議会も地域で選ぶ、窓口は今の場所、あと115日",
   "pdf": "issues/yukan6.pdf",
   "video": null,
   "pages": [
     {
       "label": "1面",
       "kicker": "一面",
       "headline": "決めるのは、地域だ",
       "img": "issues/yukan6-1.jpg"
     },
     {
       "label": "2面",
       "kicker": "特集",
       "headline": "地域で決める　区長も区議会も、住民が選ぶ",
       "img": "issues/yukan6-2.jpg"
     },
     {
       "label": "3面",
       "kicker": "検証",
       "headline": "役所が増える？　窓口は残る、決める場所が近くなる",
       "img": "issues/yukan6-3.jpg"
     },
     {
       "label": "4面",
       "kicker": "数字と段取り",
       "headline": "あと115日　地域を数える",
       "img": "issues/yukan6-4.jpg"
     },
     {
       "label": "5面",
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ",
       "img": "issues/yukan6-5.jpg"
     }
   ],
   "articles": [
     {
       "kicker": "一面",
       "headline": "決めるのは、地域だ　消防も水道も都市計画も府へ",
       "body": [
         "朝刊第8号「区長も区議会も、地域で選ぶ」を受けて、夕刊第6号は地域で読む。区長も区議会も、住民が選挙で選ぶ。今の24区役所は地域自治区の窓口として残る。",
         "福祉や子育て、窓口など身近な仕事は4つの特別区が担う。住民投票は2027年4月11日（予定）で、あと115日。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "特集",
       "headline": "地域で決める　区長も区議会も、住民が選ぶ",
       "body": [
         "今の区長は市長が任命するが、特別区では区長と区議会を住民が選挙で選ぶ。福祉、子育て、窓口、学校など身近な仕事は4つの特別区へ。広域の仕事は大阪府へ一本化する。今の24区役所は地域自治区の窓口として残り、住民票も相談も今の場所で続く。区議は合計70人、職員配置の目安は約12,800人だ。"
       ],
       "links": [
         {
           "label": "Q&A 110件",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
         }
       ]
     },
     {
       "kicker": "検証",
       "headline": "役所が増える？　窓口は残る",
       "body": [
         "今の24区役所は地域自治区の窓口として残り、住民票も相談も今の場所で続く。増えるのは、選挙で選ぶ区長と区議会という決める仕組みだ。財政調整では75.1％が特別区側へ配られる試算で、残る24.9％は消防・水道など広域の仕事へ。連携協約は地方自治法第252条の2に基づく法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。協約は入口、特別区は土台だ。"
       ],
       "links": [
         {
           "label": "判定所",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
         }
       ]
     },
     {
       "kicker": "数字と段取り",
       "headline": "あと115日　段取りとサイトの数字",
       "body": [
         "住民投票は2027年4月11日（予定）で、あと115日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトは動画149本、ポッドキャスト69回まで積み上がっている。大阪の天気は今夜雨で最低9℃・降水確率90％、明日17日は朝に雨で最高15℃・降水確率100％の見通し（weather.com、16日夕方確認）。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
       "body": [
         "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではポッドキャスト全78回が公開中。明日の朝刊第9号は6時、夕刊は17時発行。"
       ],
       "links": [
         {
           "label": "休憩室",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
         }
       ]
     }
   ]
 },
  {
    "no": 8,
    "date": "2026年12月17日（木）",
    "dateISO": "2026-12-17",
    "edition": "朝刊・全5ページ",
    "headline": "区長も区議会も、地域で選ぶ",
    "sub": "24区は地域自治区に、区議会は4区計70人、窓口は今の場所で",
    "pdf": "issues/no8.pdf",
    "video": {
      "no": 151,
      "title": "副首都新聞 第8号 新聞解説 ― 区長も区議会も、地域で選ぶ",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-8.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-8-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-151"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "区長も区議会も、地域で選ぶ",
        "img": "issues/no8-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "行政区と特別区　なにが変わる？",
        "img": "issues/no8-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "役所が増える？　役割分担と既存活用で答える",
        "img": "issues/no8-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと115日　手順を並べる",
        "img": "issues/no8-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no8-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "区長も区議会も、地域で選ぶ　身近な決定は地域で選ぶ",
        "body": [
          "今の24行政区では、区長は市長が任命します。特別区では選挙で選ぶ区長と区議会が、子育てや福祉、地域のまちづくりなど身近な予算と事業を決めます。区議会は4つの特別区で合計70人です。今の24区役所は地域自治区の窓口として残ります。身近な決定は、地域で選ぶ形になります。",
          "第二の柱は「24区は地域自治区に」です。住民票や戸籍、保育所入所などの窓口手続きは今の区役所で続きます。本庁舎も新築せず、淀川区の十三東や天王寺区の真法院町など既存庁舎を活用する計画です。",
          "住民投票は2027年4月11日（予定）。2026年12月17日からあと115日です。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "行政区と特別区　なにが変わる？決める人と議会",
        "body": [
          "今の24行政区の区長は市長が任命し、身近な予算は市議会1本で全体調整します。特別区では区長も区議会も選挙で選び、子育てや福祉など身近な予算を区議会が審議します。区議会の定数は4区合計70人です。",
          "窓口は今の24区役所が地域自治区として残り、本庁舎も既存庁舎を活用します。広域の仕事は大阪府へ一本化し、財政調整では府に移った税の75.1％が特別区側へ配分される試算です（2023〜2025年度平均）。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "役所が増える？　任命と公選、なにが違う？",
        "body": [
          "「区が4つに分かれて役所が増え、二重にならないか」という心配を確かめました。広域の仕事は大阪府へ一本化し、身近なサービスは4つの特別区が担います。本庁舎は新築せず既存庁舎を使い、区議会は4区計70人です。一方で、区間の調整や議会運営の手間が増えるのではという慎重な見方も残ります。",
          "連携協約は地方自治法第252条の2に基づく法制度で、首長同士の口約束ではありません。首長が交代しても自動では失効せず、変更や廃止には府議会と市議会の双方の議決が要ります。一方で、事業には各自治体の予算や条例、職員配置が必要です。片方が予算を通さなければ実務は止まり得て、協約が残っても中身が空洞化するリスクがあります。協約は入口、特別区は土台です。",
          "財政調整では、府に移った税の75.1％が特別区側へ配分される試算です（2023〜2025年度平均）。残る24.9％は府に残り、消防や上下水道、都市計画など広域の仕事に使われます。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと115日　住民投票までの手順を並べました",
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。その後、2027年6月から9月に副首都の指定申請、同年秋ごろに指定の見通しです。2028年4月から連携協約で副首都として始動し、賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。",
          "4つの特別区は、淀川区（人口526,548人・区議13人・職員約2,400人）、北区（710,023人・17人・約3,100人）、中央区（678,219人・18人・約3,300人）、天王寺区（892,745人・22人・約4,000人）で、合計人口2,807,535人、区議70人、職員約12,800人です。人口は府・市資料、職員は協定書案の目安です。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "住民投票のページ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/vote.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　庁舎・窓口・区の差",
        "body": [
          "本庁舎を新しく建てる計画ではありません。淀川区の十三東や天王寺区の真法院町など、今ある既存庁舎を活用する計画です。初期コスト624億円の約9割はシステム改修で、庁舎の新築はありません。",
          "今の24区は地域自治区として残ります。住民票や戸籍、保育所入所などの窓口手続きは、これまで通り今の区役所で続けられます。変わるのは決める仕組みで、窓口の場所ではありません。",
          "固定資産税などの広域税は府税とし、その75.1％（2023〜2025年度平均の試算）を交付金として各区に配る財政調整の仕組みが用意されています。残る24.9％は消防や水道など広域の仕事に使われます。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "応援サイトのトップ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/"
          }
        ]
      }
    ]
  },
 {
   "no": 5,
   "slug": "yukan5",
   "label": "夕刊 第5号",
   "date": "2026年12月16日（水）",
   "dateISO": "2026-12-16",
   "edition": "夕刊・全5ページ",
   "headline": "司令塔は、一つだ",
   "sub": "消防も水道も都市計画も大阪府へ、暮らしは特別区、あと116日",
   "pdf": "issues/yukan5.pdf",
   "video": null,
   "pages": [
     {
       "label": "1面",
       "kicker": "一面",
       "headline": "司令塔は、一つだ",
       "img": "issues/yukan5-1.jpg"
     },
     {
       "label": "2面",
       "kicker": "特集",
       "headline": "司令塔の仕事　広域は大阪府、暮らしは特別区へ",
       "img": "issues/yukan5-2.jpg"
     },
     {
       "label": "3面",
       "kicker": "検証",
       "headline": "新しい二重行政？　線引きで、同じ仕事の重複を減らす",
       "img": "issues/yukan5-3.jpg"
     },
     {
       "label": "4面",
       "kicker": "数字と段取り",
       "headline": "あと116日　司令塔を数える",
       "img": "issues/yukan5-4.jpg"
     },
     {
       "label": "5面",
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ",
       "img": "issues/yukan5-5.jpg"
     }
   ],
   "articles": [
     {
       "kicker": "一面",
       "headline": "司令塔は、一つだ　消防も水道も都市計画も府へ",
       "body": [
         "朝刊第7号「消防も水道も 司令塔は一つに」を受けて、夕刊第5号は司令塔で読む。消防も上下水道も都市計画も、大阪府が一本化して担う。市域を越える仕事ほど、一つの司令塔で進める形だ。",
         "福祉や子育て、窓口など身近な仕事は4つの特別区が担う。住民投票は2027年4月11日（予定）で、あと116日。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "特集",
       "headline": "司令塔の仕事　広域は大阪府、暮らしは特別区へ",
       "body": [
         "消防、上下水道、都市計画、成長戦略、広域インフラは大阪府へ一本化。福祉、子育て、窓口、学校など身近な仕事は4つの特別区へ。今の24区役所は地域自治区の窓口として残り、住民票も相談も今の場所で続く。区長と区議会は選挙で選び、区議は合計70人、職員配置の目安は約12,800人だ。"
       ],
       "links": [
         {
           "label": "Q&A 110件",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
         }
       ]
     },
     {
       "kicker": "検証",
       "headline": "新しい二重行政？　線引きで重複を減らす",
       "body": [
         "広域の司令塔は大阪府、身近な暮らしは4つの特別区。この線引きで、同じことを両方で作る重複を減らす狙いだ。財政調整では75.1％が特別区側へ配られる試算で、残る24.9％は消防・水道など広域の仕事へ。連携協約は地方自治法第252条の2に基づく法制度だが、片方が予算を通さなければ中身が空洞化するリスクもある。協約は入口、特別区は土台だ。"
       ],
       "links": [
         {
           "label": "判定所",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
         }
       ]
     },
     {
       "kicker": "数字と段取り",
       "headline": "あと116日　段取りとサイトの数字",
       "body": [
         "住民投票は2027年4月11日（予定）で、あと116日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトは動画149本、ポッドキャスト69回まで積み上がっている。大阪の天気は今夜雨で最低9℃・降水確率90％、明日17日は朝に雨で最高15℃・降水確率100％の見通し（weather.com、16日夕方確認）。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
       "body": [
         "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではポッドキャスト全69回が公開中。明日の朝刊第8号は6時、夕刊は17時発行。"
       ],
       "links": [
         {
           "label": "休憩室",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
         }
       ]
     }
   ]
 },
  {
    "no": 7,
    "date": "2026年12月16日（水）",
    "dateISO": "2026-12-16",
    "edition": "朝刊・全5ページ",
    "headline": "消防も水道も 司令塔は一つに",
    "sub": "消防・上下水道・都市計画は大阪府へ一本化、身近な暮らしは特別区",
    "pdf": "issues/no7.pdf",
    "video": {
      "no": 148,
      "title": "副首都新聞 第7号 新聞解説 ― 消防も水道も 司令塔は一つに",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-7.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-7-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-148"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "消防も水道も 司令塔は一つに",
        "img": "issues/no7-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "広域の仕事　消防・水道・都市計画は府へ一本化",
        "img": "issues/no7-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "新しい二重行政？　線引きで同じ仕事の重複を減らす",
        "img": "issues/no7-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと116日　手順を並べる",
        "img": "issues/no7-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no7-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "消防も水道も 司令塔は一つに　大阪全体を一つの司令塔で動かす",
        "body": [
          "消防も上下水道も都市計画も、大阪府が一本化して担います。市域を越える仕事ほど、一つの司令塔で進める形です。福祉や子育て、窓口など身近な仕事は4つの特別区が担います。大阪全体を一つの司令塔で動かし、暮らしは身近な区で守ります。",
          "第二の柱は「都市計画は府へ」です。成長戦略・インフラ・都市計画を大阪府に一本化し、まちづくりの二度手間をなくします。なにわ筋線や淀川左岸線のように市域を越える事業も、府がまとめて進めます。",
          "住民投票は2027年4月11日（予定）。2026年12月16日からあと116日です。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "広域の仕事　消防・水道・都市計画は府へ一本化",
        "body": [
          "消防のような広域の事務は、大阪府が一元的に担う設計です。協定書案には「大阪消防庁」「大阪警視庁」（いずれも仮称）の整備を国に提起することも書かれています。上下水道も同じ考え方で、広域で担う方が効率的な仕事は府がまとめて担います。",
          "都市計画や成長戦略は、府と市で似た仕事を二重に担う二重行政の代表例でした。協定書案では、成長戦略・インフラ・都市計画を大阪府に一本化します。福祉・子育て・教育、窓口・学校・公園など身近な仕事は特別区が担い、今の場所で続きます。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "新しい二重行政？　連携協約だけでは足りない理由",
        "body": [
          "「特別区と府で、新しい二重行政ができるのでは」という心配を確かめました。広域の司令塔は大阪府、身近な暮らしは4つの特別区。この線引きで、同じことを両方で作る重複を減らす狙いです。一方で、府と特別区の調整の手間や、意見が割れたときの懸念も残ります。",
          "連携協約は地方自治法第252条の2に基づく法制度で、首長同士の口約束ではありません。首長が交代しても自動では失効せず、変更や廃止には府議会と市議会の双方の議決が要ります。一方で、事業には各自治体の予算や条例、職員配置が必要です。片方が予算を通さなければ実務は止まり得て、協約が残っても中身が空洞化するリスクがあります。協約は入口、特別区は土台です。",
          "財政調整では、府に移った税の75.1％が特別区側へ配分される試算です（2023〜2025年度平均）。残る24.9％は府に残り、消防や上下水道、都市計画など広域の仕事に使われます。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと116日　住民投票までの手順を並べました",
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。その後、2027年6月から9月に副首都の指定申請、同年秋ごろに指定の見通しです。2028年4月から連携協約で副首都として始動し、賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。",
          "4つの特別区は、淀川区（人口526,548人・区議13人・職員約2,400人）、北区（710,023人・17人・約3,100人）、中央区（678,219人・18人・約3,300人）、天王寺区（892,745人・22人・約4,000人）で、合計人口2,807,535人、区議70人、職員約12,800人です。人口は府・市資料、職員は協定書案の目安です。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "住民投票のページ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/vote.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　消防・水道料金・ほかの市町村",
        "body": [
          "消防は大阪府が一元的に担う設計です。現場の消防署や出動の仕組みがなくなる話ではなく、広域で応援しやすくするための司令塔の一元化が目的です。",
          "上下水道は大阪府がまとめて担います。料金の改定や具体額は、現時点では決まっていません。老朽化した水道管の更新などを広域で進める仕組みの整理が先です。",
          "今回の住民投票と特別区設置の対象は大阪市です。堺市やほかの市町村がそのまま特別区になるわけではありません。府に移った税が他市の予算に回る仕組みでもありません。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "応援サイトのトップ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/"
          }
        ]
      }
    ]
  },
 {
   "no": 4,
   "slug": "yukan4",
   "label": "夕刊 第4号",
   "date": "2026年12月15日（火）",
   "dateISO": "2026-12-15",
   "edition": "夕刊・全5ページ",
   "headline": "まちの宝は、消えない",
   "sub": "財産12兆6,088億円の約7割は身近な側へ、動物園はそのまま、あと117日",
   "pdf": "issues/yukan4.pdf",
   "video": null,
   "pages": [
     {
       "label": "1面",
       "kicker": "一面",
       "headline": "まちの宝は、消えない",
       "img": "issues/yukan4-1.jpg"
     },
     {
       "label": "2面",
       "kicker": "特集",
       "headline": "施設の行き先　身近な施設は特別区、大きな施設は府へ",
       "img": "issues/yukan4-2.jpg"
     },
     {
       "label": "3面",
       "kicker": "検証",
       "headline": "財産は消える？　消えるのではなく、役割に合わせて引き継ぐ",
       "img": "issues/yukan4-3.jpg"
     },
     {
       "label": "4面",
       "kicker": "数字と段取り",
       "headline": "あと117日　まちの宝を数える",
       "img": "issues/yukan4-4.jpg"
     },
     {
       "label": "5面",
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ",
       "img": "issues/yukan4-5.jpg"
     }
   ],
   "articles": [
     {
       "kicker": "一面",
       "headline": "まちの宝は、消えない　窓口は今の場所で続く",
       "body": [
         "朝刊第5号「窓口は今の場所で続く」を受けて、夕刊第4号は暮らしで煽る。現在の24区役所は地域自治区事務所として残り、住民票も相談も今の場所で続けられる。住所は「特別区名＋現在の区名（区を除く）＋町名」が原則で地名は消えない。",
         "今の区長は大阪市長が任命するが、特別区では区長も区議会も住民が選挙で選ぶ。議員定数は合計70人、職員は差し引き620人増で身近な区へ。住民投票は2027年4月11日（予定）で、あと118日。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "特集",
       "headline": "窓口そのまま　地名も消えない、職員は身近な区へ",
       "body": [
         "学校は特別区へ引き継がれ、通う学校そのものは続く。校区が移行初日に一斉に変わることはない。住民サービスは設置時点で現在の水準を維持し、敬老パス・子ども医療費助成・給食無償化の廃止や縮小は決まっていない。水道料金の値上げも民営化も決まっていない。大阪市の職員は仕事と一緒に特別区と大阪府へ移り、動画143本目で解説した。"
       ],
       "links": [
         {
           "label": "Q&A 110件",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
         }
       ]
     },
     {
       "kicker": "検証",
       "headline": "心配に答える　サービス維持と子育て全国4位",
       "body": [
         "住民サービスは設置時点で現在の水準を維持し、窓口も現在の区役所で継続する。日経WOMAN×日経「共働き子育てしやすい街ランキング2026」で大阪市は全国4位（79点）で、2024年100位から上がっている。区で差が出る心配には、財政調整交付金の平準化と、選挙で選べる区長・区議会で答える。"
       ],
       "links": [
         {
           "label": "判定所",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
         }
       ]
     },
     {
       "kicker": "数字と段取り",
       "headline": "あと118日　段取りとサイトの数字",
       "body": [
         "住民投票は2027年4月11日（予定）で、あと118日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはブログ第208回、動画143本、ポッドキャスト51回まで積み上がっている。大阪の天気は今夜弱い雨で最低8℃・降水確率60％、明日15日は晴れ時々曇りで最高12℃・最低6℃の見通し（weather.com、14日夕方確認）。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
       "body": [
         "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではポッドキャスト全51回が公開中。明日の朝刊第6号は6時、夕刊は17時発行。"
       ],
       "links": [
         {
           "label": "休憩室",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
         }
       ]
     }
   ]
 },
  {
    "no": 6,
    "date": "2026年12月15日（火）",
    "dateISO": "2026-12-15",
    "edition": "朝刊・全5ページ",
    "headline": "学校も公園も まちの宝は引き継ぐ",
    "sub": "身近な施設は特別区へ、広域の施設は府へ　動物園はそのまま",
    "pdf": "issues/no6.pdf",
    "video": {
      "no": 145,
      "title": "副首都新聞 第6号 新聞解説 ― 学校も公園も まちの宝は引き継ぐ",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-6.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-6-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-145"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "学校も公園も まちの宝は引き継ぐ",
        "img": "issues/no6-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "施設の行き先　身近な施設は特別区、大きな施設は府へ",
        "img": "issues/no6-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "財産は消える？　消えるのではなく、役割に合わせて引き継ぐ",
        "img": "issues/no6-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと117日　手順を並べる",
        "img": "issues/no6-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no6-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "学校も公園も まちの宝は引き継ぐ　財産12兆6,088億円、約7割は身近な側へ",
        "body": [
          "大阪市の財産は12兆6,088億円。特別区ができたら、学校や公園はどうなるのでしょうか。身近な施設は特別区へ、大きな施設は大阪府へ。財産は消えるのではなく、役割に合わせて引き継がれます。約7割の8兆9,617億円は特別区と広域連合の側、3兆6,471億円は大阪府の側です（協定書案 別表第2-4総括表）。",
          "第二の柱は「動物園はそのまま」です。天王寺動物園と大阪市立美術館は地方独立行政法人が所有し運営する施設で、そもそも大阪市の財産ではないため財産分け（承継）の対象外です。今の法人が運営を続けます。",
          "住民投票は2027年4月11日（予定）。2026年12月15日からあと117日です。まちの宝は引き継がれます。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "施設の行き先　身近な施設は特別区、大きな施設は府へ",
        "body": [
          "小中学校・保育所・地域の公園・区民センター・市営住宅など身近な施設は特別区へ引き継がれます。市営住宅は所在する特別区が「特別区営住宅」として引き継ぎます。通う学校そのものは続きます。",
          "長居スタジアムや広域道路・河川、広域防災、消防や上下水道など大きな施設と広域の仕事は大阪府へ引き継がれます。施設の行き先は別表の財産目録で施設ごとに定められています。",
          "天王寺動物園と大阪市立美術館は独立行政法人の施設で、財産分けの対象外です。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "財産は消える？　内訳を開示します",
        "body": [
          "「市の財産がなくなるのでは」「府に取られるのでは」という心配を確かめました。財産12兆6,088億円のうち8兆9,617億円は特別区と広域連合へ、3兆6,471億円は大阪府へ引き継がれます（協定書案 別表第2-4総括表）。約7割は身近な側に残る計算です。",
          "庁舎の新築はなく、初期コスト624億円の約9割はシステム改修です。市債の残高2兆7,569億円のうち2兆7,550億円は大阪府が引き継ぎます。財産も借金も開示します。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所61件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと117日　住民投票までの手順を並べました",
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。その後、2027年6月から9月に副首都の指定申請、同年秋ごろに指定の見通しです。2028年4月から連携協約で副首都として始動し、賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。",
          "4つの特別区は、淀川区（人口526,548人・区議13人・職員約2,400人）、北区（710,023人・17人・約3,100人）、中央区（678,219人・18人・約3,300人）、天王寺区（892,745人・22人・約4,000人）で、合計人口2,807,535人、区議70人、職員約12,800人です。人口は府・市資料、職員は協定書案の目安です。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "住民投票のページ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/vote.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　動物園・大きな施設・学校と公園",
        "body": [
          "天王寺動物園と大阪市立美術館は地方独立行政法人が所有し運営する施設で、財産分けの対象外です。今の法人が運営を続けます。",
          "長居スタジアムのような大きな施設は、広域で管理し活用するため大阪府へ引き継がれます。施設がなくなるわけではありません。",
          "小中学校・保育所・地域の公園など身近な施設は特別区へ引き継がれ、通う場所そのものは続きます。市営住宅も特別区営住宅として引き継がれます。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "応援サイトのトップ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/"
          }
        ]
      }
    ]
  },
 {
   "no": 3,
   "slug": "yukan3",
   "label": "夕刊 第3号",
   "date": "2026年12月14日（月）",
   "dateISO": "2026-12-14",
   "edition": "夕刊・全5ページ",
   "headline": "暮らし、そのままだ",
   "sub": "窓口は24か所そのまま、区長は選挙で選ぶ、あと118日",
   "pdf": "issues/yukan3.pdf",
   "video": null,
   "pages": [
     {
       "label": "1面",
       "kicker": "一面",
       "headline": "暮らし、そのままだ",
       "img": "issues/yukan3-1.jpg"
     },
     {
       "label": "2面",
       "kicker": "特集",
       "headline": "窓口そのまま　24か所残る、区長は選挙で",
       "img": "issues/yukan3-2.jpg"
     },
     {
       "label": "3面",
       "kicker": "検証",
       "headline": "心配に答える　サービスは維持、窓口は24か所",
       "img": "issues/yukan3-3.jpg"
     },
     {
       "label": "4面",
       "kicker": "数字と段取り",
       "headline": "あと118日　暮らしを数える",
       "img": "issues/yukan3-4.jpg"
     },
     {
       "label": "5面",
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ",
       "img": "issues/yukan3-5.jpg"
     }
   ],
   "articles": [
     {
       "kicker": "一面",
       "headline": "暮らし、そのままだ　窓口は今の場所で続く",
       "body": [
         "朝刊第5号「窓口は今の場所で続く」を受けて、夕刊第3号は暮らしで煽る。現在の24区役所は地域自治区事務所として残り、住民票も相談も今の場所で続けられる。住所は「特別区名＋現在の区名（区を除く）＋町名」が原則で地名は消えない。",
         "今の区長は大阪市長が任命するが、特別区では区長も区議会も住民が選挙で選ぶ。議員定数は合計70人、職員は差し引き620人増で身近な区へ。住民投票は2027年4月11日（予定）で、あと118日。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "特集",
       "headline": "窓口そのまま　地名も消えない、職員は身近な区へ",
       "body": [
         "学校は特別区へ引き継がれ、通う学校そのものは続く。校区が移行初日に一斉に変わることはない。住民サービスは設置時点で現在の水準を維持し、敬老パス・子ども医療費助成・給食無償化の廃止や縮小は決まっていない。水道料金の値上げも民営化も決まっていない。大阪市の職員は仕事と一緒に特別区と大阪府へ移り、動画143本目で解説した。"
       ],
       "links": [
         {
           "label": "Q&A 110件",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
         }
       ]
     },
     {
       "kicker": "検証",
       "headline": "心配に答える　サービス維持と子育て全国4位",
       "body": [
         "住民サービスは設置時点で現在の水準を維持し、窓口も現在の区役所で継続する。日経WOMAN×日経「共働き子育てしやすい街ランキング2026」で大阪市は全国4位（79点）で、2024年100位から上がっている。区で差が出る心配には、財政調整交付金の平準化と、選挙で選べる区長・区議会で答える。"
       ],
       "links": [
         {
           "label": "判定所",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
         }
       ]
     },
     {
       "kicker": "数字と段取り",
       "headline": "あと118日　段取りとサイトの数字",
       "body": [
         "住民投票は2027年4月11日（予定）で、あと118日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはブログ第208回、動画143本、ポッドキャスト51回まで積み上がっている。大阪の天気は今夜弱い雨で最低8℃・降水確率60％、明日15日は晴れ時々曇りで最高12℃・最低6℃の見通し（weather.com、14日夕方確認）。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
       "body": [
         "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室ではポッドキャスト全51回が公開中。明日の朝刊第6号は6時、夕刊は17時発行。"
       ],
       "links": [
         {
           "label": "休憩室",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
         }
       ]
     }
   ]
 },
  {
    "no": 5,
    "date": "2026年12月14日（月）",
    "dateISO": "2026-12-14",
    "edition": "朝刊・全5ページ",
    "headline": "窓口は今の場所で続く",
    "sub": "学校・医療・ごみ・防災、毎日の窓口は今の場所で続く　区長は選挙で選ぶ",
    "pdf": "issues/no5.pdf",
    "video": {
      "no": 142,
      "title": "副首都新聞 第5号 新聞解説 ― 窓口は今の場所で続く",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-5.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-5-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-142"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "窓口は今の場所で続く",
        "img": "issues/no5-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "変わらないこと　変わるのは決める場所、暮らしの土台は続く",
        "img": "issues/no5-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "区で差が出る？　財源は財政調整で下支え、工夫は各区で",
        "img": "issues/no5-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと118日　手順を並べる",
        "img": "issues/no5-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no5-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "窓口は今の場所で続く　学校・医療・ごみ・防災、毎日の暮らしはそのまま",
        "body": [
          "特別区ができたら、毎日の暮らしはどうなるのか。今の24区役所は地域自治区の窓口として残り、住民票も相談も今の場所で続けられます。小中学校・保育・ごみ収集といった身近な仕事は特別区へ、消防や上下水道など広域の仕事は大阪府へ移ります。",
          "第二の柱は「区長は選挙で」です。今の区長は大阪市長が任命しますが、特別区では区長も区議会も住民が選挙で選びます。財源は財政調整の仕組みで下支えされ、税収の75.1％が特別区側へ配分される試算です（2023〜2025年度平均）。",
          "住民投票は2027年4月11日（予定）。2026年12月14日からあと118日です。暮らしの土台は続きます。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "変わらないこと　仕事の分け方、ひと目表",
        "body": [
          "住民票・戸籍・相談、小中学校・保育、福祉・子育て支援、ごみ収集といった身近な仕事は特別区が担います。今の24区は地域自治区として残り、事務所は今の区役所の場所に置かれます。相談に行く場所も、手続きの窓口も、今までどおりです。",
          "消防や上下水道のように、広域で担う方が効率的な仕事は大阪府がまとめて担います。災害時の拠点の置き方は地域防災計画で決まる話で、「4か所だけ」と決まった事実はありません。",
          "敬老パスなどの福祉の廃止や、水道料金の値上げは決まっていません。独自施策の最終判断は各区の予算と条例で決まります。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所60件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "区で差が出る？　財政調整75.1％、平準化の仕組み",
        "body": [
          "「区によってサービスに差が出るのでは」という心配を確かめました。子育て支援や医療費助成の上乗せなど、独自施策は各区の判断になります。ただし財源は財政調整の仕組みで下支えされ、固定資産税や法人市民税など府税化した税のうち75.1％が特別区財政調整交付金として4つの特別区へ配分される試算です（2023〜2025年度平均）。",
          "財政シミュレーションでは10年すべて黒字、使える財源の累計は8,833億円で、市存続ケースの3,936億円を上回ります。ただし前提次第で動く試算です。給食費の無償化や子ども医療費の最終判断は、まだ決まっていません。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所60件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと118日　住民投票までの手順を並べました",
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。その後、2027年6月から9月に副首都の指定申請、同年秋ごろに指定の見通しです。2028年4月から連携協約で副首都として始動し、賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。",
          "4つの特別区は、淀川区（人口526,548人・区議13人・職員約2,400人）、北区（710,023人・17人・約3,100人）、中央区（678,219人・18人・約3,300人）、天王寺区（892,745人・22人・約4,000人）で、合計人口2,807,535人、区議70人、職員約12,800人です。人口は府・市資料、職員は協定書案の目安です。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "住民投票のページ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/vote.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　学校・ごみと防災・住所",
        "body": [
          "学校は特別区へ引き継がれ、通う学校そのものは続きます。特別区の設置だけで転校・転園を迫られる話ではありません。学校名の表記は変わる見込みです。給食費の無償化など独自施策の最終判断は未確定です。",
          "ごみ収集は身近な仕事として特別区へ引き継がれ、暮らしの土台は続きます。消防など広域の仕事は大阪府がまとめて担います。災害時の拠点の置き方は地域防災計画で決まる話です。",
          "住所表記は特別区名に変わりますが、今の区名は地域自治区の名前として残ります。地名そのものが消えるわけではありません。免許証など個別の手続きの要否は、まだ決まっていない部分があります。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "応援サイトのトップ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/"
          }
        ]
      }
    ]
  },
 {
   "no": 2,
   "slug": "yukan2",
   "label": "夕刊 第2号",
   "date": "2026年12月13日（日）",
   "dateISO": "2026-12-13",
   "edition": "夕刊・全5ページ",
   "headline": "大阪、プラスだらけ",
   "sub": "75.1％が戻る、10年すべて黒字、窓口は24か所そのまま（2026年12月16日、2面に連携協約の訂正を明記して差し替え）",
   "pdf": "issues/yukan2.pdf",
   "video": null,
   "pages": [
     {
       "label": "1面",
       "kicker": "一面",
       "headline": "大阪、プラスだらけ",
       "img": "issues/yukan2-1.jpg"
     },
     {
       "label": "2面",
       "kicker": "特集",
       "headline": "プラス数字　75.1％戻る、10年すべて黒字",
       "img": "issues/yukan2-2.jpg"
     },
     {
       "label": "3面",
       "kicker": "検証",
       "headline": "心配に答える　サービスは維持、窓口は24か所",
       "img": "issues/yukan2-3.jpg"
     },
     {
       "label": "4面",
       "kicker": "数字と段取り",
       "headline": "あと119日　プラスを数える",
       "img": "issues/yukan2-4.jpg"
     },
     {
       "label": "5面",
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ",
       "img": "issues/yukan2-5.jpg"
     }
   ],
   "articles": [
     {
       "kicker": "一面",
       "headline": "大阪、プラスだらけ　大阪のお金、プラスでまとめてお知らせ",
       "body": [
         "応援サイトは2026年12月13日、ブログ第208回「プラスになる数字をまとめてお知らせします」と応援ちらし「大阪のお金、プラスでお知らせ！」を公開した。固定資産税や法人市民税など府税化した税のうち75.1％が特別区財政調整交付金として4つの特別区へ配られ、財政試算は令和13〜22年度の10年間すべて黒字、使える財源の累計は8,833億円で市存続ケースの3,936億円を上回る。",
         "現在の24区役所は地域自治区事務所として残り、窓口は今の場所で使い続けられる。住所は「特別区名＋現在の区名（区を除く）＋町名」が原則で地名は消えない。住民投票は2027年4月11日（予定）で、あと119日。前提と出典を開示したうえで、数字はプラスだ。"
       ],
       "links": [
         {
           "label": "ブログ第208回「プラスになる数字をまとめてお知らせします」",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/blog.html"
         }
       ]
     },
     {
       "kicker": "特集",
       "headline": "プラス数字　財産8兆9,617億円は特別区へ",
       "body": [
         "大阪市の財産総額12兆6,088億円のうち8兆9,617億円が特別区側へ、3兆6,471億円が大阪府へ承継され、市債の負担割合は特別区65％・大阪府35％。初期コストは624億円で内訳はシステム改修561億円、庁舎改修48億円、その他15億円、新庁舎は建てない。大阪府側も令和22年度に2,001億円の黒字になる試算だ。"
       ],
       "links": [
         {
           "label": "Q&A 110件",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
         }
       ]
     },
     {
       "kicker": "検証",
       "headline": "心配に答える　サービス維持と子育て全国4位",
       "body": [
         "住民サービスは設置時点で現在の水準を維持し、敬老パス・子ども医療費助成・給食無償化の廃止や縮小は決まっていない。水道料金の値上げも民営化も決まっていない。日経WOMAN×日経「共働き子育てしやすい街ランキング2026」で大阪市は全国4位（79点）で、2024年100位から上がっている。区で差が出る心配には、財政調整交付金の平準化と、選挙で選べる区長・区議会で答える。"
       ],
       "links": [
         {
           "label": "判定所",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
         }
       ]
     },
     {
       "kicker": "数字と段取り",
       "headline": "あと119日　段取りとサイトの数字",
       "body": [
         "住民投票は2027年4月11日（予定）で、あと119日。2027年2月に府・市両議会で審議し、賛成なら2028年に副首都として始動、2031年1月1日に特別区を設置する。応援サイトはブログ第208回、動画140本、ポッドキャスト42回まで積み上がっている。大阪の天気は今夜雨で最低11℃、明日14日は曇りで最高15℃・最低8℃の見通し（weather.com、13日夕方確認）。"
       ],
       "links": [
         {
           "label": "応援サイトの新聞タブ",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
         }
       ]
     },
     {
       "kicker": "読みもの",
       "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
       "body": [
         "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室では応援ちらしとポッドキャスト全42回が公開中。明日の朝刊第5号は6時、夕刊は17時発行。"
       ],
       "links": [
         {
           "label": "休憩室",
           "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
         }
       ]
     }
   ]
 },
  {
    "no": 4,
    "date": "2026年12月13日（日）",
    "dateISO": "2026-12-13",
    "edition": "朝刊・全5ページ",
    "headline": "初期コスト624億円の正体",
    "sub": "約9割はシステム改修、新築はない　災害の拠点は4か所だけ、ではない",
    "pdf": "issues/no4.pdf",
    "video": {
      "no": 138,
      "title": "副首都新聞 第4号 新聞解説 ― 初期コスト624億円の正体",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-4.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-4-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-138"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "初期コスト624億円の正体",
        "img": "issues/no4-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "624億円の正体　約9割はシステム改修、新築はない",
        "img": "issues/no4-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "災害の拠点は　4か所だけになる、は決まっていない",
        "img": "issues/no4-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと119日　手順を並べる",
        "img": "issues/no4-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no4-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "初期コスト624億円の正体　約9割はシステム改修、新築はない",
        "body": [
          "移行の初期コスト624億円をめぐり、「箱ものに巨額では」という声が広がっています。内訳を開くと、システム改修が561億円で約9割、庁舎改修が48億円、新しい庁舎を建てる計画はありません。2020年案の1,340億円と比べれば半分以下です。年80億円の運営費とは分けて見る数字です。",
          "第二の柱は災害の拠点です。今の24区は地域自治区として残り、事務所は今の区役所の場所に置かれます。災害時の拠点の置き方は地域防災計画で決まる話で、「4か所だけ」と決まった事実はありません。",
          "住民投票は2027年4月11日（予定）。2026年12月13日からあと119日です。数字は隠さず、内訳で語ります。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "判定所：主張をひとつずつ検証",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "624億円の正体　システム改修561億円、中身は仕組みの作り替え",
        "body": [
          "初期コストの約9割を占めるシステム改修561億円は、建物ではなく仕組みの作り替えにかかる費用です。自治体が分かれれば、住民記録や税、福祉のシステムを特別区ごとに動かせる形へ組み替える必要があります。",
          "2020年案の初期コストは1,340億円でした。今回の624億円は、その半分以下です。大きな理由は、庁舎の新築を行わず、既存施設の改修で対応する方針にあります。淀川区は今の淀川区役所、北区は中之島の大阪市役所本庁舎、中央区は今の中央区役所、天王寺区は今の天王寺区役所です。",
          "初期コスト624億円は一度きりの費用で、運営費の年80億円とは性質が違います。財政シミュレーションでは10年累計8,833億円の黒字が見込まれていますが、これは前提次第で動く試算です。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "災害の拠点は4か所だけになる、は決まっていない",
        "body": [
          "「災害対策本部が4か所だけになる」という声を確かめました。今の24区は地域自治区として残り、事務所は今の区役所の場所に置かれます。災害時の拠点の置き方は地域防災計画で決まる話で、「4か所だけ」と決まった事実はありません。かといって必ず24か所になるとも断定できません。",
          "子ども医療費や給食は、特別区で差が出るのか。独自施策は各区の判断になりますが、財源は財政調整の仕組みで下支えされます。税収の75.1％が特別区側へ配分される試算（2023〜2025年度平均）です。給食費の無償化や子ども医療費の最終判断は、まだ決まっていません。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所60件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと119日　住民投票までの手順を並べました",
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。その後、2027年6月から9月に副首都の指定申請、同年秋ごろに指定の見通しです。2028年4月から連携協約で副首都として始動し、賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。",
          "4つの特別区は、淀川区（人口526,548人・区議13人・職員約2,400人）、北区（710,023人・17人・約3,100人）、中央区（678,219人・18人・約3,300人）、天王寺区（892,745人・22人・約4,000人）で、合計人口2,807,535人、区議70人、職員約12,800人です。",
          "財政シミュレーションでは10年累計8,833億円の黒字が見込まれていますが、前提次第で動く試算です。初期コスト624億円は一度きり、運営費は年80億円。この3つを分けて並べるのが数字の正しい読み方です。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "住民投票のページ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/vote.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　住所・学校・ごみと水道",
        "body": [
          "大阪市という自治体はなくなり、住所表記は特別区名に変わります。今の区名は地域自治区の名前として残ります。「大阪」という名前そのものが消えるわけではありません。免許証など個別の手続きの要否は、まだ決まっていない部分があります。",
          "学校は特別区へ引き継がれ、通う学校そのものは続きます。学校名の表記は変わる見込みです。給食費の無償化など独自施策の最終判断は未確定です。",
          "ごみ収集、水道、消防、警察といった暮らしの土台は続きます。窓口も今の区役所の場所で続きます。変わるのは仕組みと、区長・区議会を住民が選ぶようになることです。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "応援サイトのトップ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/"
          }
        ]
      }
    ]
  },
  {
    "no": 1,
    "slug": "yukan1",
    "label": "夕刊 第1号",
    "date": "2026年12月12日（土）",
    "dateISO": "2026-12-12",
    "edition": "夕刊・全5ページ",
    "headline": "負ける？ここからだ！",
    "sub": "「このままでは負けてしまう」報道に答える　心を動かす副首都へ",
    "pdf": "issues/yukan1.pdf",
    "video": null,
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "負ける？ここからだ！",
        "img": "issues/yukan1-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "心を動かす　制度論から、目的と成果物へ",
        "img": "issues/yukan1-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "反対の動き　12月8日 反対声明、12月4日 委員会",
        "img": "issues/yukan1-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと120日 夕刊創刊",
        "img": "issues/yukan1-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ",
        "img": "issues/yukan1-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "負ける？ここからだ！　大阪副首都構想の内部資料報道に答える",
        "body": [
          "FNNが2026年12月12日に報じた大阪維新の会の広報内部資料は、過去の課題を「制度の説明が中心で、心を動かすコミュニケーションが不足」と総括し、結びに「正確な解説ではなく相手に寄り添う姿勢を」と記していた。都構想は制度論、大阪副首都構想は制度論と目的と成果物。弱さの自覚は、伝える側の点検だ。",
          "11月上旬の議員団総会で幹部が「このままでは負けてしまう」と話し、反対が大幅に上回る世論調査の結果が語られたとも報じられた。数字は公表されていない。過去2回の住民投票の票差は10,741票と17,167票の僅差だった。住民投票は2027年4月11日（予定）で、あと120日。ここからが本番である。"
        ],
        "links": [
          {
            "label": "ブログ第203回「前回までの住民投票で反対派が言ってきたこと」",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/blog.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "心を動かす　制度論から、目的と成果物へ",
        "body": [
          "吉村代表は11月27日の非公開会議で、協定書に「ビジョンが組み込まれている」と説明したと報じられた。2028年に連携協約で副首都として始め、2031年1月1日に特別区へつなぐ二段構えが未来像の骨格である。制度は手段、目的は大阪の未来。その順番で語り直す転換が始まった。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "反対の動き　反対声明と委員会の陳情を正確に",
        "body": [
          "12月8日、自民・公明・自国くらしの3会派は大阪副首都構想への反対声明を発表した。12月4日の大阪市議会財政総務委員会では「大阪市廃止」と表現すべきとする陳情が採択され、投票用紙に「副首都」の文言を求める陳情は不採択となった。反対の動きも事実として正確に書き、そのうえで数字と未来像で答える。"
        ],
        "links": [
          {
            "label": "判定所",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/claim.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと120日　夕刊創刊、朝刊6時・夕刊17時の1日2回発行へ",
        "body": [
          "副首都新聞は2026年12月12日から朝刊6時・夕刊17時の1日2回発行になった。住民投票は2027年4月11日（予定）で、あと120日。応援サイトはブログ第203回、動画136本、4コママンガ245話まで積み上がっている。大阪の天気は明日13日曇り夜雨、最高15℃・最低11℃の見通し（weather.com、12日夕方確認）。"
        ],
        "links": [
          {
            "label": "応援サイトの新聞タブ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "ぐるりん夕刊だよ　休憩室と明日の朝刊予告",
        "body": [
          "夕刊はカラー多め・写真多めで心を動かす未来を語り、朝刊は数字と段取りを読む。号数は朝刊と通しにせず「夕刊 第N号」で数える。休憩室のほのぼの日常マンガ第16話「スマホ年賀状とAA」も公開中。明日の朝刊は6時、夕刊は17時発行。"
        ],
        "links": [
          {
            "label": "休憩室",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/breakroom.html"
          }
        ]
      }
    ]
  },
  {
    "no": 3,
    "date": "2026年12月12日（土）",
    "dateISO": "2026-12-12",
    "edition": "朝刊・全5ページ",
    "headline": "10,741票で決まった",
    "sub": "前の2回は僅差だった　あと120日、1票の重みを数字で読む",
    "pdf": "issues/no3.pdf",
    "video": {
      "no": 135,
      "title": "副首都新聞 第3号 新聞解説 ― 10,741票で決まった",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-3.mp4",
      "poster": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video-shimbun-kaisetsu-3-poster.jpg",
      "page": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/video.html#video-135"
    },
    "pages": [
      {
        "label": "1面",
        "kicker": "一面",
        "headline": "10,741票で決まった",
        "img": "issues/no3-1.jpg"
      },
      {
        "label": "2面",
        "kicker": "特集",
        "headline": "職員の行き先　約12,800人、仕事と一緒に移る",
        "img": "issues/no3-2.jpg"
      },
      {
        "label": "3面",
        "kicker": "検証",
        "headline": "問われるのは何か　副首都への賛否、ではない",
        "img": "issues/no3-3.jpg"
      },
      {
        "label": "4面",
        "kicker": "数字と段取り",
        "headline": "あと120日　手順を並べる",
        "img": "issues/no3-4.jpg"
      },
      {
        "label": "5面",
        "kicker": "読みもの",
        "headline": "気になる問いに答えます",
        "img": "issues/no3-5.jpg"
      }
    ],
    "articles": [
      {
        "kicker": "一面",
        "headline": "大阪の住民投票、10,741票で決まった　前の2回は僅差だった",
        "body": [
          "大阪の住民投票は、前の2回とも僅差でした。2015年は賛成694,844票、反対705,585票で、差は10,741票。2020年は賛成675,829票、反対692,996票で、差は17,167票。どちらも反対が多かったのです。票数は大阪市の公式記録で、差は賛成と反対の引き算です。",
          "投票率は66.83％から62.35％へ、4.48ポイント下がりました。投票に行く人が数ポイント動くだけで景色が変わる規模です。次の住民投票は2027年4月11日（予定）。2026年12月12日からあと120日です。",
          "第二の柱は職員の行き先です。協定書案では、4つの特別区あわせて約12,800人の職員配置が示されています。住民に近い仕事は特別区へ、広域の仕事は大阪府へ。職員は仕事と一緒に移ります。詳しくは2面の特集で確かめます。"
        ],
        "links": [
          {
            "label": "Q&A：住民投票で問われること",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "判定所：主張をひとつずつ検証",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/taian.html"
          }
        ]
      },
      {
        "kicker": "特集",
        "headline": "大阪市職員 約12,800人の行き先　仕事と一緒に移る",
        "body": [
          "特別区ができたら、大阪市の職員はどうなるのでしょうか。協定書案では、4つの特別区あわせて約12,800人の職員配置が示されています。淀川区約2,400人、北区約3,100人、中央区約3,300人、天王寺区約4,000人です。配置は協定書案に基づく目安で、最終的な配置は今後の協定書や条例で決まります。",
          "仕事そのものがなくなるわけではありません。窓口、子育て、福祉、教育といった住民に近い仕事は特別区へ。インフラ、成長戦略、消防といった広域の仕事は大阪府へ。職員は仕事と一緒に移る設計です。今の24区は地域自治区として残り、窓口は今の場所で続きます。",
          "職員の給与は、その自治体の条例と人事委員会勧告で決まります。再編で自動的に下がる仕組みはありません。給与表、地域手当、経過措置がどう揃うかは、最終の協定書と条例で確認が必要です。庁舎は新築せず、今ある庁舎を活用する計画です。"
        ],
        "links": [
          {
            "label": "Q&A：職員はどうなるの？",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          }
        ]
      },
      {
        "kicker": "検証",
        "headline": "その投票で問われているのは、副首都への賛否ではない",
        "body": [
          "住民投票で問われるのは、特別区を置くかどうかです。大都市地域における特別区の設置に関する法律に基づき、府市がまとめた特別区設置協定書の案に対する賛否を問います。",
          "一方、副首都の指定は副首都法に基づき、国へ申請して審査を受ける別の制度です。申請は2027年6月から9月、指定は同年秋ごろの見通しです。だから「住民投票は副首都への賛否」と言い切ると不正確になります。ただし、どちらのルートで体制を整えるかは投票の結果で変わります。",
          "投票用紙に実際に何と書かれるかは告示で決まります。否決された場合の副首都指定の扱いは未確定です。決まっていないことは、決まっていないと書きます。"
        ],
        "links": [
          {
            "label": "大阪副首都構想の道のり",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/michinori.html"
          },
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          }
        ]
      },
      {
        "kicker": "数字と段取り",
        "headline": "あと120日　住民投票までの手順を並べました",
        "body": [
          "2026年11月26日に協定書案が決定し、2027年2月に府・市両議会で審議、2027年4月11日（予定）に住民投票が行われます。その後、2027年6月から9月に副首都の指定申請、同年秋ごろに指定の見通しです。2028年4月から連携協約で副首都として始動し、賛成の場合は2031年1月1日に特別区が設置されます。日程には予定と見通しが含まれます。",
          "過去2回の票差は、2015年が10,741票、2020年が17,167票でした。投票率は66.83％から62.35％へ下がっています。",
          "4つの特別区は、淀川区（人口526,548人・区議13人）、北区（710,023人・17人）、中央区（678,219人・18人）、天王寺区（892,745人・22人）で、合計人口2,807,535人、区議70人です。財政調整は税収の75.1％が特別区側へ配分される試算（2023〜2025年度平均）です。"
        ],
        "links": [
          {
            "label": "数字で見る副首都",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/numbers.html"
          },
          {
            "label": "住民投票のページ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/vote.html"
          }
        ]
      },
      {
        "kicker": "読みもの",
        "headline": "気になる問いに答えます　期日前投票・翌日の変化・職員の給与",
        "body": [
          "投票日に行けないときは期日前投票があります。告示日の翌日から投票日の前日まで、原則午前8時30分から午後8時まで。名簿に登録された区の区役所などで、宣誓書を書いて投票します。2027年ぶんの期間や場所はまだ公式発表がなく、告示後に大阪市選挙管理委員会の発表で確定します。",
          "投票の翌日に変わるものはありません。可決されても特別区が始まるのは2031年1月1日で、その前に2028年4月から連携協約で副首都として動き出します。否決なら大阪市はそのままで、副首都指定の扱いは未確定です。",
          "職員の給与は、再編で自動的に下がる仕組みはありません。給与は各自治体の条例と人事委員会勧告で決まります。給与表、地域手当、経過措置がどう揃うかは、最終の協定書と条例で確認が必要です。"
        ],
        "links": [
          {
            "label": "Q&A 110件",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/qa.html"
          },
          {
            "label": "応援サイトのトップ",
            "url": "https://ryonaidn.github.io/osaka-fukushuto-ouen/"
          }
        ]
      }
    ]
  },
  {
    "no": 2,
    "date": "2026年12月11日（金）",
    "dateISO": "2026-12-11",
    "edition": "朝刊・全5ページ",
    "headline": "「つなぎ連携協約」は後退ではない",
    "sub": "2028年に副首都として始めて、2031年の特別区へつなぐ二段構え（2026年12月16日、2面に連携協約の訂正を明記して差し替え）",
    "pdf": "issues/no2.pdf",
    "video": {
      "no": 131,
      "title": "副首都新聞 第2号 新聞解説 ― 「つなぎ連携協約」は後退ではない",
      "src": "https://ryonaidn.github.io/osaka-fukushuto-media/assets/video-shimbun-kaisetsu-2.mp4",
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
          "一方で、連携協約には財政調整がなく、公選の区長も生まれません。双方の議決で変更・廃止でき、片方が予算を通さなければ中身が空洞化し得る仕組みでもあります。だからこそ本命は特別区で、連携協約は特別区までの空白を埋める「つなぎ」です。詳しくは2面の特集で読み解きます。"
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
