# 🏭 HR Desk 360 · Fabrika İK Analitik Paneli

Bir üretim fabrikasının insan kaynakları verilerini tek ekranda toplayan bir analitik panel. Dört modülden oluşur: **personel analitiği**, **devamsızlık ve izin analizi**, **performans ve yetkinlik takibi** ve **işe alım hunisi**. Uygulama ilk açılışta gerçekçi demo verisiyle gelir; yeni kayıt eklenebilir, silinebilir ve tüm grafikler anında güncellenir.

🔗 **Canlı demo:** https://SITE-ADINIZ.netlify.app _(yayına aldıktan sonra kendi linkinizle değiştirin)_

![Personel sekmesi](docs/personel.png)

## ✨ Özellikler

### 👷 1. Personel analitiği
- Çalışan ekleme (ad, departman, vardiya, pozisyon, işe giriş tarihi), "ayrıldı" olarak işaretleme ve silme
- Özet kartları: **aktif çalışan**, **turnover oranı**, **ortalama kıdem**, son 90 günde katılanlar
- Grafikler: departman dağılımı, vardiya dağılımı, kıdem dağılımı
- İsimle arama ve departmana göre filtreleme

### 📅 2. Devamsızlık ve izin analizi
- Hastalık, mazeretsiz, ücretsiz izin ve yıllık izin kaydı ekleme / silme
- **Devamsızlık oranı** (son 6 ay, yıllık izin hariç)
- Son 6 ayın **aylık trend** grafiği ve türe göre dağılım
- **Riskli çalışan uyarısı:** Bradford Faktörü ile sık tekrarlanan devamsızlıkları otomatik tespit eder

### ⭐ 3. Performans ve yetkinlik takibi
- 1-5 arası puanla değerlendirme, eğitim ihtiyacı ve not ekleme
- **Departman ortalamaları** ve **eğitim ihtiyacı analizi** grafikleri
- Düşük performanslı çalışanları öne çıkaran sıralı liste

### 🧲 4. İşe alım hunisi
- Aday ekleme, "sonraki aşama" ile ilerletme, eleme
- Aşamalar: Başvuru → Ön Görüşme → Mülakat → Teklif → İşe Alındı
- **Aşamalar arası dönüşüm oranları** ve **pozisyon dolma süresi**

### Genel
- Tüm veriler tarayıcının **LocalStorage**'ında saklanır (sayfa yenilense de kaybolmaz)
- "Demo verisine dön" butonu ile başlangıç verilerine dönülebilir
- Telefon, tablet ve bilgisayarda düzgün görünen (responsive) tasarım

## 📐 Hesaplanan göstergeler

| Gösterge | Formül |
| --- | --- |
| Turnover oranı | Son 12 ayda ayrılan ÷ ortalama çalışan sayısı × 100 |
| Ortalama kıdem | Aktif çalışanların işe girişten bugüne geçen sürelerinin ortalaması |
| Devamsızlık oranı | Plansız kayıp gün ÷ (çalışan sayısı × 22 iş günü × 6 ay) × 100 |
| Bradford Faktörü | (devamsızlık sayısı)² × toplam gün · 100 ve üzeri = riskli |
| Dönüşüm oranı | Bir aşamaya ulaşan aday ÷ bir önceki aşamaya ulaşan aday × 100 |
| Dolma süresi | İşe alınan adayın başvuru tarihinden işe alım tarihine geçen gün |

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Ne için kullanıldı |
| --- | --- |
| [React 19](https://react.dev) | Kullanıcı arayüzü ve bileşenler |
| [Vite](https://vite.dev) | Geliştirme sunucusu ve derleme aracı |
| [Tailwind CSS 4](https://tailwindcss.com) | Stil ve tasarım |
| [Recharts](https://recharts.org) | Grafikler |
| LocalStorage | Verilerin tarayıcıda saklanması |
| [Netlify](https://netlify.com) | Canlıya alma (yayınlama) |

## 🚀 Kurulum

Bilgisayarınızda [Node.js](https://nodejs.org) (20.19 veya üzeri) kurulu olmalıdır.

```bash
git clone https://github.com/KULLANICI-ADINIZ/fabrika-ik-paneli.git
cd fabrika-ik-paneli
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın. Yayın için derleme: `npm run build` (çıktı `dist/` klasörüne yazılır).

## 📁 Klasör Yapısı

```
src/
├── App.jsx                  # Ana bileşen: verileri tutar, sekmeleri yönetir
├── main.jsx                 # Başlangıç noktası
├── index.css                # Tailwind ve ortak stiller
├── components/              # Tekrar kullanılan parçalar
│   ├── Baslik.jsx             # Üst başlık şeridi
│   ├── SekmeMenusu.jsx        # Modüller arası geçiş
│   ├── OzetKarti.jsx          # Büyük sayılı özet kartı
│   ├── Kutu.jsx               # Beyaz içerik kutusu
│   └── SutunGrafik.jsx        # Ortak sütun grafiği
├── sekmeler/                # Dört modül
│   ├── PersonelSekmesi.jsx
│   ├── DevamsizlikSekmesi.jsx
│   ├── PerformansSekmesi.jsx
│   └── IseAlimSekmesi.jsx
├── hooks/useLocalStorage.js # Veriyi LocalStorage'da saklayan hook
├── data/demoVeri.js         # İlk açılıştaki örnek veriler
└── utils/
    ├── hesaplamalar.js        # Tüm İK göstergelerinin formülleri
    ├── sabitler.js            # Departman, vardiya, aşama listeleri
    └── tarih.js               # Tarih yardımcıları
```

## 🤖 Yapay Zeka Kullanımı

Bu proje yapay zeka destekli geliştirme ile hazırlandı:

- **Claude** ile proje fikri, modüllerin kapsamı ve İK göstergelerinin formülleri (turnover, Bradford Faktörü, dönüşüm oranı) belirlendi; bileşenler adım adım birlikte yazıldı.
- **VS Code + GitHub Copilot** ile kod düzenlendi, açıklama satırları ve küçük düzeltmeler yapıldı.
- Kullanılan örnek istemler (prompt): _"Fabrika için İK analitik paneli tasarla, dört modül olsun"_, _"Devamsızlıkta riskli çalışanı nasıl tespit ederim?"_, _"Bu bileşende formu ve listeyi açıkla"_

## 📸 Ekran Görüntüleri

| Devamsızlık ve İzin | Performans | İşe Alım |
| --- | --- | --- |
| ![](docs/devamsizlik.png) | ![](docs/performans.png) | ![](docs/ise-alim.png) |

## 📝 Not

Uygulamadaki tüm kişi ve veriler **hayalidir**, eğitim amaçlı oluşturulmuştur.
