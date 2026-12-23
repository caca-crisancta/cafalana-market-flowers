import type { Category } from '../types/catalog';
import { categoryImages as img } from './siteImages';

export const categories: Category[] = [
{ slug: 'papan-pernikahan', name: 'Bunga Papan Pernikahan', description: 'Ucapan hangat untuk mengiringi awal perjalanan cinta.', image: img['papan-pernikahan'].a, secondaryImage: img['papan-pernikahan'].b, customization: 'board' },
{ slug: 'papan-duka', name: 'Bunga Papan Berdukacita', description: 'Ungkapan simpati dan doa dengan rangkaian yang penuh penghormatan.', image: img['papan-duka'].a, secondaryImage: img['papan-duka'].b, customization: 'board' },
{ slug: 'papan-selamat', name: 'Bunga Papan Ucapan Selamat', description: 'Rayakan pencapaian dan kabar bahagia dengan cara yang berkesan.', image: img['papan-selamat'].a, secondaryImage: img['papan-selamat'].b, customization: 'board' },
{ slug: 'buket-wisuda', name: 'Buket Bunga Wisuda', description: 'Hadiah manis untuk merayakan perjuangan dan langkah baru.', image: img['buket-wisuda'].a, secondaryImage: img['buket-wisuda'].b, customization: 'bouquet' },
{ slug: 'buket-romantis', name: 'Buket Bunga Romantis', description: 'Sampaikan rasa cinta melalui rangkaian bunga yang istimewa.', image: img['buket-romantis'].a, secondaryImage: img['buket-romantis'].b, customization: 'bouquet' },
{ slug: 'buket-perayaan', name: 'Buket Bunga Perayaan', description: 'Lengkapi ulang tahun dan hari spesial dengan bunga penuh warna.', image: img['buket-perayaan'].a, secondaryImage: img['buket-perayaan'].b, customization: 'bouquet' },
{ slug: 'standing-flower', name: 'Standing Flower', description: 'Sentuhan elegan untuk acara, perayaan, dan momen penghormatan.', image: img['standing-flower'].a, secondaryImage: img['standing-flower'].b, customization: 'board' },
{ slug: 'bunga-meja', name: 'Rangkaian Bunga Meja', description: 'Hadirkan keindahan bunga untuk mempercantik ruang dan meja.', image: img['bunga-meja'].a, secondaryImage: img['bunga-meja'].b, customization: 'arrangement' },
{ slug: 'buket-balon', name: 'Buket Balon', description: 'Kombinasi bunga dan balon untuk hadiah yang ceria dan memorable.', image: img['buket-balon'].a, secondaryImage: img['buket-balon'].b, customization: 'balloon' },
{ slug: 'buket-artificial', name: 'Buket Bunga Artificial', description: 'Keindahan bunga yang dapat menjadi dekorasi dan kenang-kenangan.', image: img['buket-artificial'].a, secondaryImage: img['buket-artificial'].b, customization: 'artificial' }];