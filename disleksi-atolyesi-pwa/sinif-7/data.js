window.GRADE_DATA = {
  "grade": 7,
  "label": "7. Sınıf",
  "level": "Ortaokul",
  "color": "#7C3AED",
  "soft": "#F3E8FF",
  "subtitle": "Eşitlik ve denklem terazisi, Güneş Sistemi ve ötesi, elektrik devreleri ve Osmanlı tarihi.",
  "summary": "Türkçe, Matematik (Denklem Terazisi), Fen Bilimleri, Sosyal Bilgiler, İngilizce.",
  "subjects": [
    {
      "id": "matematik",
      "name": "Matematik",
      "icon": "⚖️",
      "color": "#7C3AED",
      "soft": "#F3E8FF",
      "desc": "Birinci dereceden bir bilinmeyenli denklemler ve rasyonel modeller.",
      "topics": [
        {
          "title": "Eşitlik ve Denklem Terazisi",
          "icon": "⚖️",
          "badge": "⭐ Animasyon",
          "desc": "Terazinin dengesini bozmadan adım adım x değerini bul!",
          "engine": "denklem-terazi"
        },
        {
          "title": "Rasyonel Sayı / Kesir Modelleme",
          "icon": "🍕",
          "badge": "🎬 Animasyon",
          "desc": "Pay ve payda ilişkisini görselleştir.",
          "engine": "kesirler"
        }
      ]
    },
    {
      "id": "fen",
      "name": "Fen Bilimleri",
      "icon": "🔬",
      "color": "#059669",
      "soft": "#D1FAE5",
      "desc": "Güneş Sistemi ve ötesi, saf maddeler ve elektrik devreleri.",
      "topics": [
        {
          "title": "Güneş Sistemi ve Uzay",
          "icon": "🪐",
          "badge": "🎬 Animasyon",
          "desc": "Gezegen yörüngeleri ve temel uzay bilgileri.",
          "engine": "gunes-sistemi"
        },
        {
          "title": "Elektrik Devreleri ve Akım",
          "icon": "⚡",
          "badge": "🎬 Animasyon",
          "desc": "Pil sayısı arttıkça akım ve ampul parlaklığı değişimi.",
          "engine": "elektrik-devresi"
        },
        {
          "title": "Maddenin Tanecikli Yapısı",
          "icon": "🧪",
          "badge": "🎬 Animasyon",
          "desc": "Sıcaklık değişimiyle tanecik hızlarının animasyonu.",
          "engine": "maddenin-halleri"
        }
      ]
    },
    {
      "id": "sosyal",
      "name": "Sosyal Bilgiler",
      "icon": "📜",
      "color": "#EA580C",
      "soft": "#FFEDD5",
      "desc": "Kültür ve Miras zaman şeridi, Türkiye'de iklim ve yerleşme.",
      "topics": [
        {
          "title": "Osmanlı Tarihi Dönüm Noktaları",
          "icon": "🏰",
          "badge": "🗓️ Şerit",
          "desc": "Kuruluştan modernleşmeye kronolojik özet.",
          "engine": "tarih-zaman-seridi",
          "config": {
            "events": [
              {
                "year": "1299",
                "icon": "🛡️",
                "title": "Osmanlı Beyliği'nin Kuruluşu",
                "desc": "Osman Bey tarafından Söğüt ve Domaniç çevresinde kuruldu."
              },
              {
                "year": "1453",
                "icon": "🏰",
                "title": "İstanbul'un Fethi",
                "desc": "Fatih Sultan Mehmet İstanbul'u fethederek Yeni Çağ'ı başlattı."
              },
              {
                "year": "1517",
                "icon": "🧭",
                "title": "Baharat Yolu Hakimiyeti",
                "desc": "Mısır Seferi ile önemli ticaret yolları kontrol altına alındı."
              },
              {
                "year": "1727",
                "icon": "🖨️",
                "title": "İlk Türk Matbaası",
                "desc": "İbrahim Müteferrika tarafından Lale Devri'nde kuruldu."
              }
            ]
          }
        },
        {
          "title": "Türkiye'de İklim ve Yerleşme",
          "icon": "⛰️",
          "badge": "🎬 Animasyon",
          "desc": "Yer şekillerinin yağış ve yerleşmeye etkisi.",
          "engine": "cografya-yagis"
        }
      ]
    },
    {
      "id": "turkce",
      "name": "Türkçe",
      "icon": "📚",
      "color": "#2563EB",
      "soft": "#DBEAFE",
      "desc": "Uzun paragraflarda dikkat ve satır takibi.",
      "topics": [
        {
          "title": "Odaklı Paragraf Okuma",
          "icon": "📖",
          "badge": "📏 Cetvel",
          "desc": "Satır atlamayı önleyen odak cetveli ve sesli okuma desteği.",
          "engine": "odakli-okuma",
          "config": {
            "samples": [
              {
                "title": "⚖️ Bilimde Denge",
                "text": "Matematikte bir denklem tıpkı iki kefeli bir terazi gibidir. Sol kefeden ne çıkarırsan sağ kefeden de aynısını çıkardığında denge hiç bozulmaz."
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
      "color": "#0284C7",
      "soft": "#E0F2FE",
      "desc": "Sports, Wild Animals ve Planets kelime kartları.",
      "topics": [
        {
          "title": "Planets & Science Words",
          "icon": "🚀",
          "badge": "🔊 Sesli Kart",
          "desc": "Uzay ve bilim İngilizce kelimeleri.",
          "engine": "ingilizce-kartlar",
          "config": {
            "cards": [
              {
                "emoji": "🪐",
                "en": "Planet",
                "tr": "Gezegen"
              },
              {
                "emoji": "🌌",
                "en": "Galaxy",
                "tr": "Galaksi"
              },
              {
                "emoji": "🔭",
                "en": "Telescope",
                "tr": "Teleskop"
              },
              {
                "emoji": "🚀",
                "en": "Spacecraft",
                "tr": "Uzay aracı"
              },
              {
                "emoji": "☄️",
                "en": "Comet",
                "tr": "Kuyruklu yıldız"
              },
              {
                "emoji": "🛰️",
                "en": "Satellite",
                "tr": "Uydu"
              }
            ]
          }
        }
      ]
    }
  ]
};
