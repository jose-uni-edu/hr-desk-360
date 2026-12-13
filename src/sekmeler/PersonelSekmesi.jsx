// 1. MODÜL: Personel analitiği
import { useState } from 'react'
import Kutu from '../components/Kutu'
import OzetKarti from '../components/OzetKarti'
import SutunGrafik from '../components/SutunGrafik'
import {
  aktifCalisanlar, departmanDagilimi, kidemDagilimi, kidemYil, ortalama, turnoverOrani, vardiyaDagilimi, yuvarla,
} from '../utils/hesaplamalar'
import { DEPARTMANLAR, RENK, VARDIYALAR } from '../utils/sabitler'
import { bugun, gunFarki, tarihYaz, yeniId } from '../utils/tarih'

const BOS_FORM = { ad: '', departman: DEPARTMANLAR[0], vardiya: VARDIYALAR[0], pozisyon: '', iseGiris: bugun() }

export default function PersonelSekmesi({ calisanlar, setCalisanlar, onCalisanSil }) {
  const [form, setForm] = useState(BOS_FORM)
  const [filtre, setFiltre] = useState('Tümü')
  const [arama, setArama] = useState('')

  // --- Göstergeler ---
  const aktif = aktifCalisanlar(calisanlar)
  const turnover = turnoverOrani(calisanlar)
  const ortKidem = yuvarla(ortalama(aktif.map(kidemYil)))
  const yeniGelenler = aktif.filter((c) => gunFarki(c.iseGiris) <= 90).length

  // --- Form işlemleri ---
  const guncelle = (alan) => (e) => setForm({ ...form, [alan]: e.target.value })

  function ekle(e) {
    e.preventDefault() // sayfanın yenilenmesini engeller
    if (!form.ad.trim() || !form.pozisyon.trim()) return
    setCalisanlar([{ ...form, id: yeniId(), ad: form.ad.trim(), pozisyon: form.pozisyon.trim(), cikisTarihi: null }, ...calisanlar])
    setForm(BOS_FORM)
  }

  function ayrildiIsaretle(id) {
    setCalisanlar(calisanlar.map((c) => (c.id === id ? { ...c, cikisTarihi: bugun() } : c)))
  }

  // --- Liste (filtre + arama) ---
  const liste = calisanlar
    .filter((c) => filtre === 'Tümü' || c.departman === filtre)
    .filter((c) => c.ad.toLocaleLowerCase('tr').includes(arama.toLocaleLowerCase('tr')))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <OzetKarti baslik="Aktif çalışan" deger={aktif.length} aciklama={`${calisanlar.length} kayıt içinden`} />
        <OzetKarti
          baslik="Turnover oranı"
          deger={`%${turnover.oran}`}
          aciklama={`Son 12 ayda ${turnover.ayrilanlar} kişi ayrıldı`}
          uyari={turnover.oran > 15}
        />
        <OzetKarti baslik="Ortalama kıdem" deger={`${ortKidem} yıl`} aciklama="Aktif çalışanlar" />
        <OzetKarti baslik="Yeni katılan" deger={yeniGelenler} aciklama="Son 90 günde işe girenler" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Kutu baslik="Departman dağılımı" aciklama="Aktif çalışan sayısı" className="lg:col-span-2">
          <SutunGrafik veri={departmanDagilimi(calisanlar)} deger="kisi" birim="kişi" yatay />
        </Kutu>
        <Kutu baslik="Vardiya dağılımı" aciklama="Aktif çalışan sayısı">
          <SutunGrafik veri={vardiyaDagilimi(calisanlar, VARDIYALAR)} deger="kisi" birim="kişi" />
        </Kutu>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Kutu baslik="Kıdem dağılımı" aciklama="Şirkette geçirilen süre">
          <SutunGrafik veri={kidemDagilimi(calisanlar)} deger="kisi" birim="kişi" renk={RENK.turuncu} />
        </Kutu>

        <Kutu baslik="Yeni çalışan ekle" className="lg:col-span-2">
          <form onSubmit={ekle} className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="etiket">Ad soyad</label>
              <input className="girdi" value={form.ad} onChange={guncelle('ad')} placeholder="Örn. Ayşe Yılmaz" />
            </div>
            <div>
              <label className="etiket">Pozisyon</label>
              <input className="girdi" value={form.pozisyon} onChange={guncelle('pozisyon')} placeholder="Örn. Operatör" />
            </div>
            <div>
              <label className="etiket">Departman</label>
              <select className="girdi" value={form.departman} onChange={guncelle('departman')}>
                {DEPARTMANLAR.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="etiket">Vardiya</label>
              <select className="girdi" value={form.vardiya} onChange={guncelle('vardiya')}>
                {VARDIYALAR.map((v) => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="etiket">İşe giriş tarihi</label>
              <input type="date" className="girdi" value={form.iseGiris} onChange={guncelle('iseGiris')} max={bugun()} />
            </div>
            <div className="flex items-end">
              <button className="buton w-full" disabled={!form.ad.trim() || !form.pozisyon.trim()}>+ Çalışanı ekle</button>
            </div>
          </form>
        </Kutu>
      </div>

      <Kutu baslik={`Çalışan listesi (${liste.length})`}>
        <div className="mb-3 flex flex-wrap gap-2">
          <input className="girdi max-w-xs" placeholder="🔍 İsimle ara" value={arama} onChange={(e) => setArama(e.target.value)} />
          <select className="girdi max-w-xs" value={filtre} onChange={(e) => setFiltre(e.target.value)}>
            <option>Tümü</option>
            {DEPARTMANLAR.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="py-2 pr-3">Ad soyad</th>
                <th className="pr-3">Departman</th>
                <th className="pr-3">Pozisyon</th>
                <th className="pr-3">Vardiya</th>
                <th className="pr-3">İşe giriş</th>
                <th className="pr-3">Kıdem</th>
                <th className="pr-3">Durum</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {liste.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2 pr-3 font-medium">{c.ad}</td>
                  <td className="pr-3">{c.departman}</td>
                  <td className="pr-3">{c.pozisyon}</td>
                  <td className="pr-3">{c.vardiya}</td>
                  <td className="pr-3 tabular-nums">{tarihYaz(c.iseGiris)}</td>
                  <td className="pr-3 tabular-nums">{yuvarla(kidemYil(c))} yıl</td>
                  <td className="pr-3">
                    {c.cikisTarihi ? (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">Ayrıldı · {tarihYaz(c.cikisTarihi)}</span>
                    ) : (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">Aktif</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap text-right">
                    {!c.cikisTarihi && (
                      <button className="kucuk-buton" onClick={() => ayrildiIsaretle(c.id)}>Ayrıldı</button>
                    )}
                    <button className="kucuk-buton hover:text-red-600" onClick={() => onCalisanSil(c.id)}>Sil</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kutu>
    </div>
  )
}
