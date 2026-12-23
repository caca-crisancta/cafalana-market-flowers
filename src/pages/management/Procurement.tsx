import React, { useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { KpiCard } from '../../components/dashboard/KpiCard';
import { Tabs } from '../../components/ui/Tabs';
import { Button } from '../../components/ui/Button';
import { RequestsTab } from '../../components/management/procurement/RequestsTab';
import { PurchaseOrdersTab } from '../../components/management/procurement/PurchaseOrdersTab';
import { ReceivingTab } from '../../components/management/procurement/ReceivingTab';
import { ProcurementReportsTab } from '../../components/management/procurement/ProcurementReportsTab';
import { ProcurementRequestDialog } from '../../components/management/procurement/ProcurementRequestDialog';
import { useBusiness } from '../../contexts/BusinessContext';

const FLOW = ['Permintaan dicatat', 'Ditinjau & disetujui', 'Pesanan pembelian', 'Barang diterima', 'Biaya dicatat & ditutup'];

export function Procurement() {
  const { requests, purchaseOrders, receipts } = useBusiness();
  const [tab, setTab] = useState('permintaan');
  const [creating, setCreating] = useState(false);

  const runningPO = purchaseOrders.filter((p) => p.status === 'dipesan' || p.status === 'sebagian_diterima');

  return (
    <div>
      <PageHeader
        title="Pengadaan Barang"
        subtitle="Pantau kebutuhan pembelian bunga, kemasan, pita, balon, bunga artificial, dan perlengkapan operasional."
        actions={
        <Button icon={<PlusIcon className="h-4 w-4" />} onClick={() => setCreating(true)}>
            Permintaan Baru
          </Button>
        } />
      

      <ol className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted" aria-label="Alur pengadaan">
        {FLOW.map((step, i) =>
        <li key={step} className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-plum ring-1 ring-lavender">{i + 1}</span>
            {step}
            {i < FLOW.length - 1 && <span className="text-lavender" aria-hidden="true">—</span>}
          </li>
        )}
      </ol>

      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <KpiCard label="Menunggu Persetujuan" value={requests.filter((r) => r.status === 'menunggu_persetujuan').length} hint="permintaan" emphasis />
        <KpiCard label="Total Permintaan Pengadaan" value={requests.length} hint="semua status" />
        <KpiCard label="Pesanan Pembelian Berjalan" value={runningPO.length} hint="PO aktif" />
        <KpiCard label="Barang Belum Diterima" value={runningPO.reduce((s, p) => s + (p.quantity - p.receivedQty), 0)} hint={`unit dari ${runningPO.length} PO`} />
        <KpiCard label="Pengadaan Selesai" value={requests.filter((r) => r.status === 'selesai').length} hint="sudah diverifikasi" />
      </div>

      <Panel bodyClassName="">
        <div className="border-b border-softgray px-4 pt-2 sm:px-5">
          <Tabs
            label="Bagian pengadaan"
            value={tab}
            onChange={setTab}
            tabs={[
            { id: 'permintaan', label: 'Permintaan', count: requests.length },
            { id: 'po', label: 'Pesanan Pembelian', count: purchaseOrders.length },
            { id: 'penerimaan', label: 'Penerimaan Barang', count: receipts.length },
            { id: 'laporan', label: 'Laporan' }]
            } />
          
        </div>
        {tab === 'permintaan' && <RequestsTab />}
        {tab === 'po' && <PurchaseOrdersTab />}
        {tab === 'penerimaan' && <ReceivingTab />}
        {tab === 'laporan' && <ProcurementReportsTab />}
      </Panel>

      <ProcurementRequestDialog open={creating} onClose={() => setCreating(false)} />
    </div>);

}