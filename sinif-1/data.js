window.GRADE_DATA = {
  "grade": 1,
  "label": "1. Sınıf",
  "level": "İlkokul",
  "color": "#E11D48",
  "soft": "#FFE4E6",
  "subtitle": "İlk okuma-yazma, harf-hece farkındalığı, temel sayılar ve doğayı tanıma.",
  "summary": "Türkçe, Matematik, Hayat Bilgisi — Harf avı, hece atölyesi, çizim ve onluk-birlik.",
  "subjects": [
    {
      "id": "turkce",
      "name": "Türkçe",
      "icon": "📚",
      "color": "#E11D48",
      "soft": "#FFE4E6",
      "desc": "Harf ayırt etme, hece birleştirme, kesikli harf çizimi ve ilk okuma.",
      "topics": [
        {
          "title": "Harf Avı (b/d, m/n, e/a)",
          "icon": "🔍",
          "badge": "🎮 Etkileşimli",
          "desc": "Karıştırılan harfleri sesli ve konfetili oyunla ayırt et.",
          "engine": "harf-avi",
          "config": {
            "pairs": [
              [
                "b",
                "d"
              ],
              [
                "m",
                "n"
              ],
              [
                "e",
                "a"
              ],
              [
                "l",
                "i"
              ]
            ]
          }
        },
        {
          "title": "Hece Atölyesi (2 Heceli)",
          "icon": "🧩",
          "badge": "🔊 Sesli Oyun",
          "desc": "Heceleri dinle ve birleştirerek ilk kelimelerini kur.",
          "engine": "hece-atolyesi",
          "config": {
            "words": [
              {
                "emoji": "🍎",
                "word": "elma",
                "syls": [
                  "el",
                  "ma"
                ]
              },
              {
                "emoji": "✏️",
                "word": "kalem",
                "syls": [
                  "ka",
                  "lem"
                ]
              },
              {
                "emoji": "🏫",
                "word": "okul",
                "syls": [
                  "o",
                  "kul"
                ]
              },
              {
                "emoji": "☀️",
                "word": "güneş",
                "syls": [
                  "gü",
                  "neş"
                ]
              },
              {
                "emoji": "🐟",
                "word": "balık",
                "syls": [
                  "ba",
                  "lık"
                ]
              },
              {
                "emoji": "📖",
                "word": "kitap",
                "syls": [
                  "ki",
                  "tap"
                ]
              }
            ]
          }
        },
        {
          "title": "Harf Çizim Tahtası",
          "icon": "✏️",
          "badge": "🖍️ Çizim",
          "desc": "Kesikli kılavuz harflerin üzerinden geçerek yazma pratiği yap.",
          "engine": "cizim-tahtasi",
          "config": {
            "guides": [
              "a",
              "e",
              "b",
              "d",
              "l",
              "m",
              "n",
              ""
            ]
          }
        },
        {
          "title": "İlk Okuma & Odak Cetveli",
          "icon": "📖",
          "badge": "📏 Odak",
          "desc": "Satır atlamadan hece renkli kısa metinler oku.",
          "engine": "odakli-okuma",
          "config": {
            "samples": [
              {
                "title": "🐱 Minik Kedi",
                "text": "Ela eve geldi. Minik kedi süt içti. Kedi top ile oynadı."
              },
              {
                "title": "🌳 Parkta Oyun",
                "text": "Ali ile Ece parka gitti. Salıncakta sallandılar. Çok mutlu oldular."
              }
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
      "desc": "Onluk-birlik basamak kavramı ve tam/yarım saatleri okuma.",
      "topics": [
        {
          "title": "Onluk ve Birlik (Basamaklar)",
          "icon": "🧱",
          "badge": "🎬 Animasyon",
          "desc": "İki basamaklı sayıları onluk ve birlik olarak hem sayı hem yazıyla ayır.",
          "engine": "sayi-basamaklari",
          "config": {
            "maxDigits": 2,
            "defaultNum": 47,
            "presets": [
              {
                "num": 15,
                "label": "15"
              },
              {
                "num": 47,
                "label": "47"
              },
              {
                "num": 60,
                "label": "60"
              },
              {
                "num": 89,
                "label": "89"
              }
            ]
          }
        },
        {
          "title": "Saatleri Öğreniyorum",
          "icon": "⏰",
          "badge": "🎬 Animasyon",
          "desc": "Akrep ve yelkovanı oynatarak tam ve yarım saatleri dinle.",
          "engine": "saat-okuma"
        }
      ]
    },
    {
      "id": "hayat",
      "name": "Hayat Bilgisi",
      "icon": "🌍",
      "color": "#16A34A",
      "soft": "#DCFCE7",
      "desc": "Doğada gece-gündüz oluşumu ve güvenli yaşam.",
      "topics": [
        {
          "title": "Gece ve Gündüz Nasıl Oluşur?",
          "icon": "🌞",
          "badge": "🎬 Animasyon",
          "desc": "Dünya'nın kendi etrafında dönüşüyle gündüz ve geceyi izle.",
          "engine": "dunya-donusu"
        }
      ]
    }
  ]
};
