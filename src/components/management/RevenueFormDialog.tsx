import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { useBusiness } from '../../contexts/BusinessContext';
import { useAuth } from '../../contexts/AuthContext';
import { todayLocal } from '../../utils/date';
import { inputClass } from '../../utils/styles';
import type { RevenuePaymentStatus } from '../../types/business';

export function RevenueFormDialog({ open, onClose }: {open: boolean;onClose: () => void;}) {
  const { addRevenue, settings } = useBusiness();
  const { user } = useAuth();
  const empty = { date: todayLocal(), orderId: '', category: settings.revenueCategories[0], description: '', amount: '', paidAmount: '', paymentMethod: 'Transfer Bank' };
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
    const paid = f.paidAmount === '' ? 0 : Number(f.paidAmount);
    if (!f.description.trim()) e.description = 'Deskripsi wajib diisi.';
    if (!f.amount || !Number.isFinite(amount) || amount <= 0) e.amount = 'Nilai harus lebih dari 0.';
    if (!Number.isFinite(paid) || paid < 0) e.paidAmount = 'Tidak boleh negatif.';else
    if (paid > amount) e.paidAmount = 'Tidak boleh melebihi nilai tagihan.';
    setErrors(e);
    if (Object.keys(e).length) return;
    const status: RevenuePaymentStatus = paid >= amount ? 'dikonfirmasi' : paid > 0 ? 'sebagian' : 'menunggu';
    addRevenue({
      date: f.date,
      orderId: f.orderId.trim() || undefined,
      category: f.category,
      description: f.description.trim(),
      amount,
      paidAmount: paid,
      paymentMethod: f.paymentMethod,
      paymentStatus: status,
      recordedBy: user!.name
    });
    toast.success('Pemasukan dicatat');
    onClose();
  };

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Catat Pemasukan"
      description="Pembayaran hanya dihitung diterima jika sudah diverifikasi."
      footer={
      <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={save}>Simpan</Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tanggal" htmlFor="rv-date" required>
          <input id="rv-date" type="date" className={inputClass} value={f.date} onChange={set('date')} />
        </Field>
        <Field label="ID pesanan terkait" htmlFor="rv-order" optional>
          <input id="rv-order" className={inputClass} placeholder="CMF-…" value={f.orderId} onChange={set('orderId')} />
        </Field>
        <Field label="Kategori pemasukan" htmlFor="rv-cat" required>
          <select id="rv-cat" className={inputClass} value={f.category} onChange={set('category')}>
            {settings.revenueCategories.map((c) =>
            <option key={c}>{c}</option>
            )}
          </select>
        </Field>
        <Field label="Metode pembayaran" htmlFor="rv-method" required>
          <select id="rv-method" className={inputClass} value={f.paymentMethod} onChange={set('paymentMethod')}>
            {['Transfer Bank', 'QRIS', 'Tunai', 'Lainnya'].map((m) =>
            <option key={m}>{m}</option>
            )}
          </select>
        </Field>
        <Field label="Deskripsi" htmlFor="rv-desc" required error={errors.description} className="sm:col-span-2">
          <input id="rv-desc" className={inputClass} value={f.description} onChange={set('description')} aria-invalid={!!errors.description} />
        </Field>
        <Field label="Nilai tagihan (Rp)" htmlFor="rv-amount" required error={errors.amount}>
          <input id="rv-amount" type="number" min={0} className={inputClass} value={f.amount} onChange={set('amount')} aria-invalid={!!errors.amount} />
        </Field>
        <Field label="Pembayaran terverifikasi (Rp)" htmlFor="rv-paid" optional error={errors.paidAmount} hint="Kosongkan jika belum dibayar.">
          <input id="rv-paid" type="number" min={0} className={inputClass} value={f.paidAmount} onChange={set('paidAmount')} aria-invalid={!!errors.paidAmount} />
        </Field>
      </div>
    </Modal>);

}