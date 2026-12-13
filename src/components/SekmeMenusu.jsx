// Dört modül arasında geçiş yapılan sekme çubuğu
const SEKMELER = [
  { id: 'personel', ad: 'Personel', simge: '👷' },
  { id: 'devamsizlik', ad: 'Devamsızlık ve İzin', simge: '📅' },
  { id: 'performans', ad: 'Performans', simge: '⭐' },
  { id: 'iseAlim', ad: 'İşe Alım', simge: '🧲' },
]

export default function SekmeMenusu({ aktif, onDegistir }) {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4">
        {SEKMELER.map((s) => (
          <button
            key={s.id}
            onClick={() => onDegistir(s.id)}
            className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition ${
              aktif === s.id
                ? 'border-sky-700 text-sky-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className="mr-1.5">{s.simge}</span>
            {s.ad}
          </button>
        ))}
      </div>
    </nav>
  )
}
