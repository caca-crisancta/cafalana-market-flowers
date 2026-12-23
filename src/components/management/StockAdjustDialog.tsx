import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { useBusiness } from '../../contexts/BusinessContext';
import { useAuth } from '../../contexts/AuthContext';
import { inputClass } from '../../utils/styles';
import type { InventoryItem } from '../../types/business';

const REASONS = ['Pemakaian untuk pesanan', 'Bunga layu / rusak', 'Hasil stock opname', 'Koreksi pencatatan', 'Lainnya'];

export function StockAdjustDialog({ item, onClose }: {item: InventoryItem | null;onClose: () => void;}) {
  const { adjustStock, updateMinStock } = useBusiness();
  const { user } = useAuth();
  const [direction, setDirection] = useState<'kurang' | 'tambah'>('kurang');
  const [qty, setQty] = useState('');
  const [reason, setReason] = useState(REASONS[0]);
  const [detail, setDetail] = useState('');
  const [minStock, setMinStock] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!item) return;
    setDirection('kurang');
    setQty('');
    setReason(REASONS[0]);
    setDetail('');
    setMinStock(item.minStock != null ? String(item.minStock) : '');
    setError('');
  }, [item]);

  if (!item) return null;

  const save = () => {
    const n = Number(qty);
    const min = minStock.trim() === '' ? null : Number(minStock);
    if (min !== null && (!Number.isInteger(min) || min < 0)) return setError('Batas minimum harus bilangan bulat ≥ 0 atau dikosongkan.');
    if (qty.trim()) {
      if (!Number.isInteger(n) || n <= 0) return setError('Jumlah penyesuaian harus bilangan bulat > 0.');
      const delta = direction === 'tambah' ? n : -n;
      if (item.stock + delta < 0) return setError(`Stok tidak boleh negatif (tercatat ${item.stock}).`);
      const fullReason = reason === 'Lainnya' ? detail.trim() : detail.trim() ? `${reason} — ${detail.trim()}` : reason;
      if (!fullReason) return setError('Tuliskan alasan penyesuaian.');
      adjustStock(item.id, delta, fullReason, user!.name);
    }
    if (min !== item.minStock) updateMinStock(item.id, min, user!.name);
    toast.success(`Persediaan ${item.name} diperbarui`);
    onClose();
  };

  return (
    <Modal
      open={!!item}
      onClose={onClose}
      title={`Sesuaikan ${item.name}`}
      description={`Stok tercatat: ${item.stock} ${item.unit}`}
      footer={
      <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={save}>Simpan</Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Jenis penyesuaian" htmlFor="sa-dir">
          <select id="sa-dir" className={inputClass} value={direction} onChange={(e) => setDirection(e.target.value as 'kurang' | 'tambah')}>
            <option value="kurang">Kurangi stok</option>
            <option value="tambah">Tambah stok</option>
          </select>
        </Field>
        <Field label={`Jumlah (${item.unit})`} htmlFor="sa-qty" optional hint="Kosongkan jika hanya mengubah batas minimum.">
          <input id="sa-qty" type="number" min={1} className={inputClass} value={qty} onChange={(e) => setQty(e.target.value)} />
        </Field>
        <Field label="Alasan" htmlFor="sa-reason" required>
          <select id="sa-reason" className={inputClass} value={reason} onChange={(e) => setReason(e.target.value)}>
            {REASONS.map((r) =>
            <option key={r}>{r}</option>
            )}
          </select>
        </Field>
        <Field label="Keterangan" htmlFor="sa-detail" optional={reason !== 'Lainnya'} required={reason === 'Lainnya'}>
          <input id="sa-detail" className={inputClass} value={detail} onChange={(e) => setDetail(e.target.value)} />
        </Field>
        <Field label="Batas minimum stok" htmlFor="sa-min" optional hint="Kosongkan bila belum ditentukan — peringatan tidak akan ditampilkan." className="sm:col-span-2">
          <input id="sa-min" type="number" min={0} className={`${inputClass} max-w-[200px]`} value={minStock} onChange={(e) => setMinStock(e.target.value)} />
        </Field>
        {error &&
        <p className="text-sm font-medium text-danger sm:col-span-2" role="alert">
            {error}
          </p>
        }
      </div>
    </Modal>);

}