// 4. MODÜL: İşe alım hunisi
import { useState } from 'react'
import Kutu from '../components/Kutu'
import OzetKarti from '../components/OzetKarti'
import SutunGrafik from '../components/SutunGrafik'
import { dolmaSureleri, huniVerisi, ortalamaDolmaSuresi, yuvarla } from '../utils/hesaplamalar'
import { ASAMALAR, RENK } from '../utils/sabitler'
import { bugun, tarihYaz, yeniId } from '../utils/tarih'

const BOS_FORM = { ad: '', pozisyon: '', basvuruTarihi: bugun() }

export default function IseAlimSekmesi({ adaylar, setAdaylar }) {
  const [form, setForm] = useState(BOS_FORM)

  // --- Göstergeler ---
  const huni = huniVerisi(adaylar)
  const alinan = adaylar.filter((a) => a.asama === 'İşe Alındı').length
  const surecte = adaylar.filter((a) => !a.elendi && a.asama !== 'İşe Alındı').length
  const genelDonusum = adaylar.length ? yuvarla((alinan / adaylar.length) * 100) : 0
  const ortSure = ortalamaDolmaSuresi(adaylar)

  // Daha önce girilmiş pozisyonları formda öneri olarak göstermek için
  const pozisyonlar = [...new Set(adaylar.map((a) => a.pozisyon))]

  function ekle(e) {
    e.preventDefault()
    if (!form.ad.trim() || !form.pozisyon.trim()) return
    setAdaylar([{ ...form, id: yeniId(), ad: form.ad.trim(), pozisyon: form.pozisyon.trim(), asama: 'Başvuru', elendi: false, sonucTarihi: null }, ...adaylar])
    setForm(BOS_FORM)
  }

  // Adayı bir sonraki aşamaya taşır; son aşamaya (İşe Alındı) gelince sonuç tarihini yazar
  function ilerlet(id) {
    setAdaylar(adaylar.map((a) => {
      if (a.id !== id) return a
      const yeniAsama = ASAMALAR[ASAMALAR.indexOf(a.asama) + 1]
      return { ...a, asama: yeniAsama, sonucTarihi: yeniAsama === 'İşe Alındı' ? bugun() : null }
    }))
  }
  const ele = (id) => setAdaylar(adaylar.map((a) => (a.id === id ? { ...a, elendi: true, sonucTarihi: bugun() } : a)))
  const sil = (id) => setAdaylar(adaylar.filter((a) => a.id !== id))
  const guncelle = (alan) => (e) => setForm({ ...form, [alan]: e.target.value })

  const enBuyuk = huni[0]?.sayi || 1

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <OzetKarti baslik="Toplam başvuru" deger={adaylar.length} aciklama={`${surecte} aday süreçte`} />
        <OzetKarti baslik="İşe alınan" deger={alinan} />
        <OzetKarti baslik="Genel dönüşüm" deger={`%${genelDonusum}`} aciklama="Başvurudan işe alıma" />
        <OzetKarti baslik="Ort. dolma süresi" deger={`${ortSure} gün`} aciklama="Başvurudan işe alıma geçen süre" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Kutu baslik="İşe alım hunisi" aciklama="Her aşamaya ulaşan aday sayısı ve bir önceki aşamadan geçiş oranı">
          <div className="space-y-2">
            {huni.map((h, i) => (
              <div key={h.asama} className="flex items-center gap-3">
                <span className="w-24 shrink-0 text-right text-xs text-slate-600">{h.asama}</span>
                <div className="relative h-9 flex-1">
                  {/* Çubuğun genişliği, ilk aşamaya göre yüzde olarak hesaplanır */}
                  <div
                    className="flex h-full items-center rounded px-2 text-sm font-semibold text-white"
                    style={{ width: `${Math.max((h.sayi / enBuyuk) * 100, 8)}%`, background: RENK.mavi, opacity: 1 - i * 0.12 }}
                  >
                    {h.sayi}
                  </div>
                </div>
                <span className="w-16 shrink-0 text-xs tabular-nums text-slate-500">{i === 0 ? '' : `↳ %${h.donusum}`}</span>
              </div>
            ))}
          </div>
        </Kutu>
        <Kutu baslik="Pozisyon dolma süresi" aciklama="İşe alım tamamlanan pozisyonlar, ortalama gün">
          <SutunGrafik veri={dolmaSureleri(adaylar)} deger="gun" birim="gün" yatay renk={RENK.turuncu} />
        </Kutu>
      </div>

      <Kutu baslik="Yeni aday ekle">
        <form onSubmit={ekle} className="grid gap-3 sm:grid-cols-4">
          <div>
            <label className="etiket">Aday adı</label>
            <input className="girdi" value={form.ad} onChange={guncelle('ad')} placeholder="Örn. Can Demir" />
          </div>
          <div>
            <label className="etiket">Pozisyon</label>
            <input className="girdi" list="pozisyonlar" value={form.pozisyon} onChange={guncelle('pozisyon')} placeholder="Örn. Operatör" />
            <datalist id="pozisyonlar">{pozisyonlar.map((p) => <option key={p} value={p} />)}</datalist>
          </div>
          <div>
            <label className="etiket">Başvuru tarihi</label>
            <input type="date" className="girdi" value={form.basvuruTarihi} onChange={guncelle('basvuruTarihi')} max={bugun()} />
          </div>
          <div className="flex items-end">
            <button className="buton w-full" disabled={!form.ad.trim() || !form.pozisyon.trim()}>+ Adayı ekle</button>
          </div>
        </form>
      </Kutu>

      <Kutu baslik={`Adaylar (${adaylar.length})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr><th className="py-2 pr-3">Aday</th><th className="pr-3">Pozisyon</th><th className="pr-3">Aşama</th><th className="pr-3">Başvuru</th><th className="pr-3">Durum</th><th></th></tr>
            </thead>
            <tbody>
              {adaylar.map((a) => {
                const bitti = a.elendi || a.asama === 'İşe Alındı'
                return (
                  <tr key={a.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 pr-3 font-medium">{a.ad}</td>
                    <td className="pr-3">{a.pozisyon}</td>
                    <td className="pr-3">{a.asama}</td>
                    <td className="pr-3 tabular-nums">{tarihYaz(a.basvuruTarihi)}</td>
                    <td className="pr-3">
                      {a.elendi ? <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">✕ Elendi</span>
                        : a.asama === 'İşe Alındı' ? <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">✓ Alındı</span>
                        : <span className="rounded-full bg-sky-50 px-2 py-0.5 text-xs text-sky-700">● Süreçte</span>}
                    </td>
                    <td className="whitespace-nowrap text-right">
                      {!bitti && (
                        <>
                          <button className="kucuk-buton text-sky-700" onClick={() => ilerlet(a.id)}>Sonraki aşama →</button>
                          <button className="kucuk-buton" onClick={() => ele(a.id)}>Ele</button>
                        </>
                      )}
                      <button className="kucuk-buton hover:text-red-600" onClick={() => sil(a.id)}>Sil</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Kutu>
    </div>
  )
}
