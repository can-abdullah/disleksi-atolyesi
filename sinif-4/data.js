window.GRADE_DATA = {
  "grade": 4,
  "label": "4. Sınıf",
  "level": "İlkokul",
  "color": "#16A34A",
  "soft": "#DCFCE7",
  "subtitle": "Binler bölüğü (4-6 basamaklı sayılar), kesirler, elektrik devreleri ve ilk Sosyal Bilgiler konuları.",
  "summary": "Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, İngilizce — 11 animasyonlu konu.",
  "subjects": [
    {
      "id": "turkce",
      "name": "Türkçe",
      "icon": "📚",
      "color": "#16A34A",
      "soft": "#DCFCE7",
      "desc": "Anlayarak akıcı okuma, odak cetveli ve görsel dikkat.",
      "topics": [
        {
          "title": "Odaklı Metin Okuma & Cetvel",
          "icon": "📖",
          "badge": "📏 Odak",
          "desc": "Kendi ders metninizi yapıştırın veya örnek metinlerle çalışın.",
          "engine": "odakli-okuma",
          "config": {
            "samples": [
              {
                "title": "🌊 Su Damlasının Yolculuğu",
                "text": "Güneş ışınları denizi ısıttığında minik su damlası buharlaşıp gökyüzüne yükseldi. Soğuk rüzgarla karşılaşınca buluta dönüştü ve dağlara yağmur olarak geri döndü."
              }
            ]
          }
        },
        {
          "title": "Görsel Dikkat: Harf Avı",
          "icon": "🔍",
          "badge": "🎮 Oyun",
          "desc": "Hızlı tarama ve harf ayırt etme egzersizi.",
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
                "o",
                "ö"
              ]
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
      "desc": "4, 5 ve 6 basamaklı doğal sayılar (Binler Bölüğü) ve kesirler.",
      "topics": [
        {
          "title": "4–6 Basamaklı Sayı Basamakları",
          "icon": "🧱",
          "badge": "🎬 Animasyon",
          "desc": "Binler ve Birler bölüğünü sayı ve yazıyla çözümle.",
          "engine": "sayi-basamaklari",
          "config": {
            "maxDigits": 6,
            "defaultNum": 428516,
            "presets": [
              {
                "num": 4520,
                "label": "4.520"
              },
              {
                "num": 38045,
                "label": "38.045"
              },
              {
                "num": 428516,
                "label": "428.516"
              },
              {
                "num": 900070,
                "label": "900.070"
              }
            ]
          }
        },
        {
          "title": "Kesirler ve Modeller",
          "icon": "🍕",
          "badge": "🎬 Animasyon",
          "desc": "Basit kesirler ve görev modülü.",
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
      "desc": "Dünya'nın hareketleri, maddenin halleri, su döngüsü ve basit elektrik devresi.",
      "topics": [
        {
          "title": "Dünya'nın Dönüşü (Gece-Gündüz)",
          "icon": "🌍",
          "badge": "🎬 Animasyon",
          "desc": "Dünya'nın kendi ekseni etrafında batıdan doğuya dönüşü.",
          "engine": "dunya-donusu"
        },
        {
          "title": "Maddenin Halleri ve Isı",
          "icon": "🧊",
          "badge": "🎬 Animasyon",
          "desc": "Erime ve buharlaşma sırasında taneciklerin hareketini izle.",
          "engine": "maddenin-halleri"
        },
        {
          "title": "Basit Elektrik Devresi",
          "icon": "💡",
          "badge": "🎬 Animasyon",
          "desc": "Pil, anahtar ve ampul etkileşimli devre laboratuvarı.",
          "engine": "elektrik-devresi"
        },
        {
          "title": "Doğada Su Döngüsü",
          "icon": "💧",
          "badge": "🎬 Animasyon",
          "desc": "Buharlaşma, yoğuşma ve yağış döngüsü.",
          "engine": "su-dongusu"
        }
      ]
    },
    {
      "id": "sosyal",
      "name": "Sosyal Bilgiler",
      "icon": "🗺️",
      "color": "#EA580C",
      "soft": "#FFEDD5",
      "desc": "İklim özellikleri ve Millî Mücadele kronolojisi.",
      "topics": [
        {
          "title": "Hava Olayları ve Yamaç Yağışı",
          "icon": "⛰️",
          "badge": "🎬 Animasyon",
          "desc": "Karadeniz ve Ege kıyılarında rüzgar ve yağışın farkını izle.",
          "engine": "cografya-yagis"
        },
        {
          "title": "Millî Mücadele Yolculuğu",
          "icon": "🇹🇷",
          "badge": "🗓️ Şerit",
          "desc": "Kurtuluş Savaşı'nın önemli dönüm noktaları.",
          "engine": "tarih-zaman-seridi",
          "config": {
            "events": [
              {
                "year": "1919",
                "icon": "🚢",
                "title": "Samsun'a Çıkış",
                "desc": "Mustafa Kemal Paşa 19 Mayıs 1919'da Samsun'a çıktı."
              },
              {
                "year": "1920",
                "icon": "🏛️",
                "title": "TBMM Açıldı",
                "desc": "23 Nisan 1920'de milletin iradesini temsil eden meclis açıldı."
              },
              {
                "year": "1921",
                "icon": "⚔️",
                "title": "Sakarya Meydan Muharebesi",
                "desc": "Ordumuz büyük bir savunma zaferi kazandı."
              },
              {
                "year": "1922",
                "icon": "🏆",
                "title": "Büyük Taarruz",
                "desc": "30 Ağustos'ta Başkomutanlık Meydan Muharebesi kazanıldı."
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
      "desc": "Sınıf kuralları, ülkeler ve hobiler.",
      "topics": [
        {
          "title": "Free Time & Jobs",
          "icon": "⚽",
          "badge": "🔊 Sesli Kart",
          "desc": "Hobiler ve meslekler sesli kelime kartları.",
          "engine": "ingilizce-kartlar",
          "config": {
            "cards": [
              {
                "emoji": "👩‍🏫",
                "en": "Teacher",
                "tr": "Öğretmen"
              },
              {
                "emoji": "👩‍⚕️",
                "en": "Doctor",
                "tr": "Doktor"
              },
              {
                "emoji": "⚽",
                "en": "Playing football",
                "tr": "Futbol oynamak"
              },
              {
                "emoji": "🎨",
                "en": "Drawing",
                "tr": "Resim çizmek"
              },
              {
                "emoji": "🏊",
                "en": "Swimming",
                "tr": "Yüzmek"
              },
              {
                "emoji": "🎸",
                "en": "Playing guitar",
                "tr": "Gitar çalmak"
              }
            ]
          }
        }
      ]
    }
  ]
};
