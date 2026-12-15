window.GRADE_DATA = {
  "grade": 8,
  "label": "8. Sınıf",
  "level": "Ortaokul (LGS)",
  "color": "#0F766E",
  "soft": "#CCFBF1",
  "subtitle": "LGS hazırlığına uygun mevsimler-iklim, fotosentez, doğrusal denklemler ve T.C. İnkılap Tarihi.",
  "summary": "Türkçe, Matematik, Fen Bilimleri (Fotosentez & Mevsimler), İnkılap Tarihi, İngilizce.",
  "subjects": [
    {
      "id": "fen",
      "name": "Fen Bilimleri",
      "icon": "🧬",
      "color": "#0F766E",
      "soft": "#CCFBF1",
      "desc": "Mevsimler ve iklim, enerji dönüşümleri (fotosentez) ve madde.",
      "topics": [
        {
          "title": "Fotosentez & Enerji Dönüşümleri",
          "icon": "🌱",
          "badge": "⭐ LGS Animasyon",
          "desc": "Gündüz/Gece geçişiyle ışık, su (H₂O), CO₂ ve O₂ akışını gözlemle.",
          "engine": "fotosentez"
        },
        {
          "title": "Dünya'nın Dönüşü, Gece-Gündüz ve İklim",
          "icon": "🌍",
          "badge": "🎬 Animasyon",
          "desc": "Dünya'nın ekseni etrafındaki hareketini hız kontrollü izle.",
          "engine": "dunya-donusu"
        },
        {
          "title": "İklim ve Yamaç Yağışları",
          "icon": "⛰️",
          "badge": "🎬 Animasyon",
          "desc": "Yükselip soğuyan nemli havanın yağış oluşturması.",
          "engine": "cografya-yagis"
        }
      ]
    },
    {
      "id": "matematik",
      "name": "Matematik",
      "icon": "📐",
      "color": "#2563EB",
      "soft": "#DBEAFE",
      "desc": "Doğrusal denklemler, terazi modeli ve sayı çözümleme.",
      "topics": [
        {
          "title": "Doğrusal Denklemler (Terazi Modeli)",
          "icon": "⚖️",
          "badge": "🎬 Animasyon",
          "desc": "Bilinmeyeni yalnız bırakma adımlarını görselleştir.",
          "engine": "denklem-terazi"
        },
        {
          "title": "Büyük Sayılar ve Basamak Çözümleme",
          "icon": "🧱",
          "badge": "🎬 Animasyon",
          "desc": "Onun kuvvetleriyle çözümleme temeli için basamak ayırma.",
          "engine": "sayi-basamaklari",
          "config": {
            "maxDigits": 9,
            "defaultNum": 304500820,
            "presets": [
              {
                "num": 304500820,
                "label": "304.500.820"
              },
              {
                "num": 75000000,
                "label": "75.000.000"
              },
              {
                "num": 102030405,
                "label": "102.030.405"
              }
            ]
          }
        }
      ]
    },
    {
      "id": "inkilap",
      "name": "T.C. İnkılap Tarihi",
      "icon": "🇹🇷",
      "color": "#DC2626",
      "soft": "#FEE2E2",
      "desc": "Bir Kahraman Doğuyor'dan Cumhuriyet'in ilanına kronolojik akış.",
      "topics": [
        {
          "title": "Millî Mücadele & Cumhuriyet Kronolojisi",
          "icon": "🗓️",
          "badge": "⭐ LGS Şerit",
          "desc": "1919–1923 arası tüm kritik tarihleri adım adım ve sesli incele.",
          "engine": "tarih-zaman-seridi",
          "config": {
            "events": [
              {
                "year": "19 Mayıs 1919",
                "icon": "🚢",
                "title": "Samsun'a Çıkış",
                "desc": "Mustafa Kemal 9. Ordu Müfettişi olarak Samsun'a çıktı ve Milli Mücadele fiilen başladı."
              },
              {
                "year": "22 Haziran 1919",
                "icon": "📜",
                "title": "Amasya Genelgesi",
                "desc": "Kurtuluş Savaşı'nın amacı, gerekçesi ve yöntemi ilk kez belirlendi."
              },
              {
                "year": "23 Temmuz 1919",
                "icon": "🏛️",
                "title": "Erzurum Kongresi",
                "desc": "Milli sınırlar içinde vatanın bölünmez bir bütün olduğu ilan edildi."
              },
              {
                "year": "4 Eylül 1919",
                "icon": "🤝",
                "title": "Sivas Kongresi",
                "desc": "Tüm cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adı altında birleşti."
              },
              {
                "year": "23 Nisan 1920",
                "icon": "🏛️",
                "title": "TBMM'nin Açılışı",
                "desc": "Egemenlik kayıtsız şartsız milletindir ilkesiyle yeni Türk devleti kuruldu."
              },
              {
                "year": "24 Temmuz 1923",
                "icon": "✍️",
                "title": "Lozan Barış Antlaşması",
                "desc": "Yeni Türk devletinin tam bağımsızlığı tüm dünyaca tanındı."
              },
              {
                "year": "29 Ekim 1923",
                "icon": "🇹🇷",
                "title": "Cumhuriyet'in İlanı",
                "desc": "Devletin yönetim şekli Cumhuriyet olarak ilan edildi."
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
      "desc": "LGS uzun paragraf sorularında odak cetveli ile satır atlamadan okuma.",
      "topics": [
        {
          "title": "LGS Paragraf Odaklı Okuma",
          "icon": "📖",
          "badge": "📏 Odak",
          "desc": "Uzun paragrafları yapıştırıp odak cetveli ve sesli okuma ile çalış.",
          "engine": "odakli-okuma",
          "config": {
            "samples": [
              {
                "title": "🌱 Fotosentez ve Yaşam",
                "text": "Üretici canlılar güneş enerjisini kimyasal enerjiye dönüştürerek ekosistemdeki yaşamın devamlılığını sağlar. Işık enerjisi yardımıyla su ve karbondioksit birleşir, besin ve oksijen açığa çıkar."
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
      "desc": "Friendship, Science ve Natural Forces LGS kelime kartları.",
      "topics": [
        {
          "title": "Science & Natural Forces (LGS)",
          "icon": "🧪",
          "badge": "🔊 Sesli Kart",
          "desc": "LGS'de sık çıkan bilim ve doğa olayları kelimeleri.",
          "engine": "ingilizce-kartlar",
          "config": {
            "cards": [
              {
                "emoji": "🔬",
                "en": "Experiment",
                "tr": "Deney"
              },
              {
                "emoji": "💡",
                "en": "Invention",
                "tr": "İcat"
              },
              {
                "emoji": "🧭",
                "en": "Discovery",
                "tr": "Keşif"
              },
              {
                "emoji": "🌋",
                "en": "Volcano",
                "tr": "Yanardağ"
              },
              {
                "emoji": "🌊",
                "en": "Flood",
                "tr": "Sel"
              },
              {
                "emoji": "🌍",
                "en": "Earthquake",
                "tr": "Deprem"
              }
            ]
          }
        }
      ]
    }
  ]
};
