import { useMemo, useState, type FormEvent } from 'react';
import { useCart } from '../contexts/CartContext';
import { useStore } from '../contexts/StoreContext';
import { buildOrderMessage, isValidPhone, waLink } from '../utils/whatsapp';
import { categoryName } from '../utils/catalog';
import { todayLocal } from '../utils/date';
import type { FulfillmentMethodId } from '../types/orders';

export interface CheckoutValues {
  customerName: string;
  customerPhone: string;
  recipientName: string;
  method: FulfillmentMethodId | '';
  address: string;
  date: string;
  time: string;
  cardMessage: string;
  notes: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutValues | 'items', string>>;

const FIELD_ORDER: (keyof CheckoutValues)[] = ['customerName', 'customerPhone', 'method', 'address', 'date'];

export function useCheckoutForm() {
  const { items, subtotal } = useCart();
  const { methods, addOrder, settings } = useStore();
  const enabledMethods = methods.filter((m) => m.enabled);
  const [values, setValues] = useState<CheckoutValues>({
    customerName: '',
    customerPhone: '',
    recipientName: '',
    method: enabledMethods[0]?.id ?? '',
    address: '',
    date: '',
    time: '',
    cardMessage: '',
    notes: ''
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [review, setReview] = useState<{message: string;url: string;} | null>(null);
  const [opened, setOpened] = useState<{orderId: string;url: string;} | null>(null);

  const availableItems = useMemo(() => items.filter((i) => !i.unavailable), [items]);
  const unavailableCount = items.length - availableItems.length;
  const method = enabledMethods.find((m) => m.id === values.method);
  const isDelivery = !!method && method.id !== 'ambil_sendiri';

  const set = <K extends keyof CheckoutValues,>(key: K, value: CheckoutValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): CheckoutErrors => {
    const e: CheckoutErrors = {};
    if (availableItems.length === 0) e.items = 'Keranjang belum berisi produk yang tersedia.';
    if (values.customerName.trim().length < 2) e.customerName = 'Nama pemesan wajib diisi.';
    if (!values.customerPhone.trim()) e.customerPhone = 'Nomor WhatsApp wajib diisi.';else
    if (!isValidPhone(values.customerPhone)) e.customerPhone = 'Gunakan format nomor yang valid, contoh 081234567890.';
    if (!method) e.method = 'Pilih metode penerimaan.';
    if (isDelivery && values.address.trim().length < 8) e.address = 'Alamat pengiriman wajib diisi dengan lengkap.';
    if (values.date && values.date < todayLocal()) e.date = 'Tanggal tidak boleh sebelum hari ini.';
    return e;
  };

  const buildMessage = () =>
  buildOrderMessage({
    customerName: values.customerName.trim(),
    customerPhone: values.customerPhone.trim(),
    recipientName: values.recipientName.trim() || undefined,
    methodLabel: method?.customerLabel ?? '-',
    isDelivery,
    address: values.address.trim(),
    date: values.date,
    time: values.time,
    cardMessage: values.cardMessage.trim() || undefined,
    notes: values.notes.trim() || undefined,
    items: availableItems,
    subtotal,
    categoryName
  });

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = FIELD_ORDER.find((k) => e[k]);
    if (first) {
      document.getElementById(`co-${first}`)?.focus();
      return;
    }
    if (e.items) return;
    const message = buildMessage();
    setReview({ message, url: waLink(message) });
  };

  const openWhatsApp = () => {
    if (!review) return;
    const win = window.open(review.url, '_blank');
    if (win) win.opener = null;
    let orderId = opened?.orderId;
    if (!orderId) {
      const order = addOrder({
        source: 'website',
        customerName: values.customerName.trim(),
        customerPhone: values.customerPhone.trim(),
        recipientName: values.recipientName.trim() || undefined,
        items: availableItems.map((i) => ({ productId: i.productId, name: i.name, category: i.category, price: i.price, quantity: i.quantity, customization: i.customization })),
        method: method!.id,
        address: isDelivery ? values.address.trim() : undefined,
        requestedDate: values.date || undefined,
        requestedTime: values.time || undefined,
        cardMessage: values.cardMessage.trim() || undefined,
        notes: values.notes.trim() || undefined
      });
      orderId = order.id;
    }
    setOpened({ orderId, url: review.url });
    setReview(null);
  };

  return {
    values,
    set,
    errors,
    submit,
    review,
    setReview,
    openWhatsApp,
    opened,
    enabledMethods,
    method,
    isDelivery,
    availableItems,
    unavailableCount,
    subtotal,
    storeCourierFee: settings.storeCourierFee
  };
}