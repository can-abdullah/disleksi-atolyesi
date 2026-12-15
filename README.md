# Disleksi & Müfredat Atölyesi (1–8. Sınıf Modüler PWA)

## Klasör Yapısı
- `index.html`: Öğretmen ana paneli (1–8. sınıf klasörleri ve tek tıkla öğrenci linki kopyalama)
- `ortak/style.css` ve `ortak/engine.js`: Tüm sınıfların kullandığı ortak tasarım ve 17 etkileşimli ders animasyonu motoru
- `sinif-1/` ... `sinif-8/`: Her sınıf için tamamen izole öğrenci klasörü (`index.html`, `data.js`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`)

## Öğrenciye Paylaşma
Öğretmen panelindeki **"📋 Öğrenci Linki"** butonuna tıklayarak ilgili sınıfın linkini (örneğin `.../sinif-5/`) kopyalayıp veliye gönderin. Veli telefonunda **"Ana Ekrana Ekle"** dediğinde yalnızca o sınıfın uygulaması ve materyalleri cihaza kurulur.
