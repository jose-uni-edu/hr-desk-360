// 2. MODÜL: Devamsızlık ve izin analizi
import { useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Kutu from '../components/Kutu'
import OzetKarti from '../components/OzetKarti'
import SutunGrafik from '../components/SutunGrafik'
import {
  aktifCalisanlar, aylikTrend, BRADFORD_ESIGI, devamsizlikOrani, riskliCalisanlar, turDagilimi,
} from '../utils/hesaplamalar'
import { IZIN_TURLERI, PLANSIZ_TURLER, RENK } from '../utils/sabitler'
import { bugun, gunOnce, tarihYaz, yeniId } from '../utils/tarih'

export default function DevamsizlikSekmesi({ calisanlar, kayitlar, setKayitlar }) {
  const aktif = aktifCalisanlar(calisanlar)
  const bosForm = { calisanId: aktif[0]?.id ?? '', tarih: bugun(), gun: 1, tur: IZIN_TURLERI[0] }
  const [form, setForm] = useState(bosForm)

  // --- Göstergeler ---
  const oran = devamsizlikOrani(kayitlar, calisanlar)
  const riskliler = riskliCalisanlar(kayitlar, calisanlar)
  const son30 = kayitlar.filter((k) => k.tarih >= gunOnce(30))
  const son30Plansiz = son30.filter((k) => PLANSIZ_TURLER.includes(k.tur)).reduce((t, k) => t + k.gun, 0)
  const son30Izin = son30.filter((k) => k.tur === 'Yıllık İzin').reduce((t, k) => t + k.gun, 0)

  const isimBul = (id) => calisanlar.find((c) => c.id === id)?.ad ?? 'Silinmiş çalışan'

  function ekle(e) {
    e.preventDefault()
    if (!form.calisanId) return
    setKayitlar([{ ...form, id: yeniId(), gun: Number(form.gun) }, ...kayitlar])
    setForm({ ...bosForm, calisanId: form.calisanId })
  }

  const sil = (id) => setKayitlar(kayitlar.filter((k) => k.id !== id))
  const guncelle = (alan) => (e) => setForm({ ...form, [alan]: e.target.value })
  const sirali = [...kayitlar].sort((a, b) => b.tarih.localeCompare(a.tarih))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <OzetKarti baslik="Devamsızlık oranı" deger={`%${oran}`} aciklama="Son 6 ay, plansız kayıp gün / toplam iş günü" uyari={oran > 3} />
        <OzetKarti baslik="Plansız devamsızlık" deger={`${son30Plansiz} gün`} aciklama="Son 30 gün (hastalık, mazeretsiz, ücretsiz)" />
        <OzetKarti baslik="Yıllık izin" deger={`${son30Izin} gün`} aciklama="Son 30 günde kullanılan" />
        <OzetKarti baslik="Riskli çalışan" deger={riskliler.length} aciklama={`Bradford puanı ${BRADFORD_ESIGI} ve üzeri`} uyari={riskliler.length > 0} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Kutu baslik="Aylık trend" aciklama="Son 6 ay, toplam gün" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={aylikTrend(kayitlar)} margin={{ top: 16, right: 24, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={RENK.izgara} vertical={false} />
              <XAxis dataKey="ay" stroke={RENK.yazi} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke={RENK.yazi} fontSize={12} tickLine={false} axisLine={false} width={36} allowDecimals={false} />
              <Tooltip formatter={(v, ad) => [`${v} gün`, ad]} />
              <Legend iconType="plainline" wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="devamsizlik" name="Plansız devamsızlık" stroke={RENK.kirmizi} strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="izin" name="Yıllık izin" stroke={RENK.mavi} strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Kutu>
        <Kutu baslik="Türe göre dağılım" aciklama="Tüm kayıtlar, toplam gün">
          <SutunGrafik veri={turDagilimi(kayitlar, IZIN_TURLERI)} deger="gun" birim="gün" yatay yukseklik={260} />
        </Kutu>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Kutu
          baslik="⚠ Riskli çalışan uyarısı"
          aciklama="Bradford Faktörü = (devamsızlık sayısı)² × toplam gün. Sık tekrarlanan kısa devamsızlıkları yakalar. Son 6 ay, yıllık izin hariç."
        >
          {riskliler.length === 0 ? (
            <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">✓ Şu an riskli çalışan yok.</p>
          ) : (
            <ul className="space-y-2">
              {riskliler.map((c) => (
                <li key={c.id} className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-3 py-2">
                  <div>
                    <p className="font-medium text-slate-900">{c.ad}</p>
                    <p className="text-xs text-slate-600">{c.departman} · {c.sayi} kez, toplam {c.gun} gün</p>
                  </div>
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-red-700">Bradford {c.bradford}</span>
                </li>
              ))}
            </ul>
          )}
        </Kutu>

        <Kutu baslik="Devamsızlık / izin kaydı ekle">
          <form onSubmit={ekle} className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="etiket">Çalışan</label>
              <select className="girdi" value={form.calisanId} onChange={guncelle('calisanId')}>
                {aktif.map((c) => <option key={c.id} value={c.id}>{c.ad} ({c.departman})</option>)}
              </select>
            </div>
            <div>
              <label className="etiket">Tür</label>
              <select className="girdi" value={form.tur} onChange={guncelle('tur')}>
                {IZIN_TURLERI.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="etiket">Başlangıç tarihi</label>
              <input type="date" className="girdi" value={form.tarih} onChange={guncelle('tarih')} />
            </div>
            <div>
              <label className="etiket">Gün sayısı</label>
              <input type="number" min="1" max="60" className="girdi" value={form.gun} onChange={guncelle('gun')} />
            </div>
            <div className="flex items-end">
              <button className="buton w-full" disabled={!form.calisanId}>+ Kaydı ekle</button>
            </div>
          </form>
        </Kutu>
      </div>

      <Kutu baslik={`Kayıtlar (${kayitlar.length})`}>
        <div className="max-h-96 overflow-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 border-b border-slate-200 bg-white text-xs uppercase text-slate-500">
              <tr><th className="py-2 pr-3">Tarih</th><th className="pr-3">Çalışan</th><th className="pr-3">Tür</th><th className="pr-3">Gün</th><th></th></tr>
            </thead>
            <tbody>
              {sirali.map((k) => (
                <tr key={k.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2 pr-3 tabular-nums">{tarihYaz(k.tarih)}</td>
                  <td className="pr-3">{isimBul(k.calisanId)}</td>
                  <td className="pr-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${k.tur === 'Yıllık İzin' ? 'bg-sky-50 text-sky-700' : 'bg-amber-50 text-amber-800'}`}>{k.tur}</span>
                  </td>
                  <td className="pr-3 tabular-nums">{k.gun}</td>
                  <td className="text-right"><button className="kucuk-buton hover:text-red-600" onClick={() => sil(k.id)}>Sil</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kutu>
    </div>
  )
}
