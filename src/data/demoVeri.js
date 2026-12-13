// İlk açılışta gösterilen DEMO (örnek) veriler.
// Tarihler "bugünden kaç gün önce" olarak yazıldı; böylece veriler hep güncel görünür.
import { gunOnce } from '../utils/tarih'

// [ad, departman, vardiya, pozisyon, kaç gün önce işe girdi, kaç gün önce ayrıldı (yoksa null)]
const PERSONEL = [
  ['Ahmet Yılmaz', 'Üretim', 'Sabah (08-16)', 'Hat Şefi', 4200, null],
  ['Ayşe Demir', 'Kalite Kontrol', 'Sabah (08-16)', 'Kalite Mühendisi', 2100, null],
  ['Mehmet Kaya', 'Üretim', 'Gece (24-08)', 'Operatör', 380, null],
  ['Fatma Çelik', 'Üretim', 'Akşam (16-24)', 'Operatör', 900, null],
  ['Mustafa Şahin', 'Bakım-Onarım', 'Sabah (08-16)', 'Elektrik Teknisyeni', 3100, null],
  ['Zeynep Arslan', 'İdari İşler', 'Sabah (08-16)', 'İK Uzmanı', 1500, null],
  ['Emre Doğan', 'Lojistik', 'Akşam (16-24)', 'Forklift Operatörü', 650, null],
  ['Elif Kılıç', 'Kalite Kontrol', 'Akşam (16-24)', 'Kalite Teknisyeni', 240, null],
  ['Burak Aslan', 'Üretim', 'Sabah (08-16)', 'Operatör', 1800, null],
  ['Merve Öztürk', 'Lojistik', 'Sabah (08-16)', 'Depo Sorumlusu', 2700, null],
  ['Hasan Aydın', 'Üretim', 'Gece (24-08)', 'Operatör', 150, null],
  ['Selin Yıldız', 'İdari İşler', 'Sabah (08-16)', 'Muhasebe Uzmanı', 1100, null],
  ['Murat Koç', 'Bakım-Onarım', 'Akşam (16-24)', 'Mekanik Teknisyeni', 4800, null],
  ['Esra Kurt', 'Üretim', 'Akşam (16-24)', 'Operatör', 500, null],
  ['Ali Özdemir', 'Üretim', 'Gece (24-08)', 'Hat Şefi', 2500, null],
  ['Gül Polat', 'Kalite Kontrol', 'Gece (24-08)', 'Kalite Teknisyeni', 720, null],
  ['Kemal Erdoğan', 'Lojistik', 'Gece (24-08)', 'Forklift Operatörü', 300, null],
  ['Derya Aksoy', 'Üretim', 'Sabah (08-16)', 'Operatör', 1300, null],
  ['Serkan Uçar', 'Üretim', 'Akşam (16-24)', 'Operatör', 90, null],
  ['Pınar Güneş', 'Bakım-Onarım', 'Gece (24-08)', 'Elektrik Teknisyeni', 1000, null],
  ['Okan Tekin', 'Üretim', 'Sabah (08-16)', 'Operatör', 3600, null],
  ['Seda Bulut', 'Lojistik', 'Akşam (16-24)', 'Sevkiyat Uzmanı', 420, null],
  ['Volkan Ateş', 'Üretim', 'Gece (24-08)', 'Operatör', 60, null],
  ['Nur Karaca', 'İdari İşler', 'Sabah (08-16)', 'Satın Alma Uzmanı', 2000, null],
  ['Cem Aktaş', 'Kalite Kontrol', 'Sabah (08-16)', 'Kalite Şefi', 5200, null],
  ['Tuba Ekinci', 'Üretim', 'Akşam (16-24)', 'Operatör', 820, null],
  // Son bir yılda ayrılanlar (turnover hesabı için)
  ['Barış Yalçın', 'Üretim', 'Gece (24-08)', 'Operatör', 600, 40],
  ['Cansu Er', 'Lojistik', 'Akşam (16-24)', 'Forklift Operatörü', 900, 120],
  ['Onur Sezer', 'Üretim', 'Sabah (08-16)', 'Operatör', 450, 200],
  ['İrem Taş', 'Kalite Kontrol', 'Gece (24-08)', 'Kalite Teknisyeni', 1200, 300],
]

export const demoCalisanlar = () =>
  PERSONEL.map(([ad, departman, vardiya, pozisyon, giris, cikis], i) => ({
    id: `c${i + 1}`,
    ad,
    departman,
    vardiya,
    pozisyon,
    iseGiris: gunOnce(giris),
    cikisTarihi: cikis === null ? null : gunOnce(cikis),
  }))

// [çalışan no, kaç gün önce, kaç gün sürdü, tür]
const DEVAMSIZLIK = [
  [19, 3, 1, 'Hastalık'],
  [5, 14, 1, 'Hastalık'],
  [2, 17, 3, 'Hastalık'],
  [8, 19, 3, 'Hastalık'],
  [16, 19, 3, 'Mazeretsiz'],
  [1, 21, 5, 'Yıllık İzin'],
  [12, 22, 15, 'Yıllık İzin'],
  [20, 23, 12, 'Yıllık İzin'],
  [19, 28, 2, 'Hastalık'],
  [11, 33, 1, 'Hastalık'],
  [3, 34, 3, 'Mazeretsiz'],
  [12, 41, 2, 'Mazeretsiz'],
  [23, 41, 8, 'Yıllık İzin'],
  [6, 49, 3, 'Hastalık'],
  [10, 49, 8, 'Yıllık İzin'],
  [11, 51, 1, 'Hastalık'],
  [25, 62, 3, 'Hastalık'],
  [21, 74, 3, 'Mazeretsiz'],
  [4, 75, 1, 'Hastalık'],
  [19, 76, 8, 'Yıllık İzin'],
  [5, 77, 1, 'Ücretsiz İzin'],
  [10, 79, 14, 'Yıllık İzin'],
  [13, 90, 2, 'Ücretsiz İzin'],
  [19, 90, 1, 'Hastalık'],
  [18, 93, 2, 'Hastalık'],
  [8, 98, 1, 'Ücretsiz İzin'],
  [11, 105, 2, 'Hastalık'],
  [22, 109, 2, 'Yıllık İzin'],
  [4, 110, 2, 'Hastalık'],
  [2, 114, 6, 'Yıllık İzin'],
  [19, 115, 1, 'Hastalık'],
  [11, 117, 2, 'Mazeretsiz'],
  [18, 117, 3, 'Yıllık İzin'],
  [13, 119, 3, 'Yıllık İzin'],
  [9, 122, 10, 'Yıllık İzin'],
  [11, 126, 2, 'Hastalık'],
  [4, 127, 1, 'Mazeretsiz'],
  [9, 130, 1, 'Hastalık'],
  [4, 134, 1, 'Mazeretsiz'],
  [3, 144, 1, 'Hastalık'],
  [11, 146, 2, 'Mazeretsiz'],
  [4, 147, 2, 'Hastalık'],
  [6, 149, 1, 'Hastalık'],
  [4, 150, 1, 'Yıllık İzin'],
  [18, 174, 2, 'Hastalık']
]

export const demoDevamsizliklar = () =>
  DEVAMSIZLIK.map(([no, once, gun, tur], i) => ({
    id: `d${i + 1}`,
    calisanId: `c${no}`,
    tarih: gunOnce(once),
    gun,
    tur,
  }))

// [çalışan no, puan (1-5), eğitim ihtiyacı, not]
const PERFORMANS = [
  [1, 4.6, 'Liderlik', 'Ekibini iyi yönetiyor, üst yönetim eğitimi önerilir'],
  [2, 4.4, 'Yok', ''],
  [3, 2.8, 'İş Sağlığı ve Güvenliği', 'KKD kullanımında eksikler var'],
  [4, 3.1, 'Teknik Beceri', ''],
  [5, 4.2, 'Yok', ''],
  [6, 4.0, 'Yok', ''],
  [7, 3.5, 'İş Sağlığı ve Güvenliği', 'Forklift sertifikası yenilenecek'],
  [8, 3.8, 'Kalite Sistemleri', ''],
  [9, 3.9, 'Yok', ''],
  [10, 4.1, 'Liderlik', ''],
  [11, 2.6, 'Teknik Beceri', 'Makine ayarlarında desteğe ihtiyaç duyuyor'],
  [12, 4.3, 'Yok', ''],
  [13, 4.7, 'Yok', 'Usta öğretici olarak görevlendirilebilir'],
  [14, 3.4, 'Teknik Beceri', ''],
  [15, 4.0, 'Liderlik', ''],
  [16, 3.6, 'Kalite Sistemleri', ''],
  [17, 3.2, 'İş Sağlığı ve Güvenliği', ''],
  [18, 3.7, 'Yok', ''],
  [20, 3.9, 'Teknik Beceri', ''],
  [21, 4.4, 'Yok', ''],
  [22, 3.3, 'Kalite Sistemleri', ''],
  [24, 4.1, 'Yok', ''],
  [25, 4.8, 'Yok', ''],
  [26, 2.9, 'Teknik Beceri', ''],
]

export const demoDegerlendirmeler = () =>
  PERFORMANS.map(([no, puan, egitim, not], i) => ({
    id: `p${i + 1}`,
    calisanId: `c${no}`,
    tarih: gunOnce(30 + (i % 4) * 7),
    puan,
    egitim,
    not,
  }))

// [ad, pozisyon, ulaştığı aşama, elendi mi, başvuru kaç gün önce, sonuç kaç gün önce]
const ADAYLAR = [
  ['Kaan Yurt', 'Operatör', 'İşe Alındı', false, 120, 92],
  ['Melis Ay', 'Operatör', 'İşe Alındı', false, 95, 61],
  ['Taner Su', 'Operatör', 'Teklif', false, 25, null],
  ['Hande Gök', 'Operatör', 'Mülakat', true, 60, 45],
  ['Rıza Bal', 'Operatör', 'Ön Görüşme', true, 70, 66],
  ['Ece Nur', 'Operatör', 'Ön Görüşme', false, 12, null],
  ['Deniz Kara', 'Operatör', 'Başvuru', true, 80, 78],
  ['Ufuk Han', 'Operatör', 'Başvuru', false, 5, null],
  ['Sibel Ak', 'Kalite Teknisyeni', 'İşe Alındı', false, 150, 98],
  ['Arda Can', 'Kalite Teknisyeni', 'Mülakat', false, 20, null],
  ['Gizem Tan', 'Kalite Teknisyeni', 'Ön Görüşme', true, 55, 50],
  ['Levent Er', 'Kalite Teknisyeni', 'Başvuru', true, 58, 57],
  ['Berk Oral', 'Elektrik Teknisyeni', 'İşe Alındı', false, 200, 125],
  ['Yasin Ok', 'Elektrik Teknisyeni', 'Teklif', true, 90, 70],
  ['Nazlı İnce', 'Elektrik Teknisyeni', 'Mülakat', true, 85, 75],
  ['Erkan Toy', 'Elektrik Teknisyeni', 'Başvuru', true, 88, 86],
  ['Ozan Yel', 'Elektrik Teknisyeni', 'Başvuru', false, 8, null],
  ['Sena Işık', 'Forklift Operatörü', 'İşe Alındı', false, 75, 55],
  ['Cenk Ay', 'Forklift Operatörü', 'Ön Görüşme', false, 15, null],
  ['Aslı Koç', 'Forklift Operatörü', 'Başvuru', true, 40, 39],
  ['Tolga Şen', 'İK Uzmanı', 'Mülakat', false, 30, null],
  ['Ebru Dal', 'İK Uzmanı', 'Ön Görüşme', true, 35, 30],
  ['Fırat Çam', 'İK Uzmanı', 'Başvuru', true, 36, 34],
  ['Bora Nas', 'İK Uzmanı', 'Başvuru', false, 3, null],
]

export const demoAdaylar = () =>
  ADAYLAR.map(([ad, pozisyon, asama, elendi, basvuru, sonuc], i) => ({
    id: `a${i + 1}`,
    ad,
    pozisyon,
    asama,
    elendi,
    basvuruTarihi: gunOnce(basvuru),
    sonucTarihi: sonuc === null ? null : gunOnce(sonuc),
  }))
