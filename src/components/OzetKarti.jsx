// Sekmelerin üstündeki büyük sayılı özet kartı (KPI kartı)
// uyari=true olduğunda kart kırmızı kenarlık ve ⚠ simgesiyle dikkat çeker
export default function OzetKarti({ baslik, deger, aciklama, uyari = false }) {
  return (
    <div className={`rounded-xl border bg-white p-4 ${uyari ? 'border-red-300' : 'border-slate-200'}`}>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {uyari && <span className="mr-1 text-red-600">⚠</span>}
        {baslik}
      </p>
      <p className="mt-1 text-3xl font-bold tabular-nums text-slate-900">{deger}</p>
      {aciklama && <p className="mt-1 text-xs text-slate-500">{aciklama}</p>}
    </div>
  )
}
