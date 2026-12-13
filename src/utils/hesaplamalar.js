// Panelde gösterilen tüm İK metriklerinin (göstergelerin) hesaplandığı yer.
// Her fonksiyon sadece veriyi alır ve bir sonuç döndürür; ekrana bir şey çizmez.
import { AYLIK_IS_GUNU, ASAMALAR, DEPARTMANLAR, PLANSIZ_TURLER } from './sabitler'
import { gunFarki, gunOnce, sonAylar } from './tarih'

const ortalama = (dizi) => (dizi.length ? dizi.reduce((a, b) => a + b, 0) / dizi.length : 0)
export const yuvarla = (sayi, basamak = 1) => Number(sayi.toFixed(basamak))

/* ---------------- 1) PERSONEL ANALİTİĞİ ---------------- */

export const aktifCalisanlar = (calisanlar) => calisanlar.filter((c) => !c.cikisTarihi)

/** Kıdem: işe girişten bugüne (ya da çıkışa) kadar geçen yıl */
export const kidemYil = (c) => gunFarki(c.iseGiris, c.cikisTarihi || undefined) / 365

/**
 * Turnover (personel devir) oranı, son 12 ay:
 * ayrılan kişi sayısı ÷ ortalama çalışan sayısı × 100
 * Ortalama çalışan = (12 ay önceki çalışan + bugünkü çalışan) ÷ 2
 */
export function turnoverOrani(calisanlar) {
  const yilOnce = gunOnce(365)
  const ayrilanlar = calisanlar.filter((c) => c.cikisTarihi && c.cikisTarihi >= yilOnce).length
  const basta = calisanlar.filter(
    (c) => c.iseGiris <= yilOnce && (!c.cikisTarihi || c.cikisTarihi > yilOnce),
  ).length
  const sonda = aktifCalisanlar(calisanlar).length
  const ort = (basta + sonda) / 2
  return { oran: ort ? yuvarla((ayrilanlar / ort) * 100) : 0, ayrilanlar }
}

export function departmanDagilimi(calisanlar) {
  const aktif = aktifCalisanlar(calisanlar)
  return DEPARTMANLAR.map((d) => ({ ad: d, kisi: aktif.filter((c) => c.departman === d).length }))
}

export function vardiyaDagilimi(calisanlar, vardiyalar) {
  const aktif = aktifCalisanlar(calisanlar)
  return vardiyalar.map((v) => ({ ad: v.split(' ')[0], kisi: aktif.filter((c) => c.vardiya === v).length }))
}

export function kidemDagilimi(calisanlar) {
  const gruplar = [
    { ad: '0-1 yıl', min: 0, max: 1 },
    { ad: '1-3 yıl', min: 1, max: 3 },
    { ad: '3-5 yıl', min: 3, max: 5 },
    { ad: '5-10 yıl', min: 5, max: 10 },
    { ad: '10+ yıl', min: 10, max: 99 },
  ]
  const aktif = aktifCalisanlar(calisanlar)
  return gruplar.map((g) => ({
    ad: g.ad,
    kisi: aktif.filter((c) => kidemYil(c) >= g.min && kidemYil(c) < g.max).length,
  }))
}

/* ---------------- 2) DEVAMSIZLIK VE İZİN ---------------- */

const plansizMi = (k) => PLANSIZ_TURLER.includes(k.tur)

/**
 * Devamsızlık oranı (son 6 ay): plansız kayıp gün ÷ (çalışan × iş günü) × 100
 */
export function devamsizlikOrani(kayitlar, calisanlar) {
  const altiAyOnce = gunOnce(182)
  const kayip = kayitlar.filter((k) => plansizMi(k) && k.tarih >= altiAyOnce).reduce((t, k) => t + k.gun, 0)
  const kapasite = aktifCalisanlar(calisanlar).length * AYLIK_IS_GUNU * 6
  return kapasite ? yuvarla((kayip / kapasite) * 100, 2) : 0
}

/** Son 6 ayın aylık toplamları: plansız devamsızlık ve yıllık izin günleri */
export function aylikTrend(kayitlar) {
  return sonAylar(6).map((ay) => {
    const buAy = kayitlar.filter((k) => k.tarih.startsWith(ay.anahtar))
    return {
      ay: ay.ad,
      devamsizlik: buAy.filter(plansizMi).reduce((t, k) => t + k.gun, 0),
      izin: buAy.filter((k) => !plansizMi(k)).reduce((t, k) => t + k.gun, 0),
    }
  })
}

export function turDagilimi(kayitlar, turler) {
  return turler.map((t) => ({ ad: t, gun: kayitlar.filter((k) => k.tur === t).reduce((s, k) => s + k.gun, 0) }))
}

/**
 * Riskli çalışanlar: Bradford Faktörü = (devamsızlık sayısı)² × (toplam gün)
 * Sık ama kısa devamsızlıkları öne çıkarır. Son 6 ayda 100 ve üzeri "riskli" sayılır.
 */
export const BRADFORD_ESIGI = 100

export function riskliCalisanlar(kayitlar, calisanlar) {
  const altiAyOnce = gunOnce(182)
  return aktifCalisanlar(calisanlar)
    .map((c) => {
      const kendi = kayitlar.filter((k) => k.calisanId === c.id && plansizMi(k) && k.tarih >= altiAyOnce)
      const sayi = kendi.length
      const gun = kendi.reduce((t, k) => t + k.gun, 0)
      return { ...c, sayi, gun, bradford: sayi * sayi * gun }
    })
    .filter((c) => c.bradford >= BRADFORD_ESIGI)
    .sort((a, b) => b.bradford - a.bradford)
}

/* ---------------- 3) PERFORMANS VE YETKİNLİK ---------------- */

/** Her çalışanın en son değerlendirmesini alır */
export function sonDegerlendirmeler(degerlendirmeler, calisanlar) {
  const aktifIdler = new Set(aktifCalisanlar(calisanlar).map((c) => c.id))
  const enSon = {}
  for (const d of degerlendirmeler) {
    if (!aktifIdler.has(d.calisanId)) continue
    if (!enSon[d.calisanId] || d.tarih > enSon[d.calisanId].tarih) enSon[d.calisanId] = d
  }
  return Object.values(enSon)
}

export function departmanPuanlari(sonlar, calisanlar) {
  const departmanBul = (id) => calisanlar.find((c) => c.id === id)?.departman
  return DEPARTMANLAR.map((dep) => {
    const puanlar = sonlar.filter((d) => departmanBul(d.calisanId) === dep).map((d) => d.puan)
    return { ad: dep, puan: yuvarla(ortalama(puanlar), 2), kisi: puanlar.length }
  }).filter((d) => d.kisi > 0)
}

export function egitimIhtiyaclari(sonlar, konular) {
  return konular
    .filter((k) => k !== 'Yok')
    .map((k) => ({ ad: k, kisi: sonlar.filter((d) => d.egitim === k).length }))
    .sort((a, b) => b.kisi - a.kisi)
}

/* ---------------- 4) İŞE ALIM HUNİSİ ---------------- */

/**
 * Huni: her aşamaya EN AZ ulaşmış aday sayısı.
 * Örn. "Mülakat" aşamasındaki bir aday, "Başvuru" ve "Ön Görüşme"den de geçmiştir.
 */
export function huniVerisi(adaylar) {
  return ASAMALAR.map((asama, i) => {
    const sayi = adaylar.filter((a) => ASAMALAR.indexOf(a.asama) >= i).length
    return { asama, sayi }
  }).map((satir, i, dizi) => ({
    ...satir,
    // Bir önceki aşamadan buraya geçenlerin yüzdesi
    donusum: i === 0 ? 100 : dizi[i - 1].sayi ? yuvarla((satir.sayi / dizi[i - 1].sayi) * 100) : 0,
  }))
}

/** Pozisyon dolma süresi: başvurudan işe alıma kadar geçen ortalama gün */
export function dolmaSureleri(adaylar) {
  const alinanlar = adaylar.filter((a) => a.asama === 'İşe Alındı' && a.sonucTarihi)
  const pozisyonlar = [...new Set(alinanlar.map((a) => a.pozisyon))]
  return pozisyonlar
    .map((p) => {
      const sureler = alinanlar.filter((a) => a.pozisyon === p).map((a) => gunFarki(a.basvuruTarihi, a.sonucTarihi))
      return { ad: p, gun: Math.round(ortalama(sureler)) }
    })
    .sort((a, b) => b.gun - a.gun)
}

export function ortalamaDolmaSuresi(adaylar) {
  const sureler = adaylar
    .filter((a) => a.asama === 'İşe Alındı' && a.sonucTarihi)
    .map((a) => gunFarki(a.basvuruTarihi, a.sonucTarihi))
  return Math.round(ortalama(sureler))
}

export { ortalama }
