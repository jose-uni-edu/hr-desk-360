// Grafik, form ve tabloların içine yerleştiği beyaz kutu
export default function Kutu({ baslik, aciklama, children, className = '' }) {
  return (
    <section className={`rounded-xl border border-slate-200 bg-white p-4 ${className}`}>
      {baslik && <h2 className="font-semibold text-slate-800">{baslik}</h2>}
      {aciklama && <p className="mt-0.5 text-xs text-slate-500">{aciklama}</p>}
      <div className={baslik ? 'mt-3' : ''}>{children}</div>
    </section>
  )
}
