import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangleIcon, DownloadIcon, InfoIcon, SearchIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { KpiCard } from '../../components/dashboard/KpiCard';
import { DataTable, type Column } from '../../components/dashboard/DataTable';
import { StockAdjustDialog } from '../../components/management/StockAdjustDialog';
import { Button } from '../../components/ui/Button';
import { useBusiness } from '../../contexts/BusinessContext';
import { formatDate } from '../../utils/date';
import { downloadCsv } from '../../utils/csv';
import { inputClass } from '../../utils/styles';
import type { InventoryItem } from '../../types/business';

export function Inventory() {
  const { inventory, adjustments, suppliers } = useBusiness();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [cat, setCat] = useState('semua');
  const [lowOnly, setLowOnly] = useState(false);
  const [adjusting, setAdjusting] = useState<InventoryItem | null>(null);

  const isLow = (i: InventoryItem) => i.minStock !== null && i.stock < i.minStock;
  const cats = Array.from(new Set(inventory.map((i) => i.category)));
  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    return inventory.filter((i) => (cat === 'semua' || i.category === cat) && (!lowOnly || isLow(i)) && (!term || `${i.id} ${i.name}`.toLowerCase().includes(term)));
  }, [inventory, q, cat, lowOnly]);

  const columns: Column<InventoryItem>[] = [
  { key: 'id', header: 'ID', render: (i) => <span className="font-mono text-xs">{i.id}</span> },
  { key: 'name', header: 'Nama Barang', render: (i) => <span className="font-medium">{i.name}</span> },
  { key: 'cat', header: 'Kategori', render: (i) => <span className="text-xs">{i.category}</span> },
  {
    key: 'stock',
    header: 'Stok Tercatat',
    align: 'right',
    render: (i) =>
    <div className="flex flex-col items-end">
          <span className="font-semibold tabular-nums">
            {i.stock} <span className="text-xs font-normal text-muted">{i.unit}</span>
          </span>
          {isLow(i) &&
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-danger">
              <AlertTriangleIcon className="h-3 w-3" /> Di bawah minimum
            </span>
      }
        </div>

  },
  { key: 'min', header: 'Batas Minimum', align: 'right', render: (i) => i.minStock === null ? <span className="text-xs text-muted">Belum diatur</span> : i.minStock },
  { key: 'upd', header: 'Terakhir Diperbarui', render: (i) => <span className="text-xs">{formatDate(i.updatedAt, true)}</span> },
  { key: 'rec', header: 'Penerimaan Terakhir', render: (i) => <span className="text-xs">{formatDate(i.lastReceivedAt)}</span> },
  { key: 'sup', header: 'Pemasok', render: (i) => <span className="text-xs">{suppliers.find((s) => s.id === i.supplierId)?.name ?? '—'}</span> },
  { key: 'notes', header: 'Catatan', render: (i) => <span className="text-xs text-muted">{i.notes ?? '—'}</span> },
  {
    key: 'act',
    header: 'Aksi',
    align: 'right',
    render: (i) =>
    <Button size="sm" variant="outline" onClick={() => setAdjusting(i)}>
          Sesuaikan
        </Button>

  }];


  return (
    <div>
      <PageHeader
        title="Persediaan"
        subtitle="Stok tercatat untuk bahan dan perlengkapan. Bertambah dari penerimaan barang terverifikasi dan penyesuaian manual."
        actions={
        <Button
          variant="outline"
          icon={<DownloadIcon className="h-4 w-4" />}
          onClick={() =>
          downloadCsv(
            'persediaan',
            ['Item ID', 'Item name', 'Category', 'Unit', 'Recorded stock', 'Minimum stock', 'Last updated'],
            inventory.map((i) => [i.id, i.name, i.category, i.unit, i.stock, i.minStock ?? '', i.updatedAt])
          )
          }>
          
            Ekspor CSV
          </Button>
        } />
      
      <p className="mb-6 flex items-start gap-2 rounded-lg border border-softgray bg-white px-4 py-3 text-sm text-muted">
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-plum" /> Kesegaran bunga dan stok real-time tidak dipantau otomatis. Angka di sini adalah stok yang dicatat tim — lakukan stock opname berkala.
      </p>
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <KpiCard label="Di Bawah Batas Minimum" value={inventory.filter(isLow).length} hint="hanya item dengan batas terkonfigurasi" emphasis />
        <KpiCard label="Total Item" value={inventory.length} hint="item tercatat" />
        <KpiCard label="Batas Belum Diatur" value={inventory.filter((i) => i.minStock === null).length} hint="tidak ada peringatan untuk item ini" />
      </div>
      <Panel
        title={`${rows.length} item`}
        actions={
        <>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve" aria-hidden="true" />
              <label htmlFor="inv-q" className="sr-only">
                Cari
              </label>
              <input id="inv-q" className={`${inputClass} h-9 w-52 py-1 pl-9`} placeholder="Cari barang" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <label htmlFor="inv-cat" className="sr-only">
              Kategori
            </label>
            <select id="inv-cat" className={`${inputClass} h-9 w-auto py-1`} value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="semua">Semua kategori</option>
              {cats.map((c) =>
            <option key={c}>{c}</option>
            )}
            </select>
            <label className="flex items-center gap-2 text-sm text-muted">
              <input type="checkbox" checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} className="h-4 w-4 accent-[#76558F]" /> Perlu perhatian
            </label>
          </>
        }>
        
        <DataTable columns={columns} rows={rows} rowKey={(i) => i.id} caption="Daftar persediaan" minWidth={1200} />
      </Panel>

      <Panel className="mt-6" title="Riwayat Penyesuaian Stok">
        {adjustments.length === 0 ?
        <p className="px-5 py-5 text-sm text-muted">Belum ada penyesuaian manual pada sesi ini.</p> :

        <ul className="divide-y divide-softgray">
            {adjustments.slice(0, 15).map((a) =>
          <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
                <span>
                  <span className="font-medium">{inventory.find((i) => i.id === a.itemId)?.name}</span> · {a.reason}
                </span>
                <span className="text-xs text-muted">
                  <span className={a.delta < 0 ? 'font-semibold text-danger' : 'font-semibold text-ok'}>{a.delta > 0 ? `+${a.delta}` : a.delta}</span> · {a.by} · {formatDate(a.at, true)}
                </span>
              </li>
          )}
          </ul>
        }
      </Panel>
      <StockAdjustDialog item={adjusting} onClose={() => setAdjusting(null)} />
    </div>);

}