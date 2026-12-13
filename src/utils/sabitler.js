// Uygulamanın her yerinde kullanılan sabit listeler

export const DEPARTMANLAR = ['Üretim', 'Kalite Kontrol', 'Bakım-Onarım', 'Lojistik', 'İdari İşler']

export const VARDIYALAR = ['Sabah (08-16)', 'Akşam (16-24)', 'Gece (24-08)']

export const IZIN_TURLERI = ['Hastalık', 'Mazeretsiz', 'Ücretsiz İzin', 'Yıllık İzin']
// Yıllık izin planlı olduğu için "devamsızlık" sayılmaz
export const PLANSIZ_TURLER = ['Hastalık', 'Mazeretsiz', 'Ücretsiz İzin']

export const EGITIM_KONULARI = ['Yok', 'İş Sağlığı ve Güvenliği', 'Teknik Beceri', 'Kalite Sistemleri', 'Liderlik']

export const ASAMALAR = ['Başvuru', 'Ön Görüşme', 'Mülakat', 'Teklif', 'İşe Alındı']

// Grafik renkleri (renk körlüğüne uygun, doğrulanmış palet)
export const RENK = {
  mavi: '#257de0',
  turuncu: '#f47230',
  kirmizi: '#d93f40',
  izgara: '#e2e8f0',
  yazi: '#64748b',
}

// Bir ayda ortalama iş günü (devamsızlık oranı hesabında kullanılır)
export const AYLIK_IS_GUNU = 22
