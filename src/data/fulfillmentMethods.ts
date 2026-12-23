import type { FulfillmentMethod } from '../types/orders';

export const fulfillmentMethods: FulfillmentMethod[] = [
{ id: 'kurir_toko', label: 'Kurir Toko', customerLabel: 'Pengiriman oleh kurir toko', description: 'Diantar oleh kurir Cafalana. Jadwal dan biaya dikonfirmasi via WhatsApp.', enabled: true, thirdParty: false },
{ id: 'gojek', label: 'Gojek', customerLabel: 'Pengiriman melalui Gojek', description: 'Ketersediaan, biaya kurir, dan pemesanan dikonfirmasi via WhatsApp.', enabled: true, thirdParty: true },
{ id: 'grab', label: 'Grab', customerLabel: 'Pengiriman melalui Grab', description: 'Ketersediaan, biaya kurir, dan pemesanan dikonfirmasi via WhatsApp.', enabled: true, thirdParty: true },
{ id: 'spx', label: 'SPX Instant', customerLabel: 'Pengiriman melalui SPX Instant', description: 'Bergantung pada ketersediaan layanan. Biaya dikonfirmasi via WhatsApp.', enabled: true, thirdParty: true },
{ id: 'ambil_sendiri', label: 'Ambil Sendiri di Toko', customerLabel: 'Ambil sendiri di toko', description: 'Ambil pesananmu di toko pada tanggal dan waktu yang disepakati.', enabled: true, thirdParty: false }];