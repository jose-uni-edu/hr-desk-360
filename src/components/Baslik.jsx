// Sayfanın en üstündeki koyu başlık şeridi
export default function Baslik({ onSifirla }) {
  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5">
        <div className="flex items-center gap-3">
          <img src="/favicon.svg" alt="" className="h-10 w-10" />
          <div>
          </div><h1 className="text-xl font-bold">HR Desk 360</h1>
<p className="text-sm text-slate-300">Fabrika İK analitiği · personel, devamsızlık, performans, işe alım</p>
        </div>
        <button
          onClick={onSifirla}
          className="rounded-lg border border-slate-600 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
        >
          ↺ Demo verisine dön
        </button>
      </div>
    </header>
  )
}
