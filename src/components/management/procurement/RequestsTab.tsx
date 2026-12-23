import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { DataTable, type Column } from '../../dashboard/DataTable';
import { StatusBadge } from '../../ui/StatusBadge';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Modal';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { Field } from '../../ui/Field';
import { PurchaseOrderDialog } from './PurchaseOrderDialog';
import { useBusiness } from '../../../contexts/BusinessContext';
import { useAuth } from '../../../contexts/AuthContext';
import { PROCUREMENT_STATUS_META } from '../../../utils/status';
import { formatRupiah } from '../../../utils/currency';
import { formatDate } from '../../../utils/date';
import { can } from '../../../utils/permissions';
import { inputClass } from '../../../utils/styles';
import type { ProcurementRequest, ProcurementStatus } from '../../../types/business';

type Decision = {req: ProcurementRequest;status: ProcurementStatus;label: string;};

const PRIORITY = { rendah: 'Rendah', sedang: 'Sedang', tinggi: 'Tinggi' };

export function RequestsTab() {
  const { requests, suppliers, setRequestStatus } = useBusiness();
  const { user } = useAuth();
  const canApprove = can(user?.role, 'procurement.approve');
  const [statusFilter, setStatusFilter] = useState('semua');
  const [viewing, setViewing] = useState<ProcurementRequest | null>(null);
  const [poFor, setPoFor] = useState<ProcurementRequest | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [note, setNote] = useState('');
  const supplierName = (id: string) => suppliers.find((s) => s.id === id)?.name ?? id;

  const rows = useMemo(() => requests.filter((r) => statusFilter === 'semua' || r.status === statusFilter).sort((a, b) => b.date.localeCompare(a.date)), [requests, statusFilter]);

  const ask = (req: ProcurementRequest, status: ProcurementStatus, label: string) => {
    setNote('');
    setDecision({ req, status, label });
  };

  const needsNote = decision && (decision.status === 'ditolak' || decision.label === 'Minta Revisi');

  const columns: Column<ProcurementRequest>[] = [
  {
    key: 'id',
    header: 'ID',
    render: (r) =>
    <button type="button" onClick={() => setViewing(r)} className="font-mono text-xs font-medium text-plum hover:underline">
          {r.id}
        </button>

  },
  { key: 'date', header: 'Tanggal', render: (r) => formatDate(r.date) },
  {
    key: 'item',
    header: 'Barang',
    render: (r) =>
    <div>
          <p className="font-medium">{r.itemName}</p>
          <p className="text-xs text-muted">{r.itemCategory}</p>
        </div>

  },
  { key: 'qty', header: 'Jumlah', align: 'right', render: (r) => `${r.quantity} ${r.unit}` },
  { key: 'est', header: 'Estimasi Total', align: 'right', render: (r) => <span className="tabular-nums">{formatRupiah(r.quantity * r.estUnitCost)}</span> },
  { key: 'sup', header: 'Pemasok', render: (r) => <span className="text-xs">{supplierName(r.supplierId)}</span> },
  { key: 'need', header: 'Dibutuhkan', render: (r) => formatDate(r.requiredDate) },
  { key: 'prio', header: 'Prioritas', render: (r) => <span className={r.priority === 'tinggi' ? 'font-medium text-danger' : 'text-muted'}>{PRIORITY[r.priority]}</span> },
  { key: 'status', header: 'Status', render: (r) => <StatusBadge meta={PROCUREMENT_STATUS_META[r.status]} /> },
  {
    key: 'act',
    header: 'Aksi',
    align: 'right',
    render: (r) =>
    <div className="flex justify-end gap-1">
          {r.status === 'draft' &&
      <Button size="sm" variant="outline" onClick={() => ask(r, 'menunggu_persetujuan', 'Ajukan')}>
              Ajukan
            </Button>
      }
          {r.status === 'menunggu_persetujuan' && (
      canApprove ?
      <>
                <Button size="sm" variant="success" onClick={() => ask(r, 'disetujui', 'Setujui')}>
                  Setujui
                </Button>
                <Button size="sm" variant="outline" onClick={() => ask(r, 'draft', 'Minta Revisi')}>
                  Revisi
                </Button>
                <Button size="sm" variant="ghost" onClick={() => ask(r, 'ditolak', 'Tolak')}>
                  Tolak
                </Button>
              </> :

      <span className="text-xs text-muted">Menunggu Owner</span>)
      }
          {r.status === 'disetujui' &&
      <Button size="sm" onClick={() => setPoFor(r)}>
              Buat PO
            </Button>
      }
          {(r.status === 'draft' || r.status === 'disetujui') &&
      <Button size="sm" variant="ghost" onClick={() => ask(r, 'dibatalkan', 'Batalkan')}>
              Batalkan
            </Button>
      }
        </div>

  }];


  return (
    <>
      <div className="flex items-center justify-end gap-2 border-b border-softgray px-4 py-3 sm:px-5">
        <label htmlFor="pr-filter" className="text-xs text-muted">
          Status
        </label>
        <select id="pr-filter" className={`${inputClass} h-9 w-auto py-1`} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="semua">Semua</option>
          {Object.entries(PROCUREMENT_STATUS_META).map(([k, m]) =>
          <option key={k} value={k}>
              {m.label}
            </option>
          )}
        </select>
      </div>
      <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Permintaan pengadaan" minWidth={1180} />

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.id ?? ''} description={viewing ? `${viewing.itemName} · ${PROCUREMENT_STATUS_META[viewing.status].label}` : undefined} size="lg">
        {viewing &&
        <div className="grid gap-6 md:grid-cols-2">
            <dl className="space-y-2 text-sm">
              {[
            ['Tanggal permintaan', formatDate(viewing.date)],
            ['Diminta oleh', viewing.requestedBy],
            ['Kategori', viewing.itemCategory],
            ['Jumlah', `${viewing.quantity} ${viewing.unit}`],
            ['Estimasi harga satuan', formatRupiah(viewing.estUnitCost)],
            ['Estimasi total', formatRupiah(viewing.estUnitCost * viewing.quantity)],
            ['Pemasok', supplierName(viewing.supplierId)],
            ['Dibutuhkan', formatDate(viewing.requiredDate)],
            ['Prioritas', PRIORITY[viewing.priority]],
            ['Nomor PO', viewing.poNumber ?? '—'],
            ['Alasan', viewing.reason || '—'],
            ['Catatan', viewing.notes ?? '—']].
            map(([k, v]) =>
            <div key={k} className="grid grid-cols-[150px_1fr] gap-2">
                  <dt className="text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
            )}
            </dl>
            <div>
              <h3 className="text-sm font-semibold">Riwayat persetujuan</h3>
              <ol className="mt-3 space-y-3">
                {viewing.history.map((h, i) =>
              <li key={i} className="border-l-2 border-lavender pl-3">
                    <p className="text-sm">{h.action}</p>
                    <p className="text-xs text-muted">
                      {h.by} · {formatDate(h.at, true)}
                    </p>
                  </li>
              )}
              </ol>
            </div>
          </div>
        }
      </Modal>

      <PurchaseOrderDialog request={poFor} onClose={() => setPoFor(null)} />

      <ConfirmDialog
        open={!!decision}
        title={`${decision?.label} ${decision?.req.id}?`}
        message={decision ? `${decision.req.itemName} — ${decision.req.quantity} ${decision.req.unit}, estimasi ${formatRupiah(decision.req.quantity * decision.req.estUnitCost)}.` : ''}
        confirmLabel={decision?.label}
        tone={decision?.status === 'ditolak' || decision?.status === 'dibatalkan' ? 'danger' : decision?.status === 'disetujui' ? 'success' : 'primary'}
        confirmDisabled={!!needsNote && !note.trim()}
        onConfirm={() => {
          if (decision) {
            setRequestStatus(decision.req.id, decision.status, user!.name, decision.label === 'Minta Revisi' ? `Revisi diminta: ${note.trim()}` : note.trim() || undefined);
            toast.success(`${decision.req.id}: ${decision.label}`);
          }
          setDecision(null);
        }}
        onCancel={() => setDecision(null)}>
        
        <Field label={needsNote ? 'Alasan / catatan' : 'Catatan'} htmlFor="decision-note" required={!!needsNote} optional={!needsNote}>
          <textarea id="decision-note" rows={2} className={inputClass} value={note} onChange={(e) => setNote(e.target.value)} />
        </Field>
      </ConfirmDialog>
    </>);

}