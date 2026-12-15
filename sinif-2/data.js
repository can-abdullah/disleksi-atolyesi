window.GRADE_DATA = {
  "grade": 2,
  "label": "2. Sınıf",
  "level": "İlkokul",
  "color": "#EA580C",
  "soft": "#FFEDD5",
  "subtitle": "Akıcı okuma, 2-3 basamaklı sayılar, bütün-yarım-çeyrek kesirler ve ilk İngilizce kelimeler.",
  "summary": "Türkçe, Matematik, Hayat Bilgisi, İngilizce — Heceleme, basamak, kesir, saat ve su döngüsü.",
  "subjects": [
    {
      "id": "turkce",
      "name": "Türkçe",
      "icon": "📚",
      "color": "#EA580C",
      "soft": "#FFEDD5",
      "desc": "Karıştırılan harfler, 3 heceli kelimeler ve odak cetvelli okuma.",
      "topics": [
        {
          "title": "Harf Avı (b/d, p/q, u/ü)",
          "icon": "🔍",
          "badge": "🎮 Oyun",
          "desc": "Görsel dikkatini güçlendir, benzer harfleri ayırt et.",
          "engine": "harf-avi",
          "config": {
            "pairs": [
              [
                "b",
                "d"
              ],
              [
                "p",
                "q"
              ],
              [
                "m",
                "n"
              ],
              [
                "u",
                "ü"
              ]
            ]
          }
        },
        {
          "title": "Hece Atölyesi",
          "icon": "🧩",
          "badge": "🔊 Sesli",
          "desc": "2 ve 3 heceli kelimeleri sesli bloklarla oluştur.",
          "engine": "hece-atolyesi",
          "config": {
            "words": [
              {
                "emoji": "🚗",
                "word": "araba",
                "syls": [
                  "a",
                  "ra",
                  "ba"
                ]
              },
              {
                "emoji": "🦋",
                "word": "kelebek",
                "syls": [
                  "ke",
                  "le",
                  "bek"
                ]
              },
              {
                "emoji": "🎒",
                "word": "çanta",
                "syls": [
                  "çan",
                  "ta"
                ]
              },
              {
                "emoji": "✈️",
                "word": "uçak",
                "syls": [
                  "u",
                  "çak"
                ]
              },
              {
                "emoji": "👓",
                "word": "gözlük",
                "syls": [
                  "göz",
                  "lük"
                ]
              }
            ]
          }
        },
        {
          "title": "Odaklı Okuma & Cetvel",
          "icon": "📖",
          "badge": "📏 Cetvel",
          "desc": "Hece renklendirme ve odak cetveli ile akıcı okuma.",
          "engine": "odakli-okuma",
          "config": {
            "samples": [
              {
                "title": "🌲 Ormandaki Sincap",
                "text": "Küçük sincap Fındık sonbahar sabahı meşe ağacında zıplıyordu. Kış için topladığı palamutları yuvasına taşıdı."
              },
              {
                "title": "🚂 Mavi Tren",
                "text": "Mavi tren tepelerin arasından geçerken neşeyle düdük çaldı. Çocuklar pencereden yemyeşil ağaçları izledi."
              }
            ]
          }
        },
        {
          "title": "Harf Yazma Tahtası",
          "icon": "✏️",
          "badge": "🖍️ Çizim",
          "desc": "Kesikli şablonlar üzerinde b, d, p, m, n çalışması.",
          "engine": "cizim-tahtasi",
          "config": {
            "guides": [
              "b",
              "d",
              "p",
              "m",
              "n",
              "u",
              "ü",
              ""
            ]
          }
        }
      ]
    },
    {
      "id": "matematik",
      "name": "Matematik",
      "icon": "🔢",
      "color": "#2563EB",
      "soft": "#DBEAFE",
      "desc": "Basamak değeri, kesirler (bütün-yarım-çeyrek) ve zamanı ölçme.",
      "topics": [
        {
          "title": "Sayı Basamakları (Onluk-Yüzlük)",
          "icon": "🧱",
          "badge": "🎬 Animasyon",
          "desc": "2 ve 3 basamaklı sayıları hem rakam hem yazıdan ayır.",
          "engine": "sayi-basamaklari",
          "config": {
            "maxDigits": 3,
            "defaultNum": 348,
            "presets": [
              {
                "num": 64,
                "label": "64"
              },
              {
                "num": 125,
                "label": "125"
              },
              {
                "num": 348,
                "label": "348"
              },
              {
                "num": 509,
                "label": "509"
              }
            ]
          }
        },
        {
          "title": "Kesirler: Bütün, Yarım, Çeyrek",
          "icon": "🍕",
          "badge": "🎬 Animasyon",
          "desc": "Pizza ve çikolata dilimleriyle kesirleri keşfet.",
          "engine": "kesirler"
        },
        {
          "title": "Saatleri Okuma (Çeyrek & Buçuk)",
          "icon": "⏰",
          "badge": "🎬 Animasyon",
          "desc": "Analog ve dijital saat eşleştirme animasyonu.",
          "engine": "saat-okuma"
        }
      ]
    },
    {
      "id": "hayat",
      "name": "Hayat Bilgisi",
      "icon": "🌱",
      "color": "#16A34A",
      "soft": "#DCFCE7",
      "desc": "Doğada suyun yolculuğu ve millî bayramlarımız.",
      "topics": [
        {
          "title": "Yağmur ve Kar Nasıl Oluşur?",
          "icon": "💧",
          "badge": "🎬 Animasyon",
          "desc": "Sıcaklığı değiştirerek yağmur ve kar oluşumunu izle.",
          "engine": "su-dongusu"
        },
        {
          "title": "Millî Bayramlarımız",
          "icon": "🇹🇷",
          "badge": "🗓️ Şerit",
          "desc": "23 Nisan, 19 Mayıs, 30 Ağustos ve 29 Ekim zaman şeridi.",
          "engine": "tarih-zaman-seridi",
          "config": {
            "events": [
              {
                "year": "23 Nisan",
                "icon": "🎈",
                "title": "Ulusal Egemenlik ve Çocuk Bayramı",
                "desc": "TBMM'nin açıldığı bu anlamlı gün Atatürk tarafından dünya çocuklarına armağan edildi."
              },
              {
                "year": "19 Mayıs",
                "icon": "🚢",
                "title": "Atatürk'ü Anma, Gençlik ve Spor Bayramı",
                "desc": "Atatürk'ün Samsun'a çıkarak Kurtuluş Savaşı'nı başlattığı gündür."
              },
              {
                "year": "30 Ağustos",
                "icon": "🏆",
                "title": "Zafer Bayramı",
                "desc": "Büyük Taarruz zaferiyle vatanımızın kurtuluşunu kutladığımız gündür."
              },
              {
                "year": "29 Ekim",
                "icon": "🇹🇷",
                "title": "Cumhuriyet Bayramı",
                "desc": "1923 yılında Cumhuriyet'imizin ilan edildiği en büyük bayramımızdır."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "ingilizce",
      "name": "İngilizce",
      "icon": "🇬🇧",
      "color": "#7C3AED",
      "soft": "#F3E8FF",
      "desc": "Temel kelimeler, renkler ve dinleyip bulma oyunu.",
      "topics": [
        {
          "title": "Colors & Objects",
          "icon": "🎨",
          "badge": "🔊 Sesli Kart",
          "desc": "İngilizce kelimeleri dinle, çevir ve bul.",
          "engine": "ingilizce-kartlar",
          "config": {
            "cards": [
              {
                "emoji": "🍎",
                "en": "Apple",
                "tr": "Elma"
              },
              {
                "emoji": "📚",
                "en": "Book",
                "tr": "Kitap"
              },
              {
                "emoji": "✏️",
                "en": "Pencil",
                "tr": "Kalem"
              },
              {
                "emoji": "🐱",
                "en": "Cat",
                "tr": "Kedi"
              },
              {
                "emoji": "🐶",
                "en": "Dog",
                "tr": "Köpek"
              },
              {
                "emoji": "🚗",
                "en": "Car",
                "tr": "Araba"
              }
            ]
          }
        }
      ]
    }
  ]
};
