import React, { useState } from 'react';
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BarChart3Icon, TableIcon } from 'lucide-react';
import { EmptyState } from '../ui/EmptyState';
import { formatCompactRupiah, formatRupiah } from '../../utils/currency';
import type { SeriesPoint } from '../../utils/finance';

export function FinanceChart({ data, height = 280 }: {data: SeriesPoint[];height?: number;}) {
  const [view, setView] = useState<'chart' | 'table'>('chart');
  const hasData = data.some((d) => d.revenue !== 0 || d.expenses !== 0);

  if (!hasData) return <EmptyState icon={BarChart3Icon} title="Belum ada data pada rentang ini" text="Pilih rentang tanggal lain atau catat transaksi terlebih dahulu." />;

  return (
    <div>
      <div className="flex justify-end px-4 pt-3">
        <button
          type="button"
          onClick={() => setView((v) => v === 'chart' ? 'table' : 'chart')}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-plum hover:bg-mist">
          
          {view === 'chart' ? <TableIcon className="h-3.5 w-3.5" /> : <BarChart3Icon className="h-3.5 w-3.5" />}
          {view === 'chart' ? 'Lihat sebagai tabel' : 'Lihat sebagai grafik'}
        </button>
      </div>
      {view === 'chart' ?
      <div style={{ height }} className="px-2 pb-3" role="img" aria-label="Grafik pemasukan, pengeluaran, dan hasil operasional">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#E8E2E8" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#665869' }} axisLine={false} tickLine={false} minTickGap={12} />
              <YAxis tickFormatter={(v: number) => formatCompactRupiah(v)} tick={{ fontSize: 11, fill: '#665869' }} axisLine={false} tickLine={false} width={72} />
              <Tooltip formatter={(v: number, name: string) => [formatRupiah(v), name]} contentStyle={{ borderRadius: 8, border: '1px solid #E8E2E8', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="revenue" name="Pemasukan tercatat" fill="#76558F" radius={[3, 3, 0, 0]} maxBarSize={28} />
              <Bar dataKey="expenses" name="Pengeluaran tercatat" fill="#E7A3BD" radius={[3, 3, 0, 0]} maxBarSize={28} />
              <Line dataKey="operating" name="Hasil operasional (estimasi)" stroke="#425B4A" strokeWidth={2} dot={false} type="monotone" />
            </ComposedChart>
          </ResponsiveContainer>
        </div> :

      <div className="scrollbar-thin max-h-[320px] overflow-auto">
          <table className="w-full min-w-[520px] text-sm">
            <caption className="sr-only">Tabel pemasukan dan pengeluaran</caption>
            <thead className="sticky top-0 bg-ivory">
              <tr className="text-xs text-muted">
                <th scope="col" className="px-4 py-2 text-left font-medium">Periode</th>
                <th scope="col" className="px-4 py-2 text-right font-medium">Pemasukan</th>
                <th scope="col" className="px-4 py-2 text-right font-medium">Pengeluaran</th>
                <th scope="col" className="px-4 py-2 text-right font-medium">Hasil (estimasi)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-softgray">
              {data.map((d) =>
            <tr key={d.key}>
                  <td className="px-4 py-2">{d.label}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{formatRupiah(d.revenue)}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{formatRupiah(d.expenses)}</td>
                  <td className={`px-4 py-2 text-right tabular-nums ${d.operating < 0 ? 'text-danger' : 'text-ok'}`}>{formatRupiah(d.operating)}</td>
                </tr>
            )}
            </tbody>
          </table>
        </div>
      }
    </div>);

}