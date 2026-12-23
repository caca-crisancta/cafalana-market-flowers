import type { ProductSeed } from '../types/catalog';
import { categoryImages } from './siteImages';

// Sample catalog — 10 products per category. Prices are editable sample values, not verified business prices.
const PNK = categoryImages['papan-pernikahan'];
const DKA = categoryImages['papan-duka'];
const SLM = categoryImages['papan-selamat'];
const WSD = categoryImages['buket-wisuda'];
const RMN = categoryImages['buket-romantis'];
const PRY = categoryImages['buket-perayaan'];
const STD = categoryImages['standing-flower'];
const MJA = categoryImages['bunga-meja'];
const BLN = categoryImages['buket-balon'];
const ART = categoryImages['buket-artificial'];

export const productSeeds: ProductSeed[] = [
{ id: 'PRD-PNK-01', name: 'Papan Bahagia Blush Rose', category: 'papan-pernikahan', description: 'Bunga papan dengan mawar blush dan aksen putih untuk ucapan pernikahan yang hangat.', price: 950000, image: PNK.a },
{ id: 'PRD-PNK-02', name: 'Papan Lavender Romance', category: 'papan-pernikahan', description: 'Perpaduan lavender dan mawar pastel yang lembut dan elegan.', price: 1150000, image: PNK.b, featured: true },
{ id: 'PRD-PNK-03', name: 'Papan Ivory Elegance', category: 'papan-pernikahan', description: 'Nuansa ivory dan hijau daun untuk tampilan bersih dan klasik.', price: 850000, image: PNK.a },
{ id: 'PRD-PNK-04', name: 'Papan Garden Vows', category: 'papan-pernikahan', description: 'Rangkaian bergaya taman dengan hydrangea, mawar, dan eucalyptus.', price: 1350000, image: PNK.b },
{ id: 'PRD-PNK-05', name: 'Papan Pastel Harmony', category: 'papan-pernikahan', description: 'Bunga papan ringkas dengan palet pastel yang manis.', price: 750000, image: PNK.a },
{ id: 'PRD-PNK-06', name: 'Papan Royal Purple', category: 'papan-pernikahan', description: 'Aksen ungu tegas dan bunga putih untuk kesan mewah.', price: 1550000, image: PNK.b },
{ id: 'PRD-PNK-07', name: 'Papan Sweet Beginning', category: 'papan-pernikahan', description: 'Mawar merah muda dan baby breath untuk awal perjalanan cinta.', price: 900000, image: PNK.a },
{ id: 'PRD-PNK-08', name: 'Papan Double Happiness', category: 'papan-pernikahan', description: 'Bunga papan ukuran besar dengan rangkaian penuh di seluruh bingkai.', price: 1750000, image: PNK.b },
{ id: 'PRD-PNK-09', name: 'Papan Peony Dream', category: 'papan-pernikahan', description: 'Peony dan mawar taman dengan sentuhan romantis.', price: 1250000, image: PNK.a },
{ id: 'PRD-PNK-10', name: 'Papan Golden Promise', category: 'papan-pernikahan', description: 'Bunga krem dan aksen emas lembut untuk ucapan yang anggun.', price: 1050000, image: PNK.b },

{ id: 'PRD-DKA-01', name: 'Papan Doa Putih Suci', category: 'papan-duka', description: 'Krisan putih dan dedaunan hijau yang sederhana dan penuh hormat.', price: 650000, image: DKA.a },
{ id: 'PRD-DKA-02', name: 'Papan Ketulusan Lily', category: 'papan-duka', description: 'Lily putih yang tenang untuk menyampaikan simpati yang tulus.', price: 850000, image: DKA.b },
{ id: 'PRD-DKA-03', name: 'Papan Kenangan Abadi', category: 'papan-duka', description: 'Rangkaian putih penuh dengan krisan dan mawar.', price: 950000, image: DKA.a },
{ id: 'PRD-DKA-04', name: 'Papan Simpati Krisan', category: 'papan-duka', description: 'Krisan putih tersusun rapi dengan bingkai hijau.', price: 750000, image: DKA.b },
{ id: 'PRD-DKA-05', name: 'Papan Damai Sejati', category: 'papan-duka', description: 'Nuansa putih dan hijau lembut yang menenangkan.', price: 1100000, image: DKA.a },
{ id: 'PRD-DKA-06', name: 'Papan Penghormatan Agung', category: 'papan-duka', description: 'Bunga papan ukuran besar untuk penghormatan terakhir.', price: 1500000, image: DKA.b },
{ id: 'PRD-DKA-07', name: 'Papan Doa Terindah', category: 'papan-duka', description: 'Mawar putih dan baby breath dalam komposisi yang khidmat.', price: 800000, image: DKA.a },
{ id: 'PRD-DKA-08', name: 'Papan Hening Hijau', category: 'papan-duka', description: 'Dominasi dedaunan hijau dengan aksen bunga putih.', price: 700000, image: DKA.b },
{ id: 'PRD-DKA-09', name: 'Papan Mawar Putih', category: 'papan-duka', description: 'Mawar putih penuh sebagai simbol doa dan kasih.', price: 1250000, image: DKA.a },
{ id: 'PRD-DKA-10', name: 'Papan Cahaya Doa', category: 'papan-duka', description: 'Lily dan krisan putih dengan susunan yang lapang.', price: 1000000, image: DKA.b },

{ id: 'PRD-SLM-01', name: 'Papan Sukses Gemilang', category: 'papan-selamat', description: 'Ucapan selamat dengan bunga cerah namun tetap elegan.', price: 950000, image: SLM.a },
{ id: 'PRD-SLM-02', name: 'Papan Grand Opening Lavender', category: 'papan-selamat', description: 'Lavender, mawar pink, dan putih untuk peresmian usaha.', price: 1250000, image: SLM.b },
{ id: 'PRD-SLM-03', name: 'Papan Selamat & Sukses', category: 'papan-selamat', description: 'Bunga papan klasik untuk berbagai kabar bahagia.', price: 800000, image: SLM.a },
{ id: 'PRD-SLM-04', name: 'Papan Prestasi Cemerlang', category: 'papan-selamat', description: 'Rangkaian anggrek dan mawar untuk merayakan pencapaian.', price: 1050000, image: SLM.b },
{ id: 'PRD-SLM-05', name: 'Papan Peresmian Elegan', category: 'papan-selamat', description: 'Bunga papan besar dengan aksen tropis untuk acara resmi.', price: 1500000, image: SLM.a },
{ id: 'PRD-SLM-06', name: 'Papan Kabar Bahagia', category: 'papan-selamat', description: 'Ukuran ringkas dengan warna pastel yang ceria.', price: 700000, image: SLM.b },
{ id: 'PRD-SLM-07', name: 'Papan Langkah Baru', category: 'papan-selamat', description: 'Ucapan untuk promosi jabatan dan babak baru karier.', price: 900000, image: SLM.a },
{ id: 'PRD-SLM-08', name: 'Papan Apresiasi Pink', category: 'papan-selamat', description: 'Dominasi pink lembut sebagai bentuk apresiasi.', price: 850000, image: SLM.b },
{ id: 'PRD-SLM-09', name: 'Papan Pencapaian Megah', category: 'papan-selamat', description: 'Bunga papan premium dengan rangkaian penuh dan berlapis.', price: 1750000, image: SLM.a },
{ id: 'PRD-SLM-10', name: 'Papan Tribute Ungu', category: 'papan-selamat', description: 'Anggrek ungu dan mawar untuk ucapan yang berkelas.', price: 1150000, image: SLM.b },

{ id: 'PRD-WSD-01', name: 'Buket Toga Pastel', category: 'buket-wisuda', description: 'Mawar pastel dan baby breath dengan wrapping lembut.', price: 175000, image: WSD.a },
{ id: 'PRD-WSD-02', name: 'Buket Mawar Wisuda', category: 'buket-wisuda', description: 'Mawar pink dalam wrapping ivory dan pita satin.', price: 225000, image: WSD.a },
{ id: 'PRD-WSD-03', name: 'Buket Sunflower Cerah', category: 'buket-wisuda', description: 'Bunga matahari dan mawar untuk semangat langkah baru.', price: 185000, image: WSD.b },
{ id: 'PRD-WSD-04', name: 'Buket Lavender Graduate', category: 'buket-wisuda', description: 'Lavender dan mawar blush dalam wrapping berlapis.', price: 250000, image: WSD.a, featured: true },
{ id: 'PRD-WSD-05', name: 'Buket Mini Selamat', category: 'buket-wisuda', description: 'Buket kecil yang manis dan mudah dibawa.', price: 125000, image: WSD.b },
{ id: 'PRD-WSD-06', name: 'Buket Bear & Bloom', category: 'buket-wisuda', description: 'Boneka beruang bertoga di antara mawar dan bunga matahari.', price: 295000, image: WSD.b },
{ id: 'PRD-WSD-07', name: 'Buket Baby Breath Putih', category: 'buket-wisuda', description: 'Baby breath putih yang sederhana dan bersih.', price: 150000, image: WSD.a },
{ id: 'PRD-WSD-08', name: 'Buket Snack & Flower', category: 'buket-wisuda', description: 'Perpaduan bunga dan camilan untuk hadiah wisuda.', price: 275000, image: WSD.b },
{ id: 'PRD-WSD-09', name: 'Buket Pink Achiever', category: 'buket-wisuda', description: 'Nuansa pink penuh untuk merayakan perjuangan.', price: 200000, image: WSD.a },
{ id: 'PRD-WSD-10', name: 'Buket Grand Graduate', category: 'buket-wisuda', description: 'Buket ukuran besar dengan rangkaian berlapis.', price: 350000, image: WSD.b },

{ id: 'PRD-RMN-01', name: 'Buket 12 Mawar Merah Muda', category: 'buket-romantis', description: 'Dua belas mawar merah muda dengan aksen lavender.', price: 325000, image: RMN.a, featured: true },
{ id: 'PRD-RMN-02', name: 'Buket Lavender Kiss', category: 'buket-romantis', description: 'Lavender dan mawar pastel dalam wrapping mauve.', price: 275000, image: RMN.a },
{ id: 'PRD-RMN-03', name: 'Buket Mawar Merah Klasik', category: 'buket-romantis', description: 'Mawar merah dan blush dalam wrapping ivory.', price: 395000, image: RMN.b },
{ id: 'PRD-RMN-04', name: 'Buket Single Rose', category: 'buket-romantis', description: 'Satu tangkai mawar istimewa dengan wrapping rapi.', price: 150000, image: RMN.b },
{ id: 'PRD-RMN-05', name: 'Buket Peony Blush', category: 'buket-romantis', description: 'Peony blush yang lembut untuk ungkapan sayang.', price: 525000, image: RMN.a, featured: true },
{ id: 'PRD-RMN-06', name: 'Buket 50 Mawar', category: 'buket-romantis', description: 'Lima puluh mawar dalam satu buket yang memukau.', price: 650000, image: RMN.b },
{ id: 'PRD-RMN-07', name: 'Buket Hatiku Untukmu', category: 'buket-romantis', description: 'Mawar pink tersusun dalam nuansa romantis.', price: 450000, image: RMN.a },
{ id: 'PRD-RMN-08', name: 'Buket Tulip Pastel', category: 'buket-romantis', description: 'Tulip pastel yang segar dan elegan.', price: 375000, image: RMN.b },
{ id: 'PRD-RMN-09', name: 'Buket Ungu Rindu', category: 'buket-romantis', description: 'Lavender dan mawar ungu untuk pesan rindu.', price: 225000, image: RMN.a },
{ id: 'PRD-RMN-10', name: 'Buket Forever Yours', category: 'buket-romantis', description: 'Buket premium mawar merah dan blush berlapis.', price: 595000, image: RMN.b },

{ id: 'PRD-PRY-01', name: 'Buket Ceria Warna-Warni', category: 'buket-perayaan', description: 'Gerbera, mawar, dan daisy dalam warna ceria.', price: 225000, image: PRY.a },
{ id: 'PRD-PRY-02', name: 'Buket Ulang Tahun Pink', category: 'buket-perayaan', description: 'Nuansa pink manis untuk hari ulang tahun.', price: 185000, image: PRY.a },
{ id: 'PRD-PRY-03', name: 'Buket Gerbera Joy', category: 'buket-perayaan', description: 'Gerbera cerah yang membawa suasana bahagia.', price: 150000, image: PRY.a },
{ id: 'PRD-PRY-04', name: 'Buket Sunshine Party', category: 'buket-perayaan', description: 'Warna hangat untuk perayaan penuh semangat.', price: 275000, image: PRY.b },
{ id: 'PRD-PRY-05', name: 'Buket Mini Surprise', category: 'buket-perayaan', description: 'Buket kecil untuk kejutan sederhana.', price: 125000, image: PRY.a },
{ id: 'PRD-PRY-06', name: 'Buket Festive Lily', category: 'buket-perayaan', description: 'Lily dan mawar dalam komposisi meriah.', price: 350000, image: PRY.b },
{ id: 'PRD-PRY-07', name: 'Buket Pastel Celebration', category: 'buket-perayaan', description: 'Palet pastel lembut untuk perayaan yang manis.', price: 295000, image: PRY.a },
{ id: 'PRD-PRY-08', name: 'Buket Grand Celebration', category: 'buket-perayaan', description: 'Buket besar penuh warna untuk momen besar.', price: 500000, image: PRY.b },
{ id: 'PRD-PRY-09', name: 'Buket Tropical Bliss', category: 'buket-perayaan', description: 'Anthurium, anggrek, dan daun palem bernuansa tropis.', price: 395000, image: PRY.b, featured: true },
{ id: 'PRD-PRY-10', name: 'Buket Happy Day', category: 'buket-perayaan', description: 'Buket ceria untuk hari spesial siapa saja.', price: 175000, image: PRY.a },

{ id: 'PRD-STD-01', name: 'Standing Flower Lavender Grace', category: 'standing-flower', description: 'Rangkaian tinggi bernuansa lavender dan putih yang menjuntai.', price: 1250000, image: STD.a, featured: true },
{ id: 'PRD-STD-02', name: 'Standing Ivory Tribute', category: 'standing-flower', description: 'Bunga putih dan ivory untuk momen penghormatan.', price: 950000, image: STD.a },
{ id: 'PRD-STD-03', name: 'Standing Grand Opening', category: 'standing-flower', description: 'Standing flower meriah untuk peresmian dan acara.', price: 1750000, image: STD.b },
{ id: 'PRD-STD-04', name: 'Standing Two Tier Blush', category: 'standing-flower', description: 'Dua tingkat rangkaian blush dan ivory yang mewah.', price: 2250000, image: STD.b },
{ id: 'PRD-STD-05', name: 'Standing Simpati Putih', category: 'standing-flower', description: 'Rangkaian putih sederhana untuk ungkapan simpati.', price: 850000, image: STD.a },
{ id: 'PRD-STD-06', name: 'Standing Tropical Statement', category: 'standing-flower', description: 'Daun tropis dan bunga eksotis untuk kesan berani.', price: 1950000, image: STD.b },
{ id: 'PRD-STD-07', name: 'Standing Royal Elegance', category: 'standing-flower', description: 'Standing flower premium dengan rangkaian penuh berlapis.', price: 2750000, image: STD.a },
{ id: 'PRD-STD-08', name: 'Standing Pastel Arch', category: 'standing-flower', description: 'Bentuk melengkung dengan palet pastel lembut.', price: 1450000, image: STD.b },
{ id: 'PRD-STD-09', name: 'Standing Garden Tower', category: 'standing-flower', description: 'Rangkaian tinggi bergaya taman yang alami.', price: 1650000, image: STD.a },
{ id: 'PRD-STD-10', name: 'Standing Classic Rose', category: 'standing-flower', description: 'Mawar klasik dalam susunan tegak yang anggun.', price: 1100000, image: STD.b },

{ id: 'PRD-MJA-01', name: 'Centerpiece Lavender Box', category: 'bunga-meja', description: 'Rangkaian rendah lavender dan mawar untuk meja makan.', price: 275000, image: MJA.a, featured: true },
{ id: 'PRD-MJA-02', name: 'Rangkaian Meja Ivory', category: 'bunga-meja', description: 'Bunga ivory dalam vas keramik minimalis.', price: 225000, image: MJA.a },
{ id: 'PRD-MJA-03', name: 'Vas Mawar Pastel', category: 'bunga-meja', description: 'Mawar pastel dalam vas untuk mempercantik ruangan.', price: 350000, image: MJA.a },
{ id: 'PRD-MJA-04', name: 'Rangkaian Tropis Mini', category: 'bunga-meja', description: 'Sentuhan tropis kecil untuk meja kerja.', price: 185000, image: MJA.b },
{ id: 'PRD-MJA-05', name: 'Centerpiece Dining Elegan', category: 'bunga-meja', description: 'Centerpiece memanjang untuk jamuan makan.', price: 525000, image: MJA.a },
{ id: 'PRD-MJA-06', name: 'Rangkaian Anggrek Putih', category: 'bunga-meja', description: 'Anggrek bulan putih dalam pot minimalis.', price: 650000, image: MJA.b },
{ id: 'PRD-MJA-07', name: 'Kotak Bunga Blush', category: 'bunga-meja', description: 'Mawar blush tersusun rapi dalam kotak.', price: 300000, image: MJA.a },
{ id: 'PRD-MJA-08', name: 'Rangkaian Meja Kantor', category: 'bunga-meja', description: 'Rangkaian ringkas untuk resepsionis dan ruang kerja.', price: 250000, image: MJA.b },
{ id: 'PRD-MJA-09', name: 'Vas Kaca Wildflower', category: 'bunga-meja', description: 'Bunga liar bergaya natural dalam vas kaca.', price: 150000, image: MJA.a },
{ id: 'PRD-MJA-10', name: 'Centerpiece Event Grand', category: 'bunga-meja', description: 'Centerpiece besar untuk meja utama acara.', price: 595000, image: MJA.b },

{ id: 'PRD-BLN-01', name: 'Buket Balon Happy Birthday', category: 'buket-balon', description: 'Balon pastel dan buket bunga untuk ulang tahun.', price: 225000, image: BLN.b },
{ id: 'PRD-BLN-02', name: 'Buket Balon Wisuda', category: 'buket-balon', description: 'Balon dan bunga untuk merayakan kelulusan.', price: 275000, image: BLN.a },
{ id: 'PRD-BLN-03', name: 'Buket Balon Bubble Bloom', category: 'buket-balon', description: 'Balon bubble transparan berisi bunga kecil.', price: 350000, image: BLN.a, featured: true },
{ id: 'PRD-BLN-04', name: 'Buket Balon Mini Pastel', category: 'buket-balon', description: 'Balon mini pastel dengan buket kecil.', price: 125000, image: BLN.b },
{ id: 'PRD-BLN-05', name: 'Buket Balon Love', category: 'buket-balon', description: 'Balon dan mawar untuk ungkapan sayang.', price: 295000, image: BLN.b },
{ id: 'PRD-BLN-06', name: 'Buket Balon Custom Nama', category: 'buket-balon', description: 'Balon dengan tulisan nama atau pesan pilihanmu.', price: 395000, image: BLN.a },
{ id: 'PRD-BLN-07', name: 'Buket Balon & Mawar', category: 'buket-balon', description: 'Rangkaian mawar dengan balon berwarna lembut.', price: 450000, image: BLN.b },
{ id: 'PRD-BLN-08', name: 'Buket Balon Baby Born', category: 'buket-balon', description: 'Hadiah ceria untuk menyambut buah hati.', price: 325000, image: BLN.a },
{ id: 'PRD-BLN-09', name: 'Buket Balon Confetti', category: 'buket-balon', description: 'Balon confetti dengan bunga pilihan.', price: 185000, image: BLN.a },
{ id: 'PRD-BLN-10', name: 'Buket Balon Grand Surprise', category: 'buket-balon', description: 'Buket balon besar untuk kejutan tak terlupakan.', price: 500000, image: BLN.b },

{ id: 'PRD-ART-01', name: 'Buket Artificial Mawar Pink', category: 'buket-artificial', description: 'Mawar artificial pink yang tahan lama.', price: 175000, image: ART.a },
{ id: 'PRD-ART-02', name: 'Buket Artificial Lavender', category: 'buket-artificial', description: 'Lavender artificial untuk dekorasi rumah.', price: 150000, image: ART.b },
{ id: 'PRD-ART-03', name: 'Rangkaian Artificial Vas', category: 'buket-artificial', description: 'Peony dan mawar artificial dalam vas kaca.', price: 325000, image: ART.a },
{ id: 'PRD-ART-04', name: 'Buket Artificial Peony', category: 'buket-artificial', description: 'Peony artificial yang tampak alami.', price: 250000, image: ART.a },
{ id: 'PRD-ART-05', name: 'Buket Artificial Mini', category: 'buket-artificial', description: 'Buket kecil untuk kenang-kenangan.', price: 100000, image: ART.b },
{ id: 'PRD-ART-06', name: 'Buket Artificial Hydrangea', category: 'buket-artificial', description: 'Hydrangea biru pucat dan lavender artificial.', price: 275000, image: ART.b },
{ id: 'PRD-ART-07', name: 'Rangkaian Artificial Meja', category: 'buket-artificial', description: 'Rangkaian meja artificial tanpa perawatan.', price: 225000, image: ART.a },
{ id: 'PRD-ART-08', name: 'Buket Artificial Tulip', category: 'buket-artificial', description: 'Tulip artificial dalam warna lembut.', price: 195000, image: ART.b },
{ id: 'PRD-ART-09', name: 'Buket Artificial Premium', category: 'buket-artificial', description: 'Buket artificial premium dengan rangkaian berlapis.', price: 500000, image: ART.a },
{ id: 'PRD-ART-10', name: 'Buket Artificial Baby Breath', category: 'buket-artificial', description: 'Baby breath artificial putih yang sederhana.', price: 125000, image: ART.b }];