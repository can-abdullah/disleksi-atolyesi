window.GRADE_DATA = {
  "grade": 5,
  "label": "5. Sınıf",
  "level": "Ortaokul",
  "color": "#0284C7",
  "soft": "#E0F2FE",
  "subtitle": "Milyonlar (9 basamaklı sayılar), kesirler, Güneş Sistemi, maddenin değişimi ve Karadeniz/Ege iklimi.",
  "summary": "Türkçe, Matematik (Sayı Basamakları), Fen Bilimleri, Sosyal Bilgiler, İngilizce.",
  "subjects": [
    {
      "id": "matematik",
      "name": "Matematik",
      "icon": "🔢",
      "color": "#0284C7",
      "soft": "#E0F2FE",
      "desc": "Milyonlar (9 basamaklı sayılar), bölükler, basamak değeri ve kesirler.",
      "topics": [
        {
          "title": "Sayı Basamakları & Bölükler (Milyonlar)",
          "icon": "🧱",
          "badge": "⭐ Öne Çıkan",
          "desc": "Hem sayıdan hem Türkçe yazıdan 9 basamağa kadar anında basamak ve bölük ayırma animasyonu!",
          "engine": "sayi-basamaklari",
          "config": {
            "maxDigits": 9,
            "defaultNum": 5243182,
            "presets": [
              {
                "num": 5243182,
                "label": "5.243.182"
              },
              {
                "num": 408056,
                "label": "408.056"
              },
              {
                "num": 90215043,
                "label": "90.215.043"
              },
              {
                "num": 700000008,
                "label": "700.000.008"
              }
            ]
          }
        },
        {
          "title": "Kesirler ve Denk Modelleme",
          "icon": "🍕",
          "badge": "🎬 Animasyon",
          "desc": "Pizza ve çikolata modeliyle pay-payda ve mini görevler.",
          "engine": "kesirler"
        }
      ]
    },
    {
      "id": "sosyal",
      "name": "Sosyal Bilgiler",
      "icon": "⛰️",
      "color": "#EA580C",
      "soft": "#FFEDD5",
      "desc": "Ülkemizde yer şekilleri, Karadeniz ve Ege iklim farkı, Anadolu uygarlıkları.",
      "topics": [
        {
          "title": "Karadeniz & Ege: Dağlar ve Yamaç Yağışı",
          "icon": "🌧️",
          "badge": "🎬 Animasyon",
          "desc": "Karadeniz'de kıyıya paralel dik dağların yamaç yağışı ile Ege'de kıyıya dik dağların karşılaştırması.",
          "engine": "cografya-yagis"
        },
        {
          "title": "Anadolu Uygarlıkları Zaman Şeridi",
          "icon": "🏺",
          "badge": "🗓️ Şerit",
          "desc": "Hitit, Frig, Lidya, İyon ve Urartuların tarihsel sıralaması.",
          "engine": "tarih-zaman-seridi",
          "config": {
            "events": [
              {
                "year": "MÖ 1650",
                "icon": "🦁",
                "title": "Hititler",
                "desc": "Başkenti Hattuşaş olan Hititler, ilk yazılı antlaşma olan Kadeş'i imzaladı."
              },
              {
                "year": "MÖ 900",
                "icon": "🏰",
                "title": "Urartular",
                "desc": "Van Gölü çevresinde taş işçiliği ve su kanallarıyla öne çıktılar."
              },
              {
                "year": "MÖ 750",
                "icon": "🌾",
                "title": "Frigler",
                "desc": "Tarım ve hayvancılığa büyük önem verdiler; çengelli iğneyi (fibula) buldular."
              },
              {
                "year": "MÖ 680",
                "icon": "🪙",
                "title": "Lidyalılar",
                "desc": "Parayı icat ederek takas dönemini bitirdiler ve Kral Yolu'nu kullandılar."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "fen",
      "name": "Fen Bilimleri",
      "icon": "🔬",
      "color": "#059669",
      "soft": "#D1FAE5",
      "desc": "Güneş Sistemi, maddenin halleri, su döngüsü ve elektrik devreleri.",
      "topics": [
        {
          "title": "Güneş, Dünya ve Gezegenler",
          "icon": "🪐",
          "badge": "🎬 Animasyon",
          "desc": "Güneş etrafında dönen gezegenleri tıkla ve özelliklerini dinle.",
          "engine": "gunes-sistemi"
        },
        {
          "title": "Maddenin Değişimi (Katı-Sıvı-Gaz)",
          "icon": "🧪",
          "badge": "🎬 Animasyon",
          "desc": "Erime, donma, kaynama ve tanecik hareketi animasyonu.",
          "engine": "maddenin-halleri"
        },
        {
          "title": "Basit Elektrik Devresi ve Parlaklık",
          "icon": "💡",
          "badge": "🎬 Animasyon",
          "desc": "Pil sayısı arttıkça ampul parlaklığı nasıl değişir?",
          "engine": "elektrik-devresi"
        },
        {
          "title": "Su Döngüsü",
          "icon": "💧",
          "badge": "🎬 Animasyon",
          "desc": "Buharlaşma ve yoğuşma aşamalarını sıcaklıkla test et.",
          "engine": "su-dongusu"
        }
      ]
    },
    {
      "id": "turkce",
      "name": "Türkçe",
      "icon": "📚",
      "color": "#2563EB",
      "soft": "#DBEAFE",
      "desc": "Akıcı paragraf okuma, hece renklendirme ve odak cetveli.",
      "topics": [
        {
          "title": "Odaklı Okuma & Cetvel",
          "icon": "📖",
          "badge": "📏 Odak",
          "desc": "Karadeniz iklimi metni veya öğretmenin kendi metniyle okuma çalışması.",
          "engine": "odakli-okuma",
          "config": {
            "samples": [
              {
                "title": "🌊 Karadeniz Yağmuru",
                "text": "Karadeniz kıyılarında dağlar denize paralel uzanır. Denizden gelen nemli bulutlar dik yamaçlara çarpıp yükselir. Bu yüzden kıyılarda her mevsim bol yağış görülür ve ormanlar yemyeşil kalır."
              },
              {
                "title": "🪐 Uzay Merakı",
                "text": "Bilim insanları teleskoplarla uzak gezegenleri inceler. Her gezegen Güneş'in etrafında kendi yörüngesinde belirli bir hızla dolanır."
              }
            ]
          }
        },
        {
          "title": "Görsel Dikkat: Harf Avı",
          "icon": "🔍",
          "badge": "🎮 Oyun",
          "desc": "Hızlı okuma öncesi göz takip ve dikkat ısınması.",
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
        }
      ]
    },
    {
      "id": "ingilizce",
      "name": "İngilizce",
      "icon": "🇬🇧",
      "color": "#7C3AED",
      "soft": "#F3E8FF",
      "desc": "My Town, Games and Hobbies, Health kelime kartları.",
      "topics": [
        {
          "title": "My Town & Places",
          "icon": "🏙️",
          "badge": "🔊 Sesli Kart",
          "desc": "Şehirdeki yerleri İngilizce dinle ve eşleştir.",
          "engine": "ingilizce-kartlar",
          "config": {
            "cards": [
              {
                "emoji": "🏥",
                "en": "Hospital",
                "tr": "Hastane"
              },
              {
                "emoji": "📚",
                "en": "Library",
                "tr": "Kütüphane"
              },
              {
                "emoji": "🥖",
                "en": "Bakery",
                "tr": "Fırın"
              },
              {
                "emoji": "💊",
                "en": "Pharmacy",
                "tr": "Eczane"
              },
              {
                "emoji": "🎬",
                "en": "Cinema",
                "tr": "Sinema"
              },
              {
                "emoji": "📮",
                "en": "Post office",
                "tr": "Postane"
              }
            ]
          }
        }
      ]
    }
  ]
};
