import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { useStore } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { inputClass } from '../../utils/styles';
import type { Product } from '../../types/catalog';

export function ProductEditDialog({ product, onClose }: {product: Product | null;onClose: () => void;}) {
  const { updateProduct } = useStore();
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [featured, setFeatured] = useState(false);
  const [errors, setErrors] = useState<{name?: string;price?: string;}>({});

  useEffect(() => {
    if (!product) return;
    setName(product.name);
    setDescription(product.description);
    setPrice(String(product.price));
    setFeatured(!!product.featured);
    setErrors({});
  }, [product]);

  const save = () => {
    if (!product || !user) return;
    const next: typeof errors = {};
    const n = Number(price);
    if (name.trim().length < 3) next.name = 'Nama minimal 3 karakter.';
    if (price.trim() === '' || !Number.isInteger(n) || n < 0) next.price = 'Harga harus angka bulat dan tidak negatif.';
    setErrors(next);
    if (Object.keys(next).length) return;
    updateProduct(product.id, { name: name.trim(), description: description.trim(), price: n, featured }, user.name);
    toast.success('Produk diperbarui');
    onClose();
  };

  return (
    <Modal
      open={!!product}
      onClose={onClose}
      title="Edit Produk"
      description={product?.id}
      footer={
      <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={save}>Simpan</Button>
        </>
      }>
      
      <div className="space-y-4">
        <Field label="Nama produk" htmlFor="pe-name" required error={errors.name}>
          <input id="pe-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Deskripsi" htmlFor="pe-desc">
          <textarea id="pe-desc" rows={3} className={inputClass} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Field>
        <Field label="Harga (Rp)" htmlFor="pe-price" required error={errors.price}>
          <input id="pe-price" type="number" min={0} step={1000} className={inputClass} value={price} onChange={(e) => setPrice(e.target.value)} aria-invalid={!!errors.price} />
        </Field>
        <label className="flex items-center gap-2 text-sm text-charcoal">
          <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="h-4 w-4 accent-[#76558F]" />
          Tampilkan sebagai "Pilihan Cafalana"
        </label>
      </div>
    </Modal>);

}