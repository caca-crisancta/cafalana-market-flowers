import type { CategorySlug } from '../types/catalog';

export const publicNav = [
{ label: 'Home', to: '/' },
{ label: 'Katalog Bunga', to: '/katalog' },
{ label: 'Tentang Kami', to: '/#tentang' },
{ label: 'Inspirasi', to: '/#inspirasi' },
{ label: 'Cara Pemesanan', to: '/#cara-pemesanan' },
{ label: 'FAQ', to: '/#faq' },
{ label: 'Kontak', to: '/#kontak' }];


export const trustIndicators = ['Pilihan untuk Setiap Momen', 'Rangkaian Penuh Makna', 'Pemesanan Praktis'];

export const whyFeatures = [
{ icon: 'calendar', title: 'Pilihan untuk Setiap Momen', text: 'Dari wisuda, pernikahan, hingga ungkapan simpati — sepuluh kategori rangkaian untuk berbagai cerita.' },
{ icon: 'heart', title: 'Rangkaian Penuh Makna', text: 'Setiap rangkaian disusun agar pesan dan perasaanmu tersampaikan dengan tepat.' },
{ icon: 'palette', title: 'Banyak Pilihan Desain', text: 'Pilih warna, wrapping, dan pesan ucapan yang sesuai dengan selera dan acaramu.' },
{ icon: 'message', title: 'Pemesanan Praktis', text: 'Susun pesanan di website, lalu kirim ringkasannya langsung melalui WhatsApp Business.' }];


export const orderSteps = [
{ title: 'Pilih Rangkaian', text: 'Jelajahi katalog, pilih bunga yang sesuai, dan tentukan jumlah pesananmu.' },
{ title: 'Lengkapi Detail', text: 'Tambahkan pesan khusus, informasi penerima, dan detail kebutuhan pesananmu.' },
{ title: 'Konfirmasi via WhatsApp', text: 'Kirim ringkasan pesanan melalui WhatsApp Business untuk mengecek ketersediaan, biaya, dan detail pembayaran.' }];


export const inspirationStories: {label: string;title: string;text: string;cta: string;category: CategorySlug;}[] = [
{ label: 'Untuk Perayaan', title: 'Rayakan Pencapaian dengan Bunga', text: 'Dari wisuda hingga langkah baru dalam karier, hadirkan rangkaian yang membuat momen bahagia terasa semakin istimewa.', cta: 'Temukan Buket Wisuda', category: 'buket-wisuda' },
{ label: 'Untuk Cinta', title: 'Katakan dengan Bunga', text: 'Sampaikan rasa sayang melalui perpaduan warna, kelopak, dan rangkaian yang dipilih dengan penuh perhatian.', cta: 'Jelajahi Buket Romantis', category: 'buket-romantis' },
{ label: 'Untuk Hari Spesial', title: 'Jadikan Perayaan Lebih Berkesan', text: 'Lengkapi ulang tahun, peresmian, dan berbagai pencapaian dengan rangkaian bunga yang berkesan.', cta: 'Temukan Rangkaian', category: 'buket-perayaan' },
{ label: 'Untuk Simpati', title: 'Ungkapan Simpati yang Tulus', text: 'Ketika kata-kata terasa terbatas, rangkaian bunga dapat menjadi bentuk perhatian dan penghormatan.', cta: 'Lihat Bunga Papan Duka', category: 'papan-duka' }];


export const galleryItems: {category: CategorySlug;label: string;variant: 'a' | 'b';}[] = [
{ category: 'buket-romantis', label: 'Buket Romantis', variant: 'a' },
{ category: 'buket-wisuda', label: 'Buket Wisuda', variant: 'b' },
{ category: 'papan-pernikahan', label: 'Bunga Papan', variant: 'a' },
{ category: 'standing-flower', label: 'Standing Flower', variant: 'a' },
{ category: 'bunga-meja', label: 'Rangkaian Meja', variant: 'a' },
{ category: 'buket-balon', label: 'Buket Balon', variant: 'a' },
{ category: 'buket-artificial', label: 'Bunga Artificial', variant: 'a' }];


export interface Testimonial {
  quote: string;
  name: string;
  occasion: string;
}

// Add genuine customer feedback here. The section shows a neutral empty state while this list is empty.
export const testimonials: Testimonial[] = [];

export const faqs = [
{ q: 'Bagaimana cara memesan bunga?', a: 'Pilih rangkaian di katalog, tambahkan ke keranjang beserta detail kustomisasi, lalu isi formulir checkout. Website akan menyusun ringkasan pesanan dan membuka WhatsApp Business Cafalana. Pesanan baru kami terima setelah kamu menekan tombol Kirim di WhatsApp.' },
{ q: 'Apakah saya bisa meminta desain atau warna tertentu?', a: 'Bisa. Setiap produk memiliki kolom opsional untuk preferensi warna, wrapping, dan catatan tambahan. Tim kami akan mengonfirmasi apakah permintaan tersebut dapat dipenuhi sesuai ketersediaan bunga.' },
{ q: 'Apakah saya bisa memesan untuk tanggal tertentu?', a: 'Bisa. Isi tanggal dan waktu kebutuhan saat checkout. Jadwal akan dikonfirmasi kembali oleh tim kami melalui WhatsApp.' },
{ q: 'Bagaimana biaya pengiriman dihitung?', a: 'Biaya pengiriman bergantung pada metode yang dipilih (kurir toko, Gojek, Grab, atau SPX Instant) serta jarak tujuan. Biaya akan dikonfirmasi melalui WhatsApp sebelum pembayaran.' },
{ q: 'Apakah saya bisa menambahkan pesan khusus?', a: 'Tentu. Kamu dapat menulis teks ucapan untuk bunga papan, pesan kartu untuk buket, atau tulisan untuk buket balon pada saat memilih produk.' },
{ q: 'Apakah harga sudah termasuk pengiriman?', a: 'Belum. Harga di katalog adalah harga produk. Biaya pengiriman dan total akhir dikonfirmasi melalui WhatsApp.' },
{ q: 'Apakah saya bisa memesan dalam jumlah banyak?', a: 'Bisa. Atur jumlah di keranjang atau hubungi kami via WhatsApp untuk kebutuhan acara dan pesanan dalam jumlah besar agar kami dapat mengecek ketersediaan.' },
{ q: 'Apakah pesanan langsung terkonfirmasi setelah membuka WhatsApp?', a: 'Belum. Membuka WhatsApp hanya menyiapkan pesan. Kamu perlu menekan tombol Kirim, lalu tim kami akan mengonfirmasi ketersediaan produk, biaya pengiriman, dan total pembayaran.' }];