import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../../ui/Modal';
import { Button } from '../../ui/Button';
import { Field } from '../../ui/Field';
import { useBusiness } from '../../../contexts/BusinessContext';
import { useAuth } from '../../../contexts/AuthContext';
import { addDays, todayLocal } from '../../../utils/date';
import { formatRupiah } from '../../../utils/currency';
import { inputClass } from '../../../utils/styles';
import type { ProcurementRequest } from '../../../types/business';

export function PurchaseOrderDialog({ request, onClose }: {request: ProcurementRequest | null;onClose: () => void;}) {
  const { createPurchaseOrder, suppliers } = useBusiness();
  const { user } = useAuth();
  const supplier = suppliers.find((s) => s.id === request?.supplierId);
  const [orderDate, setOrderDate] = useState(todayLocal());
  const [expectedDate, setExpectedDate] = useState(todayLocal());
  const [price, setPrice] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!request) return;
    setOrderDate(todayLocal());
    setExpectedDate(addDays(todayLocal(), supplier?.leadTimeDays ?? 2));
    setPrice(String(request.estUnitCost));
    setNotes('');
    setError('');
  }, [request, supplier?.leadTimeDays]);

  const save = () => {
    if (!request || !user) return;
    const p = Number(price);
    if (price === '' || !Number.isFinite(p) || p < 0) return setError('Harga kesepakatan tidak valid.');
    if (expectedDate < orderDate) return setError('Tanggal perkiraan tiba tidak boleh sebelum tanggal pesan.');
    const number = createPurchaseOrder(request.id, { orderDate, expectedDate, agreedPrice: p, notes: notes.trim() || undefined }, user.name);
    if (number) {
      toast.success(`${number} dibuat untuk ${request.itemName}`);
      onClose();
    } else setError('Permintaan belum disetujui atau sudah memiliki PO.');
  };

  return (
    <Modal
      open={!!request}
      onClose={onClose}
      title="Buat Pesanan Pembelian"
      description={request ? `Dari ${request.id} · referensi persetujuan` : undefined}
      footer={
      <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={save}>Buat PO</Button>
        </>
      }>
      
      {request &&
      <div className="space-y-4">
          <dl className="grid grid-cols-2 gap-3 rounded-lg bg-mist p-3 text-sm">
            <div>
              <dt className="text-xs text-muted">Barang</dt>
              <dd className="font-medium">{request.itemName}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Jumlah</dt>
              <dd className="font-medium">
                {request.quantity} {request.unit}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs text-muted">Pemasok</dt>
              <dd className="font-medium">{supplier?.name}</dd>
            </div>
          </dl>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Tanggal pesan" htmlFor="po-date" required>
              <input id="po-date" type="date" className={inputClass} value={orderDate} onChange={(e) => setOrderDate(e.target.value)} />
            </Field>
            <Field label="Perkiraan tiba" htmlFor="po-exp" required>
              <input id="po-exp" type="date" className={inputClass} value={expectedDate} onChange={(e) => setExpectedDate(e.target.value)} />
            </Field>
            <Field label="Harga kesepakatan / satuan (Rp)" htmlFor="po-price" required className="sm:col-span-2">
              <input id="po-price" type="number" min={0} className={inputClass} value={price} onChange={(e) => setPrice(e.target.value)} />
            </Field>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-softgray px-4 py-3">
            <span className="text-sm text-muted">Total biaya PO</span>
            <span className="text-lg font-semibold tabular-nums">{formatRupiah((Number(price) || 0) * request.quantity)}</span>
          </div>
          <Field label="Catatan" htmlFor="po-notes" optional>
            <textarea id="po-notes" rows={2} className={inputClass} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Field>
          {error &&
        <p className="text-sm font-medium text-danger" role="alert">
              {error}
            </p>
        }
        </div>
      }
    </Modal>);

}