window.GRADE_DATA = {
  "grade": 6,
  "label": "6. Sınıf",
  "level": "Ortaokul",
  "color": "#2563EB",
  "soft": "#DBEAFE",
  "subtitle": "Güneş Sistemi, madde ve ısı, iletken devreler, Türkiye iklimi ve doğal sayılar.",
  "summary": "Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, İngilizce — 10 animasyonlu konu.",
  "subjects": [
    {
      "id": "fen",
      "name": "Fen Bilimleri",
      "icon": "🔬",
      "color": "#059669",
      "soft": "#D1FAE5",
      "desc": "Güneş Sistemi ve tutulmalar, madde ve ısı, elektrik iletimi.",
      "topics": [
        {
          "title": "Güneş Sistemi (İç & Dış Gezegenler)",
          "icon": "🪐",
          "badge": "🎬 Animasyon",
          "desc": "8 gezegenin Güneş etrafındaki yörünge hareketleri.",
          "engine": "gunes-sistemi"
        },
        {
          "title": "Madde ve Isı (Tanecikli Yapı)",
          "icon": "🔥",
          "badge": "🎬 Animasyon",
          "desc": "Katı, sıvı ve gaz taneciklerinin titreşim, öteleme ve dönme hareketi.",
          "engine": "maddenin-halleri"
        },
        {
          "title": "Elektrik İletimi ve Devre",
          "icon": "⚡",
          "badge": "🎬 Animasyon",
          "desc": "Devre elemanları ve elektron akışı simülasyonu.",
          "engine": "elektrik-devresi"
        }
      ]
    },
    {
      "id": "matematik",
      "name": "Matematik",
      "icon": "🔢",
      "color": "#2563EB",
      "soft": "#DBEAFE",
      "desc": "Doğal sayı çözümleme, bölükler ve kesirlerle modelleme.",
      "topics": [
        {
          "title": "Büyük Sayılar ve Çözümleme",
          "icon": "🧱",
          "badge": "🎬 Animasyon",
          "desc": "9 basamaklı sayıları çözümle ve bölük bölük sesli oku.",
          "engine": "sayi-basamaklari",
          "config": {
            "maxDigits": 9,
            "defaultNum": 64021908,
            "presets": [
              {
                "num": 64021908,
                "label": "64.021.908"
              },
              {
                "num": 12500400,
                "label": "12.500.400"
              },
              {
                "num": 803000512,
                "label": "803.000.512"
              }
            ]
          }
        },
        {
          "title": "Kesirler Modelleme",
          "icon": "🍕",
          "badge": "🎬 Animasyon",
          "desc": "Pay-payda ilişkisi ve görsel kesir karşılaştırma.",
          "engine": "kesirler"
        }
      ]
    },
    {
      "id": "sosyal",
      "name": "Sosyal Bilgiler",
      "icon": "🗺️",
      "color": "#EA580C",
      "soft": "#FFEDD5",
      "desc": "Yeryüzünde yaşam, Türkiye'nin iklimi ve Türk tarihine yolculuk.",
      "topics": [
        {
          "title": "Türkiye'de İklim ve Dağların Uzanışı",
          "icon": "⛰️",
          "badge": "🎬 Animasyon",
          "desc": "Karadeniz (paralel) ve Ege (dik) dağlarının yağışa etkisi.",
          "engine": "cografya-yagis"
        },
        {
          "title": "Türk Tarihine Yolculuk",
          "icon": "🐎",
          "badge": "🗓️ Şerit",
          "desc": "Asya Hunlarından Anadolu Selçuklularına zaman şeridi.",
          "engine": "tarih-zaman-seridi",
          "config": {
            "events": [
              {
                "year": "MÖ 220",
                "icon": "🏹",
                "title": "Asya Hun Devleti",
                "desc": "Tarihte bilinen ilk teşkilatlı Türk devletidir; Mete Han onlu sistemi kurdu."
              },
              {
                "year": "552",
                "icon": "🐺",
                "title": "Kök Türk Devleti",
                "desc": "Türk adını devlet adı olarak kullanan ilk devlettir; Orhun Yazıtları bırakıldı."
              },
              {
                "year": "1071",
                "icon": "⚔️",
                "title": "Malazgirt Zaferi",
                "desc": "Sultan Alparslan'ın zaferiyle Anadolu'nun kapıları Türklere açıldı."
              },
              {
                "year": "1077",
                "icon": "🕌",
                "title": "Türkiye Selçuklu Devleti",
                "desc": "Anadolu'da kervansaraylar, medreseler ve köprüler inşa edildi."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "turkce",
      "name": "Türkçe",
      "icon": "📚",
      "color": "#0284C7",
      "soft": "#E0F2FE",
      "desc": "Uzun metinlerde odak cetveli ile satır takibi ve sesli okuma.",
      "topics": [
        {
          "title": "Odaklı Okuma & Paragraf Cetveli",
          "icon": "📖",
          "badge": "📏 Odak",
          "desc": "Öğretmenin ders metnini ekleyip hece renkli okuma yapabileceği alan.",
          "engine": "odakli-okuma",
          "config": {
            "samples": [
              {
                "title": "🪐 Satürn'ün Halkaları",
                "text": "Satürn Güneş sisteminin en dikkat çekici gezegenlerinden biridir. Etrafındaki parlak halkalar milyonlarca buz ve kaya parçasından oluşur."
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
      "desc": "Weather, Emotions ve Occupations kelime kartları.",
      "topics": [
        {
          "title": "Weather & Seasons",
          "icon": "🌦️",
          "badge": "🔊 Sesli Kart",
          "desc": "Hava durumu ve mevsimler İngilizce telaffuz pratiği.",
          "engine": "ingilizce-kartlar",
          "config": {
            "cards": [
              {
                "emoji": "⛈️",
                "en": "Stormy",
                "tr": "Fırtınalı"
              },
              {
                "emoji": "🌫️",
                "en": "Foggy",
                "tr": "Sisli"
              },
              {
                "emoji": "🌬️",
                "en": "Windy",
                "tr": "Rüzgarlı"
              },
              {
                "emoji": "🥶",
                "en": "Freezing",
                "tr": "Dondurucu"
              },
              {
                "emoji": "🌸",
                "en": "Spring",
                "tr": "İlkbahar"
              },
              {
                "emoji": "🍂",
                "en": "Autumn",
                "tr": "Sonbahar"
              }
            ]
          }
        }
      ]
    }
  ]
};
