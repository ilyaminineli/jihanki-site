!(function () {
  const a = (a) =>
      String(a ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;"),
    e = 2800,
    t = 3305,
    i = 123.658963,
    o = {
      Akihabara: [35.70189, 139.77437, "site"],
      Aokigahara: [35.484, 138.653, "area"],
      "Arakurayama Sengen Park": [35.50051, 138.80157, "site"],
      "Banbutsu Sōzō-bō": [35.011, 135.769, "area"],
      "CRYSTA Nagahori": [34.67516, 135.50279, "site"],
      Demachiyanagi: [35.0307, 135.77333, "site"],
      "First summit near Saiko": [35.499, 138.681, "area"],
      "Fugaku Wind Cave": [35.4745, 138.663, "locality"],
      "Fuji City": [35.1611, 138.6763, "locality"],
      Gion: [35.0036, 135.7778, "locality"],
      "Fuji Five Lakes": [35.465, 138.72, "area"],
      Fujikawaguchiko: [35.501, 138.755, "locality"],
      "Fujisan Dragon Tower": [35.13632, 138.69432, "site"],
      "Fujisan Museum": [35.477, 138.804, "locality"],
      "Fujisan Sengen Shrine": [35.4726, 138.7921, "site"],
      Fujiyoshida: [35.487, 138.807, "locality"],
      "Genko-an": [35.054, 135.735, "locality"],
      Gokodai: [35.505, 138.685, "area"],
      Haneda: [35.5514, 139.7885, "site"],
      Harajuku: [35.66871, 139.70534, "locality"],
      "Hard Off Kawaguchiko Store": [35.503, 138.765, "locality"],
      "Iyashi no Sato": [35.528, 138.67, "locality"],
      "Iga City": [34.768, 136.129, "locality"],
      "Iga-Ueno": [34.77019, 136.12713, "locality"],
      "Japan Kanji Museum & Library": [35.0036, 135.7778, "site"],
      "Kadoya Shoten": [35.508, 138.722, "area"],
      Kamikuishiki: [35.445, 138.585, "area"],
      "Kamo River": [35.016, 135.772, "locality"],
      "Kanji Museum": [35.0036, 135.7778, "site"],
      "Kashima Jingū": [35.96906, 140.63136, "site"],
      Katori: [35.8978, 140.4993, "locality"],
      "Katori Jingu": [35.8886, 140.5289, "site"],
      "Katori Station": [35.89799, 140.532, "site"],
      Kawaguchiko: [35.503, 138.755, "locality"],
      "Kawaguchiko Automobile Museum": [35.456, 138.744, "locality"],
      "Kawaguchiko Motor and Aviation Museum": [35.45367, 138.74105, "site"],
      "Kawaguchiko Museum of Art": [35.51917, 138.77056, "site"],
      "Kawaguchiko Music Forest Museum": [35.52, 138.772, "site"],
      "Kawaguchiko Nostalgic Toys Museum": [35.507, 138.76, "site"],
      "Kinkaku-ji": [35.03959, 135.72951, "site"],
      "Kitaoji Shinmachi": [35.0445, 135.754, "locality"],
      Koyodai: [35.5, 138.68, "area"],
      Kyoto: [35.0116, 135.7681, "locality"],
      "Lake Kawaguchi": [35.51667, 138.75, "site"],
      "Lake Motosuko": [35.46389, 138.58556, "area"],
      "Lake Saiko": [35.49902, 138.68694, "site"],
      "Lake Shōji": [35.48967, 138.60705, "site"],
      "Lake Yamanaka": [35.42511, 138.84962, "site"],
      "McDonald’s 139 Fujiyoshida": [35.489, 138.806, "locality"],
      Mie: [34.7303, 136.5086, "prefecture"],
      Miyukihama: [35.25, 139.158, "locality"],
      Nipponbashi: [34.6605, 135.5057, "locality"],
      "Mount Ashiwada": [35.505, 138.686, "area"],
      "Mount Fuji": [35.3628, 138.7308, "site"],
      "Mt Fuji Station": [35.481, 138.795, "site"],
      "Mt. Fuji Panoramic Ropeway": [35.517, 138.775, "site"],
      Nagahama: [35.514, 138.718, "area"],
      Narusawa: [35.481, 138.69, "locality"],
      "Niikura Tunnel": [35.495, 138.805, "area"],
      "Nojima Fujiyoshida Store": [35.484, 138.809, "locality"],
      Odawara: [35.255, 139.159, "locality"],
      "Odawara Castle": [35.251, 139.1536, "site"],
      "Oishi Park": [35.531, 138.741, "site"],
      "Onsen Yurari": [35.477, 138.692, "site"],
      Osaka: [34.6937, 135.5023, "locality"],
      "Osaka Castle": [34.68737, 135.52586, "site"],
      Otsu: [35.0174, 135.8547, "locality"],
      "Otsuki–Fujiyoshida junction": [35.61, 138.94, "area"],
      "PICA Fuji Saiko": [35.495, 138.685, "site"],
      "Ryugu Cave": [35.495, 138.653, "locality"],
      Sanjo: [35.009, 135.772, "locality"],
      "Satyam 1": [35.445, 138.585, "area"],
      Shiga: [35.0174, 135.8547, "prefecture"],
      Shizuoka: [34.9756, 138.3831, "prefecture"],
      "Senbon Kitaoji": [35.048, 135.744, "locality"],
      Shinjuku: [35.69026, 139.70051, "site"],
      Shinsaibashi: [34.675, 135.5013, "locality"],
      Shibuya: [35.658514, 139.70133, "locality"],
      Shrines: [35.4726, 138.7921, "area"],
      "Sumida Ward": [35.71, 139.81, "area"],
      "Tagonoura Minato Park": [35.136265, 138.694415, "site"],
      "Tagonoura Port": [35.14084, 138.69377, "site"],
      "Takeshita-dori": [35.671, 139.7051, "site"],
      Tenjoyama: [35.518, 138.777, "locality"],
      Tokyo: [35.6812, 139.7671, "locality"],
      "Tokyo Skytree": [35.71005, 139.81071, "site"],
      "Ueno Castle (Iga-Ueno)": [34.77019, 136.12713, "site"],
      "Ueno-ebisumachi": [34.7586, 136.1311, "locality"],
      "Uno-Misaki Tunnel": [35.466, 138.602, "area"],
      Yamanashi: [35.6652, 138.571, "prefecture"],
      Shizuoka: [34.9756, 138.3831, "prefecture"],
      "Yokosawa Sabo": [35.501, 138.701, "area"],
      "Yamanaka Deguchi Inari Jinja": [35.4327861, 138.8428806, "site"],
    },
    n = new Set([
      "Yamanashi",
      "Lake Saiko",
      "Kyoto",
      "Mount Fuji",
      "Tokyo",
      "Kawaguchiko",
      "Katori",
      "Kawaguchiko Nostalgic Toys Museum",
      "Lake Kawaguchi",
      "Fujikawaguchiko",
      "Osaka",
      "Akihabara",
      "First summit near Saiko",
      "Arakurayama Sengen Park",
      "Fuji City",
      "Kashima Jingū",
      "Fuji Five Lakes",
      "Shinjuku",
      "Oishi Park",
      "Shizuoka",
      "Fujisan Dragon Tower",
      "Tagonoura Minato Park",
      "Kawaguchiko Motor and Aviation Museum",
      "Kawaguchiko Museum of Art",
      "Lake Motosuko",
      "Harajuku",
      "Takeshita-dori",
      "Shibuya",
      "Nipponbashi",
      "Katori Jingu",
      "Ueno Castle (Iga-Ueno)",
      "Koyodai",
      "Banbutsu Sōzō-bō",
      "Kinkaku-ji",
      "Japan Kanji Museum & Library",
      "Yamanaka Deguchi Inari Jinja",
    ]),
    s = (a) => {
      const n = o[a];
      if (!n) return null;
      const [s, r] = n;
      return [
        ((r - i) / (145.820743 - i)) * e,
        ((45.523885 - s) / 21.306299) * t,
      ];
    },
    r = {
      "Lake Saiko": "西湖",
      Aokigahara: "青木ヶ原樹海",
      "Fuji Five Lakes": "富士五湖",
      Kawaguchiko: "河口湖周辺",
      "Lake Yamanaka": "山中湖",
      "Lake Shōji": "精進湖",
      "Uno-Misaki Tunnel": "宇の岬トンネル",
      "Onsen Yurari": "ゆらり",
      Akihabara: "秋葉原",
      "First summit near Saiko": "西湖近くの最初の山頂",
      "Lake Kawaguchi": "河口湖",
      "Oishi Park": "大石公園",
      "Kawaguchiko Music Forest Museum": "河口湖音楽と森の美術館",
      "Arakurayama Sengen Park": "新倉山浅間公園",
      "Fujisan Sengen Shrine": "北口本宮冨士浅間神社",
      "Kawaguchiko Nostalgic Toys Museum": "懐かし玩具館",
      "Kawaguchiko Automobile Museum": "河口湖自動車博物館",
      Narusawa: "鳴沢村",
      "Kamo River": "鴨川",
      "Mount Fuji": "富士山",
      "Niikura Tunnel": "新倉河口湖トンネル",
      Yamanashi: "山梨県",
      Shizuoka: "静岡県",
      Tokyo: "東京",
      "Ryugu Cave": "竜宮洞穴",
      Koyodai: "紅葉台",
      Gokodai: "五湖台",
      Shrine: "神社",
      Shrines: "神社群",
      Haneda: "羽田",
      Shinjuku: "新宿",
      Katori: "香取",
      "Kashima Jingū": "鹿島神宮",
      "Katori Station": "香取駅",
      "Katori Jingu": "香取神宮",
      "Hard Off Kawaguchiko Store": "ハードオフ河口湖店",
      "Nojima Fujiyoshida Store": "ノジマ富士吉田店",
      "Iyashi no Sato": "西湖いやしの里根場",
      "Fujisan Museum": "富士山ミュージアム",
      Kyoto: "京都",
      "Genko-an": "源光庵",
      "Kinkaku-ji": "金閣寺",
      "Kawaguchiko Motor and Aviation Museum": "河口湖自動車博物館",
      "Kawaguchiko Museum of Art": "河口湖美術館",
      "Lake Motosuko": "本栖湖",
      Harajuku: "原宿",
      "Takeshita-dori": "竹下通り",
      Shibuya: "渋谷",
      Nipponbashi: "でんでんタウン",
      "Fujisan Dragon Tower": "富士山ドラゴンタワー",
      "Tagonoura Minato Park": "田子の浦みなと公園",
      "Katori Jingu": "香取神宮",
      "Ueno Castle (Iga-Ueno)": "伊賀上野城",
      "Banbutsu Sōzō-bō": "万物創造房",
      "Japan Kanji Museum & Library": "漢字ミュージアム",
      "Kanji Museum": "漢字ミュージアム",
      "Banbutsu Sōzō-bō": "万物創造房",
      Osaka: "大阪",
      "Osaka Castle": "大阪城",
      "Odawara Castle": "小田原城",
      "Ueno Castle (Iga-Ueno)": "伊賀上野城",
      "Ueno-ebisumachi": "上野恵美須町",
      "PICA Fuji Saiko": "PICA富士西湖",
      "Fujisan Dragon Tower": "富士山ドラゴンタワー",
      "Tagonoura Minato Park": "田子の浦みなと公園",
      "Fuji City": "富士市",
      Shizuoka: "静岡県",
      "Tokyo Skytree": "東京スカイツリー",
      "Sumida Ward": "墨田区",
      "Iga-Ueno": "伊賀上野",
      "Iga City": "伊賀市",
      Mie: "三重県",
      "Satyam 1": "サティヤム1",
      Kamikuishiki: "上九一色",
      "Mount Ashiwada": "足和田山",
      "McDonald’s 139 Fujiyoshida": "マクドナルド139富士吉田店",
      Fujiyoshida: "富士吉田",
      "Mt Fuji Station": "富士山駅",
      "Yokosawa Sabo": "横沢砂防堰堤",
      Odawara: "小田原",
      Fujikawaguchiko: "富士河口湖町",
      "Fugaku Wind Cave": "富岳風穴",
      "Mt. Fuji Panoramic Ropeway": "富士山パノラマロープウェイ",
      Tenjoyama: "天上山",
      "Tagonoura Port": "田子の浦港",
      Nagahama: "長浜",
      "Kadoya Shoten": "かどや商店",
      "CRYSTA Nagahori": "クリスタ長堀",
      Shinsaibashi: "心斎橋",
      "Senbon Kitaoji": "千本北大路",
      "Kitaoji Shinmachi": "北大路新町",
      Demachiyanagi: "出町柳",
      Sanjo: "三条",
      Otsu: "大津",
      Miyukihama: "みゆき浜",
      "Otsuki–Fujiyoshida junction": "大月・富士吉田接続点",
      "Former Kamikuishiki complex": "旧上九一色",
      "Yamanaka Deguchi Inari Jinja": "山中出口稲荷神社",
    },
    l = (a) => r[a] || "",
    p = new Set([
      "PICA Fuji Saiko",
      "Tokyo Skytree",
      "Sumida Ward",
      "McDonald’s 139 Fujiyoshida",
      "Mt Fuji Station",
      "Otsuki–Fujiyoshida junction",
      "Yokosawa Sabo",
      "Kamikuishiki",
      "Mount Ashiwada",
      "Fujikawaguchiko",
      "Kanji Museum",
      "Tenjoyama",
      "Tagonoura Port",
      "Kadoya Shoten",
      "Shinsaibashi",
      "CRYSTA Nagahori",
      "Kamikuishiki",
      "Senbon Kitaoji",
      "Kitaoji Shinmachi",
      "Demachiyanagi",
      "Sanjo",
      "Otsu",
      "Odawara",
      "Onsen Yurari",
    ]);
  function u(a, e = 1) {
    const t = l(a) || a,
      i = l(a) ? a : "",
      o = Array.from(t).length,
      n = Math.max(
        112,
        Math.min(224, Math.max(16.5 * o + 28, 5.7 * i.length + 30)),
      ),
      s = Math.max(1, Math.floor((n - 20) / 17)),
      r = Math.max(1, Math.ceil(o / s)),
      p = i ? Math.max(1, Math.ceil((5.7 * i.length) / (n - 20))) : 0,
      u = 14 + 20 * r + (i ? 3 + 11 * p : 0) + 4 + 8 + 14;
    return { jp: t, english: i, width: n, height: Math.max(58, u), count: e };
  }
  const c = window.JIHANKI_RELATIONSHIPS?.trails?.() || [],
    m = [
      {
        label: "River fork / stepping-stone spot",
        detail:
          "Forwarded caption: “the river seems to split here; you can run over the stones.” Proper place name is not included in the export.",
        source: " 28 July message",
        url: "https://maps.app.goo.gl/7BkvvvGWqwyns6Tr6",
        status: "caption-derived label",
      },
      {
        label: "Small moss-and-greenery temple",
        detail:
          "Forwarded caption describes a small temple with abundant greenery and moss. Proper place name is not included in the export.",
        source: " 28 July message",
        url: "https://maps.app.goo.gl/hgUVYaz56wiCcFx88",
        status: "caption-derived label",
      },
      {
        label: "High viewpoint / climb",
        detail:
          "Forwarded caption: “if you want to climb high”. The exact hill or viewpoint name is absent.",
        source: " 28 July message",
        url: "https://maps.app.goo.gl/QU3n2yq2Vv9hvqSaA",
        status: "caption-derived label",
      },
      {
        label: "Temple with furin wind chimes",
        detail:
          "Forwarded caption identifies a temple with furin (wind chimes), but gives no official name.",
        source: " 28 July message",
        url: "https://maps.app.goo.gl/ZANj2HHwnuK8NXv98",
        status: "caption-derived label",
      },
      {
        label: "Unlabelled source pin 01",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / useful geo points",
        url: "https://maps.app.goo.gl/nzSTNoQn3DDkDr319",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 02",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / useful geo points",
        url: "https://maps.app.goo.gl/NxffYw2xwQnp7BBHA",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 03",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / useful geo points",
        url: "https://maps.app.goo.gl/CCM7rNVE1hp3TGJm8",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 04",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / useful geo points",
        url: "https://maps.app.goo.gl/GL1wpqxcX4yaGzUM9",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 05",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / useful geo points",
        url: "https://maps.app.goo.gl/LBdQVHSo63f8sj7F8",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 06",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / useful geo points",
        url: "https://maps.app.goo.gl/bbrmvkJqbakeac5c8",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 07",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / follow-up pins",
        url: "https://maps.app.goo.gl/ACqCythj3BHYuKWm9",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 08",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / follow-up pins",
        url: "https://maps.app.goo.gl/JwRkUPw8KZGsKcCj9",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 09",
        detail:
          "The same short link was posted twice; it is retained here as one unique reference.",
        source: "20 July / follow-up pins",
        url: "https://maps.app.goo.gl/saWMYR4qqtfnxDwH9",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 10",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / follow-up pins",
        url: "https://maps.app.goo.gl/tmFYzaggYucgoJGi9",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 11",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / later pins",
        url: "https://maps.app.goo.gl/mqtdWfEqJyiyERo96",
        status: "name not present in source",
      },
      {
        label: "Unlabelled source pin 12",
        detail:
          "The 20 July export includes only a Google Maps short link; no place name or caption is present.",
        source: "20 July / later pins",
        url: "https://maps.app.goo.gl/QAQmrA2nJrF9uDhH7?g_st=it",
        status: "name not present in source",
      },
    ];
  window.JIHANKI_MAP = {
    render: function (i) {
      const r =
          "memory" === i
            ? "memory"
            : "trails" === i
              ? "trails"
              : "pins" === i
                ? "pins"
                : "geography",
        l = (window.JIHANKI_GEOGRAPHY?.places() || [])
          .filter((a) => o[a.name] && "Kanji Museum" !== a.name)
          .sort((a, e) => e.count - a.count),
        d = [...new Set(c.flatMap((a) => a.stops))],
        h =
          "trails" === r
            ? d.map((a) => l.find((e) => e.name === a)).filter(Boolean)
            : "pins" === r
              ? []
              : "memory" === r
                ? l.filter((a) => !["Kanji Museum"].includes(a.name))
                : l.filter((a) => !p.has(a.name)),
        y = "trails" === r ? h : l,
        g = "trails" === r ? h : h.filter((a) => n.has(a.name)),
        b = (function (a) {
          const e = a
              .map((a) => {
                const e = s(a.name),
                  t = u(a.name, a.count);
                let i = 0;
                for (const e of a.name) i = (31 * i + e.charCodeAt(0)) >>> 0;
                return {
                  name: a.name,
                  count: a.count || 0,
                  seed: i,
                  anchorX: e[0],
                  anchorY: e[1],
                  x: e[0],
                  y: e[1],
                  boxW: t.width,
                  boxH: t.height,
                };
              })
              .sort(
                (a, e) => e.count - a.count || a.name.localeCompare(e.name),
              ),
            t = [],
            i = (a, e, t, i) =>
              Math.abs(e - i.x) < (a.boxW + i.boxW) / 2 + 10 &&
              Math.abs(t - i.y) < (a.boxH + i.boxH) / 2 + 10,
            o = (a, e, t) =>
              e >= a.boxW / 2 + 24 &&
              e <= 2800 - a.boxW / 2 - 24 &&
              t >= a.boxH / 2 + 24 &&
              t <= 3305 - a.boxH / 2 - 24;
          for (const a of e) {
            let e = null;
            for (let n = 0; n <= 500 && !e; n += 24) {
              const s =
                  0 === n ? 1 : Math.max(8, Math.ceil((2 * Math.PI * n) / 42)),
                r = (a.seed % 6283) / 1e3;
              for (let l = 0; l < s; l++) {
                const p = r + (2 * Math.PI * l) / s,
                  u = a.anchorX + (0 === n ? 0 : n * Math.cos(p)),
                  c = a.anchorY + (0 === n ? 0 : n * Math.sin(p));
                if (o(a, u, c) && t.every((e) => !i(a, u, c, e))) {
                  e = { x: u, y: c };
                  break;
                }
              }
            }
            if (!e) {
              let i = null,
                n = 1 / 0;
              for (let e = 0; e <= 680; e += 24) {
                const s =
                    0 === e
                      ? 1
                      : Math.max(8, Math.ceil((2 * Math.PI * e) / 42)),
                  r = (a.seed % 6283) / 1e3;
                for (let l = 0; l < s; l++) {
                  const p = r + (2 * Math.PI * l) / s,
                    u = a.anchorX + (0 === e ? 0 : e * Math.cos(p)),
                    c = a.anchorY + (0 === e ? 0 : e * Math.sin(p));
                  if (!o(a, u, c)) continue;
                  let m = 0;
                  for (const e of t) {
                    const t = (a.boxW + e.boxW) / 2 + 10 - Math.abs(u - e.x),
                      i = (a.boxH + e.boxH) / 2 + 10 - Math.abs(c - e.y);
                    t > 0 && i > 0 && (m += t * i);
                  }
                  const d = 1e4 * m + e;
                  d < n && ((n = d), (i = { x: u, y: c }));
                }
              }
              e = i || { x: a.anchorX, y: a.anchorY };
            }
            ((a.x = e.x), (a.y = e.y), t.push(a));
          }
          return Object.fromEntries(e.map((a) => [a.name, [a.x, a.y]]));
        })(g),
        k = (a) => b[a] || s(a),
        f = s,
        M = (
          "memory" === r
            ? (function (a) {
                const e = new Set(a.map((a) => a.name));
                return (window.JIHANKI_RELATIONSHIPS?.placeEdges() || [])
                  .filter((a) => e.has(a.from) && e.has(a.to))
                  .map((a) => ({
                    from: a.from,
                    to: a.to,
                    kind: a.kind,
                    label: a.label,
                  }));
              })(h)
            : "trails" === r
              ? c
                  .filter((a) => !1 !== a.mapLine)
                  .flatMap((a) =>
                    a.stops
                      .slice(1)
                      .map((e, t) => ({
                        from: a.stops[t],
                        to: e,
                        kind: "chronology",
                        label: a.kind,
                      })),
                  )
              : []
        )
          .map((e) => {
            const t = f(e.from),
              i = f(e.to);
            if (!t || !i) return "";
            const o = a(e.kind || "within"),
              n =
                "chronology" === e.kind
                  ? ' marker-end="url(#map-route-arrow)"'
                  : "";
            return (
              '<line class="map-edge-' +
              o +
              '" data-edge-from="' +
              a(e.from) +
              '" data-edge-to="' +
              a(e.to) +
              '" x1="' +
              t[0] +
              '" y1="' +
              t[1] +
              '" x2="' +
              i[0] +
              '" y2="' +
              i[1] +
              '"' +
              n +
              "><title>" +
              a(e.label || e.kind) +
              "</title></line>"
            );
          })
          .join(""),
        w = g
          .map((a) => {
            const e = f(a.name),
              t = k(a.name);
            return !e || !t || Math.hypot(t[0] - e[0], t[1] - e[1]) < 20
              ? ""
              : '<line class="map-leader" x1="' +
                  e[0] +
                  '" y1="' +
                  e[1] +
                  '" x2="' +
                  t[0] +
                  '" y2="' +
                  t[1] +
                  '"></line>';
          })
          .join(""),
        S = g
          .map((a) => {
            const i = f(a.name);
            return (
              '<span class="map-origin-dot map-origin-precision-' +
              o[a.name][2] +
              '" aria-hidden="true" style="left:' +
              (i[0] / e) * 100 +
              "%;top:" +
              (i[1] / t) * 100 +
              '%"></span>'
            );
          })
          .join(""),
        v = h
          .map((i) => {
            const s = f(i.name),
              l = o[i.name][2];
            if (((p = i.name), "trails" !== r && !n.has(p)))
              return (
                '<button class="map-pin map-pin-dot-only map-pin-precision-' +
                l +
                '" style="left:' +
                (s[0] / e) * 100 +
                "%;top:" +
                (s[1] / t) * 100 +
                '%;width:14px;height:14px" type="button" data-map-place="' +
                a(i.name) +
                '" aria-label="Open ' +
                a(i.name) +
                ' archive location" title="' +
                a(i.name) +
                '"><span aria-hidden="true"></span></button>'
              );
            var p;
            const c = k(i.name),
              m = u(i.name, i.count);
            return (
              '<button class="map-pin map-pin-place-card map-pin-precision-' +
              l +
              '" style="left:' +
              (c[0] / e) * 100 +
              "%;top:" +
              (c[1] / t) * 100 +
              "%;width:" +
              m.width +
              "px;height:" +
              m.height +
              'px" type="button" data-map-place="' +
              a(i.name) +
              '" aria-label="Open ' +
              a(i.name) +
              ' archive location" title="' +
              a(i.name) +
              '"><span class="map-pin-jp">' +
              a(m.jp) +
              "</span>" +
              (m.english
                ? '<span class="map-pin-en">' + a(m.english) + "</span>"
                : "") +
              '<span class="map-pin-count">' +
              Number(i.count || 0) +
              " records</span></button>"
            );
          })
          .join(""),
        x = y
          .map(
            (e, t) =>
              '<button type="button" data-map-place="' +
              a(e.name) +
              '"><span>' +
              String(t + 1).padStart(2, "0") +
              "</span><strong>" +
              a(e.name) +
              "</strong><small>" +
              e.count +
              "</small></button>",
          )
          .join(""),
        j =
          '<span><i class="legend-precision-site"></i> Named site</span><span><i class="legend-precision-locality"></i> Locality</span><span><i class="legend-precision-area"></i> Approximate area</span><span><i class="legend-precision-prefecture"></i> Prefecture</span>',
        K =
          "memory" === r
            ? '<span><i class="legend-place"></i> Within an administrative area</span><span><i class="legend-near"></i> Near a local reference</span><span><i class="legend-connected"></i> Overlook or connected</span><span><i class="legend-transit"></i> Transit corridor</span>' +
              j +
              "<span>Photo sequences link records, not places</span>"
            : "trails" === r
              ? '<span><i class="legend-trail"></i> Ordered visit or travel sequence</span><span>Schematic order, not a GPS route</span>'
              : '<span><i class="legend-place"></i> Map anchor</span>' +
                j +
                "<span>Place names and record counts below</span>";
      return (
        '<section class="memory-map-panel"><div class="map-toolbar"><div><span class="map-eyebrow"></span><strong>' +
        ("memory" === r
          ? "Memory network"
          : "trails" === r
            ? "Travel trails"
            : "pins" === r
              ? "Source pins"
              : "Place index") +
        '</strong></div><div class="map-mode-switch"><button type="button" data-map-mode="geography" ' +
        ("geography" === r ? 'aria-pressed="true"' : "") +
        '>Places</button><button type="button" data-map-mode="memory" ' +
        ("memory" === r ? 'aria-pressed="true"' : "") +
        '>Memory</button><button type="button" data-map-mode="trails" ' +
        ("trails" === r ? 'aria-pressed="true"' : "") +
        '>Trails</button><button type="button" data-map-mode="pins" ' +
        ("pins" === r ? 'aria-pressed="true"' : "") +
        '>Pins</button></div></div><p class="map-mode-description">' +
        ("memory" === r
          ? "Memory shows geographic relationships between remembered places. It is an overlay of connections, not a second place directory."
          : "trails" === r
            ? "Trails are documented journeys: follow the recorded order of stops. A line is shown only where the journey sequence is sufficiently supported; it is not a GPS track."
            : "pins" === r
              ? "Pins preserve source map links whose exact place names may be unknown."
              : "Places is the geographic index: browse where archive records are located. Connections belong to Memory; journey sequences belong to Trails.") +
        "</p>" +
        ("pins" === r
          ? '<div class="map-pin-references"><div class="map-pin-reference-intro"><span class="map-eyebrow">Source links · 20–31 Jul 2026</span><p>Pins with captions are named. Unlabelled source links remain numbered; no place names have been inferred.</p><button type="button" class="map-trail-open" data-map-pin-note="daily-2026-07-31-map-pins">Open field note</button></div>' +
            m
              .map(
                (e, t) =>
                  '<article class="map-pin-reference"><div><span class="map-eyebrow">' +
                  String(t + 1).padStart(2, "0") +
                  " / " +
                  a(e.source) +
                  "</span><strong>" +
                  a(e.label) +
                  "</strong><small>" +
                  a(e.status) +
                  "</small><p>" +
                  a(e.detail) +
                  '</p></div><a href="' +
                  a(e.url) +
                  '" target="_blank" rel="noopener noreferrer">Open original pin</a></article>',
              )
              .join("") +
            "</div>"
          : '<div class="map-legend">' +
            K +
            '</div><div class="map-canvas ' +
            ("memory" === r
              ? "map-memory-mode"
              : "trails" === r
                ? "map-trails-mode"
                : "map-place-mode") +
            '"><div class="map-pan-layer" style="width:' +
            e +
            "px;height:" +
            t +
            'px"><div class="map-region-label map-label-west">Japan · 47 prefectures</div><div class="map-region-label map-label-east">Approximate WGS84 anchors</div><div class="map-prefecture-backdrop"><img src="assets/maps/japan-prefectures.svg" alt="" aria-hidden="true"></div><svg class="map-leaders" viewBox="0 0 ' +
            e +
            " " +
            t +
            '" aria-hidden="true">' +
            w +
            '</svg><svg class="map-connections" viewBox="0 0 ' +
            e +
            " " +
            t +
            '" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="map-route-arrow" markerWidth="16" markerHeight="16" refX="13" refY="8" orient="auto"><path d="M0,0 L16,8 L0,16 z"></path></marker></defs>' +
            M +
            "</svg>" +
            S +
            v +
            '</div><div class="map-view-controls" role="group" aria-label="Map zoom controls"><button type="button" data-map-zoom="out" aria-label="Zoom out" title="Zoom out">−</button><output data-map-zoom-level>100%</output><button type="button" data-map-zoom="in" aria-label="Zoom in" title="Zoom in">+</button><button type="button" data-map-fit title="Centre all visible places">Centre map</button></div></div><p class="map-disclaimer">' +
            ("memory" === r
              ? "Lines show geographical relationships such as containment, outlook and transit. Photo links are separate."
              : "trails" === r
                ? "Arrows show the recorded order of visits or travel. They are not measured routes."
                : "Schematic positions, not to scale. Pan to explore.") +
            '</p><details class="map-place-index"><summary>Place index · ' +
            y.length +
            '</summary><div class="map-place-list" aria-label="地名一覧">' +
            x +
            "</div></details>" +
            ("trails" === r
              ? '<div class="map-trail-list">' +
                (function () {
                  const e = window.JIHANKI_ARCHIVE || [];
                  return c
                    .map((t) => {
                      const i =
                          Array.isArray(t.stages) && t.stages.length
                            ? '<ol class="map-trail-stages">' +
                              t.stages
                                .map(
                                  (e) =>
                                    "<li><strong>" +
                                    a(e.title) +
                                    "</strong><span>" +
                                    a(e.detail) +
                                    "</span></li>",
                                )
                                .join("") +
                              "</ol>"
                            : "",
                        o = (t.photoIds || [])
                          .map((a) => e.find((e) => e.id === a))
                          .filter((a) => a && a.file),
                        n = o.length
                          ? '<div class="map-trail-photo-section"><span class="map-eyebrow">FIELD PHOTOGRAPHS / CONNECTED RECORDS</span><div class="map-trail-photo-grid">' +
                            o
                              .map((e) => {
                                const t = String(e.file).split("/").pop();
                                return (
                                  '<button type="button" data-map-photo="' +
                                  a(e.id) +
                                  '" title="' +
                                  a(e.title) +
                                  '"><img src="' +
                                  a(e.file) +
                                  '" alt="' +
                                  a(e.title) +
                                  '" loading="lazy" decoding="async"><span>' +
                                  a(t) +
                                  "</span></button>"
                                );
                              })
                              .join("") +
                            "</div></div>"
                          : "";
                      return (
                        '<article class="map-trail-card"><span class="map-eyebrow">' +
                        a(t.mode || t.kind) +
                        "</span><strong>" +
                        a(t.title) +
                        "</strong><p>" +
                        a(t.description) +
                        "</p>" +
                        i +
                        n +
                        '<div class="map-trail-stops">' +
                        t.stops
                          .map(
                            (e, t) =>
                              '<button type="button" data-map-place="' +
                              a(e) +
                              '"><span>' +
                              String(t + 1).padStart(2, "0") +
                              "</span><strong>" +
                              a(e) +
                              "</strong></button>",
                          )
                          .join("") +
                        "</div></article>"
                      );
                    })
                    .join("");
                })() +
                "</div>"
              : "")) +
        "</section>"
      );
    },
    bind: function (a) {
      const e = a?.querySelector?.(".map-canvas"),
        t = e?.querySelector?.(".map-pan-layer");
      if (!e || !t || "true" === e.dataset.panBound) return;
      e.dataset.panBound = "true";
      const i = a.querySelector("[data-map-zoom-level]"),
        o = (a) => Math.max(0.06, Math.min(3, a)),
        n = () => ({
          x: Number(t.dataset.panX || 0),
          y: Number(t.dataset.panY || 0),
          scale: o(Number(t.dataset.panScale || 1)),
        }),
        s = () =>
          (() => {
            const a = [...t.querySelectorAll(".map-pin")];
            if (!a.length)
              return {
                left: 0,
                top: 0,
                right: t.offsetWidth,
                bottom: t.offsetHeight,
              };
            const e = a.map((a) => {
              const e = (parseFloat(a.style.left) / 100) * t.offsetWidth,
                i = (parseFloat(a.style.top) / 100) * t.offsetHeight;
              return {
                left: e - a.offsetWidth / 2,
                top: i - a.offsetHeight / 2,
                right: e + a.offsetWidth / 2,
                bottom: i + a.offsetHeight / 2,
              };
            });
            return {
              left: Math.min(...e.map((a) => a.left)),
              top: Math.min(...e.map((a) => a.top)),
              right: Math.max(...e.map((a) => a.right)),
              bottom: Math.max(...e.map((a) => a.bottom)),
            };
          })(),
        r = (a, n, r) => {
          const l = ((a, t, i) => {
            const o = s(),
              n = o.right - o.left,
              r = o.bottom - o.top,
              l =
                n * i <= e.clientWidth
                  ? (e.clientWidth - n * i) / 2 - o.left * i
                  : e.clientWidth - o.right * i,
              p = n * i <= e.clientWidth ? l : -o.left * i,
              u =
                r * i <= e.clientHeight
                  ? (e.clientHeight - r * i) / 2 - o.top * i
                  : e.clientHeight - o.bottom * i,
              c = r * i <= e.clientHeight ? u : -o.top * i;
            return {
              x: Math.max(l, Math.min(p, a)),
              y: Math.max(u, Math.min(c, t)),
            };
          })(a, n, (r = o(r)));
          ((t.dataset.panX = String(l.x)),
            (t.dataset.panY = String(l.y)),
            (t.dataset.panScale = String(r)),
            (t.style.transformOrigin = "0 0"),
            (t.style.transform =
              "translate3d(" + l.x + "px," + l.y + "px,0) scale(" + r + ")"),
            i && (i.textContent = Math.round(100 * r) + "%"));
        },
        l = () => {
          const a = s(),
            t = Math.max(1, a.right - a.left),
            i = Math.max(1, a.bottom - a.top),
            n = Math.min(
              42,
              Math.max(
                18,
                Math.round(0.055 * Math.min(e.clientWidth, e.clientHeight)),
              ),
            ),
            l = o(
              Math.min(
                (e.clientWidth - 2 * n) / t,
                (e.clientHeight - 2 * n) / i,
                1.5,
              ),
            ),
            p = (e.clientWidth - t * l) / 2 - a.left * l,
            u = (e.clientHeight - i * l) / 2 - a.top * l;
          r(p, u, l);
        },
        p = (a, t = e.clientWidth / 2, i = e.clientHeight / 2) => {
          const s = n(),
            l = o(a),
            p = (t - s.x) / s.scale,
            u = (i - s.y) / s.scale;
          r(t - p * l, i - u * l, l);
        };
      (a.querySelectorAll("[data-map-zoom]").forEach((a) =>
        a.addEventListener("click", () => {
          const e = n();
          p(e.scale * ("in" === a.dataset.mapZoom ? 1.25 : 0.8));
        }),
      ),
        a.querySelector("[data-map-fit]")?.addEventListener("click", l),
        e.addEventListener(
          "wheel",
          (a) => {
            a.preventDefault();
            const t = e.getBoundingClientRect(),
              i = n();
            p(
              i.scale * Math.exp(0.0015 * -a.deltaY),
              a.clientX - t.left,
              a.clientY - t.top,
            );
          },
          { passive: !1 },
        ));
      const u = new Map();
      let c = null;
      const m = (a) => {
          const t = e.getBoundingClientRect();
          return { x: a.clientX - t.left, y: a.clientY - t.top };
        },
        d = (a, e) => ({ x: (a.x + e.x) / 2, y: (a.y + e.y) / 2 }),
        h = (a, e) => Math.hypot(a.x - e.x, a.y - e.y),
        y = () => {
          const a = Array.from(u.values()),
            e = n();
          ((c =
            a.length >= 2
              ? {
                  type: "pinch",
                  midpoint: d(a[0], a[1]),
                  distance: Math.max(1, h(a[0], a[1])),
                  x: e.x,
                  y: e.y,
                  scale: e.scale,
                }
              : 1 === a.length
                ? { type: "pan", point: a[0], x: e.x, y: e.y, scale: e.scale }
                : null),
            t.classList.toggle("is-dragging", a.length > 0));
        };
      (e.addEventListener("pointerdown", (a) => {
        if (
          !a.target.closest("button,a") &&
          ("mouse" !== a.pointerType || 0 === a.button)
        ) {
          u.set(a.pointerId, m(a));
          try {
            e.setPointerCapture(a.pointerId);
          } catch (a) {}
          (y(), a.preventDefault());
        }
      }),
        e.addEventListener("pointermove", (a) => {
          if (!u.has(a.pointerId)) return;
          u.set(a.pointerId, m(a));
          const e = Array.from(u.values());
          if (e.length >= 2 && c && "pinch" === c.type) {
            const a = d(e[0], e[1]),
              t = o((c.scale * h(e[0], e[1])) / c.distance),
              i = (c.midpoint.x - c.x) / c.scale,
              n = (c.midpoint.y - c.y) / c.scale;
            r(a.x - i * t, a.y - n * t, t);
          } else if (1 === e.length && c && "pan" === c.type) {
            const a = e[0];
            r(c.x + a.x - c.point.x, c.y + a.y - c.point.y, c.scale);
          }
          a.preventDefault();
        }));
      const g = (a) => {
        u.has(a.pointerId) && (u.delete(a.pointerId), y());
      };
      (e.addEventListener("pointerup", g),
        e.addEventListener("pointercancel", g),
        e.addEventListener("lostpointercapture", g),
        (e.__jihankiMapController = { read: n, write: r, fit: l }),
        l());
    },
    snapshot: function (a) {
      const e = a?.querySelector?.(".map-canvas"),
        t = e?.querySelector?.(".map-pan-layer");
      return e && t
        ? {
            mode: e.classList.contains("map-memory-mode")
              ? "memory"
              : e.classList.contains("map-trails-mode")
                ? "trails"
                : "geography",
            x: Number(t.dataset.panX || 0),
            y: Number(t.dataset.panY || 0),
            scale: Number(t.dataset.panScale || 1),
          }
        : null;
    },
    restore: function (a, e) {
      const t = a?.querySelector?.(".map-canvas"),
        i = t?.__jihankiMapController;
      return !(
        !i ||
        !e ||
        (i.write(Number(e.x) || 0, Number(e.y) || 0, Number(e.scale) || 1), 0)
      );
    },
    positions: o,
    trails: c,
    pinReferences: m,
  };
})();
