import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { CheckIcon, DownloadIcon, PlusIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { DateRangeFilter } from '../../components/dashboard/DateRangeFilter';
import { FinanceChart } from '../../components/dashboard/FinanceChart';
import { BreakdownList } from '../../components/dashboard/BreakdownList';
import { DataTable, type Column } from '../../components/dashboard/DataTable';
import { RevenueFormDialog } from '../../components/management/RevenueFormDialog';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Tabs } from '../../components/ui/Tabs';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { useBusiness } from '../../contexts/BusinessContext';
import { useAuth } from '../../contexts/AuthContext';
import { useDateRange } from '../../hooks/useDateRange';
import { computeTotals, financeSeries, groupSum } from '../../utils/finance';
import { PAYMENT_META } from '../../utils/status';
import { formatRupiah } from '../../utils/currency';
import { formatDate, inRange } from '../../utils/date';
import { downloadCsv } from '../../utils/csv';
import { can } from '../../utils/permissions';
import type { RevenueRecord } from '../../types/business';

export function Finance() {
  const { revenue, expenses, settings, confirmRevenuePayment } = useBusiness();
  const { user } = useAuth();
  const { preset, range, onChange } = useDateRange('month');
  const [tab, setTab] = useState('ringkasan');
  const [adding, setAdding] = useState(false);
  const [confirming, setConfirming] = useState<RevenueRecord | null>(null);

  const totals = useMemo(() => computeTotals(revenue, expenses, range, settings.revenueBasis), [revenue, expenses, range, settings.revenueBasis]);
  const series = useMemo(() => financeSeries(revenue, expenses, range, 'daily', settings.revenueBasis), [revenue, expenses, range, settings.revenueBasis]);
  const revInRange = useMemo(() => revenue.filter((r) => inRange(r.date, range)).sort((a, b) => b.date.localeCompare(a.date)), [revenue, range]);
  const expInRange = useMemo(() => expenses.filter((e) => inRange(e.date, range) && e.approval === 'disetujui'), [expenses, range]);

  const metrics = [
  { label: 'Nilai Pesanan', value: totals.orderValue, def: 'Total nilai tagihan yang tercatat, termasuk yang belum dibayar.' },
  { label: 'Pembayaran Dikonfirmasi', value: totals.confirmed, def: 'Pembayaran yang sudah diverifikasi diterima.' },
  { label: 'Pemasukan Tercatat', value: totals.recordedRevenue, def: `Basis ${settings.revenueBasis === 'kas' ? 'kas: sama dengan pembayaran dikonfirmasi' : 'akrual: sama dengan nilai pesanan'}.` },
  { label: 'Pengeluaran Tercatat', value: totals.expenses, def: 'Jumlah pengeluaran berstatus disetujui.' },
  { label: 'Estimasi Hasil Operasional', value: totals.operating, def: 'Pemasukan tercatat − pengeluaran tercatat. Estimasi, bukan laba bersih.', signed: true },
  { label: 'Pembayaran Tertunda', value: totals.outstanding, def: 'Tagihan yang belum dikonfirmasi lunas.' }];


  const columns: Column<RevenueRecord>[] = [
  { key: 'id', header: 'ID Transaksi', render: (r) => <span className="font-mono text-xs">{r.id}</span> },
  { key: 'date', header: 'Tanggal', render: (r) => formatDate(r.date) },
  { key: 'order', header: 'ID Pesanan', render: (r) => r.orderId ?? <span className="text-muted">—</span> },
  { key: 'cat', header: 'Kategori', render: (r) => r.category },
  { key: 'desc', header: 'Deskripsi', render: (r) => <span className="line-clamp-1 max-w-[220px]">{r.description}</span> },
  { key: 'amount', header: 'Nilai', align: 'right', render: (r) => <span className="tabular-nums">{formatRupiah(r.amount)}</span> },
  { key: 'paid', header: 'Dibayar', align: 'right', render: (r) => <span className="tabular-nums">{formatRupiah(r.paidAmount)}</span> },
  { key: 'method', header: 'Metode', render: (r) => r.paymentMethod },
  { key: 'status', header: 'Status Bayar', render: (r) => <StatusBadge meta={PAYMENT_META[r.paymentStatus]} /> },
  { key: 'by', header: 'Dicatat oleh', render: (r) => <span className="text-xs">{r.recordedBy}</span> },
  {
    key: 'act',
    header: 'Aksi',
    align: 'right',
    render: (r) =>
    r.paymentStatus !== 'dikonfirmasi' && can(user?.role, 'expenses.manage') ?
    <Button size="sm" variant="outline" icon={<CheckIcon className="h-3.5 w-3.5" />} onClick={() => setConfirming(r)}>
            Konfirmasi
          </Button> :
    null
  }];


  const exportRevenue = () =>
  downloadCsv(
    `pemasukan_${range.from}_${range.to}`,
    ['Transaction ID', 'Date', 'Related order ID', 'Description', 'Revenue category', 'Amount', 'Paid amount', 'Payment method', 'Payment status', 'Recorded by'],
    revInRange.map((r) => [r.id, r.date, r.orderId ?? '', r.description, r.category, r.amount, r.paidAmount, r.paymentMethod, r.paymentStatus, r.recordedBy])
  );

  return (
    <div>
      <PageHeader
        title="Keuangan"
        subtitle="Ringkasan keuangan dan catatan pemasukan berdasarkan data yang tercatat."
        actions={<DateRangeFilter preset={preset} range={range} onChange={onChange} />} />
      
      {!settings.accountingSetupComplete &&
      <p className="mb-4 rounded-lg border border-warn/30 bg-warn-bg px-4 py-2.5 text-sm text-warn">Pengaturan akuntansi belum lengkap — seluruh hasil operasional ditampilkan sebagai estimasi.</p>
      }
      <div className="mb-6 border-b border-softgray">
        <Tabs
          label="Bagian keuangan"
          value={tab}
          onChange={setTab}
          tabs={[
          { id: 'ringkasan', label: 'Ringkasan Keuangan' },
          { id: 'pemasukan', label: 'Pemasukan', count: revInRange.length }]
          } />
        
      </div>

      {tab === 'ringkasan' ?
      <div className="space-y-6">
          <dl className="grid gap-px overflow-hidden rounded-xl border border-softgray bg-softgray sm:grid-cols-2 xl:grid-cols-3">
            {metrics.map((m) =>
          <div key={m.label} className="bg-white p-4">
                <dt className="text-xs font-medium text-muted">{m.label}</dt>
                <dd className={`mt-1 text-xl font-semibold tabular-nums ${m.signed ? m.value < 0 ? 'text-danger' : 'text-ok' : 'text-charcoal'}`}>{formatRupiah(m.value)}</dd>
                <p className="mt-1 text-xs text-muted">{m.def}</p>
              </div>
          )}
          </dl>
          <Panel title="Tren Harian" description="Pemasukan tercatat vs pengeluaran disetujui pada rentang terpilih.">
            <FinanceChart data={series} />
          </Panel>
          <div className="grid gap-6 lg:grid-cols-2">
            <Panel title="Pemasukan per Kategori">
              <BreakdownList items={groupSum(revInRange, (r) => r.category, (r) => settings.revenueBasis === 'kas' ? r.paidAmount : r.amount)} />
            </Panel>
            <Panel title="Pengeluaran per Kategori">
              <BreakdownList items={groupSum(expInRange, (e) => e.category, (e) => e.amount)} color="#E7A3BD" />
            </Panel>
          </div>
        </div> :

      <Panel
        title="Catatan Pemasukan"
        description="Pesanan yang dibuat tidak otomatis dihitung sebagai kas diterima."
        actions={
        <>
              <Button variant="outline" size="sm" icon={<DownloadIcon className="h-3.5 w-3.5" />} onClick={exportRevenue} disabled={revInRange.length === 0}>
                Ekspor CSV
              </Button>
              {can(user?.role, 'expenses.manage') &&
          <Button size="sm" icon={<PlusIcon className="h-3.5 w-3.5" />} onClick={() => setAdding(true)}>
                  Catat Pemasukan
                </Button>
          }
            </>
        }>
        
          <DataTable columns={columns} rows={revInRange} rowKey={(r) => r.id} caption="Catatan pemasukan" minWidth={1180} emptyText="Tidak ada pemasukan pada rentang ini." />
        </Panel>
      }

      <RevenueFormDialog open={adding} onClose={() => setAdding(false)} />
      <ConfirmDialog
        open={!!confirming}
        title="Konfirmasi pembayaran lunas?"
        message={`Tandai ${confirming?.id} (${confirming ? formatRupiah(confirming.amount) : ''}) sebagai lunas. Lakukan hanya setelah dana terverifikasi di rekening atau kas.`}
        confirmLabel="Konfirmasi Lunas"
        tone="success"
        onConfirm={() => {
          if (confirming) {
            confirmRevenuePayment(confirming.id, user!.name);
            toast.success('Pembayaran dikonfirmasi');
          }
          setConfirming(null);
        }}
        onCancel={() => setConfirming(null)} />
      
    </div>);

}