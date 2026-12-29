// EVENT お品書き CATALOG
// Add new events as keys under eventCatalog. Link from a blog post via eventId.

const eventUiStrings = {
    "jp": {
        "hint": "画像の商品をタップ／クリックで詳細を表示",
        "listHeading": "商品一覧",
        "photos": "写真",
        "pages": "ページプレビュー",
        "specs": "仕様",
        "close": "閉じる",
        "booth": "ブース情報",
        "newBadge": "新作",
        "category": {
            "set": "セット",
            "book": "新刊・既刊",
            "sleeve": "スリーブ",
            "mat": "プレイマット",
            "goods": "グッズ",
            "other": "その他"
        }
    },
    "en": {
        "hint": "Tap / click a product on the image for details",
        "listHeading": "Product List",
        "photos": "Photos",
        "pages": "Page Preview",
        "specs": "Specs",
        "close": "Close",
        "booth": "Booth Info",
        "newBadge": "NEW",
        "category": {
            "set": "SET",
            "book": "BOOK",
            "sleeve": "SLEEVE",
            "mat": "PLAYMAT",
            "goods": "GOODS",
            "other": "OTHER"
        }
    },
    "zh": {
        "hint": "點擊圖上的商品查看詳細資訊",
        "listHeading": "商品一覽",
        "photos": "照片",
        "pages": "內頁預覽",
        "specs": "規格",
        "close": "關閉",
        "booth": "攤位資訊",
        "newBadge": "新作",
        "category": {
            "set": "套組",
            "book": "刊物",
            "sleeve": "卡套",
            "mat": "牌墊",
            "goods": "周邊",
            "other": "其他"
        }
    }
};

const eventCatalog = {
    "c107": {
        "id": "c107",
        "title": {
            "jp": "C107 お品書き",
            "en": "C107 Product Menu",
            "zh": "C107 販售物情報"
        },
        "meta": {
            "event": "COMIC MARKET C107",
            "booth": {
                "jp": "12/30 DAY1 東ア-33a ／ 12/31 DAY2 東C-37ab",
                "en": "12/30 DAY1 East A-33a / 12/31 DAY2 East C-37ab",
                "zh": "12/30 DAY1 東ア-33a ／ 12/31 DAY2 東C-37ab"
            },
            "dates": "2025/12/30–31"
        },
        "defaultCta": {
            "label": {
                "jp": "BOOTHで購入",
                "en": "Buy on BOOTH",
                "zh": "前往 BOOTH 購買"
            },
            "url": "https://staryume.booth.pm",
            "external": true,
            "boothUrl": "https://staryume.booth.pm",
            "storeUrl": "store.html",
            "storeRegion": "TW"
        },
        "menuImages": [
            {
                "id": "page1",
                "src": "./blog/20251224/c107pricelist01.jpg",
                "label": {
                    "jp": "新作",
                    "en": "New Releases",
                    "zh": "新作"
                },
                "hotspots": [
                    {
                        "productId": "winter-set",
                        "coords": [
                            2,
                            12.6,
                            95.4,
                            42.1
                        ]
                    },
                    {
                        "productId": "sleeve-cue",
                        "coords": [
                            1.9,
                            55.8,
                            23.5,
                            20.9
                        ]
                    },
                    {
                        "productId": "sleeve-furi",
                        "coords": [
                            25.4,
                            55.8,
                            23.4,
                            20.9
                        ]
                    },
                    {
                        "productId": "mat-annna",
                        "coords": [
                            50.6,
                            55.8,
                            46.9,
                            20.9
                        ]
                    },
                    {
                        "productId": "sleeve-lunamaria",
                        "coords": [
                            1.9,
                            77.8,
                            23.5,
                            21
                        ]
                    },
                    {
                        "productId": "sleeve-dreizehn",
                        "coords": [
                            25.4,
                            77.8,
                            23.4,
                            21
                        ]
                    },
                    {
                        "productId": "book-too-many-seichi",
                        "coords": [
                            50.6,
                            77.8,
                            46.9,
                            21
                        ]
                    }
                ]
            },
            {
                "id": "page2",
                "src": "./blog/20251224/c107pricelist02.jpg",
                "label": {
                    "jp": "既存",
                    "en": "Catalog",
                    "zh": "既存"
                },
                "hotspots": [
                    {
                        "productId": "set-c106-makein",
                        "coords": [
                            2,
                            1.5,
                            46.9,
                            48
                        ]
                    },
                    {
                        "productId": "set-c106-yugioh",
                        "coords": [
                            51.5,
                            1.5,
                            47.1,
                            48
                        ]
                    },
                    {
                        "productId": "sleeve-legacy-mini",
                        "coords": [
                            2,
                            50.6,
                            46.9,
                            30.2
                        ]
                    },
                    {
                        "productId": "mat-dark-magician-girl",
                        "coords": [
                            50.7,
                            50.6,
                            46.9,
                            15
                        ]
                    },
                    {
                        "productId": "goods-makein-akkey",
                        "coords": [
                            50.7,
                            66.5,
                            46.9,
                            14.3
                        ]
                    },
                    {
                        "productId": "book-om6",
                        "coords": [
                            2,
                            82.4,
                            30.8,
                            17
                        ]
                    },
                    {
                        "productId": "book-omc3",
                        "coords": [
                            34.3,
                            82.4,
                            30.8,
                            17
                        ]
                    },
                    {
                        "productId": "book-om-omnibus",
                        "coords": [
                            66.8,
                            82.4,
                            30.8,
                            17
                        ]
                    }
                ]
            }
        ],
        "productOrder": [
            "winter-set",
            "sleeve-cue",
            "sleeve-furi",
            "mat-annna",
            "sleeve-lunamaria",
            "sleeve-dreizehn",
            "book-too-many-seichi",
            "set-c106-makein",
            "set-c106-yugioh",
            "sleeve-legacy-mini",
            "mat-dark-magician-girl",
            "goods-makein-akkey",
            "book-om6",
            "book-omc3",
            "book-om-omnibus"
        ],
        "products": {
            "winter-set": {
                "id": "winter-set",
                "category": "set",
                "isNew": true,
                "title": {
                    "jp": "冬コミセット",
                    "en": "Winter Comiket Set",
                    "zh": "冬コミ套組"
                },
                "price": {
                    "jp": "¥1,500",
                    "en": "¥1,500",
                    "zh": "¥1,500"
                },
                "specs": {
                    "jp": "①新刊 ②フラットケース ③折り本 ④ポストカード2枚",
                    "en": "① New book ② Flat case ③ Booklet ④ 2 postcards",
                    "zh": "①新刊 ②扁平收納袋 ③折本 ④明信片2枚"
                },
                "desc": {
                    "jp": "C107新作セット。<br>① 新刊 - マケイン聖地巡礼イラスト本（B5 20P フルカラー）<br>② ブラマジガールフラットケース（A4サイズ）<br>③ 閃刀姫レイ準備号 折り本<br>④ ポストカード2枚",
                    "en": "C107 new release set.<br>① New artbook - Makeine pilgrimage (B5, 20P full color)<br>② Dark Magician Girl flat case (A4)<br>③ Sky Striker Ray prep booklet<br>④ 2 postcards",
                    "zh": "C107 新作套組。<br>① 新刊 - 敗北女角聖地巡禮插圖本（B5 20P 全彩）<br>② 黑魔導女孩扁平收納袋（A4）<br>③ 閃刀姫零衣準備號折本<br>④ 明信片2枚"
                },
                "gallery": [
                    "./blog/20251224/products/winter-set/01.jpg",
                    "./blog/20251224/products/winter-set/02.jpg",
                    "./blog/20251224/products/winter-set/03.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20251224/products/winter-set/01.jpg",
                "cta": null
            },
            "sleeve-cue": {
                "id": "sleeve-cue",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "スリーブ キラーチューン・キュー",
                    "en": "Sleeves - Killer Tune Cue",
                    "zh": "卡套 - 殺手旋律 綺悠"
                },
                "price": {
                    "jp": "¥1,200",
                    "en": "¥1,200",
                    "zh": "¥1,200"
                },
                "specs": {
                    "jp": "ミニサイズ（63×90mm）／60枚入／日本製",
                    "en": "Mini size (63×90mm) / 60 pcs / Made in Japan",
                    "zh": "迷你尺寸（63×90mm）／60枚／日本製"
                },
                "desc": {
                    "jp": "新作カードスリーブ。遊戯王ミニサイズ対応。",
                    "en": "New card sleeves. Yu-Gi-Oh! mini size.",
                    "zh": "新作卡套。對應遊戲王迷你尺寸。"
                },
                "gallery": [
                    "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2602091030655488.jpg"
                ],
                "pages": [],
                "thumb": "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2602091030655488.jpg",
                "cta": null
            },
            "sleeve-furi": {
                "id": "sleeve-furi",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "スリーブ 珠の御巫フゥリ",
                    "en": "Sleeves - Shinobirds Furi",
                    "zh": "卡套 - 珠之御巫狐里"
                },
                "price": {
                    "jp": "¥1,200",
                    "en": "¥1,200",
                    "zh": "¥1,200"
                },
                "specs": {
                    "jp": "ミニサイズ（63×90mm）／60枚入／日本製",
                    "en": "Mini size (63×90mm) / 60 pcs / Made in Japan",
                    "zh": "迷你尺寸（63×90mm）／60枚／日本製"
                },
                "desc": {
                    "jp": "新作カードスリーブ。遊戯王ミニサイズ対応。",
                    "en": "New card sleeves. Yu-Gi-Oh! mini size.",
                    "zh": "新作卡套。對應遊戲王迷你尺寸。"
                },
                "gallery": [
                    "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2602091030654315.jpg"
                ],
                "pages": [],
                "thumb": "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2602091030654315.jpg",
                "cta": null
            },
            "mat-annna": {
                "id": "mat-annna",
                "category": "mat",
                "isNew": true,
                "title": {
                    "jp": "プレイマット 八奈見杏菜",
                    "en": "Playmat - Anna Yanami",
                    "zh": "牌墊 - 八奈見杏菜"
                },
                "price": {
                    "jp": "¥3,000",
                    "en": "¥3,000",
                    "zh": "¥3,000"
                },
                "specs": {
                    "jp": "新作プレイマット",
                    "en": "New playmat",
                    "zh": "新作牌墊"
                },
                "desc": {
                    "jp": "C107新作プレイマット。八奈見杏菜イラスト。",
                    "en": "C107 new playmat featuring Anna Yanami.",
                    "zh": "C107 新作牌墊，八奈見杏菜插圖。"
                },
                "gallery": [
                    "./blog/20251224/c107pricelist01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20251224/c107pricelist01.jpg",
                "cta": null
            },
            "sleeve-lunamaria": {
                "id": "sleeve-lunamaria",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "スリーブ ルナマリア",
                    "en": "Sleeves - Lunamaria",
                    "zh": "卡套 - 露娜瑪莉亞"
                },
                "price": {
                    "jp": "¥1,200",
                    "en": "¥1,200",
                    "zh": "¥1,200"
                },
                "specs": {
                    "jp": "スタンダードサイズ（66×92mm）／60枚入／日本製",
                    "en": "Standard size (66×92mm) / 60 pcs / Made in Japan",
                    "zh": "標準尺寸（66×92mm）／60枚／日本製"
                },
                "desc": {
                    "jp": "新作カードスリーブ。MTG / PTCG 標準サイズ対応。",
                    "en": "New card sleeves. MTG / PTCG standard size.",
                    "zh": "新作卡套。對應 MTG / PTCG 標準尺寸。"
                },
                "gallery": [
                    "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2602091030652984.jpg"
                ],
                "pages": [],
                "thumb": "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2602091030652984.jpg",
                "cta": null
            },
            "sleeve-dreizehn": {
                "id": "sleeve-dreizehn",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "スリーブ ドライツェン",
                    "en": "Sleeves - Dreizehn",
                    "zh": "卡套 - 黛芮采"
                },
                "price": {
                    "jp": "¥1,200",
                    "en": "¥1,200",
                    "zh": "¥1,200"
                },
                "specs": {
                    "jp": "スタンダードサイズ（66×92mm）／60枚入／日本製",
                    "en": "Standard size (66×92mm) / 60 pcs / Made in Japan",
                    "zh": "標準尺寸（66×92mm）／60枚／日本製"
                },
                "desc": {
                    "jp": "新作カードスリーブ。MTG / PTCG 標準サイズ対応。",
                    "en": "New card sleeves. MTG / PTCG standard size.",
                    "zh": "新作卡套。對應 MTG / PTCG 標準尺寸。"
                },
                "gallery": [
                    "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2602091030650952.jpg"
                ],
                "pages": [],
                "thumb": "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2602091030650952.jpg",
                "cta": null
            },
            "book-too-many-seichi": {
                "id": "book-too-many-seichi",
                "category": "book",
                "isNew": true,
                "title": {
                    "jp": "新刊 TOO MANY SEICHI!",
                    "en": "New Book: TOO MANY SEICHI!",
                    "zh": "新刊 TOO MANY SEICHI!"
                },
                "price": {
                    "jp": "¥700",
                    "en": "¥700",
                    "zh": "¥700"
                },
                "specs": {
                    "jp": "単品販売／フルカラーイラスト本",
                    "en": "Sold separately / Full-color artbook",
                    "zh": "單品販售／全彩插圖本"
                },
                "desc": {
                    "jp": "C107新刊。マケイン関連フルカラーイラスト本。セットにも含まれます。",
                    "en": "C107 new release. Makeine full-color artbook. Also included in the set.",
                    "zh": "C107 新刊。敗北女角相關全彩插圖本。套組亦有收錄。"
                },
                "gallery": [
                    "./blog/20251224/products/book-too-many-seichi/01.jpg",
                    "./blog/20251224/products/book-too-many-seichi/02.jpg",
                    "./blog/20251224/products/book-too-many-seichi/03.jpg"
                ],
                "pages": [
                    "./blog/20251224/products/book-too-many-seichi/page-01.jpg",
                    "./blog/20251224/products/book-too-many-seichi/page-02.jpg",
                    "./blog/20251224/products/book-too-many-seichi/page-03.jpg"
                ],
                "thumb": "./blog/20251224/products/book-too-many-seichi/01.jpg",
                "cta": null
            },
            "set-c106-makein": {
                "id": "set-c106-makein",
                "category": "set",
                "isNew": false,
                "title": {
                    "jp": "C106マケインセット",
                    "en": "C106 Makeine Set",
                    "zh": "C106 敗北女角套組"
                },
                "price": {
                    "jp": "¥2,000",
                    "en": "¥2,000",
                    "zh": "¥2,000"
                },
                "specs": {
                    "jp": "既刊セット／アクリルスタンド等含む",
                    "en": "Catalog set / includes acrylic stand etc.",
                    "zh": "既存套組／含壓克力立牌等"
                },
                "desc": {
                    "jp": "C106 マケイン関連セット商品。",
                    "en": "C106 Makeine-related set.",
                    "zh": "C106 敗北女角相關套組商品。"
                },
                "gallery": [
                    "./blog/20251224/products/set-c106-makein/01.jpg",
                    "./blog/20251224/products/set-c106-makein/02.jpg",
                    "./blog/20251224/products/set-c106-makein/03.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20251224/products/set-c106-makein/01.jpg",
                "cta": null
            },
            "set-c106-yugioh": {
                "id": "set-c106-yugioh",
                "category": "set",
                "isNew": false,
                "title": {
                    "jp": "C106遊戯王セット",
                    "en": "C106 Yu-Gi-Oh! Set",
                    "zh": "C106 遊戲王套組"
                },
                "price": {
                    "jp": "¥2,000",
                    "en": "¥2,000",
                    "zh": "¥2,000"
                },
                "specs": {
                    "jp": "既刊セット／特典カード等含む",
                    "en": "Catalog set / includes bonus cards etc.",
                    "zh": "既存套組／含特典卡等"
                },
                "desc": {
                    "jp": "C106 遊戯王関連セット商品。",
                    "en": "C106 Yu-Gi-Oh! related set.",
                    "zh": "C106 遊戲王相關套組商品。"
                },
                "gallery": [
                    "./blog/20251224/products/set-c106-yugioh/01.jpg",
                    "./blog/20251224/products/set-c106-yugioh/02.jpg",
                    "./blog/20251224/products/set-c106-yugioh/03.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20251224/products/set-c106-yugioh/01.jpg",
                "cta": null
            },
            "sleeve-legacy-mini": {
                "id": "sleeve-legacy-mini",
                "category": "sleeve",
                "isNew": false,
                "title": {
                    "jp": "既存スリーブ（ミニ）各種",
                    "en": "Legacy Mini Sleeves (Various)",
                    "zh": "既存卡套（迷你）各種"
                },
                "price": {
                    "jp": "各 ¥1,200",
                    "en": "¥1,200 each",
                    "zh": "各 ¥1,200"
                },
                "specs": {
                    "jp": "ミニサイズ／60枚入／6種ラインナップ",
                    "en": "Mini size / 60 pcs / 6 designs",
                    "zh": "迷你尺寸／60枚／6款可選"
                },
                "desc": {
                    "jp": "既刊キャラクターのミニサイズスリーブ。各種ラインナップをご用意しています。",
                    "en": "Legacy character mini sleeves. Multiple designs available.",
                    "zh": "既存角色迷你尺寸卡套，多款可選。"
                },
                "gallery": [
                    "./blog/20251224/c107pricelist02.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20251224/c107pricelist02.jpg",
                "cta": null
            },
            "mat-dark-magician-girl": {
                "id": "mat-dark-magician-girl",
                "category": "mat",
                "isNew": false,
                "title": {
                    "jp": "ブラマジガールプレイマット",
                    "en": "Dark Magician Girl Playmat",
                    "zh": "黑魔導女孩 牌墊"
                },
                "price": {
                    "jp": "¥3,000",
                    "en": "¥3,000",
                    "zh": "¥3,000"
                },
                "specs": {
                    "jp": "既存プレイマット",
                    "en": "Catalog playmat",
                    "zh": "既存牌墊"
                },
                "desc": {
                    "jp": "ブラック・マジシャン・ガール プレイマット。",
                    "en": "Dark Magician Girl playmat.",
                    "zh": "黑魔導女孩牌墊。"
                },
                "gallery": [
                    "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2508240784869452.jpg"
                ],
                "pages": [],
                "thumb": "https://myship.7-11.com.tw/i/cgdm/GM2403022207590/2508240784869452.jpg",
                "cta": null
            },
            "goods-makein-akkey": {
                "id": "goods-makein-akkey",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "マケインアクキーホルダーセット",
                    "en": "Makeine Acrylic Keychain Set",
                    "zh": "敗北女角 壓克力吊飾套組"
                },
                "price": {
                    "jp": "¥1,000",
                    "en": "¥1,000",
                    "zh": "¥1,000"
                },
                "specs": {
                    "jp": "オマケポストカード付き",
                    "en": "Includes bonus postcard",
                    "zh": "附特典明信片"
                },
                "desc": {
                    "jp": "マケイン関連アクリルキーホルダーセット。オマケポストカード付き。",
                    "en": "Makeine acrylic keychain set with bonus postcard.",
                    "zh": "敗北女角壓克力吊飾套組，附特典明信片。"
                },
                "gallery": [
                    "./blog/20251224/c107pricelist02.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20251224/c107pricelist02.jpg",
                "cta": null
            },
            "book-om6": {
                "id": "book-om6",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 Overlay Magic 6",
                    "en": "Overlay Magic 6",
                    "zh": "既刊 Overlay Magic 6"
                },
                "price": {
                    "jp": "¥500",
                    "en": "¥500",
                    "zh": "¥500"
                },
                "specs": {
                    "jp": "既刊イラスト本",
                    "en": "Catalog artbook",
                    "zh": "既刊插圖本"
                },
                "desc": {
                    "jp": "Overlay Magic シリーズ既刊。",
                    "en": "Overlay Magic series catalog book.",
                    "zh": "Overlay Magic 系列既刊。"
                },
                "gallery": [
                    "./blog/20251224/products/book-om6/01.jpg?v=20260821",
                    "./blog/20251224/products/book-om6/02.jpg",
                    "./blog/20251224/products/book-om6/03.jpg"
                ],
                "pages": [
                    "./blog/20251224/products/book-om6/page-01.jpg",
                    "./blog/20251224/products/book-om6/page-02.jpg",
                    "./blog/20251224/products/book-om6/page-03.jpg"
                ],
                "thumb": "./blog/20251224/products/book-om6/01.jpg?v=20260821",
                "cta": null
            },
            "book-omc3": {
                "id": "book-omc3",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 Overlay Magic Color 3",
                    "en": "Overlay Magic Color 3",
                    "zh": "既刊 Overlay Magic Color 3"
                },
                "price": {
                    "jp": "¥500",
                    "en": "¥500",
                    "zh": "¥500"
                },
                "specs": {
                    "jp": "B5・20P・フルカラー",
                    "en": "B5, 20P, full color",
                    "zh": "B5・20P・全彩"
                },
                "desc": {
                    "jp": "Overlay Magic Color シリーズ既刊。",
                    "en": "Overlay Magic Color series catalog book.",
                    "zh": "Overlay Magic Color 系列既刊。"
                },
                "gallery": [
                    "./blog/20251224/products/book-omc3/01.jpg",
                    "./blog/20251224/products/book-omc3/02.jpg",
                    "./blog/20251224/products/book-omc3/03.jpg"
                ],
                "pages": [
                    "./blog/20251224/products/book-omc3/page-01.jpg",
                    "./blog/20251224/products/book-omc3/page-02.jpg",
                    "./blog/20251224/products/book-omc3/page-03.jpg"
                ],
                "thumb": "./blog/20251224/products/book-omc3/01.jpg",
                "cta": null
            },
            "book-om-omnibus": {
                "id": "book-om-omnibus",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 Overlay Magic 総集編",
                    "en": "Overlay Magic Omnibus",
                    "zh": "既刊 Overlay Magic 總集編"
                },
                "price": {
                    "jp": "¥1,000",
                    "en": "¥1,000",
                    "zh": "¥1,000"
                },
                "specs": {
                    "jp": "総集編",
                    "en": "Omnibus edition",
                    "zh": "總集編"
                },
                "desc": {
                    "jp": "Overlay Magic シリーズ総集編。",
                    "en": "Overlay Magic series omnibus.",
                    "zh": "Overlay Magic 系列總集編。"
                },
                "gallery": [
                    "./blog/20251224/products/book-om-omnibus/01.jpg",
                    "./blog/20251224/products/book-om-omnibus/02.jpg",
                    "./blog/20251224/products/book-om-omnibus/03.jpg"
                ],
                "pages": [
                    "./blog/20251224/products/book-om-omnibus/page-01.jpg",
                    "./blog/20251224/products/book-om-omnibus/page-02.jpg",
                    "./blog/20251224/products/book-om-omnibus/page-03.jpg"
                ],
                "thumb": "./blog/20251224/products/book-om-omnibus/01.jpg",
                "cta": null
            }
        }
    },
    "acghk2026": {
        "id": "acghk2026",
        "title": {
            "jp": "C108 お品書き",
            "en": "Comic Market 108 Merch",
            "zh": "ACGHK2026 販售物情報"
        },
        "meta": {
            "event": "COMIC MARKET 108 / ACGHK 2026",
            "booth": {
                "jp": "1日目(土) 西 あ-69ab ／ 2日目(日) 東 ウ-11b",
                "en": "Day1 West あ-69ab / Day2 East ウ-11b",
                "zh": "CA-30"
            },
            "dates": "2026"
        },
        "defaultCta": {
            "label": {
                "jp": "BOOTHで購入",
                "en": "Buy on BOOTH",
                "zh": "前往網店預購"
            },
            "url": "https://staryume.booth.pm",
            "external": true,
            "boothUrl": "https://staryume.booth.pm",
            "storeUrl": "store.html",
            "storeRegion": "HK"
        },
        "menuImages": [
            {
                "id": "page-jp",
                "src": "./blog/20260719/c108pricelist-jp.jpg",
                "label": {
                    "jp": "新作",
                    "en": "New",
                    "zh": "新作"
                },
                "langs": {
                    "jp": true,
                    "en": false,
                    "zh": false
                },
                "hotspots": [
                    {
                        "productId": "anni-15-set",
                        "coords": [
                            1.8,
                            12.6,
                            95.8,
                            41.9
                        ]
                    },
                    {
                        "productId": "sleeve-gagaga",
                        "coords": [
                            1.9,
                            55.7,
                            23.4,
                            20.8
                        ]
                    },
                    {
                        "productId": "sleeve-dmg-2026",
                        "coords": [
                            25.3,
                            55.7,
                            23.7,
                            20.8
                        ]
                    },
                    {
                        "productId": "mat-dmg-2026",
                        "coords": [
                            50.7,
                            55.7,
                            47,
                            20.8
                        ]
                    },
                    {
                        "productId": "goods-deckbox",
                        "coords": [
                            1.9,
                            77.8,
                            37.6,
                            21
                        ]
                    },
                    {
                        "productId": "tapestry-bmg2026",
                        "coords": [
                            41.3,
                            77.8,
                            33,
                            21
                        ]
                    },
                    {
                        "productId": "tapestry-gagaga",
                        "coords": [
                            74.3,
                            77.8,
                            23.4,
                            21
                        ]
                    }
                ]
            },
            {
                "id": "page1",
                "src": "./blog/20260719/acghk2026pricelist1.jpg",
                "label": {
                    "jp": "新作",
                    "en": "New Releases",
                    "zh": "新作"
                },
                "hotspots": [
                    {
                        "productId": "anni-15-set",
                        "coords": [
                            1.9,
                            12.6,
                            95.6,
                            42.1
                        ]
                    },
                    {
                        "productId": "sleeve-gagaga",
                        "coords": [
                            1.9,
                            55.8,
                            23.5,
                            20.9
                        ]
                    },
                    {
                        "productId": "sleeve-dmg-2026",
                        "coords": [
                            25.4,
                            55.8,
                            23.5,
                            20.9
                        ]
                    },
                    {
                        "productId": "mat-dmg-2026",
                        "coords": [
                            50.7,
                            55.8,
                            46.9,
                            20.9
                        ]
                    },
                    {
                        "productId": "goods-deckbox",
                        "coords": [
                            1.9,
                            77.8,
                            47,
                            20.9
                        ]
                    },
                    {
                        "productId": "goods-cardbox",
                        "coords": [
                            50.7,
                            77.8,
                            46.9,
                            20.9
                        ]
                    }
                ],
                "langs": {
                    "jp": false,
                    "en": true,
                    "zh": true
                }
            },
            {
                "id": "page2",
                "src": "./blog/20260719/acghk2026pricelist2.jpg",
                "label": {
                    "jp": "既存商品",
                    "en": "Catalog",
                    "zh": "既有商品"
                },
                "hotspots": [
                    {
                        "productId": "set-makeine",
                        "coords": [
                            1.9,
                            12.5,
                            47,
                            37
                        ]
                    },
                    {
                        "productId": "set-yugioh-2025",
                        "coords": [
                            51.7,
                            2,
                            46.9,
                            47.5
                        ]
                    },
                    {
                        "productId": "goods-akkey",
                        "coords": [
                            1.9,
                            50.6,
                            47,
                            14.5
                        ]
                    },
                    {
                        "productId": "mat-legacy",
                        "coords": [
                            1.9,
                            66,
                            47,
                            14.5
                        ]
                    },
                    {
                        "productId": "sleeve-legacy",
                        "coords": [
                            50.7,
                            50.6,
                            46.9,
                            30.2
                        ]
                    },
                    {
                        "productId": "book-too-many-seichi",
                        "coords": [
                            2.2,
                            82.2,
                            30.8,
                            17.2
                        ]
                    },
                    {
                        "productId": "book-omc3",
                        "coords": [
                            34.7,
                            82.2,
                            30.8,
                            17.2
                        ]
                    },
                    {
                        "productId": "book-om-gala",
                        "coords": [
                            66.8,
                            82.2,
                            30.8,
                            17.2
                        ]
                    }
                ],
                "langs": {
                    "jp": false,
                    "en": true,
                    "zh": true
                }
            }
        ],
        "productOrder": [
            "anni-15-set",
            "sleeve-gagaga",
            "sleeve-dmg-2026",
            "mat-dmg-2026",
            "goods-deckbox",
            "tapestry-bmg2026",
            "tapestry-gagaga",
            "goods-cardbox",
            "set-makeine",
            "set-yugioh-2025",
            "goods-akkey",
            "mat-legacy",
            "sleeve-legacy",
            "book-too-many-seichi",
            "book-omc3",
            "book-om-gala"
        ],
        "products": {
            "anni-15-set": {
                "id": "anni-15-set",
                "category": "set",
                "isNew": true,
                "title": {
                    "jp": "サークル15周年記念セット",
                    "en": "Hoshiyumetei 15th Anniversary SET",
                    "zh": "星夢亭15週年紀念SET"
                },
                "price": {
                    "jp": "¥4,500",
                    "en": "$240",
                    "zh": "$240"
                },
                "specs": {
                    "jp": "新刊＋バッグ＋ストレージボックス＋アクスタ＋オリカ＋資料設定",
                    "en": null,
                    "zh": null
                },
                "desc": {
                    "jp": "サークル15周年記念セット。<br>① 新刊 - Overlay Magic Color 4（B5 20P フルカラー）<br>② 透明フィルムバッグ（30×40×10 cm）<br>③ 大型ストレージボックス（21×33×8 cm）<br>④ アクリルフィールドセンターカード<br>⑤ オリカ×2 ＋ 鑑定品風のケース×2 ＋ 化粧箱付き<br>⑥ ゲーム「ワープマキナ」資料設定 Vol.0<br>※オリカのレアリティ（UR / PSE / GMR）はランダムでの封入となります",
                    "en": "15th anniversary set.<br>① New book Overlay Magic Color 4 (B5 20P full color / foil cover)<br>② Frosted tote bag (30×40×10 cm)<br>③ Large storage box (21×33×8 cm)<br>④ Acrylic field center card<br>⑤ Custom cards ×2 + cases ×2 + gift box<br>⑥ Warp Machina setting booklet",
                    "zh": "星夢亭15週年紀念套組。<br>① 新刊 - Overlay Magic Color 4（B5 20P 全彩 / 封面燙金）<br>② 半透明磨砂手提袋（30×40×10 cm）<br>③ 大型儲物盒（21×33×8 cm）<br>④ 亞加力場地中心卡<br>⑤ 自製卡×2 + 收藏磨砂卡磚×2 + 收藏禮盒<br>⑥ 遊戲「Warp Machina」初回資料設定小冊子<br>（自製卡有不同稀有度：UR / PSE / GMR）"
                },
                "gallery": [
                    "./blog/20260719/products/anni-15-set/01.jpg",
                    "./blog/20260719/products/anni-15-set/02.jpg",
                    "./blog/20260719/products/anni-15-set/03.jpg",
                    "./blog/20260719/products/anni-15-set/04.jpg",
                    "./blog/20260719/products/anni-15-set/05.jpg",
                    "./blog/20260719/products/anni-15-set/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/anni-15-set/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "sleeve-gagaga": {
                "id": "sleeve-gagaga",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ガガガガール",
                    "en": "Sleeves - Gagaga Girl",
                    "zh": "新作卡套 我我我女孩"
                },
                "price": {
                    "jp": "¥1,500",
                    "en": "$80",
                    "zh": "$80"
                },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Yu-Gi-Oh! size / 60 pcs / pre-order",
                    "zh": null
                },
                "desc": {
                    "jp": "新作カードスリーブ。ガガガガール。<br>ミニサイズ（遊戯王ミニ）／60枚入り。",
                    "en": "New card sleeves featuring Gagaga Girl.",
                    "zh": "遊戲王尺寸、每包含60個／預購"
                },
                "gallery": [
                    "./blog/20260719/products/sleeve-gagaga/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-gagaga/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "sleeve-dmg-2026": {
                "id": "sleeve-dmg-2026",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Sleeves - Dark Magician Girl (ver. 2026)",
                    "zh": "新作卡套 黑魔導女孩 (ver. 2026)"
                },
                "price": {
                    "jp": "¥1,500",
                    "en": "$80",
                    "zh": "$80"
                },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Yu-Gi-Oh! size / 60 pcs / pre-order",
                    "zh": null
                },
                "desc": {
                    "jp": "新作カードスリーブ。ブラック・マジシャン・ガール（ver. 2026）。<br>ミニサイズ／60枚入り。<br>※ガガガガールとセット購入 ¥2,500（各 ¥1,500）",
                    "en": "New card sleeves featuring Dark Magician Girl (ver. 2026).",
                    "zh": "遊戲王尺寸、每包含60個／預購"
                },
                "gallery": [
                    "./blog/20260719/products/sleeve-dmg-2026/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-dmg-2026/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "mat-dmg-2026": {
                "id": "mat-dmg-2026",
                "category": "mat",
                "isNew": true,
                "title": {
                    "jp": "新作プレイマット ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Playmat - Dark Magician Girl (ver. 2026)",
                    "zh": "新作遊戲墊 黑魔導女孩 (ver. 2026)"
                },
                "price": {
                    "jp": "¥3,000",
                    "en": "$180",
                    "zh": "$180"
                },
                "specs": {
                    "jp": "プレイマット",
                    "en": "New playmat",
                    "zh": null
                },
                "desc": {
                    "jp": "新作プレイマット。ブラック・マジシャン・ガール（ver. 2026）。",
                    "en": "New playmat featuring Dark Magician Girl (ver. 2026).",
                    "zh": "新作遊戲墊 - 黑魔導女孩 (ver. 2026)。"
                },
                "gallery": [
                    "./blog/20260719/products/mat-dmg-2026/01.jpg",
                    "./blog/20260719/products/mat-dmg-2026/02.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/mat-dmg-2026/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "goods-deckbox": {
                "id": "goods-deckbox",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "マグネットデッキケース",
                    "en": "Leather Card Deck Box",
                    "zh": "皮質卡片收納盒"
                },
                "price": {
                    "jp": "¥4,000",
                    "en": "$220",
                    "zh": "$220"
                },
                "specs": {
                    "jp": "マグネット式デッキケース",
                    "en": "Leather deck box",
                    "zh": "皮質卡片收納盒"
                },
                "desc": {
                    "jp": "マグネットデッキケース。ブラック・マジシャン・ガールイラスト仕様。",
                    "en": "Leather-style card deck box.",
                    "zh": "皮質卡片收納盒。"
                },
                "gallery": [
                    "./blog/20260719/products/goods-deckbox/01.jpg",
                    "./blog/20260719/products/goods-deckbox/02.jpg",
                    "./blog/20260719/products/goods-deckbox/03.jpg",
                    "./blog/20260719/products/goods-deckbox/04.jpg",
                    "./blog/20260719/products/goods-deckbox/05.jpg",
                    "./blog/20260719/products/goods-deckbox/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/goods-deckbox/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "set-makeine": {
                "id": "set-makeine",
                "category": "set",
                "isNew": false,
                "title": {
                    "jp": "負けヒロインが多すぎる！SET",
                    "en": "Too Many Losing Heroines! SET",
                    "zh": "敗北女角太多了!SET"
                },
                "price": {
                    "jp": "$150",
                    "en": "$150",
                    "zh": "$150"
                },
                "specs": {
                    "jp": "既存セット",
                    "en": "Catalog set",
                    "zh": null
                },
                "desc": {
                    "jp": "『負けヒロインが多すぎる！』関連セット商品。",
                    "en": "Makeine-related catalog set.",
                    "zh": "敗北女角相關既有套組商品。"
                },
                "gallery": [
                    "./blog/20260719/products/set-makeine/01.jpg",
                    "./blog/20260719/products/set-makeine/02.jpg",
                    "./blog/20260719/products/set-makeine/03.jpg",
                    "./blog/20260719/products/set-makeine/04.jpg",
                    "./blog/20260719/products/set-makeine/05.jpg",
                    "./blog/20260719/products/set-makeine/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/set-makeine/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "set-yugioh-2025": {
                "id": "set-yugioh-2025",
                "category": "set",
                "isNew": false,
                "title": {
                    "jp": "2025遊戯王 SET",
                    "en": "2025 Yu-Gi-Oh! SET",
                    "zh": "2025遊戲王 SET"
                },
                "price": {
                    "jp": "$100",
                    "en": "$100",
                    "zh": "$100"
                },
                "specs": {
                    "jp": "既存セット",
                    "en": "Catalog set",
                    "zh": null
                },
                "desc": {
                    "jp": "2025 遊戯王関連セット商品。",
                    "en": "2025 Yu-Gi-Oh! related catalog set.",
                    "zh": "2025 遊戲王相關既有套組商品。"
                },
                "gallery": [
                    "./blog/20260719/products/set-yugioh-2025/01.jpg",
                    "./blog/20260719/products/set-yugioh-2025/02.jpg",
                    "./blog/20260719/products/set-yugioh-2025/03.jpg",
                    "./blog/20260719/products/set-yugioh-2025/04.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/set-yugioh-2025/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "sleeve-legacy": {
                "id": "sleeve-legacy",
                "category": "sleeve",
                "isNew": false,
                "title": {
                    "jp": "既存スリーブ（各種）",
                    "en": "Legacy Sleeves (Various)",
                    "zh": "既存卡套（各種）"
                },
                "price": {
                    "jp": "各 $80",
                    "en": "$80 each",
                    "zh": "各 $80"
                },
                "specs": {
                    "jp": "6種ラインナップ／各 $80",
                    "en": "6 designs / $80 each",
                    "zh": "6款可選／各 $80"
                },
                "desc": {
                    "jp": "既存キャラクタースリーブ各種。ギャラリーで柄を確認できます。",
                    "en": "Legacy character sleeves. Multiple designs — swipe the gallery to preview each design.",
                    "zh": "既存角色卡套，多款可選。"
                },
                "gallery": [
                    "./blog/20260719/products/sleeve-legacy/01.jpg",
                    "./blog/20260719/products/sleeve-legacy/02.jpg",
                    "./blog/20260719/products/sleeve-legacy/03.jpg",
                    "./blog/20260719/products/sleeve-legacy/04.jpg",
                    "./blog/20260719/products/sleeve-legacy/05.jpg",
                    "./blog/20260719/products/sleeve-legacy/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-legacy/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "goods-akkey": {
                "id": "goods-akkey",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "アクキー 天愛星 + 八奈見杏菜",
                    "en": "Acrylic Keychains - Tenaisei + Yanami",
                    "zh": "敗北女角!天愛星+八奈見亞 加力匙扣"
                },
                "price": {
                    "jp": "$50",
                    "en": "$50",
                    "zh": "$50"
                },
                "specs": {
                    "jp": "アクリルキーホルダー",
                    "en": "Acrylic keychains",
                    "zh": null
                },
                "desc": {
                    "jp": "アクリルキーホルダー。天愛星＋八奈見杏菜。",
                    "en": "Makeine acrylic keychain set.",
                    "zh": "敗北女角太多了! \n天愛星 + 八奈見亞 亞加力匙扣。"
                },
                "gallery": [
                    "./blog/20260719/products/goods-akkey/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/goods-akkey/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "mat-legacy": {
                "id": "mat-legacy",
                "category": "mat",
                "isNew": false,
                "title": {
                    "jp": "既存プレイマット",
                    "en": "Legacy Playmat",
                    "zh": "既作遊戲墊"
                },
                "price": {
                    "jp": "$180",
                    "en": "$180",
                    "zh": "$180"
                },
                "specs": {
                    "jp": "既存プレイマット",
                    "en": "Catalog playmat",
                    "zh": "既作遊戲墊"
                },
                "desc": {
                    "jp": "既存プレイマット各種。",
                    "en": "Legacy playmat.",
                    "zh": "既作遊戲墊。"
                },
                "gallery": [
                    "./blog/20260719/products/mat-legacy/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/mat-legacy/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "goods-cardbox": {
                "id": "goods-cardbox",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "収納箱 Dream Card Box 2025",
                    "en": "Dream Card Box 2025",
                    "zh": "收納盒 Dream Card Box 2025"
                },
                "price": {
                    "jp": "$50",
                    "en": "$50",
                    "zh": "$50"
                },
                "specs": {
                    "jp": "カード収納ボックス",
                    "en": "Card storage box",
                    "zh": null
                },
                "desc": {
                    "jp": "収納箱 Dream Card Box 2025。",
                    "en": "Dream Card Box 2025 storage box.",
                    "zh": "Dream Card Box 2025 收納盒"
                },
                "gallery": [
                    "./blog/20260719/products/goods-cardbox/01.jpg",
                    "./blog/20260719/products/goods-cardbox/02.jpg",
                    "./blog/20260719/products/goods-cardbox/03.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/goods-cardbox/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "book-too-many-seichi": {
                "id": "book-too-many-seichi",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 TOO MANY SEICHI!",
                    "en": "TOO MANY SEICHI!",
                    "zh": "既刊 TOO MANY SEICHI!"
                },
                "price": {
                    "jp": "$70",
                    "en": "$70",
                    "zh": "$70"
                },
                "specs": {
                    "jp": "既刊イラスト本",
                    "en": "Catalog artbook",
                    "zh": null
                },
                "desc": {
                    "jp": "既刊『TOO MANY SEICHI!』フルカラーイラスト本。",
                    "en": "Catalog full-color artbook TOO MANY SEICHI!",
                    "zh": "既刊 TOO MANY SEICHI! 插圖本\n20P / 全彩"
                },
                "gallery": [
                    "./blog/20260719/products/book-too-many-seichi/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/book-too-many-seichi/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "book-omc3": {
                "id": "book-omc3",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 Overlay Magic Color 3",
                    "en": "Overlay Magic Color 3",
                    "zh": "既刊 Overlay Magic Color 3"
                },
                "price": {
                    "jp": "$60",
                    "en": "$60",
                    "zh": "$60"
                },
                "specs": {
                    "jp": "既刊イラスト本",
                    "en": "Catalog artbook",
                    "zh": null
                },
                "desc": {
                    "jp": "既刊 Overlay Magic Color 3。",
                    "en": "Overlay Magic Color 3 catalog book.",
                    "zh": "既刊 Overlay Magic Color 3。\n全彩 / 16P"
                },
                "gallery": [
                    "./blog/20260719/products/book-omc3/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/book-omc3/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "book-om-gala": {
                "id": "book-om-gala",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 Overlay Magic GALA",
                    "en": "Overlay Magic GALA",
                    "zh": "既刊 Overlay Magic GALA"
                },
                "price": {
                    "jp": "$60",
                    "en": "$60",
                    "zh": "$60"
                },
                "specs": {
                    "jp": "既刊イラスト本",
                    "en": "Catalog artbook",
                    "zh": null
                },
                "desc": {
                    "jp": "既刊 Overlay Magic GALA。",
                    "en": "Overlay Magic GALA catalog book.",
                    "zh": "既刊 Overlay Magic GALA。\n全彩 / 32P"
                },
                "gallery": [
                    "./blog/20260719/products/book-om-gala/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/book-om-gala/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "tapestry-bmg2026": {
                "id": "tapestry-bmg2026",
                "category": "goods",
                "isNew": true,
                "title": {
                    "jp": "新作タペストリー ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Tapestry - Dark Magician Girl (ver. 2026)",
                    "zh": "新作掛畫 黑魔導女孩 (ver. 2026)"
                },
                "price": {
                    "jp": "¥3,000",
                    "en": "¥3,000",
                    "zh": "$180"
                },
                "specs": {
                    "jp": "マイクロダブルスウェード／サイズ：B2",
                    "en": "Micro double suede / Size: B2",
                    "zh": "雙面絨／尺寸：B2"
                },
                "desc": {
                    "jp": "新作タペストリー。ブラック・マジシャン・ガール（ver. 2026）。<br>マイクロダブルスウェード素材。サイズ：B2。",
                    "en": "New tapestry featuring Dark Magician Girl (ver. 2026).<br>Micro double suede. Size B2.",
                    "zh": "新作掛畫。黑魔導女孩 (ver. 2026)。<br>雙面絨材質。B2 尺寸。"
                },
                "gallery": [
                    "./blog/20260719/products/tapestry/tapestry-bmg2026.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/tapestry/tapestry-bmg2026.jpg",
                "cta": null
            },
            "tapestry-gagaga": {
                "id": "tapestry-gagaga",
                "category": "goods",
                "isNew": true,
                "title": {
                    "jp": "新作タペストリー ガガガガール",
                    "en": "Tapestry - Gagaga Girl",
                    "zh": "新作掛畫 我我我女孩"
                },
                "price": {
                    "jp": "¥3,000",
                    "en": "¥3,000",
                    "zh": "$180"
                },
                "specs": {
                    "jp": "マイクロダブルスウェード／サイズ：B2",
                    "en": "Micro double suede / Size: B2",
                    "zh": "雙面絨／尺寸：B2"
                },
                "desc": {
                    "jp": "新作タペストリー。ガガガガール。<br>マイクロダブルスウェード素材。サイズ：B2。",
                    "en": "New tapestry featuring Gagaga Girl.<br>Micro double suede. Size B2.",
                    "zh": "新作掛畫。我我我女孩。<br>雙面絨材質。B2 尺寸。"
                },
                "gallery": [
                    "./blog/20260719/products/tapestry/tapestry-gagaga.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/tapestry/tapestry-gagaga.jpg",
                "cta": null
            }
        },
        "afterShowcase": {
            "jp": [
                {
                    "id": "fanbox-perk",
                    "title": "FANBOX メンバー特典",
                    "body": "FANBOX で <strong>月額 1,000円以上</strong> ご支援いただいているメンバーの方は、イベント会場で加入証明（スマートフォン画面など）をご提示いただくと、下記のFANBOX限定 PRカードをプレゼントいたします。<br><br>※お一人様1枚まで／数量に限りがある場合がございます。<br>※加入プラン・表示名が確認できる状態でご提示ください。",
                    "images": [
                        {
                            "src": "./blog/20260719/extras/fanbox-pr-card.jpg",
                            "alt": "FANBOX限定 PRカード（月額1,000円以上特典）",
                            "caption": ""
                        }
                    ]
                },
                {
                    "id": "poster-janken",
                    "title": "恒例のサークルポスタージャンケン大会",
                    "body": "今回のC108イベント用サークルポスター（ブラマジガール）を、ジャンケン大会の勝者の方にプレゼントします！<br><br><strong>日時：</strong>各日 15:00頃〜（進行により前後する場合があります）<br><strong>場所：</strong>「星夢亭」ブース<br>　・1日目(土)　西 あ-69ab<br>　・2日目(日)　東 ウ-11b<br><br>ポスターを希望される方が複数いらっしゃった場合は、ジャンケンで勝者の方に無料でお渡しします。<br><br>※ブース前の案内もあわせてご確認ください。",
                    "images": [
                        {
                            "src": "./blog/20260719/extras/event-poster-janken.jpg",
                            "alt": "C108 サークルポスター（ブラマジガール／ジャンケン景品）",
                            "caption": ""
                        }
                    ]
                }
            ],
            "en": null,
            "zh": null
        }
    },
    "ff47": {
        "id": "ff47",
        "title": {
            "jp": "FF47 お品書き",
            "en": "Fancy Frontier 47 Merch",
            "zh": "FF47 販售物情報"
        },
        "meta": {
            "event": "FANCY FRONTIER 47",
            "booth": {
                "jp": "1日目（金）8/21 花博爭豔館 U-35 / U-36<br>2日目（土）8/22 EZspace圓山館 J區（営業時間 10:30-18:30）<br>3日目（日）8/23 花博爭豔館 S-27 / S-28 ありぃずこーひー（委託/受取）",
                "en": "Day 1 (Fri 8/21) Expo Hall U-35 / U-36<br>Day 2 (Sat 8/22) EZspace Yuanshan Hall Zone J (10:30-18:30)<br>Day 3 (Sun) 8/23 Expo Hall S-27 / S-28 ありぃずこーひー (consignment / pickup)",
                "zh": "第一日（五）8/21 花博爭豔館 U-35 / U-36<br>第二日（六）8/22 EZspace圓山館 J區（營業時間 10:30-18:30）<br>第三日（日）8/23 花博爭豔館 S-27 / S-28 ありぃずこーひー (寄賣/取貨)"
            },
            "dates": "2026/08/21–23"
        },
        "defaultCta": {
            "label": {
                "jp": "ストアで予約",
                "en": "Pre-order in store",
                "zh": "前往網店預約"
            },
            "url": "store.html",
            "external": false,
            "boothUrl": "https://staryume.booth.pm",
            "storeUrl": "store.html",
            "storeRegion": "TW"
        },
        "menuImages": [
            {
                "id": "page1",
                "src": "./blog/20260818/ff47pricelist1.jpg",
                "label": {
                    "jp": "新作",
                    "en": "New Releases",
                    "zh": "新作"
                },
                "langs": {
                    "jp": false,
                    "en": true,
                    "zh": true
                },
                "hotspots": [
                    {
                        "productId": "anni-15-set",
                        "coords": [
                            1.9,
                            12.4,
                            95.6,
                            42.4
                        ]
                    },
                    {
                        "productId": "sleeve-gagaga",
                        "coords": [
                            2,
                            55.8,
                            23.4,
                            20.9
                        ]
                    },
                    {
                        "productId": "sleeve-dmg-2026",
                        "coords": [
                            25.5,
                            55.8,
                            23.4,
                            20.9
                        ]
                    },
                    {
                        "productId": "mat-dmg-2026",
                        "coords": [
                            50.7,
                            55.8,
                            46.9,
                            20.9
                        ]
                    },
                    {
                        "productId": "goods-deckbox",
                        "coords": [
                            2,
                            77.8,
                            37.4,
                            20.9
                        ]
                    },
                    {
                        "productId": "tapestry-bmg2026",
                        "coords": [
                            41.4,
                            77.8,
                            34.1,
                            20.9
                        ]
                    },
                    {
                        "productId": "tapestry-gagaga",
                        "coords": [
                            75.6,
                            77.8,
                            22.1,
                            20.9
                        ]
                    }
                ]
            },
            {
                "id": "page2",
                "src": "./blog/20260818/ff47pricelist2.jpg",
                "label": {
                    "jp": "既存商品",
                    "en": "Catalog",
                    "zh": "既有商品"
                },
                "langs": {
                    "jp": false,
                    "en": true,
                    "zh": true
                },
                "hotspots": [
                    {
                        "productId": "set-makeine",
                        "coords": [
                            2,
                            12.3,
                            46.9,
                            37.5
                        ]
                    },
                    {
                        "productId": "set-yugioh-2025",
                        "coords": [
                            50.7,
                            1.3,
                            46.9,
                            48.5
                        ]
                    },
                    {
                        "productId": "goods-akkey",
                        "coords": [
                            2.1,
                            50.6,
                            46.9,
                            15.1
                        ]
                    },
                    {
                        "productId": "mat-legacy",
                        "coords": [
                            2.1,
                            66.7,
                            46.9,
                            14.1
                        ]
                    },
                    {
                        "productId": "sleeve-legacy",
                        "coords": [
                            50.7,
                            50.6,
                            46.9,
                            30.2
                        ]
                    },
                    {
                        "productId": "book-too-many-seichi",
                        "coords": [
                            2.2,
                            82.2,
                            30.8,
                            16.5
                        ]
                    },
                    {
                        "productId": "book-omc3",
                        "coords": [
                            34.7,
                            82.2,
                            30.8,
                            16.5
                        ]
                    },
                    {
                        "productId": "book-om-gala",
                        "coords": [
                            66.8,
                            82.2,
                            30.8,
                            16.5
                        ]
                    }
                ]
            }
        ],
        "productOrder": [
            "anni-15-set",
            "sleeve-gagaga",
            "sleeve-dmg-2026",
            "mat-dmg-2026",
            "goods-deckbox",
            "tapestry-bmg2026",
            "tapestry-gagaga",
            "set-makeine",
            "set-yugioh-2025",
            "goods-akkey",
            "mat-legacy",
            "sleeve-legacy",
            "book-too-many-seichi",
            "book-omc3",
            "book-om-gala"
        ],
        "products": {
            "anni-15-set": {
                "id": "anni-15-set",
                "category": "set",
                "isNew": true,
                "title": {
                    "jp": "サークル15周年記念セット",
                    "en": "Hoshiyumetei 15th Anniversary SET",
                    "zh": "星夢亭15週年紀念SET"
                },
                "price": {
                    "jp": "NT$ 900",
                    "en": "NT$ 900",
                    "zh": "NT$ 900"
                },
                "specs": {
                    "jp": "新刊＋バッグ＋ストレージボックス＋アクスタ＋オリカ＋資料設定",
                    "en": null,
                    "zh": "新刊＋手提袋＋儲物盒＋亞加力＋自製卡＋資料設定"
                },
                "desc": {
                    "jp": "サークル15周年記念セット。<br>① 新刊 - Overlay Magic Color 4（B5 20P フルカラー）<br>② 透明フィルムバッグ（30×40×10 cm）<br>③ 大型ストレージボックス（21×33×8 cm）<br>④ アクリルフィールドセンターカード<br>⑤ オリカ×2 ＋ 鑑定品風のケース×2 ＋ 化粧箱付き<br>⑥ ゲーム「ワープマキナ」資料設定 Vol.0<br>※オリカのレアリティ（UR / PSE / GMR）はランダムでの封入となります",
                    "en": "15th anniversary set.<br>① New book Overlay Magic Color 4 (B5 20P full color / foil cover)<br>② Frosted tote bag (30×40×10 cm)<br>③ Large storage box (21×33×8 cm)<br>④ Acrylic field center card<br>⑤ Custom cards ×2 + cases ×2 + gift box<br>⑥ Warp Machina setting booklet",
                    "zh": "星夢亭15週年紀念套組。<br>① 新刊 - Overlay Magic Color 4（B5 20P 全彩 / 封面燙金）<br>② 半透明磨砂手提袋（30×40×10 cm）<br>③ 大型儲物盒（21×33×8 cm）<br>④ 亞加力場地中心卡<br>⑤ 自製卡×2 + 收藏磨砂卡磚×2 + 收藏禮盒<br>⑥ 遊戲「Warp Machina」初回資料設定小冊子<br>（自製卡有不同稀有度：UR / PSE / GMR）"
                },
                "gallery": [
                    "./blog/20260719/products/anni-15-set/01.jpg",
                    "./blog/20260719/products/anni-15-set/02.jpg",
                    "./blog/20260719/products/anni-15-set/03.jpg",
                    "./blog/20260719/products/anni-15-set/04.jpg",
                    "./blog/20260719/products/anni-15-set/05.jpg",
                    "./blog/20260719/products/anni-15-set/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/anni-15-set/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "sleeve-gagaga": {
                "id": "sleeve-gagaga",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ガガガガール",
                    "en": "Sleeves - Gagaga Girl",
                    "zh": "新作卡套 我我我女孩"
                },
                "price": {
                    "jp": "NT$ 300",
                    "en": "NT$ 300",
                    "zh": "NT$ 300"
                },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Yu-Gi-Oh! size / 60 pcs / pre-order",
                    "zh": "遊戲王尺寸／60枚"
                },
                "desc": {
                    "jp": "新作カードスリーブ。ガガガガール。<br>ミニサイズ（遊戯王ミニ）／60枚入り。",
                    "en": "New card sleeves featuring Gagaga Girl.",
                    "zh": "遊戲王尺寸、每包含60個／預購"
                },
                "gallery": [
                    "./blog/20260719/products/sleeve-gagaga/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-gagaga/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "sleeve-dmg-2026": {
                "id": "sleeve-dmg-2026",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Sleeves - Dark Magician Girl (ver. 2026)",
                    "zh": "新作卡套 黑魔導女孩 (ver. 2026)"
                },
                "price": {
                    "jp": "NT$ 300",
                    "en": "NT$ 300",
                    "zh": "NT$ 300"
                },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Yu-Gi-Oh! size / 60 pcs / pre-order",
                    "zh": "遊戲王尺寸／60枚"
                },
                "desc": {
                    "jp": "新作カードスリーブ。ブラック・マジシャン・ガール（ver. 2026）。<br>ミニサイズ／60枚入り。<br>※ガガガガールとセット購入 ¥2,500（各 ¥1,500）",
                    "en": "New card sleeves featuring Dark Magician Girl (ver. 2026).",
                    "zh": "遊戲王尺寸、每包含60個／預購"
                },
                "gallery": [
                    "./blog/20260719/products/sleeve-dmg-2026/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-dmg-2026/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "mat-dmg-2026": {
                "id": "mat-dmg-2026",
                "category": "mat",
                "isNew": true,
                "title": {
                    "jp": "新作プレイマット ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Playmat - Dark Magician Girl (ver. 2026)",
                    "zh": "新作遊戲墊 黑魔導女孩 (ver. 2026)"
                },
                "price": {
                    "jp": "NT$ 600",
                    "en": "NT$ 600",
                    "zh": "NT$ 600"
                },
                "specs": {
                    "jp": "プレイマット",
                    "en": "New playmat",
                    "zh": "新作遊戲墊"
                },
                "desc": {
                    "jp": "新作プレイマット。ブラック・マジシャン・ガール（ver. 2026）。",
                    "en": "New playmat featuring Dark Magician Girl (ver. 2026).",
                    "zh": "新作遊戲墊 - 黑魔導女孩 (ver. 2026)。"
                },
                "gallery": [
                    "./blog/20260719/products/mat-dmg-2026/01.jpg",
                    "./blog/20260719/products/mat-dmg-2026/02.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/mat-dmg-2026/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "goods-deckbox": {
                "id": "goods-deckbox",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "マグネットデッキケース",
                    "en": "Leather Card Deck Box",
                    "zh": "皮質卡片收納盒"
                },
                "price": {
                    "jp": "NT$ 800",
                    "en": "NT$ 800",
                    "zh": "NT$ 800"
                },
                "specs": {
                    "jp": "マグネット式デッキケース",
                    "en": "Leather deck box",
                    "zh": "皮質卡片收納盒"
                },
                "desc": {
                    "jp": "マグネットデッキケース。ブラック・マジシャン・ガールイラスト仕様。",
                    "en": "Leather-style card deck box.",
                    "zh": "皮質卡片收納盒。"
                },
                "gallery": [
                    "./blog/20260719/products/goods-deckbox/01.jpg",
                    "./blog/20260719/products/goods-deckbox/02.jpg",
                    "./blog/20260719/products/goods-deckbox/03.jpg",
                    "./blog/20260719/products/goods-deckbox/04.jpg",
                    "./blog/20260719/products/goods-deckbox/05.jpg",
                    "./blog/20260719/products/goods-deckbox/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/goods-deckbox/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "tapestry-bmg2026": {
                "id": "tapestry-bmg2026",
                "category": "goods",
                "isNew": true,
                "title": {
                    "jp": "新作タペストリー ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Tapestry - Dark Magician Girl (ver. 2026)",
                    "zh": "新作掛軸 黑魔導女孩 (ver. 2026)"
                },
                "price": {
                    "jp": "NT$ 600",
                    "en": "NT$ 600",
                    "zh": "NT$ 600"
                },
                "specs": {
                    "jp": "日本製しろもうふ／サイズ：B2",
                    "en": "Japanese-made shiromofu / Size: B2",
                    "zh": "日本製 しろもうふ／尺寸：B2"
                },
                "desc": {
                    "jp": "新作タペストリー。ブラック・マジシャン・ガール（ver. 2026）。<br>マイクロダブルスウェード素材。サイズ：B2。",
                    "en": "New tapestry featuring Dark Magician Girl (ver. 2026).<br>Micro double suede. Size B2.",
                    "zh": "新作掛軸。黑魔導女孩 (ver. 2026)。<br>日本製 しろもうふ。B2 尺寸。"
                },
                "gallery": [
                    "./blog/20260719/products/tapestry/tapestry-bmg2026.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/tapestry/tapestry-bmg2026.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "tapestry-gagaga": {
                "id": "tapestry-gagaga",
                "category": "goods",
                "isNew": true,
                "title": {
                    "jp": "新作タペストリー ガガガガール",
                    "en": "Tapestry - Gagaga Girl",
                    "zh": "新作掛軸 我我我女孩"
                },
                "price": {
                    "jp": "NT$ 600",
                    "en": "NT$ 600",
                    "zh": "NT$ 600"
                },
                "specs": {
                    "jp": "日本製しろもうふ／サイズ：B2",
                    "en": "Japanese-made shiromofu / Size: B2",
                    "zh": "日本製 しろもうふ／尺寸：B2"
                },
                "desc": {
                    "jp": "新作タペストリー。ガガガガール。<br>マイクロダブルスウェード素材。サイズ：B2。",
                    "en": "New tapestry featuring Gagaga Girl.<br>Micro double suede. Size B2.",
                    "zh": "新作掛軸。我我我女孩。<br>日本製 しろもうふ。B2 尺寸。"
                },
                "gallery": [
                    "./blog/20260719/products/tapestry/tapestry-gagaga.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/tapestry/tapestry-gagaga.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "set-makeine": {
                "id": "set-makeine",
                "category": "set",
                "isNew": false,
                "title": {
                    "jp": "負けヒロインが多すぎる！SET",
                    "en": "Too Many Losing Heroines! SET",
                    "zh": "敗北女角太多了!SET"
                },
                "price": {
                    "jp": "NT$ 600",
                    "en": "NT$ 600",
                    "zh": "NT$ 600"
                },
                "specs": {
                    "jp": "既存セット",
                    "en": "Catalog set",
                    "zh": "既有套組"
                },
                "desc": {
                    "jp": "『負けヒロインが多すぎる！』関連セット商品。",
                    "en": "Makeine-related catalog set.",
                    "zh": "敗北女角相關既有套組商品。"
                },
                "gallery": [
                    "./blog/20260719/products/set-makeine/01.jpg",
                    "./blog/20260719/products/set-makeine/02.jpg",
                    "./blog/20260719/products/set-makeine/03.jpg",
                    "./blog/20260719/products/set-makeine/04.jpg",
                    "./blog/20260719/products/set-makeine/05.jpg",
                    "./blog/20260719/products/set-makeine/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/set-makeine/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "set-yugioh-2025": {
                "id": "set-yugioh-2025",
                "category": "set",
                "isNew": false,
                "title": {
                    "jp": "2025遊戯王 SET",
                    "en": "2025 Yu-Gi-Oh! SET",
                    "zh": "2025遊戲王 SET"
                },
                "price": {
                    "jp": "NT$ 400",
                    "en": "NT$ 400",
                    "zh": "NT$ 400"
                },
                "specs": {
                    "jp": "既存セット",
                    "en": "Catalog set",
                    "zh": "既有套組"
                },
                "desc": {
                    "jp": "2025 遊戯王関連セット商品。",
                    "en": "2025 Yu-Gi-Oh! related catalog set.",
                    "zh": "2025 遊戲王相關既有套組商品。"
                },
                "gallery": [
                    "./blog/20260719/products/set-yugioh-2025/01.jpg",
                    "./blog/20260719/products/set-yugioh-2025/02.jpg",
                    "./blog/20260719/products/set-yugioh-2025/03.jpg",
                    "./blog/20260719/products/set-yugioh-2025/04.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/set-yugioh-2025/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "goods-akkey": {
                "id": "goods-akkey",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "アクキー 天愛星 + 八奈見杏菜",
                    "en": "Acrylic Keychains - Tenaisei + Yanami",
                    "zh": "敗北女角!天愛星+八奈見亞 加力匙扣"
                },
                "price": {
                    "jp": "NT$ 200",
                    "en": "NT$ 200",
                    "zh": "NT$ 200"
                },
                "specs": {
                    "jp": "アクリルキーホルダー",
                    "en": "Acrylic keychains",
                    "zh": "亞加力匙扣"
                },
                "desc": {
                    "jp": "アクリルキーホルダー。天愛星＋八奈見杏菜。",
                    "en": "Makeine acrylic keychain set.",
                    "zh": "敗北女角太多了! \n天愛星 + 八奈見亞 亞加力匙扣。"
                },
                "gallery": [
                    "./blog/20260719/products/goods-akkey/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/goods-akkey/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "mat-legacy": {
                "id": "mat-legacy",
                "category": "mat",
                "isNew": false,
                "title": {
                    "jp": "既存プレイマット",
                    "en": "Legacy Playmat",
                    "zh": "既作遊戲墊"
                },
                "price": {
                    "jp": "NT$ 600",
                    "en": "NT$ 600",
                    "zh": "NT$ 600"
                },
                "specs": {
                    "jp": "既存プレイマット",
                    "en": "Catalog playmat",
                    "zh": "既作遊戲墊"
                },
                "desc": {
                    "jp": "既存プレイマット各種。",
                    "en": "Legacy playmat.",
                    "zh": "既作遊戲墊。"
                },
                "gallery": [
                    "./blog/20260719/products/mat-legacy/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/mat-legacy/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "sleeve-legacy": {
                "id": "sleeve-legacy",
                "category": "sleeve",
                "isNew": false,
                "title": {
                    "jp": "既存スリーブ（各種）",
                    "en": "Legacy Sleeves (Various)",
                    "zh": "既存卡套（各種）"
                },
                "price": {
                    "jp": "各 NT$ 300",
                    "en": "各 NT$ 300",
                    "zh": "各 NT$ 300"
                },
                "specs": {
                    "jp": "既存スリーブ各種",
                    "en": "6 designs / NT$ 300 each",
                    "zh": "6款可選／各 NT$ 300"
                },
                "desc": {
                    "jp": "既存キャラクタースリーブ各種。ギャラリーで柄を確認できます。",
                    "en": "Legacy character sleeves. Multiple designs — swipe the gallery to preview each design.",
                    "zh": "既存角色卡套，多款可選。"
                },
                "gallery": [
                    "./blog/20260719/products/sleeve-legacy/01.jpg",
                    "./blog/20260719/products/sleeve-legacy/02.jpg",
                    "./blog/20260719/products/sleeve-legacy/03.jpg",
                    "./blog/20260719/products/sleeve-legacy/04.jpg",
                    "./blog/20260719/products/sleeve-legacy/05.jpg",
                    "./blog/20260719/products/sleeve-legacy/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-legacy/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "book-too-many-seichi": {
                "id": "book-too-many-seichi",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 TOO MANY SEICHI!",
                    "en": "TOO MANY SEICHI!",
                    "zh": "既刊 TOO MANY SEICHI!"
                },
                "price": {
                    "jp": "NT$ 200",
                    "en": "NT$ 200",
                    "zh": "NT$ 200"
                },
                "specs": {
                    "jp": "既刊イラスト本",
                    "en": "Catalog artbook",
                    "zh": "既刊插圖本"
                },
                "desc": {
                    "jp": "既刊『TOO MANY SEICHI!』フルカラーイラスト本。",
                    "en": "Catalog full-color artbook TOO MANY SEICHI!",
                    "zh": "既刊 TOO MANY SEICHI! 插圖本\n20P / 全彩"
                },
                "gallery": [
                    "./blog/20260719/products/book-too-many-seichi/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/book-too-many-seichi/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "book-omc3": {
                "id": "book-omc3",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 Overlay Magic Color 3",
                    "en": "Overlay Magic Color 3",
                    "zh": "既刊 Overlay Magic Color 3"
                },
                "price": {
                    "jp": "NT$ 150",
                    "en": "NT$ 150",
                    "zh": "NT$ 150"
                },
                "specs": {
                    "jp": "既刊イラスト本",
                    "en": "Catalog artbook",
                    "zh": "既刊插圖本"
                },
                "desc": {
                    "jp": "既刊 Overlay Magic Color 3。",
                    "en": "Overlay Magic Color 3 catalog book.",
                    "zh": "既刊 Overlay Magic Color 3。\n全彩 / 16P"
                },
                "gallery": [
                    "./blog/20260719/products/book-omc3/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/book-omc3/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            },
            "book-om-gala": {
                "id": "book-om-gala",
                "category": "book",
                "isNew": false,
                "title": {
                    "jp": "既刊 Overlay Magic GALA",
                    "en": "Overlay Magic GALA",
                    "zh": "既刊 Overlay Magic GALA"
                },
                "price": {
                    "jp": "NT$ 150",
                    "en": "NT$ 150",
                    "zh": "NT$ 150"
                },
                "specs": {
                    "jp": "既刊イラスト本",
                    "en": "Catalog artbook",
                    "zh": "既刊插圖本"
                },
                "desc": {
                    "jp": "既刊 Overlay Magic GALA。",
                    "en": "Overlay Magic GALA catalog book.",
                    "zh": "既刊 Overlay Magic GALA。\n全彩 / 32P"
                },
                "gallery": [
                    "./blog/20260719/products/book-om-gala/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/book-om-gala/01.jpg",
                "cta": {
                    "enabled": true,
                    "urlOverride": "store.html?region=TW",
                    "label": null
                }
            }
        },
        "afterShowcase": {
            "zh": [
                {
                    "id": "ezspace-day2",
                    "title": "第二日場外攤位位置 EZspace 圓山館 怎麼走",
                    "body": "第二日（六）8/22 星夢亭不在花博會場內，改於場外 EZspace圓山館 J區 出展。<br><br>營業時間：從上午 10:30 到晚上 18:30<br><br><span style='font-weight:400'>請由捷運圓山站 1號出口 步行前往（路線見下圖）。</span>",
                    "images": [
                        {
                            "src": "./blog/20260818/ezspace-yuanshan-map.png",
                            "alt": "圓山捷運站1號出口步行至 EZspace圓山館",
                            "caption": "",
                            "wide": true
                        }
                    ]
                },
                {
                    "id": "poster-ezspace",
                    "title": "特別活動1 - FF47宣傳大海報猜拳領取｜第二天 EZspace",
                    "body": "歡迎到場外 EZspace圓山館 J區 星夢亭攤位進行猜拳活動，取得這次的活動海報!<br><br>日時：第二日（六）8/22<br>場所：EZspace圓山館 J區「星夢亭」攤位<br>猜拳開始時間: 17:30<br><br>假如有多於一人想要海報，將會於現場以猜拳的方式決定由勝者免費取得海報。",
                    "images": [
                        {
                            "src": "./blog/20260818/event-poster-ezspace.jpg?v=20260821c",
                            "alt": "FF47 活動海報（ブラマジガール）",
                            "caption": "",
                            "wide": true
                        }
                    ]
                },
                {
                    "id": "shikishi-ezspace",
                    "title": "特別活動2 - 色紙競標｜第三日 S27 / S28",
                    "body": "歡迎參加色紙競標！<br><br><strong>日時：</strong>第三日（日）8/23<br><strong>場所：</strong>花博爭豔館 S-27 / S-28 ありぃずこーひー<br><strong>競標開始價格:</strong> NT1000 ， 往後每一口價以 NT100 為單位<br><strong>色紙領取時間:</strong> 8/23（日）15:00<br><br>若中標者無法進入 FF 會場，可安排於花博入口交接色紙。<br><br>截標前 30 秒內如有新出價，截標時間自動延長 1 分鐘。<br><br>競標頁面： [前往色紙競標](./auction.html)<br><br>色紙將於特設的競標頁面決定最高競標金額得主。",
                    "images": [
                        {
                            "src": "./blog/20260818/shikishi-ff47.jpg?v=20260822",
                            "alt": "FF47 色紙競標（ブラマジガール）",
                            "caption": "",
                            "wide": true
                        }
                    ]
                }
            ],
            "en": [
                {
                    "id": "ezspace-day2",
                    "title": "Day 2 off-venue booth location — how to reach EZspace",
                    "body": "On Day 2 (Sat 8/22) we are not inside the FF47 expo hall. We will exhibit at off-venue EZspace Yuanshan Hall, Zone J.<br><br>Hours: 10:30–18:30<br><br><span style='font-weight:400'>Walk from MRT Yuanshan Station Exit 1 (map below).</span>",
                    "images": [
                        {
                            "src": "./blog/20260818/ezspace-yuanshan-map.png",
                            "alt": "Walking map from MRT Yuanshan Exit 1 to EZspace Yuanshan Hall",
                            "caption": "",
                            "wide": true
                        }
                    ]
                },
                {
                    "id": "poster-ezspace",
                    "title": "Special event 1 — FF47 promo poster janken giveaway | Day 2 EZspace",
                    "body": "Come to the STARYUME booth at EZspace Yuanshan Hall, Zone J for the janken event to get this event poster!<br><br>When: Day 2 (Sat) 8/22<br>Where: EZspace Yuanshan Hall Zone J · STARYUME booth<br>Janken start: 17:30<br><br>If more than one person wants the poster, we will decide on-site by janken (rock-paper-scissors); the winner gets it for free.",
                    "images": [
                        {
                            "src": "./blog/20260818/event-poster-ezspace.jpg?v=20260821c",
                            "alt": "FF47 event poster (Dark Magician Girl)",
                            "caption": "",
                            "wide": true
                        }
                    ]
                },
                {
                    "id": "shikishi-ezspace",
                    "title": "Special event 2 — shikishi auction | Day 3 S27 / S28",
                    "body": "Join the shikishi (signed art board) auction.<br><br><strong>When:</strong> Day 3 (Sun) 8/23<br><strong>Where:</strong> Expo Hall S-27 / S-28 ありぃずこーひー<br><strong>Starting bid:</strong> NT1000, each raise NT100<br><strong>Shikishi pickup:</strong> Sun 8/23 15:00<br><br>If the winner cannot enter the FF venue, handover can be arranged at the Huabo (Expo) entrance.<br><br>If a new bid arrives in the final 30 seconds, the close time is extended by 1 minute.<br><br>Auction page: [Bid on the shikishi](./auction.html)<br><br>The winner is the highest bidder on the dedicated auction page.",
                    "images": [
                        {
                            "src": "./blog/20260818/shikishi-ff47.jpg?v=20260822",
                            "alt": "FF47 shikishi auction (Dark Magician Girl)",
                            "caption": "",
                            "wide": true
                        }
                    ]
                }
            ],
            "jp": null
        }
    },
    "pr11": {
        "id": "pr11",
        "title": {
            "jp": "Palette Ring 11 お品書き",
            "en": "Palette Ring 11 Merch",
            "zh": "Palette Ring 11 販售物情報"
        },
        "meta": {
            "event": "PALETTE RING 11",
            "booth": {
                "jp": "9/19–9/20 A-11 「星夢亭」　啓徳ツインズ 1期 TT SITE",
                "en": "9/19–9/20 Booth A-11 「星夢亭」, The Twins Phase 1 TT SITE, Kai Tak",
                "zh": "9/19–9/20 A-11 「星夢亭」　啟德雙子匯 1 期 TT SITE"
            },
            "dates": "2026/09/19–20"
        },
        "defaultCta": {
            "label": {
                "jp": "BOOTHで購入",
                "en": "Buy on BOOTH",
                "zh": "前往網店預購"
            },
            "url": "https://staryume.booth.pm",
            "external": true,
            "boothUrl": "https://staryume.booth.pm",
            "storeUrl": "store.html",
            "storeRegion": "HK"
        },
        "menuImages": [
            {
                "id": "page1",
                "src": "./blog/20260918/pr11pricelist.jpg",
                "label": {
                    "jp": "新作",
                    "en": "New Releases",
                    "zh": "新作"
                },
                "langs": {
                    "jp": false,
                    "en": true,
                    "zh": true
                },
                "hotspots": [
                    {
                        "productId": "anni-15-set",
                        "coords": [1.9, 12.6, 95.6, 42.1]
                    },
                    {
                        "productId": "sleeve-gagaga",
                        "coords": [1.9, 55.8, 23.5, 20.9]
                    },
                    {
                        "productId": "sleeve-dmg-2026",
                        "coords": [25.4, 55.8, 23.5, 20.9]
                    },
                    {
                        "productId": "mat-dmg-2026",
                        "coords": [50.7, 55.8, 46.9, 20.9]
                    },
                    {
                        "productId": "goods-deckbox",
                        "coords": [1.9, 77.8, 47, 20.9]
                    },
                    {
                        "productId": "goods-cardbox",
                        "coords": [50.7, 77.8, 46.9, 20.9]
                    }
                ]
            }
        ],
        "productOrder": [
            "anni-15-set",
            "sleeve-gagaga",
            "sleeve-dmg-2026",
            "mat-dmg-2026",
            "goods-deckbox",
            "goods-cardbox"
        ],
        "products": {
            "anni-15-set": {
                "id": "anni-15-set",
                "category": "set",
                "isNew": true,
                "title": {
                    "jp": "サークル15周年記念セット",
                    "en": "Hoshiyumetei 15th Anniversary SET",
                    "zh": "星夢亭15週年紀念SET"
                },
                "price": {
                    "jp": "$240",
                    "en": "$240",
                    "zh": "$240"
                },
                "specs": {
                    "jp": "新刊＋バッグ＋ストレージボックス＋アクスタ＋オリカ＋資料設定",
                    "en": null,
                    "zh": null
                },
                "desc": {
                    "jp": "サークル15周年記念セット。<br>① 新刊 - Overlay Magic Color 4（B5 20P フルカラー）<br>② 透明フィルムバッグ（30×40×10 cm）<br>③ 大型ストレージボックス（21×33×8 cm）<br>④ アクリルフィールドセンターカード<br>⑤ オリカ×2 ＋ 鑑定品風のケース×2 ＋ 化粧箱付き<br>⑥ ゲーム「ワープマキナ」資料設定 Vol.0<br>※オリカのレアリティ（UR / PSE / GMR）はランダムでの封入となります",
                    "en": "15th anniversary set.<br>① New book Overlay Magic Color 4 (B5 20P full color / foil cover)<br>② Frosted tote bag (30×40×10 cm)<br>③ Large storage box (21×33×8 cm)<br>④ Acrylic field center card<br>⑤ Custom cards ×2 + cases ×2 + gift box<br>⑥ Warp Machina setting booklet",
                    "zh": "星夢亭15週年紀念套組。<br>① 新刊 - Overlay Magic Color 4（B5 20P 全彩 / 封面燙金）<br>② 半透明磨砂手提袋（30×40×10 cm）<br>③ 大型儲物盒（21×33×8 cm）<br>④ 亞加力場地中心卡<br>⑤ 自製卡×2 + 收藏磨砂卡磚×2 + 收藏禮盒<br>⑥ 遊戲「Warp Machina」初回資料設定小冊子<br>（自製卡有不同稀有度：UR / PSE / GMR）"
                },
                "gallery": [
                    "./blog/20260719/products/anni-15-set/01.jpg",
                    "./blog/20260719/products/anni-15-set/02.jpg",
                    "./blog/20260719/products/anni-15-set/03.jpg",
                    "./blog/20260719/products/anni-15-set/04.jpg",
                    "./blog/20260719/products/anni-15-set/05.jpg",
                    "./blog/20260719/products/anni-15-set/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/anni-15-set/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "sleeve-gagaga": {
                "id": "sleeve-gagaga",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ガガガガール",
                    "en": "Sleeves - Gagaga Girl",
                    "zh": "新作卡套 我我我女孩"
                },
                "price": {
                    "jp": "$80",
                    "en": "$80",
                    "zh": "$80"
                },
                "specs": {
                    "jp": "遊戯王サイズ／60枚入り",
                    "en": "Yu-Gi-Oh! size / 60 pcs",
                    "zh": "遊戲王尺寸、每包含60個"
                },
                "desc": {
                    "jp": "新作カードスリーブ。ガガガガール。<br>遊戯王サイズ／60枚入り。",
                    "en": "New card sleeves featuring Gagaga Girl.",
                    "zh": "遊戲王尺寸、每包含60個"
                },
                "gallery": [
                    "./blog/20260719/products/sleeve-gagaga/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-gagaga/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "sleeve-dmg-2026": {
                "id": "sleeve-dmg-2026",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Sleeves - Dark Magician Girl (ver. 2026)",
                    "zh": "新作卡套 黑魔導女孩 (ver. 2026)"
                },
                "price": {
                    "jp": "$80",
                    "en": "$80",
                    "zh": "$80"
                },
                "specs": {
                    "jp": "遊戯王サイズ／60枚入り",
                    "en": "Yu-Gi-Oh! size / 60 pcs",
                    "zh": "遊戲王尺寸、每包含60個"
                },
                "desc": {
                    "jp": "新作カードスリーブ。ブラック・マジシャン・ガール（ver. 2026）。<br>遊戯王サイズ／60枚入り。",
                    "en": "New card sleeves featuring Dark Magician Girl (ver. 2026).",
                    "zh": "遊戲王尺寸、每包含60個"
                },
                "gallery": [
                    "./blog/20260719/products/sleeve-dmg-2026/01.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-dmg-2026/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "mat-dmg-2026": {
                "id": "mat-dmg-2026",
                "category": "mat",
                "isNew": true,
                "title": {
                    "jp": "新作プレイマット ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Playmat - Dark Magician Girl (ver. 2026)",
                    "zh": "新作遊戲墊 黑魔導女孩 (ver. 2026)"
                },
                "price": {
                    "jp": "$180",
                    "en": "$180",
                    "zh": "$180"
                },
                "specs": {
                    "jp": "プレイマット",
                    "en": "New playmat",
                    "zh": null
                },
                "desc": {
                    "jp": "新作プレイマット。ブラック・マジシャン・ガール（ver. 2026）。",
                    "en": "New playmat featuring Dark Magician Girl (ver. 2026).",
                    "zh": "新作遊戲墊 - 黑魔導女孩 (ver. 2026)。"
                },
                "gallery": [
                    "./blog/20260719/products/mat-dmg-2026/01.jpg",
                    "./blog/20260719/products/mat-dmg-2026/02.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/mat-dmg-2026/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "goods-deckbox": {
                "id": "goods-deckbox",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "マグネットデッキケース",
                    "en": "Leather Card Deck Box",
                    "zh": "皮質卡片收納盒"
                },
                "price": {
                    "jp": "$220",
                    "en": "$220",
                    "zh": "$220"
                },
                "specs": {
                    "jp": "マグネット式デッキケース",
                    "en": "Leather deck box",
                    "zh": "皮質卡片收納盒"
                },
                "desc": {
                    "jp": "マグネットデッキケース。ブラック・マジシャン・ガールイラスト仕様。",
                    "en": "Leather-style card deck box.",
                    "zh": "皮質卡片收納盒。"
                },
                "gallery": [
                    "./blog/20260719/products/goods-deckbox/01.jpg",
                    "./blog/20260719/products/goods-deckbox/02.jpg",
                    "./blog/20260719/products/goods-deckbox/03.jpg",
                    "./blog/20260719/products/goods-deckbox/04.jpg",
                    "./blog/20260719/products/goods-deckbox/05.jpg",
                    "./blog/20260719/products/goods-deckbox/06.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/goods-deckbox/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            },
            "goods-cardbox": {
                "id": "goods-cardbox",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "収納箱 Dream Card Box 2025",
                    "en": "Dream Card Box 2025",
                    "zh": "既作收納盒 Dream Card Box 2025"
                },
                "price": {
                    "jp": "$50",
                    "en": "$50",
                    "zh": "$50"
                },
                "specs": {
                    "jp": "カード収納ボックス",
                    "en": "Card storage box",
                    "zh": null
                },
                "desc": {
                    "jp": "収納箱 Dream Card Box 2025。",
                    "en": "Dream Card Box 2025 storage box.",
                    "zh": "Dream Card Box 2025 收納盒"
                },
                "gallery": [
                    "./blog/20260719/products/goods-cardbox/01.jpg",
                    "./blog/20260719/products/goods-cardbox/02.jpg",
                    "./blog/20260719/products/goods-cardbox/03.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20260719/products/goods-cardbox/01.jpg",
                "cta": {
                    "enabled": false,
                    "urlOverride": null,
                    "label": null
                }
            }
        },
        "afterShowcase": {
            "zh": [
                {
                    "id": "free-paper",
                    "title": "特別活動 - 任意消費贈送活動限定無料 Free Paper",
                    "body": "於 Palette Ring 11 星夢亭攤位，任意消費即可獲贈這次的活動限定無料 Free Paper 一張！<br><br>每筆消費贈送 1 張。數量有限，送完即止。",
                    "images": [
                        {
                            "src": "./blog/20260918/pr11-free-paper.jpg",
                            "alt": "Palette Ring 11 活動限定無料 Free Paper",
                            "caption": "",
                            "wide": true
                        }
                    ]
                }
            ],
            "en": [
                {
                    "id": "free-paper",
                    "title": "Special — event-limited Free Paper with any purchase",
                    "body": "At the Palette Ring 11 STARYUME booth, any purchase includes one event-limited Free Paper!<br><br>One Free Paper per purchase. Limited quantity; while supplies last.",
                    "images": [
                        {
                            "src": "./blog/20260918/pr11-free-paper.jpg",
                            "alt": "Palette Ring 11 event-limited Free Paper",
                            "caption": "",
                            "wide": true
                        }
                    ]
                }
            ],
            "jp": null
        }
    },
    "c109": {
        "id": "c109",
        "title": {
            "jp": "C109 お品書き",
            "en": "Comic Market 109 Merch",
            "zh": "C109 販售物情報"
        },
        "meta": {
            "event": "COMIC MARKET 109",
            "booth": {
                "jp": "2日目(水) 東 ア-51ab ／ 3日目(木) 東 ク-45ab",
                "en": "Day 2 (Wed) East ア-51ab / Day 3 (Thu) East ク-45ab",
                "zh": "第2日（三）東 ア-51ab ／ 第3日（四）東 ク-45ab"
            },
            "dates": "2026/12"
        },
        "defaultCta": {
            "label": {
                "jp": "BOOTHで購入",
                "en": "Buy on BOOTH",
                "zh": "前往 BOOTH 購買"
            },
            "url": "https://staryume.booth.pm",
            "external": true,
            "boothUrl": "https://staryume.booth.pm",
            "storeUrl": "store.html",
            "storeRegion": "TW"
        },
        "menuImages": [
            {
                "id": "page1",
                "src": "./blog/20261229/c109pricelist.jpg?v=20261229d",
                "label": {
                    "jp": "お品書き",
                    "en": "Menu",
                    "zh": "價目表"
                },
                "hotspots": [
                    { "productId": "c109-set", "coords": [2.0, 12.6, 95.5, 42.1] },
                    { "productId": "sleeve-harpie", "coords": [2.7, 55.9, 20.0, 20.9] },
                    { "productId": "sleeve-raye-moon", "coords": [22.7, 55.9, 20.0, 20.9] },
                    { "productId": "sleeve-senet", "coords": [42.7, 55.9, 20.0, 20.9] },
                    { "productId": "box-storage-single", "coords": [63.1, 55.9, 34.5, 20.9] },
                    { "productId": "sleeve-gagaga", "coords": [2.0, 77.8, 23.5, 20.9] },
                    { "productId": "sleeve-dmg-2026", "coords": [25.5, 77.8, 23.4, 20.9] },
                    { "productId": "deckcase-bmg", "coords": [50.7, 77.8, 23.5, 20.9] },
                    { "productId": "deckcase-harpie", "coords": [74.2, 77.8, 23.5, 20.9] }
                ]
            }
        ],
        "productOrder": [
            "c109-set",
            "sleeve-harpie",
            "sleeve-raye-moon",
            "sleeve-senet",
            "box-storage-single",
            "sleeve-gagaga",
            "sleeve-dmg-2026",
            "deckcase-bmg",
            "deckcase-harpie"
        ],
        "products": {
            "c109-set": {
                "id": "c109-set",
                "category": "set",
                "isNew": true,
                "title": {
                    "jp": "C109 セット",
                    "en": "C109 Set",
                    "zh": "C109 套組"
                },
                "price": { "jp": "¥2,500", "en": "¥2,500", "zh": "¥2,500" },
                "specs": {
                    "jp": "新刊＋バッグ＋DREAM BOX＋キーホルダー＋オリカ＋α体験版",
                    "en": "Book, bag, DREAM BOX, keyholder, original cards, alpha trial",
                    "zh": "新刊＋提袋＋DREAM BOX＋鑰匙扣＋自製卡＋α體驗版"
                },
                "desc": {
                    "jp": "C109セット。<br>① 新刊 - Overlay Magic Color 5（プレビュー版）（フルカラー B5 折本）<br>② 透明フィルムバッグ（30×40×10 cm）<br>③ ストレージボックス DREAM BOX 2027<br>④ アクリルキーホルダー（台座付属）<br>⑤ オマケオリカ×2（カード台紙付属）<br>⑥ オリジナルカードゲーム「ワープ・マキナ」α体験版<br>※オリカのレアリティ（UR / PSE / GMR）はランダムでの封入となります<br>※アクリルキーホルダー本体と台座は、両面に保護シールが貼られています。お客様ご自身ではがしてください。<br>※新刊の完成版は来月仕上がります。このセットに入っているのはプレビュー版のみです。",
                    "en": "C109 set.<br>① New book — Overlay Magic Color 5 (preview edition), full color, B5, saddle-stitched<br>② Clear film bag (30×40×10 cm)<br>③ Storage box DREAM BOX 2027<br>④ Acrylic keyholder (stand included)<br>⑤ Bonus original cards ×2 (card mount included)<br>⑥ Original card game “Warp Machina” alpha trial<br>Original-card rarity (UR / PSE / GMR) is packed at random.<br>※ The acrylic keyholder and its base have protective seals on both surfaces. Please peel them off yourself.<br>※ The finished edition of the new book will be completed next month. This set includes the preview edition only.",
                    "zh": "C109 套組。<br>① 新刊 - Overlay Magic Color 5（預覽版）（全彩 B5 折本）<br>② 透明膠膜提袋（30×40×10 cm）<br>③ 收納盒 DREAM BOX 2027<br>④ 亞克力鑰匙扣（附底座）<br>⑤ 特典自製卡×2（附卡片台紙）<br>⑥ 原創卡牌遊戲「Warp Machina」α 體驗版<br>※自製卡稀有度（UR / PSE / GMR）為隨機封入<br>※亞克力鑰匙扣本體與底座的兩面均貼有保護膜，請自行撕除。<br>※新刊的完成版將於下個月完成。此套組僅收錄預覽版。"
                },
                "gallery": [
                    "./blog/20261229/products/c109-set/01.jpg?v=20261229d",
                    "./blog/20261229/products/c109-set/02.jpg",
                    "./blog/20261229/products/c109-set/03.jpg",
                    "./blog/20261229/products/c109-set/04.jpg",
                    "./blog/20261229/products/c109-set/05.jpg",
                    "./blog/20261229/products/c109-set/06.jpg",
                    "./blog/20261229/products/c109-set/07.jpg",
                    "./blog/20261229/products/c109-set/08.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20261229/products/c109-set/01.jpg?v=20261229d",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            },
            "sleeve-harpie": {
                "id": "sleeve-harpie",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ハーピー・レディ",
                    "en": "Sleeves — Harpie Lady",
                    "zh": "新作卡套 鷹身女郎"
                },
                "price": { "jp": "¥1,400", "en": "¥1,400", "zh": "¥1,400" },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Mini size / 60 pcs",
                    "zh": "迷你尺寸／60入"
                },
                "desc": {
                    "jp": "新作カードスリーブ。ハーピー・レディ。<br>ミニサイズ／60枚入り。",
                    "en": "New card sleeves featuring Harpie Lady.<br>Mini size, 60 pieces.",
                    "zh": "新作卡套。鷹身女郎。<br>迷你尺寸，每包 60 入。"
                },
                "gallery": ["./blog/20261229/products/sleeve-harpie/01.jpg"],
                "pages": [],
                "thumb": "./blog/20261229/products/sleeve-harpie/01.jpg",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            },
            "sleeve-raye-moon": {
                "id": "sleeve-raye-moon",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ レイズ・ムーン",
                    "en": "Sleeves — Raye Moon",
                    "zh": "新作卡套 雷茲・月"
                },
                "price": { "jp": "¥1,400", "en": "¥1,400", "zh": "¥1,400" },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Mini size / 60 pcs",
                    "zh": "迷你尺寸／60入"
                },
                "desc": {
                    "jp": "新作カードスリーブ。レイズ・ムーン。<br>ミニサイズ／60枚入り。",
                    "en": "New card sleeves featuring Raye Moon.<br>Mini size, 60 pieces.",
                    "zh": "新作卡套。雷茲・月。<br>迷你尺寸，每包 60 入。"
                },
                "gallery": ["./blog/20261229/products/sleeve-raye-moon/01.jpg"],
                "pages": [],
                "thumb": "./blog/20261229/products/sleeve-raye-moon/01.jpg",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            },
            "sleeve-senet": {
                "id": "sleeve-senet",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ セネト",
                    "en": "Sleeves — Senet",
                    "zh": "新作卡套 塞內特"
                },
                "price": { "jp": "¥1,400", "en": "¥1,400", "zh": "¥1,400" },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Mini size / 60 pcs",
                    "zh": "迷你尺寸／60入"
                },
                "desc": {
                    "jp": "新作カードスリーブ。セネト。<br>ミニサイズ／60枚入り。",
                    "en": "New card sleeves featuring Senet.<br>Mini size, 60 pieces.",
                    "zh": "新作卡套。塞內特。<br>迷你尺寸，每包 60 入。"
                },
                "gallery": ["./blog/20261229/products/sleeve-senet/01.jpg"],
                "pages": [],
                "thumb": "./blog/20261229/products/sleeve-senet/01.jpg",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            },
            "box-storage-single": {
                "id": "box-storage-single",
                "category": "goods",
                "isNew": true,
                "title": {
                    "jp": "大型ストレージボックス（単品）",
                    "en": "Large Storage Box (single)",
                    "zh": "大型收納盒（單售）"
                },
                "price": { "jp": "¥1,500", "en": "¥1,500", "zh": "¥1,500" },
                "specs": {
                    "jp": "21×33×8 cm",
                    "en": "21×33×8 cm",
                    "zh": "21×33×8 cm"
                },
                "desc": {
                    "jp": "大型ストレージボックスの単品販売。<br>サイズ：21×33×8 cm。<br>セット内の DREAM BOX 2027 とは別売りです。",
                    "en": "Large storage box sold on its own.<br>Size: 21×33×8 cm.<br>Sold separately from the DREAM BOX 2027 inside the C109 set.",
                    "zh": "大型收納盒單售。<br>尺寸：21×33×8 cm。<br>與套組內的 DREAM BOX 2027 分開販售。"
                },
                "gallery": [
                    "./blog/20261229/products/box-storage-single/box-big0.jpg",
                    "./blog/20261229/products/box-storage-single/box-big1.jpg",
                    "./blog/20261229/products/box-storage-single/box-big2.jpg",
                    "./blog/20261229/products/box-storage-single/box-big3.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20261229/products/box-storage-single/box-big0.jpg",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            },
            "sleeve-gagaga": {
                "id": "sleeve-gagaga",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ガガガガール",
                    "en": "Sleeves — Gagaga Girl",
                    "zh": "新作卡套 我我我女孩"
                },
                "price": { "jp": "¥1,400", "en": "¥1,400", "zh": "¥1,400" },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Mini size / 60 pcs",
                    "zh": "迷你尺寸／60入"
                },
                "desc": {
                    "jp": "新作カードスリーブ。ガガガガール。<br>ミニサイズ／60枚入り。",
                    "en": "New card sleeves featuring Gagaga Girl.<br>Mini size, 60 pieces.",
                    "zh": "新作卡套。我我我女孩。<br>迷你尺寸，每包 60 入。"
                },
                "gallery": ["./blog/20260719/products/sleeve-gagaga/01.jpg"],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-gagaga/01.jpg",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            },
            "sleeve-dmg-2026": {
                "id": "sleeve-dmg-2026",
                "category": "sleeve",
                "isNew": true,
                "title": {
                    "jp": "新作スリーブ ブラック・マジシャン・ガール（ver. 2026）",
                    "en": "Sleeves — Dark Magician Girl (ver. 2026)",
                    "zh": "新作卡套 黑魔導女孩（ver. 2026）"
                },
                "price": { "jp": "¥1,400", "en": "¥1,400", "zh": "¥1,400" },
                "specs": {
                    "jp": "ミニサイズ／60枚入り",
                    "en": "Mini size / 60 pcs",
                    "zh": "迷你尺寸／60入"
                },
                "desc": {
                    "jp": "新作カードスリーブ。ブラック・マジシャン・ガール（ver. 2026）。<br>ミニサイズ／60枚入り。",
                    "en": "New card sleeves featuring Dark Magician Girl (ver. 2026).<br>Mini size, 60 pieces.",
                    "zh": "新作卡套。黑魔導女孩（ver. 2026）。<br>迷你尺寸，每包 60 入。"
                },
                "gallery": ["./blog/20260719/products/sleeve-dmg-2026/01.jpg"],
                "pages": [],
                "thumb": "./blog/20260719/products/sleeve-dmg-2026/01.jpg",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            },
            "deckcase-bmg": {
                "id": "deckcase-bmg",
                "category": "goods",
                "isNew": false,
                "title": {
                    "jp": "マグネットデッキケース ブラック・マジシャン・ガール（再販）",
                    "en": "Magnet Deck Case — Dark Magician Girl (reprint)",
                    "zh": "磁吸牌盒 黑魔導女孩（再版）"
                },
                "price": { "jp": "¥4,000", "en": "¥4,000", "zh": "¥4,000" },
                "specs": {
                    "jp": "マグネット式デッキケース／再販",
                    "en": "Magnetic deck case / reprint",
                    "zh": "磁吸牌盒／再版"
                },
                "desc": {
                    "jp": "マグネットデッキケース。ブラック・マジシャン・ガール（再販）。",
                    "en": "Magnetic deck case featuring Dark Magician Girl. Reprint.",
                    "zh": "磁吸牌盒。黑魔導女孩（再版）。"
                },
                "gallery": [
                    "./blog/20261229/products/deckcase-bmg/deckcase-bmg0.jpg",
                    "./blog/20261229/products/deckcase-bmg/deckcase-bmg1.jpg",
                    "./blog/20261229/products/deckcase-bmg/deckcase-bmg2.jpg",
                    "./blog/20261229/products/deckcase-bmg/deckcase-bmg3.jpg",
                    "./blog/20261229/products/deckcase-bmg/deckcase-bmg4.jpg",
                    "./blog/20261229/products/deckcase-bmg/deckcase-bmg5.jpg"
                ],
                "pages": [],
                "thumb": "./blog/20261229/products/deckcase-bmg/deckcase-bmg0.jpg",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            },
            "deckcase-harpie": {
                "id": "deckcase-harpie",
                "category": "goods",
                "isNew": true,
                "title": {
                    "jp": "マグネットデッキケース ハーピー・レディ（新作）",
                    "en": "Magnet Deck Case — Harpie Lady (new)",
                    "zh": "磁吸牌盒 鷹身女郎（新作）"
                },
                "price": { "jp": "¥4,000", "en": "¥4,000", "zh": "¥4,000" },
                "specs": {
                    "jp": "マグネット式デッキケース／新作",
                    "en": "Magnetic deck case / new",
                    "zh": "磁吸牌盒／新作"
                },
                "desc": {
                    "jp": "新作マグネットデッキケース。ハーピー・レディ。",
                    "en": "New magnetic deck case featuring Harpie Lady.",
                    "zh": "新作磁吸牌盒。鷹身女郎。"
                },
                "gallery": ["./blog/20261229/products/deckcase-harpie/01.jpg"],
                "pages": [],
                "thumb": "./blog/20261229/products/deckcase-harpie/01.jpg",
                "cta": { "enabled": false, "urlOverride": null, "label": null }
            }
        },
        "afterShowcase": {
            "jp": [
                {
                    "id": "warp-machina-demo",
                    "title": "新作デジタルカードゲーム 「ワープ・マキナ」デモ & 体験ブース",
                    "body": "C109会場では、星夢亭ブースとは別のサークルブースで『ワープ・マキナ』の試遊ができます。<br><br>セットに入っているα体験版とは別に、会場で実際にプレイできます。<br><br><strong>ブース：</strong>サークル「Studio StarDream」<br>水曜日（2日目）東地区 東７ホール Ａ48ab",
                    "images": [
                        {
                            "src": "./blog/20261229/extras/warp-machina-demo.jpg",
                            "alt": "ワープ・マキナ デモ＆体験ブース",
                            "wide": true
                        }
                    ]
                },
                {
                    "id": "poster-janken",
                    "title": "恒例のサークルポスタージャンケン大会",
                    "body": "今回のC109イベント用サークルポスター（セネト）を、ジャンケン大会の勝者の方にプレゼントします！<br><br><strong>日時：</strong>各日 15:00頃〜（進行により前後する場合があります）<br><strong>場所：</strong>「星夢亭」ブース<br>　・2日目(水)　東 ア-51ab<br>　・3日目(木)　東 ク-45ab<br><br>ポスターを希望される方が複数いらっしゃった場合は、ジャンケンで勝者の方に無料でお渡しします。<br><br>※ブース前の案内もあわせてご確認ください。",
                    "images": [
                        {
                            "src": "./blog/20261229/extras/event-poster-janken.jpg",
                            "alt": "C109 サークルポスター（セネト／ジャンケン景品）",
                            "caption": ""
                        }
                    ]
                },
                {
                    "id": "fanbox-perk",
                    "title": "FANBOX メンバー特典",
                    "body": "FANBOX で <strong>月額 1,000円以上</strong> ご支援いただいているメンバーの方は、イベント会場で加入証明（スマートフォン画面など）をご提示いただくと、下記のFANBOX限定 PRカードをプレゼントいたします。<br><br>※お一人様1枚まで／数量に限りがある場合がございます。<br>※加入プラン・表示名が確認できる状態でご提示ください。",
                    "images": [
                        {
                            "src": "./blog/20260719/extras/fanbox-pr-card.jpg",
                            "alt": "FANBOX限定 PRカード（月額1,000円以上特典）",
                            "caption": ""
                        }
                    ]
                }
            ],
            "en": [
                {
                    "id": "warp-machina-demo",
                    "title": "Warp Machina demo",
                    "body": "At Comic Market 109 you can try <strong>Warp Machina</strong> at a second circle booth, separate from the Hoshiyumetei booth.<br><br>This playable demo is in addition to the alpha trial packed in the C109 set.<br><br><strong>Booth:</strong> circle “Studio StarDream”<br>Wednesday (Day 2), East Area, East Hall 7, Ａ48ab",
                    "images": [
                        {
                            "src": "./blog/20261229/extras/warp-machina-demo.jpg",
                            "alt": "Warp Machina demo booth",
                            "wide": true
                        }
                    ]
                },
                {
                    "id": "poster-janken",
                    "title": "Circle poster rock-paper-scissors",
                    "body": "The C109 circle poster (Senet) goes to the winner of rock-paper-scissors!<br><br><strong>Time:</strong> around 15:00 each day (may shift with the schedule)<br><strong>Place:</strong> the Hoshiyumetei booth<br>・Day 2 (Wed) East ア-51ab<br>・Day 3 (Thu) East ク-45ab<br><br>If more than one person wants the poster, we play rock-paper-scissors and the winner receives it free.<br><br>Please also check the sign at the booth.",
                    "images": [
                        {
                            "src": "./blog/20261229/extras/event-poster-janken.jpg",
                            "alt": "C109 circle poster (Senet, rock-paper-scissors prize)",
                            "caption": ""
                        }
                    ]
                },
                {
                    "id": "fanbox-perk",
                    "title": "FANBOX member gift",
                    "body": "FANBOX members on a plan of <strong>¥1,000 / month or more</strong> can receive the FANBOX-only PR card below by showing proof of membership (for example, the phone screen) at the booth.<br><br>One card per person. Quantity is limited.<br>Please show a screen where the plan and display name can be confirmed.",
                    "images": [
                        {
                            "src": "./blog/20260719/extras/fanbox-pr-card.jpg",
                            "alt": "FANBOX-only PR card (¥1,000/month and above)",
                            "caption": ""
                        }
                    ]
                }
            ],
            "zh": [
                {
                    "id": "warp-machina-demo",
                    "title": "Warp Machina 試玩",
                    "body": "C109 會場中，可以在星夢亭攤位以外的另一個社團攤位試玩《Warp Machina》。<br><br>這是現場可玩的試玩，和套組內附的 α 體驗版是分開的。<br><br><strong>攤位：</strong>社團「Studio StarDream」<br>星期三（第2日）東地區 東７ホール Ａ48ab",
                    "images": [
                        {
                            "src": "./blog/20261229/extras/warp-machina-demo.jpg",
                            "alt": "Warp Machina 試玩",
                            "wide": true
                        }
                    ]
                },
                {
                    "id": "poster-janken",
                    "title": "慣例的社團海報猜拳大會",
                    "body": "這次 C109 的社團海報（塞內特）會送給猜拳的贏家！<br><br><strong>時間：</strong>各日約 15:00 開始（可能依現場進度調整）<br><strong>地點：</strong>「星夢亭」攤位<br>・第2日（三）東 ア-51ab<br>・第3日（四）東 ク-45ab<br><br>如果同時有多位想要海報，就用猜拳決定，贏家免費獲得。<br><br>也請一併看攤位前的說明。",
                    "images": [
                        {
                            "src": "./blog/20261229/extras/event-poster-janken.jpg",
                            "alt": "C109 社團海報（塞內特／猜拳獎品）",
                            "caption": ""
                        }
                    ]
                },
                {
                    "id": "fanbox-perk",
                    "title": "FANBOX 會員特典",
                    "body": "在 FANBOX 以<strong>每月 1,000 日圓以上</strong>方案支持的會員，於會場出示加入證明（例如手機畫面），即可獲贈下方的 FANBOX 限定 PR 卡。<br><br>每人限一張，數量有限。<br>請出示可以確認方案與顯示名稱的畫面。",
                    "images": [
                        {
                            "src": "./blog/20260719/extras/fanbox-pr-card.jpg",
                            "alt": "FANBOX 限定 PR 卡（每月 1,000 日圓以上特典）",
                            "caption": ""
                        }
                    ]
                }
            ]
        }
    }
};
