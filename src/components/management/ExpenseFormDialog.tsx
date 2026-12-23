import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { useBusiness } from '../../contexts/BusinessContext';
import { useAuth } from '../../contexts/AuthContext';
import { can } from '../../utils/permissions';
import { todayLocal } from '../../utils/date';
import { inputClass } from '../../utils/styles';

export function ExpenseFormDialog({ open, onClose }: {open: boolean;onClose: () => void;}) {
  const { addExpense, settings, suppliers } = useBusiness();
  const { user } = useAuth();
  const empty = { date: todayLocal(), category: settings.expenseCategories[0], description: '', supplierId: '', amount: '', paymentMethod: 'Transfer Bank', receiptName: '', notes: '' };
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setF(empty);
      setErrors({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const save = () => {
    const e: Record<string, string> = {};
    const amount = Number(f.amount);
    if (!f.description.trim()) e.description = 'Deskripsi wajib diisi.';
    if (!f.amount || !Number.isFinite(amount) || amount <= 0) e.amount = 'Nominal harus lebih dari 0.';
    setErrors(e);
    if (Object.keys(e).length) return;
    const autoApprove = can(user?.role, 'expenses.approve');
    addExpense({
      date: f.date,
      category: f.category,
      description: f.description.trim(),
      supplierId: f.supplierId || undefined,
      amount,
      paymentMethod: f.paymentMethod,
      receiptName: f.receiptName || undefined,
      approval: autoApprove ? 'disetujui' : 'menunggu',
      recordedBy: user!.name,
      notes: f.notes.trim() || undefined
    });
    toast.success(autoApprove ? 'Pengeluaran dicatat dan disetujui' : 'Pengeluaran dicatat, menunggu persetujuan Owner');
    onClose();
  };

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Catat Pengeluaran"
      footer={
      <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={save}>Simpan</Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tanggal" htmlFor="ex-date" required>
          <input id="ex-date" type="date" className={inputClass} value={f.date} onChange={set('date')} />
        </Field>
        <Field label="Kategori" htmlFor="ex-cat" required>
          <select id="ex-cat" className={inputClass} value={f.category} onChange={set('category')}>
            {settings.expenseCategories.map((c) =>
            <option key={c}>{c}</option>
            )}
          </select>
        </Field>
        <Field label="Deskripsi" htmlFor="ex-desc" required error={errors.description} className="sm:col-span-2">
          <input id="ex-desc" className={inputClass} value={f.description} onChange={set('description')} aria-invalid={!!errors.description} />
        </Field>
        <Field label="Pemasok" htmlFor="ex-sup" optional>
          <select id="ex-sup" className={inputClass} value={f.supplierId} onChange={set('supplierId')}>
            <option value="">Tidak ada</option>
            {suppliers.map((s) =>
            <option key={s.id} value={s.id}>
                {s.name}
              </option>
            )}
          </select>
        </Field>
        <Field label="Nominal (Rp)" htmlFor="ex-amount" required error={errors.amount}>
          <input id="ex-amount" type="number" min={0} className={inputClass} value={f.amount} onChange={set('amount')} aria-invalid={!!errors.amount} />
        </Field>
        <Field label="Metode pembayaran" htmlFor="ex-method" required>
          <select id="ex-method" className={inputClass} value={f.paymentMethod} onChange={set('paymentMethod')}>
            {['Transfer Bank', 'QRIS', 'Tunai', 'Lainnya'].map((m) =>
            <option key={m}>{m}</option>
            )}
          </select>
        </Field>
        <Field label="Lampiran bukti" htmlFor="ex-file" optional hint="Demo: hanya nama file yang disimpan, file tidak diunggah.">
          <input
            id="ex-file"
            type="file"
            accept="image/*,application/pdf"
            className="block w-full text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-mist file:px-3 file:py-1.5 file:text-sm file:text-plum"
            onChange={(e) => setF((s) => ({ ...s, receiptName: e.target.files?.[0]?.name ?? '' }))} />
          
        </Field>
        <Field label="Catatan" htmlFor="ex-notes" optional className="sm:col-span-2">
          <textarea id="ex-notes" rows={2} className={inputClass} value={f.notes} onChange={set('notes')} />
        </Field>
      </div>
    </Modal>);

}