// 3. MODÜL: Performans ve yetkinlik takibi
import { useState } from 'react'
import Kutu from '../components/Kutu'
import OzetKarti from '../components/OzetKarti'
import SutunGrafik from '../components/SutunGrafik'
import { aktifCalisanlar, departmanPuanlari, egitimIhtiyaclari, ortalama, sonDegerlendirmeler, yuvarla } from '../utils/hesaplamalar'
import { EGITIM_KONULARI, RENK } from '../utils/sabitler'
import { bugun, tarihYaz, yeniId } from '../utils/tarih'

// Puanı üç seviyeye ayırır: renk + yazı birlikte kullanılır (sadece renge güvenmeyiz)
function seviye(puan) {
  if (puan < 3) return { ad: 'Gelişim gerekli', sinif: 'bg-red-50 text-red-700' }
  if (puan < 4) return { ad: 'Beklenen', sinif: 'bg-slate-100 text-slate-700' }
  return { ad: 'Yüksek', sinif: 'bg-emerald-50 text-emerald-700' }
}

export default function PerformansSekmesi({ calisanlar, degerlendirmeler, setDegerlendirmeler }) {
  const aktif = aktifCalisanlar(calisanlar)
  const bosForm = { calisanId: aktif[0]?.id ?? '', puan: 3.5, egitim: 'Yok', not: '', tarih: bugun() }
  const [form, setForm] = useState(bosForm)

  // --- Göstergeler (her çalışanın en son değerlendirmesine göre) ---
  const sonlar = sonDegerlendirmeler(degerlendirmeler, calisanlar)
  const ortPuan = yuvarla(ortalama(sonlar.map((d) => d.puan)), 2)
  const egitimGereken = sonlar.filter((d) => d.egitim !== 'Yok').length
  const dusuk = sonlar.filter((d) => d.puan < 3).length
  const kapsam = aktif.length ? Math.round((sonlar.length / aktif.length) * 100) : 0

  const calisan = (id) => calisanlar.find((c) => c.id === id)

  function ekle(e) {
    e.preventDefault()
    if (!form.calisanId) return
    setDegerlendirmeler([{ ...form, id: yeniId(), puan: Number(form.puan) }, ...degerlendirmeler])
    setForm({ ...bosForm, calisanId: form.calisanId })
  }
  const sil = (id) => setDegerlendirmeler(degerlendirmeler.filter((d) => d.id !== id))
  const guncelle = (alan) => (e) => setForm({ ...form, [alan]: e.target.value })

  const sirali = [...sonlar].sort((a, b) => a.puan - b.puan)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <OzetKarti baslik="Ortalama puan" deger={`${ortPuan} / 5`} aciklama="Son değerlendirmeler" />
        <OzetKarti baslik="Değerlendirme kapsamı" deger={`%${kapsam}`} aciklama={`${sonlar.length} / ${aktif.length} aktif çalışan`} />
        <OzetKarti baslik="Eğitim ihtiyacı" deger={egitimGereken} aciklama="Eğitim önerilen çalışan" />
        <OzetKarti baslik="Düşük performans" deger={dusuk} aciklama="Puanı 3'ün altında" uyari={dusuk > 0} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Kutu baslik="Departman ortalamaları" aciklama="5 üzerinden ortalama puan">
          <SutunGrafik veri={departmanPuanlari(sonlar, calisanlar)} deger="puan" birim="puan" yatay maks={5} />
        </Kutu>
        <Kutu baslik="Eğitim ihtiyacı analizi" aciklama="Konuya göre eğitim önerilen kişi sayısı">
          <SutunGrafik veri={egitimIhtiyaclari(sonlar, EGITIM_KONULARI)} deger="kisi" birim="kişi" yatay renk={RENK.turuncu} />
        </Kutu>
      </div>

      <Kutu baslik="Yeni değerlendirme ekle">
        <form onSubmit={ekle} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label className="etiket">Çalışan</label>
            <select className="girdi" value={form.calisanId} onChange={guncelle('calisanId')}>
              {aktif.map((c) => <option key={c.id} value={c.id}>{c.ad} ({c.departman})</option>)}
            </select>
          </div>
          <div>
            <label className="etiket">Puan: <b>{Number(form.puan).toFixed(1)}</b></label>
            <input type="range" min="1" max="5" step="0.1" className="w-full accent-sky-700" value={form.puan} onChange={guncelle('puan')} />
          </div>
          <div>
            <label className="etiket">Eğitim ihtiyacı</label>
            <select className="girdi" value={form.egitim} onChange={guncelle('egitim')}>
              {EGITIM_KONULARI.map((k) => <option key={k}>{k}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button className="buton w-full" disabled={!form.calisanId}>+ Kaydet</button>
          </div>
          <div className="sm:col-span-2 lg:col-span-5">
            <label className="etiket">Not (isteğe bağlı)</label>
            <input className="girdi" value={form.not} onChange={guncelle('not')} placeholder="Örn. Yeni makinede eğitime ihtiyaç var" />
          </div>
        </form>
      </Kutu>

      <Kutu baslik="Çalışan performans listesi" aciklama="Her çalışanın en son değerlendirmesi, düşük puandan yükseğe">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr><th className="py-2 pr-3">Çalışan</th><th className="pr-3">Departman</th><th className="pr-3">Puan</th><th className="pr-3">Seviye</th><th className="pr-3">Eğitim ihtiyacı</th><th className="pr-3">Not</th><th className="pr-3">Tarih</th><th></th></tr>
            </thead>
            <tbody>
              {sirali.map((d) => {
                const s = seviye(d.puan)
                return (
                  <tr key={d.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 pr-3 font-medium">{calisan(d.calisanId)?.ad}</td>
                    <td className="pr-3">{calisan(d.calisanId)?.departman}</td>
                    <td className="pr-3 tabular-nums font-semibold">{d.puan.toFixed(1)}</td>
                    <td className="pr-3"><span className={`rounded-full px-2 py-0.5 text-xs ${s.sinif}`}>{s.ad}</span></td>
                    <td className="pr-3">{d.egitim === 'Yok' ? <span className="text-slate-400">-</span> : d.egitim}</td>
                    <td className="max-w-xs truncate pr-3 text-slate-500" title={d.not}>{d.not || '-'}</td>
                    <td className="pr-3 tabular-nums">{tarihYaz(d.tarih)}</td>
                    <td className="text-right"><button className="kucuk-buton hover:text-red-600" onClick={() => sil(d.id)}>Sil</button></td>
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
