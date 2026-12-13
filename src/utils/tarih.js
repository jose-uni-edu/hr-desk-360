// Tarihlerle ilgili küçük yardımcı fonksiyonlar

const GUN_MS = 24 * 60 * 60 * 1000

/** Bugünden n gün önceki tarihi "2026-03-15" biçiminde verir */
export function gunOnce(n) {
  const t = new Date()
  t.setDate(t.getDate() - n)
  return t.toISOString().slice(0, 10)
}

/** Bugünün tarihi ("2026-03-15") */
export function bugun() {
  return gunOnce(0)
}

/** İki tarih arasındaki gün sayısı */
export function gunFarki(baslangic, bitis = bugun()) {
  return Math.round((new Date(bitis) - new Date(baslangic)) / GUN_MS)
}

/** "2026-03-15" -> "15.03.2026" */
export function tarihYaz(iso) {
  if (!iso) return '-'
  const [y, a, g] = iso.split('-')
  return `${g}.${a}.${y}`
}

/** Son n ayın listesi: [{ anahtar: '2026-03', ad: 'Mar 26' }, ...] (eskiden yeniye) */
export function sonAylar(n) {
  const aylar = []
  const t = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(t.getFullYear(), t.getMonth() - i, 1)
    const anahtar = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const ad = d.toLocaleDateString('tr-TR', { month: 'short', year: '2-digit' })
    aylar.push({ anahtar, ad })
  }
  return aylar
}

/** Yeni kayıtlar için benzersiz kimlik üretir */
export function yeniId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}
