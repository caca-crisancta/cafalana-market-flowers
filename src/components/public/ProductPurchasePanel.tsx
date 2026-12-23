import React, { useEffect, useState } from 'react';
import { ShoppingBagIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Field } from '../ui/Field';
import { QuantitySelector } from './QuantitySelector';
import { useCart } from '../../contexts/CartContext';
import { useStorefront } from '../../contexts/StorefrontContext';
import { customizationFields } from '../../data/customizationFields';
import { getCategory } from '../../utils/catalog';
import { formatRupiah } from '../../utils/currency';
import { inputClass } from '../../utils/styles';
import type { Product } from '../../types/catalog';

interface Props {
  product: Product;
  onAdded?: () => void;
}

export function ProductPurchasePanel({ product, onAdded }: Props) {
  const { addItem } = useCart();
  const { setCartOpen } = useStorefront();
  const kind = getCategory(product.category)?.customization ?? 'bouquet';
  const fields = customizationFields[kind];
  const [values, setValues] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setValues({});
    setQty(1);
  }, [product.id]);

  const add = () => {
    const entries = fields.
    filter((f) => values[f.key]?.trim()).
    map((f) => ({ key: f.key, label: f.label.replace(', jika ada', ''), value: values[f.key].trim() }));
    addItem(product, qty, entries);
    toast.success(`${qty}× ${product.name} ditambahkan`, {
      description: entries.length ? 'Detail kustomisasi tersimpan di keranjang.' : undefined,
      action: { label: 'Lihat Keranjang', onClick: () => setCartOpen(true) }
    });
    onAdded?.();
  };

  return (
    <div>
      <fieldset>
        <legend className="text-sm font-semibold text-charcoal">
          Kustomisasi <span className="font-normal text-muted">— semua kolom opsional</span>
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {fields.map((f) => {
            const id = `cz-${product.id}-${f.key}`;
            const full = f.type === 'textarea';
            return (
              <Field key={f.key} label={f.label.replace(', jika ada', '')} htmlFor={id} optional className={full ? 'sm:col-span-2' : ''}>
                {f.type === 'select' ?
                <select id={id} className={inputClass} value={values[f.key] ?? ''} onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}>
                    <option value="">Pilih preferensi</option>
                    {f.options?.map((o) =>
                  <option key={o} value={o}>
                        {o}
                      </option>
                  )}
                  </select> :
                f.type === 'textarea' ?
                <textarea
                  id={id}
                  rows={2}
                  maxLength={300}
                  className={inputClass}
                  placeholder={f.placeholder}
                  value={values[f.key] ?? ''}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))} /> :


                <input
                  id={id}
                  maxLength={120}
                  className={inputClass}
                  placeholder={f.placeholder}
                  value={values[f.key] ?? ''}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))} />

                }
              </Field>);

          })}
        </div>
      </fieldset>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <QuantitySelector value={qty} onChange={setQty} />
        <button
          type="button"
          onClick={add}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-plum px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-plum-dark">
          
          <ShoppingBagIcon className="h-4 w-4" aria-hidden="true" />
          Tambah ke Keranjang
        </button>
      </div>
      <p className="mt-2 text-xs text-muted">Subtotal: {formatRupiah(product.price * qty)} · belum termasuk biaya pengiriman.</p>
    </div>);

}