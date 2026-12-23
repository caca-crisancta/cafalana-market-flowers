import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2Icon, ClipboardListIcon, FileSpreadsheetIcon, ReceiptIcon, ShoppingCartIcon, TrendingUpIcon, WalletIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { KpiCard } from '../../components/dashboard/KpiCard';
import { Panel } from '../../components/dashboard/Panel';
import { DateRangeFilter } from '../../components/dashboard/DateRangeFilter';
import { FinanceChart } from '../../components/dashboard/FinanceChart';
import { SegmentedControl } from '../../components/dashboard/SegmentedControl';
import { DataTable, type Column } from '../../components/dashboard/DataTable';
import { useStore } from '../../contexts/StoreContext';
import { useBusiness } from '../../contexts/BusinessContext';
import { useAuth } from '../../contexts/AuthContext';
import { useDateRange } from '../../hooks/useDateRange';
import { computeTotals, financeSeries, type Granularity } from '../../utils/finance';
import { ACTIVE_ORDER_STATUSES } from '../../utils/status';
import { formatRupiah } from '../../utils/currency';
import { formatDate, inRange } from '../../utils/date';
import { can } from '../../utils/permissions';
import type { AuditEvent } from '../../types/business';

const IN_PROGRESS = ['menunggu_persetujuan', 'disetujui', 'po_dibuat', 'sebagian_diterima', 'diterima_lengkap'];

export function ManagementDashboard() {
  const { orders, audit } = useStore();
  const { revenue, expenses, requests, inventory, settings } = useBusiness();
  const { user } = useAuth();
  const { preset, range, onChange } = useDateRange('month');
  const [gran, setGran] = useState<Granularity>('daily');

  const totals = useMemo(() => computeTotals(revenue, expenses, range, settings.revenueBasis), [revenue, expenses, range, settings.revenueBasis]);
  const series = useMemo(() => financeSeries(revenue, expenses, range, gran, settings.revenueBasis), [revenue, expenses, range, gran, settings.revenueBasis]);

  const ops = useMemo(() => {
    const completedAt = (o: (typeof orders)[number]) => o.history.find((h) => h.status === 'selesai')?.at;
    return {
      incoming: orders.filter((o) => inRange(o.createdAt, range)).length,
      completed: orders.filter((o) => o.status === 'selesai' && completedAt(o) && inRange(completedAt(o)!, range)).length,
      active: orders.filter((o) => ACTIVE_ORDER_STATUSES.includes(o.status)).length,
      awaitingConfirm: orders.filter((o) => o.status === 'pesanan_masuk' || o.status === 'menunggu_konfirmasi').length,
      awaitingFulfil: orders.filter((o) => ['sedang_disiapkan', 'siap_diambil', 'menunggu_kurir', 'dalam_pengiriman'].includes(o.status)).length,
      procurementRunning: requests.filter((r) => IN_PROGRESS.includes(r.status)).length,
      approvals: requests.filter((r) => r.status === 'menunggu_persetujuan').length,
      lowStock: inventory.filter((i) => i.minStock !== null && i.stock < i.minStock).length,
      pendingExpenses: expenses.filter((e) => e.approval === 'menunggu').length
    };
  }, [orders, requests, inventory, expenses, range]);

  const recent = audit.slice(0, 8);
  const activityColumns: Column<AuditEvent>[] = [
  { key: 'at', header: 'Tanggal & Waktu', render: (a) => <span className="whitespace-nowrap">{formatDate(a.at, true)}</span> },
  { key: 'action', header: 'Aktivitas', render: (a) => a.action },
  { key: 'user', header: 'Pengguna', render: (a) => a.user },
  { key: 'record', header: 'Data Terkait', render: (a) => <span className="font-mono text-xs">{a.record}</span> },
  { key: 'status', header: 'Perubahan', render: (a) => <span className="text-xs text-muted">{a.prev ? `${a.prev} → ${a.next ?? '—'}` : a.next ?? '—'}</span> }];


  const opRow = (label: string, value: number, to: string, attention = false) =>
  <li>
      <Link to={to} className="flex items-center justify-between px-5 py-3 text-sm hover:bg-ivory">
        <span className="text-charcoal">{label}</span>
        <span className={`font-semibold tabular-nums ${attention && value > 0 ? 'text-warn' : 'text-charcoal'}`}>{value}</span>
      </Link>
    </li>;


  return (
    <div>
      <PageHeader
        title="Ringkasan Bisnis Cafalana"
        subtitle={`Pantau kondisi keuangan dan operasional bisnis dalam satu tempat. Halo, ${user?.name}.`}
        actions={
        <>
            <DateRangeFilter preset={preset} range={range} onChange={onChange} />
            <Link to="/manager/google-sheets" className="inline-flex items-center gap-1.5 rounded-lg border border-softgray bg-white px-2.5 py-1.5 text-xs text-muted hover:text-plum">
              <FileSpreadsheetIcon className="h-3.5 w-3.5" /> Google Sheets: Belum Terhubung
            </Link>
          </>
        } />
      

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="Total Penjualan" value={formatRupiah(totals.recordedRevenue)} hint={`Pemasukan tercatat (basis ${settings.revenueBasis})`} icon={WalletIcon} emphasis />
        <KpiCard label="Total Pengeluaran" value={formatRupiah(totals.expenses)} hint="Pengeluaran disetujui" icon={ReceiptIcon} />
        <KpiCard
          label="Laba Operasional Sementara"
          value={formatRupiah(totals.operating)}
          hint="Estimasi, belum diaudit"
          icon={TrendingUpIcon}
          trend={{ text: totals.operating >= 0 ? 'Positif' : 'Negatif', tone: totals.operating >= 0 ? 'up' : 'down' }} />
        
        <KpiCard label="Pesanan Selesai" value={ops.completed} hint="dalam rentang" icon={CheckCircle2Icon} />
        <KpiCard label="Pesanan Aktif" value={ops.active} hint="saat ini" icon={ShoppingCartIcon} />
        <KpiCard label="Pengadaan Berjalan" value={ops.procurementRunning} hint="permintaan aktif" icon={ClipboardListIcon} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <Panel
          title="Pemasukan, Pengeluaran & Hasil Operasional"
          description="Hasil operasional = pemasukan tercatat − pengeluaran disetujui. Bukan laba bersih."
          actions={
          <SegmentedControl<Granularity>
            label="Tampilan periode"
            value={gran}
            onChange={setGran}
            options={[
            { id: 'daily', label: 'Harian' },
            { id: 'weekly', label: 'Mingguan' },
            { id: 'monthly', label: 'Bulanan' }]
            } />

          }>
          
          <FinanceChart data={series} />
        </Panel>

        <div className="space-y-6">
          <Panel title="Ringkasan Operasional">
            <ul className="divide-y divide-softgray">
              {opRow('Pesanan masuk (rentang)', ops.incoming, '/manager/pesanan')}
              {opRow('Pesanan selesai (rentang)', ops.completed, '/manager/pesanan')}
              {opRow('Menunggu konfirmasi', ops.awaitingConfirm, '/manager/pesanan', true)}
              {opRow('Menunggu pemenuhan', ops.awaitingFulfil, '/manager/pesanan')}
              {opRow('Pengadaan menunggu persetujuan', ops.approvals, '/manager/pengadaan', true)}
              {opRow('Persediaan perlu perhatian', ops.lowStock, '/manager/persediaan', true)}
            </ul>
          </Panel>
          {can(user?.role, 'procurement.approve') && (ops.approvals > 0 || ops.pendingExpenses > 0) &&
          <Panel title="Menunggu Persetujuan Anda">
              <div className="space-y-2 p-5 text-sm">
                {ops.approvals > 0 &&
              <Link to="/manager/pengadaan" className="block font-medium text-plum hover:underline">
                    {ops.approvals} permintaan pengadaan →
                  </Link>
              }
                {ops.pendingExpenses > 0 &&
              <Link to="/manager/pengeluaran" className="block font-medium text-plum hover:underline">
                    {ops.pendingExpenses} pengeluaran →
                  </Link>
              }
              </div>
            </Panel>
          }
        </div>
      </div>

      <Panel
        className="mt-6"
        title="Aktivitas Terbaru"
        description="Peristiwa contoh dan perubahan yang dibuat di prototipe ini."
        actions={
        can(user?.role, 'audit.view') &&
        <Link to="/manager/audit" className="text-sm font-medium text-plum hover:underline">
              Lihat semua
            </Link>

        }>
        
        <DataTable columns={activityColumns} rows={recent} rowKey={(a) => a.id} caption="Aktivitas terbaru" />
      </Panel>
    </div>);

}