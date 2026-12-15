window.GRADE_DATA = {
  "grade": 3,
  "label": "3. Sınıf",
  "level": "İlkokul",
  "color": "#D97706",
  "soft": "#FEF3C7",
  "subtitle": "3 basamaklı sayılar, kesirler, madde ve elektrik devreleri ile ilk Fen Bilimleri dersleri.",
  "summary": "Türkçe, Matematik, Fen Bilimleri, Hayat Bilgisi, İngilizce — 11 animasyonlu konu.",
  "subjects": [
    {
      "id": "turkce",
      "name": "Türkçe",
      "icon": "📚",
      "color": "#D97706",
      "soft": "#FEF3C7",
      "desc": "Heceler, okuma akıcılığı ve harf ayırt etme.",
      "topics": [
        {
          "title": "Harf Avı (s/ş, c/ç, b/d)",
          "icon": "🔍",
          "badge": "🎮 Oyun",
          "desc": "Noktalı ve benzer harflerde görsel dikkat geliştirme.",
          "engine": "harf-avi",
          "config": {
            "pairs": [
              [
                "b",
                "d"
              ],
              [
                "s",
                "ş"
              ],
              [
                "c",
                "ç"
              ],
              [
                "u",
                "ü"
              ]
            ]
          }
        },
        {
          "title": "Çok Heceli Kelime Atölyesi",
          "icon": "🧩",
          "badge": "🔊 Sesli",
          "desc": "3 ve 4 heceli kelimeleri doğru sırayla birleştir.",
          "engine": "hece-atolyesi",
          "config": {
            "words": [
              {
                "emoji": "🐢",
                "word": "kaplumbağa",
                "syls": [
                  "kap",
                  "lum",
                  "ba",
                  "ğa"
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
                "emoji": "💻",
                "word": "bilgisayar",
                "syls": [
                  "bil",
                  "gi",
                  "sa",
                  "yar"
                ]
              },
              {
                "emoji": "🍓",
                "word": "çilekli",
                "syls": [
                  "çi",
                  "lek",
                  "li"
                ]
              }
            ]
          }
        },
        {
          "title": "Odaklı Okuma & Hece Renklendirme",
          "icon": "📖",
          "badge": "📏 Odak",
          "desc": "Paragraf okurken satır takibi ve sesli destek.",
          "engine": "odakli-okuma",
          "config": {
            "samples": [
              {
                "title": "🚀 Küçük Astronot",
                "text": "Ege pencereden parlak yıldızlara bakmayı çok severdi. Bir gece hayalinde mavi roketle Ay yüzeyine indi. Orada yer çekiminin ne kadar hafif olduğunu fark etti."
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
      "desc": "Üç basamaklı sayılar, birim kesirler ve zaman ölçme.",
      "topics": [
        {
          "title": "Üç Basamaklı Sayı Basamakları",
          "icon": "🧱",
          "badge": "🎬 Animasyon",
          "desc": "Yüzler, onlar ve birler basamağını sayı ve yazıyla çözümle.",
          "engine": "sayi-basamaklari",
          "config": {
            "maxDigits": 3,
            "defaultNum": 754,
            "presets": [
              {
                "num": 205,
                "label": "205"
              },
              {
                "num": 480,
                "label": "480"
              },
              {
                "num": 754,
                "label": "754"
              },
              {
                "num": 912,
                "label": "912"
              }
            ]
          }
        },
        {
          "title": "Birim Kesirler & Pay-Payda",
          "icon": "🍕",
          "badge": "🎬 Animasyon",
          "desc": "Pay ve paydayı görsel modellerle öğren.",
          "engine": "kesirler"
        },
        {
          "title": "Zamanı Ölçme (Saatler)",
          "icon": "⏰",
          "badge": "🎬 Animasyon",
          "desc": "Analog ve dijital saat pratiği.",
          "engine": "saat-okuma"
        }
      ]
    },
    {
      "id": "fen",
      "name": "Fen Bilimleri",
      "icon": "🔬",
      "color": "#059669",
      "soft": "#D1FAE5",
      "desc": "Gezegenimiz Dünya, maddenin halleri ve elektrikli araçlar.",
      "topics": [
        {
          "title": "Gezegenimizi Tanıyalım",
          "icon": "🌍",
          "badge": "🎬 Animasyon",
          "desc": "Dünya'nın şekli ve dönüşüyle gece-gündüz oluşumu.",
          "engine": "dunya-donusu"
        },
        {
          "title": "Maddenin Halleri (Katı-Sıvı-Gaz)",
          "icon": "🧊",
          "badge": "🎬 Animasyon",
          "desc": "Sıcaklık sürgüsüyle katı, sıvı ve gaz hallerini izle.",
          "engine": "maddenin-halleri"
        },
        {
          "title": "Elektrikli Araçlar ve Devre",
          "icon": "💡",
          "badge": "🎬 Animasyon",
          "desc": "Anahtarı açıp kapatarak ampulün nasıl yandığını gör.",
          "engine": "elektrik-devresi"
        }
      ]
    },
    {
      "id": "hayat",
      "name": "Hayat Bilgisi",
      "icon": "🏛️",
      "color": "#0284C7",
      "soft": "#E0F2FE",
      "desc": "Atatürk'ün hayatı ve ülkemizin değerleri.",
      "topics": [
        {
          "title": "Atatürk'ün Hayatından Kesitler",
          "icon": "🇹🇷",
          "badge": "🗓️ Şerit",
          "desc": "Selanik'ten Cumhuriyet'e kronolojik yolculuk.",
          "engine": "tarih-zaman-seridi",
          "config": {
            "events": [
              {
                "year": "1881",
                "icon": "🏠",
                "title": "Selanik'te Doğumu",
                "desc": "Mustafa Kemal 1881 yılında Selanik'te dünyaya geldi."
              },
              {
                "year": "1919",
                "icon": "🚢",
                "title": "Samsun'a Çıkış",
                "desc": "19 Mayıs 1919'da Milli Mücadele'yi başlattı."
              },
              {
                "year": "1920",
                "icon": "🏛️",
                "title": "TBMM'nin Açılışı",
                "desc": "23 Nisan 1920'de Ankara'da Türkiye Büyük Millet Meclisi açıldı."
              },
              {
                "year": "1923",
                "icon": "🇹🇷",
                "title": "Cumhuriyet'in İlanı",
                "desc": "29 Ekim 1923'te Cumhuriyet ilan edildi ve ilk Cumhurbaşkanı oldu."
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
      "desc": "Duygular, aile ve oyuncaklar kelime kartları.",
      "topics": [
        {
          "title": "Feelings & Weather",
          "icon": "😊",
          "badge": "🔊 Sesli Kart",
          "desc": "Duygu ve hava durumu kelimelerini sesli öğren.",
          "engine": "ingilizce-kartlar",
          "config": {
            "cards": [
              {
                "emoji": "😊",
                "en": "Happy",
                "tr": "Mutlu"
              },
              {
                "emoji": "😢",
                "en": "Sad",
                "tr": "Üzgün"
              },
              {
                "emoji": "☀️",
                "en": "Sunny",
                "tr": "Güneşli"
              },
              {
                "emoji": "🌧️",
                "en": "Rainy",
                "tr": "Yağmurlu"
              },
              {
                "emoji": "❄️",
                "en": "Snowy",
                "tr": "Karlı"
              },
              {
                "emoji": "⚡",
                "en": "Energetic",
                "tr": "Enerjik"
              }
            ]
          }
        }
      ]
    }
  ]
};
