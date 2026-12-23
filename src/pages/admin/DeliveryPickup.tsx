import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { DataTable, type Column } from '../../components/dashboard/DataTable';
import { FulfillmentDialog } from '../../components/admin/FulfillmentDialog';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Switch } from '../../components/ui/Switch';
import { Tabs } from '../../components/ui/Tabs';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { useStore } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { FULFILLMENT_STATUS_META } from '../../utils/status';
import { formatRupiah } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import type { FulfillmentMethod, Order } from '../../types/orders';

type TabId = 'kurir_toko' | 'pihak_ketiga' | 'ambil_sendiri';

export function DeliveryPickup() {
  const { orders, methods, setMethodEnabled } = useStore();
  const { user } = useAuth();
  const [tab, setTab] = useState<TabId>('kurir_toko');
  const [showDone, setShowDone] = useState(false);
  const [managing, setManaging] = useState<Order | null>(null);
  const [disabling, setDisabling] = useState<FulfillmentMethod | null>(null);

  const inTab = (o: Order, t: TabId) => t === 'kurir_toko' ? o.method === 'kurir_toko' : t === 'ambil_sendiri' ? o.method === 'ambil_sendiri' : ['gojek', 'grab', 'spx'].includes(o.method);
  const isOpen = (o: Order) => o.status !== 'selesai' && o.status !== 'dibatalkan';

  const rows = useMemo(
    () =>
    orders.
    filter((o) => inTab(o, tab) && (showDone ? o.status !== 'dibatalkan' : isOpen(o))).
    sort((a, b) => `${a.requestedDate ?? '9'}${a.requestedTime ?? ''}`.localeCompare(`${b.requestedDate ?? '9'}${b.requestedTime ?? ''}`)),
    [orders, tab, showDone]
  );

  const count = (t: TabId) => orders.filter((o) => inTab(o, t) && isOpen(o)).length;
  const methodLabel = (id: string) => methods.find((m) => m.id === id)?.label ?? id;

  const columns: Column<Order>[] = [
  {
    key: 'id',
    header: 'Order ID',
    render: (o) =>
    <Link to={`/admin/pesanan/${o.id}`} className="font-medium text-plum hover:underline">
          {o.id}
        </Link>

  },
  { key: 'cust', header: 'Pelanggan', render: (o) => o.customerName },
  { key: 'method', header: 'Metode', render: (o) => methodLabel(o.method) },
  ...(tab !== 'ambil_sendiri' ? [{ key: 'addr', header: 'Alamat', render: (o: Order) => <span className="line-clamp-2 max-w-[220px] text-xs">{o.address ?? '—'}</span> }] : []),
  { key: 'date', header: 'Tanggal & Waktu', render: (o) => <span className="whitespace-nowrap">{o.requestedDate ? `${formatDate(o.requestedDate)}${o.requestedTime ? `, ${o.requestedTime}` : ''}` : '—'}</span> },
  ...(tab === 'kurir_toko' ? [{ key: 'courier', header: 'Kurir', render: (o: Order) => o.fulfillment.courierName ?? <span className="text-muted">Belum ditugaskan</span> }] : []),
  ...(tab === 'pihak_ketiga' ? [{ key: 'ref', header: 'Booking / Tracking', render: (o: Order) => o.fulfillment.bookingRef ?? <span className="text-muted">—</span> }] : []),
  ...(tab !== 'ambil_sendiri' ? [{ key: 'fee', header: 'Biaya Kirim', align: 'right' as const, render: (o: Order) => o.fulfillment.fee != null ? formatRupiah(o.fulfillment.fee) : <span className="text-muted">Belum dikonfirmasi</span> }] : []),
  { key: 'status', header: 'Status', render: (o) => <StatusBadge meta={FULFILLMENT_STATUS_META[o.fulfillment.status]} /> },
  {
    key: 'act',
    header: 'Aksi',
    align: 'right',
    render: (o) =>
    <Button variant="outline" size="sm" onClick={() => setManaging(o)}>
          Kelola
        </Button>

  }];


  return (
    <div>
      <PageHeader title="Pengiriman & Pengambilan" subtitle="Atur metode yang tersedia untuk pelanggan dan kelola jadwal pengiriman serta pengambilan." />

      <Panel title="Metode Penerimaan" description="Hanya metode yang aktif yang ditampilkan di checkout pelanggan.">
        <ul className="grid divide-y divide-softgray md:grid-cols-2 md:divide-y-0 xl:grid-cols-5">
          {methods.map((m) =>
          <li key={m.id} className="flex flex-col gap-2 p-4 md:border-r md:border-softgray xl:last:border-r-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-charcoal">{m.label}</p>
                <Switch
                checked={m.enabled}
                label={`Aktifkan ${m.label}`}
                onChange={(v) => {
                  if (!v) setDisabling(m);else
                  {
                    setMethodEnabled(m.id, true, user!.name);
                    toast.success(`${m.label} diaktifkan di checkout`);
                  }
                }} />
              
              </div>
              <p className="text-xs text-muted">{m.enabled ? 'Tersedia untuk pelanggan' : 'Tidak ditampilkan di checkout'}</p>
              {m.thirdParty && <p className="text-[11px] text-muted">Pihak ketiga · dicatat manual</p>}
            </li>
          )}
        </ul>
      </Panel>

      <Panel className="mt-6" bodyClassName="">
        <div className="flex flex-col gap-3 border-b border-softgray px-4 pt-2 sm:flex-row sm:items-end sm:justify-between sm:px-5">
          <Tabs
            label="Jenis penerimaan"
            value={tab}
            onChange={(id) => setTab(id as TabId)}
            tabs={[
            { id: 'kurir_toko', label: 'Kurir Toko', count: count('kurir_toko') },
            { id: 'pihak_ketiga', label: 'Gojek · Grab · SPX', count: count('pihak_ketiga') },
            { id: 'ambil_sendiri', label: 'Ambil Sendiri', count: count('ambil_sendiri') }]
            } />
          
          <label className="flex items-center gap-2 pb-3 text-sm text-muted">
            <input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} className="h-4 w-4 accent-[#76558F]" /> Tampilkan yang selesai
          </label>
        </div>
        <DataTable columns={columns} rows={rows} rowKey={(o) => o.id} caption="Daftar pengiriman dan pengambilan" minWidth={900} emptyTitle="Tidak ada jadwal" emptyText="Belum ada pesanan aktif untuk jenis penerimaan ini." />
      </Panel>

      <FulfillmentDialog order={managing} onClose={() => setManaging(null)} />
      <ConfirmDialog
        open={!!disabling}
        title={`Nonaktifkan ${disabling?.label}?`}
        message="Metode ini tidak akan muncul di checkout pelanggan. Pesanan yang sudah ada tetap dapat dikelola."
        confirmLabel="Nonaktifkan"
        tone="danger"
        onConfirm={() => {
          if (disabling) {
            setMethodEnabled(disabling.id, false, user!.name);
            toast.success(`${disabling.label} dinonaktifkan`);
          }
          setDisabling(null);
        }}
        onCancel={() => setDisabling(null)} />
      
    </div>);

}