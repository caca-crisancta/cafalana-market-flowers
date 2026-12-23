import type { CustomizationField, CustomizationKind } from '../types/catalog';

const colorOptions = ['Sesuai foto', 'Pastel pink & lavender', 'Putih & hijau', 'Ungu elegan', 'Merah & blush', 'Warna cerah'];

export const customizationFields: Record<CustomizationKind, CustomizationField[]> = {
  board: [
  { key: 'greeting', label: 'Teks ucapan', type: 'textarea', placeholder: 'Contoh: Selamat & Sukses atas pernikahan Dina & Arya' },
  { key: 'sender', label: 'Nama pengirim', type: 'text', placeholder: 'Contoh: Keluarga Besar Wijaya' },
  { key: 'recipient', label: 'Nama penerima, jika ada', type: 'text' },
  { key: 'color', label: 'Preferensi warna', type: 'select', options: colorOptions },
  { key: 'notes', label: 'Catatan tambahan', type: 'textarea' }],

  bouquet: [
  { key: 'color', label: 'Tema warna', type: 'select', options: colorOptions },
  { key: 'card', label: 'Pesan kartu ucapan', type: 'textarea', placeholder: 'Tulis pesan singkat untuk kartu' },
  { key: 'wrapping', label: 'Preferensi wrapping', type: 'select', options: ['Sesuai foto', 'Kertas ivory', 'Kertas lavender', 'Kertas blush pink', 'Kertas hitam elegan'] },
  { key: 'notes', label: 'Catatan tambahan', type: 'textarea' }],

  arrangement: [
  { key: 'color', label: 'Tema warna', type: 'select', options: colorOptions },
  { key: 'card', label: 'Pesan kartu ucapan', type: 'textarea' },
  { key: 'notes', label: 'Catatan tambahan', type: 'textarea' }],

  balloon: [
  { key: 'balloon', label: 'Tulisan pada balon', type: 'text', placeholder: 'Contoh: Happy Birthday Nara' },
  { key: 'color', label: 'Preferensi warna', type: 'select', options: colorOptions },
  { key: 'notes', label: 'Catatan tambahan', type: 'textarea' }],

  artificial: [
  { key: 'color', label: 'Preferensi warna', type: 'select', options: colorOptions },
  { key: 'arrangement', label: 'Preferensi rangkaian', type: 'select', options: ['Sesuai foto', 'Buket genggam', 'Dalam vas', 'Kotak bunga'] },
  { key: 'notes', label: 'Catatan tambahan', type: 'textarea' }]

};