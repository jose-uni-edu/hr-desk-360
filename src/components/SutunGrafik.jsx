// Tekrar tekrar kullandığımız sütun (bar) grafik. Recharts kütüphanesi ile çizilir.
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { RENK } from '../utils/sabitler'

/**
 * @param veri       [{ ad: 'Üretim', kisi: 12 }, ...]
 * @param deger      Sayının bulunduğu alanın adı ('kisi', 'puan' ...)
 * @param birim      İpucu kutusunda sayının yanına yazılacak birim
 * @param yatay      true ise çubuklar yatay çizilir (uzun isimler için)
 */
export default function SutunGrafik({ veri, deger, birim = '', yatay = false, renk = RENK.mavi, yukseklik = 240, maks }) {
  const ortak = { stroke: RENK.yazi, fontSize: 12, tickLine: false, axisLine: false }
  return (
    <ResponsiveContainer width="100%" height={yukseklik}>
      <BarChart data={veri} layout={yatay ? 'vertical' : 'horizontal'} margin={{ top: 16, right: 32, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={RENK.izgara} horizontal={!yatay} vertical={yatay} />
        {yatay ? (
          <>
            <XAxis type="number" {...ortak} allowDecimals={false} domain={[0, maks ?? 'auto']} />
            <YAxis type="category" dataKey="ad" width={150} {...ortak} />
          </>
        ) : (
          <>
            <XAxis dataKey="ad" {...ortak} />
            <YAxis {...ortak} allowDecimals={false} width={36} domain={[0, maks ?? 'auto']} />
          </>
        )}
        <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(v) => [`${v} ${birim}`, '']} separator="" />
        <Bar dataKey={deger} fill={renk} radius={yatay ? [0, 4, 4, 0] : [4, 4, 0, 0]} maxBarSize={44}>
          <LabelList dataKey={deger} position={yatay ? 'right' : 'top'} fill="#334155" fontSize={12} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
