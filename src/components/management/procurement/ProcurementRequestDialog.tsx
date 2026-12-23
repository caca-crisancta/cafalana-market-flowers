import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { AlertTriangleIcon } from 'lucide-react';
import { Modal } from '../../ui/Modal';
import { Button } from '../../ui/Button';
import { Field } from '../../ui/Field';
import { useBusiness } from '../../../contexts/BusinessContext';
import { useAuth } from '../../../contexts/AuthContext';
import { addDays, todayLocal } from '../../../utils/date';
import { formatRupiah } from '../../../utils/currency';
import { inputClass } from '../../../utils/styles';
import type { ProcurementRequest } from '../../../types/business';

export const ITEM_CATEGORIES = ['Bunga segar', 'Bunga artificial', 'Kertas wrapping', 'Pita', 'Balon', 'Floral foam', 'Kemasan', 'Bahan pendukung'];
const ACTIVE = ['draft', 'menunggu_persetujuan', 'disetujui', 'po_dibuat', 'sebagian_diterima'];

export function ProcurementRequestDialog({ open, onClose }: {open: boolean;onClose: () => void;}) {
  const { addRequest, suppliers, requests, employees } = useBusiness();
  const { user } = useAuth();
  const blank = {
    requestedBy: user?.name ?? '',
    itemName: '',
    itemCategory: ITEM_CATEGORIES[0],
    quantity: '',
    unit: 'tangkai',
    estUnitCost: '',
    supplierId: suppliers[0]?.id ?? '',
    requiredDate: addDays(todayLocal(), 3),
    priority: 'sedang' as ProcurementRequest['priority'],
    reason: '',
    notes: ''
  };
  const [f, setF] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setF(blank);
      setErrors({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const duplicate = useMemo(
    () => requests.find((r) => ACTIVE.includes(r.status) && r.itemName.trim().toLowerCase() === f.itemName.trim().toLowerCase() && r.supplierId === f.supplierId && f.itemName.trim()),
    [requests, f.itemName, f.supplierId]
  );

  const qty = Number(f.quantity);
  const cost = Number(f.estUnitCost);
  const total = Number.isFinite(qty * cost) ? qty * cost : 0;

  const save = (submit: boolean) => {
    const e: Record<string, string> = {};
    if (!f.itemName.trim()) e.itemName = 'Nama barang wajib diisi.';
    if (!f.quantity || !Number.isInteger(qty) || qty <= 0) e.quantity = 'Jumlah harus bilangan bulat > 0.';
    if (!f.unit.trim()) e.unit = 'Satuan wajib diisi.';
    if (f.estUnitCost === '' || !Number.isFinite(cost) || cost < 0) e.estUnitCost = 'Biaya tidak valid.';
    if (!f.supplierId) e.supplierId = 'Pilih pemasok.';
    if (submit && !f.reason.trim()) e.reason = 'Alasan wajib diisi saat mengajukan.';
    setErrors(e);
    if (Object.keys(e).length) return;
    const id = addRequest(
      {
        date: todayLocal(),
        requestedBy: f.requestedBy.trim() || user!.name,
        itemName: f.itemName.trim(),
        itemCategory: f.itemCategory,
        quantity: qty,
        unit: f.unit.trim(),
        estUnitCost: cost,
        supplierId: f.supplierId,
        requiredDate: f.requiredDate,
        priority: f.priority,
        reason: f.reason.trim(),
        notes: f.notes.trim() || undefined
      },
      submit
    );
    toast.success(submit ? `${id} diajukan untuk persetujuan` : `${id} disimpan sebagai draft`);
    onClose();
  };

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Permintaan Pengadaan Baru"
      description="ID permintaan dan tanggal dibuat otomatis."
      size="lg"
      footer={
      <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button variant="secondary" onClick={() => save(false)}>
            Simpan Draft
          </Button>
          <Button onClick={() => save(true)}>Ajukan Permintaan</Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Diminta oleh" htmlFor="pr-by" required>
          <select id="pr-by" className={inputClass} value={f.requestedBy} onChange={set('requestedBy')}>
            {[user?.name ?? '', ...employees.filter((e) => e.status !== 'nonaktif' && e.name !== user?.name).map((e) => e.name)].map((n) =>
            <option key={n}>{n}</option>
            )}
          </select>
        </Field>
        <Field label="Prioritas" htmlFor="pr-prio" required>
          <select id="pr-prio" className={inputClass} value={f.priority} onChange={set('priority')}>
            <option value="rendah">Rendah</option>
            <option value="sedang">Sedang</option>
            <option value="tinggi">Tinggi</option>
          </select>
        </Field>
        <Field label="Nama barang" htmlFor="pr-item" required error={errors.itemName}>
          <input id="pr-item" className={inputClass} value={f.itemName} onChange={set('itemName')} aria-invalid={!!errors.itemName} />
        </Field>
        <Field label="Kategori barang" htmlFor="pr-cat" required>
          <select id="pr-cat" className={inputClass} value={f.itemCategory} onChange={set('itemCategory')}>
            {ITEM_CATEGORIES.map((c) =>
            <option key={c}>{c}</option>
            )}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Jumlah" htmlFor="pr-qty" required error={errors.quantity}>
            <input id="pr-qty" type="number" min={1} className={inputClass} value={f.quantity} onChange={set('quantity')} aria-invalid={!!errors.quantity} />
          </Field>
          <Field label="Satuan" htmlFor="pr-unit" required error={errors.unit}>
            <input id="pr-unit" className={inputClass} value={f.unit} onChange={set('unit')} />
          </Field>
        </div>
        <Field label="Estimasi harga satuan (Rp)" htmlFor="pr-cost" required error={errors.estUnitCost}>
          <input id="pr-cost" type="number" min={0} className={inputClass} value={f.estUnitCost} onChange={set('estUnitCost')} aria-invalid={!!errors.estUnitCost} />
        </Field>
        <Field label="Pemasok" htmlFor="pr-sup" required error={errors.supplierId}>
          <select id="pr-sup" className={inputClass} value={f.supplierId} onChange={set('supplierId')}>
            {suppliers.map((s) =>
            <option key={s.id} value={s.id}>
                {s.name}
              </option>
            )}
          </select>
        </Field>
        <Field label="Tanggal dibutuhkan" htmlFor="pr-date" required>
          <input id="pr-date" type="date" min={todayLocal()} className={inputClass} value={f.requiredDate} onChange={set('requiredDate')} />
        </Field>
        <div className="flex items-center justify-between rounded-lg bg-mist px-4 py-3 sm:col-span-2">
          <span className="text-sm text-muted">Estimasi total biaya</span>
          <span className="text-lg font-semibold tabular-nums text-charcoal">{formatRupiah(total)}</span>
        </div>
        <Field label="Alasan pembelian" htmlFor="pr-reason" required error={errors.reason} className="sm:col-span-2">
          <textarea id="pr-reason" rows={2} className={inputClass} value={f.reason} onChange={set('reason')} aria-invalid={!!errors.reason} />
        </Field>
        <Field label="Catatan" htmlFor="pr-notes" optional className="sm:col-span-2">
          <textarea id="pr-notes" rows={2} className={inputClass} value={f.notes} onChange={set('notes')} />
        </Field>
        {duplicate &&
        <p className="flex items-start gap-2 rounded-lg bg-warn-bg px-3 py-2.5 text-sm text-warn sm:col-span-2" role="status">
            <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" /> Permintaan serupa masih berjalan ({duplicate.id}). Pastikan ini bukan permintaan ganda.
          </p>
        }
      </div>
    </Modal>);

}