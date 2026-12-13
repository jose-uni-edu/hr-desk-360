// Ana bileşen: verileri tutar, sekmeler arasında geçişi yönetir
import { useState } from 'react'
import Baslik from './components/Baslik'
import SekmeMenusu from './components/SekmeMenusu'
import { demoAdaylar, demoCalisanlar, demoDegerlendirmeler, demoDevamsizliklar } from './data/demoVeri'
import { useLocalStorage } from './hooks/useLocalStorage'
import DevamsizlikSekmesi from './sekmeler/DevamsizlikSekmesi'
import IseAlimSekmesi from './sekmeler/IseAlimSekmesi'
import PerformansSekmesi from './sekmeler/PerformansSekmesi'
import PersonelSekmesi from './sekmeler/PersonelSekmesi'

export default function App() {
  const [sekme, setSekme] = useState('personel')

  // Dört veri listesi; hepsi LocalStorage'da saklanır. İlk açılışta demo verisiyle başlar.
  const [calisanlar, setCalisanlar] = useLocalStorage('ik-calisanlar', demoCalisanlar())
  const [devamsizliklar, setDevamsizliklar] = useLocalStorage('ik-devamsizliklar', demoDevamsizliklar())
  const [degerlendirmeler, setDegerlendirmeler] = useLocalStorage('ik-degerlendirmeler', demoDegerlendirmeler())
  const [adaylar, setAdaylar] = useLocalStorage('ik-adaylar', demoAdaylar())

  // Çalışan silinince ona ait devamsızlık ve performans kayıtları da silinir
  function calisanSil(id) {
    if (!confirm('Bu çalışan ve ona ait tüm kayıtlar silinsin mi?')) return
    setCalisanlar(calisanlar.filter((c) => c.id !== id))
    setDevamsizliklar(devamsizliklar.filter((k) => k.calisanId !== id))
    setDegerlendirmeler(degerlendirmeler.filter((d) => d.calisanId !== id))
  }

  function demoyaDon() {
    if (!confirm('Tüm değişiklikler silinip demo verisi yüklensin mi?')) return
    setCalisanlar(demoCalisanlar())
    setDevamsizliklar(demoDevamsizliklar())
    setDegerlendirmeler(demoDegerlendirmeler())
    setAdaylar(demoAdaylar())
  }

  return (
    <div className="min-h-screen">
      <Baslik onSifirla={demoyaDon} />
      <SekmeMenusu aktif={sekme} onDegistir={setSekme} />

      <main className="mx-auto max-w-7xl px-4 py-6">
        {sekme === 'personel' && (
          <PersonelSekmesi calisanlar={calisanlar} setCalisanlar={setCalisanlar} onCalisanSil={calisanSil} />
        )}
        {sekme === 'devamsizlik' && (
          <DevamsizlikSekmesi calisanlar={calisanlar} kayitlar={devamsizliklar} setKayitlar={setDevamsizliklar} />
        )}
        {sekme === 'performans' && (
          <PerformansSekmesi calisanlar={calisanlar} degerlendirmeler={degerlendirmeler} setDegerlendirmeler={setDegerlendirmeler} />
        )}
        {sekme === 'iseAlim' && <IseAlimSekmesi adaylar={adaylar} setAdaylar={setAdaylar} />}
      </main>

      <footer className="pb-8 text-center text-xs text-slate-400">
        Veriler yalnızca bu tarayıcıda (LocalStorage) saklanır · Demo amaçlı örnek verilerle başlar
      </footer>
    </div>
  )
}
