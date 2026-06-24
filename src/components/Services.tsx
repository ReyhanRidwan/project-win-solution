import { useState } from 'react';
import {
  Home, Hammer, DraftingCompass, Armchair, Columns3, Umbrella, Grid,
  Building2, Sparkles, Droplets, Car, MessageCircle, ArrowRight, Check, X, ClipboardCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<any | null>(null);

  const services = [
    {
      id: 'renovasi',
      title: 'Renovasi Rumah',
      icon: <Home className="w-8 h-8 text-brand-green-500" />,
      description: 'Layanan renovasi rumah tinggal mulai dari pengecatan, perbaikan atap bocor, tambah lantai, hingga perombakan tata letak ruangan agar lebih nyaman.',
      longDescription: 'Kami melayani segala jenis renovasi rumah tinggal di wilayah Jabodetabek. Tim profesional kami memastikan pengerjaan rapi, terstruktur, menggunakan bahan bangunan berstandar SNI, dan diselesaikan tepat waktu sesuai komitmen awal.',
      benefits: ['Free konsultasi desain tata letak', 'Tenaga tukang tersertifikasi & rapi', 'Penjadwalan proyek yang transparan', 'Pembersihan sisa material setelah pengerjaan selesai'],
    },
    {
      id: 'bangun',
      title: 'Bangun Rumah Baru',
      icon: <Hammer className="w-8 h-8 text-brand-green-500" />,
      description: 'Pembangunan rumah tinggal impian dari nol, disesuaikan dengan anggaran belanja dan preferensi arsitektur yang Anda inginkan.',
      longDescription: 'Wujudkan hunian idaman dari perencanaan awal hingga serah terima kunci. Kami mengelola seluruh rantai pekerjaan mulai dari penyiapan lahan, pembuatan pondasi yang kokoh, instalasi struktur, dinding, hingga tahap finishing premium.',
      benefits: ['Sistem pembayaran termin aman sesuai progress', 'Laporan pengawasan mingguan terperinci', 'Garansi konstruksi kokoh jangka panjang', 'Bantuan pengurusan dokumen perizinan'],
    },
    {
      id: 'arsitektur',
      title: 'Desain Arsitektur',
      icon: <DraftingCompass className="w-8 h-8 text-brand-green-500" />,
      description: 'Pembuatan gambar kerja lengkap, layout plan, tampak 3D eksterior, serta detail pengerjaan untuk acuan pembangunan kontraktor.',
      longDescription: 'Dapatkan desain visual arsitektur yang estetik dan efisien dalam pemanfaatan ruang. Kami merancang dengan memperhatikan sirkulasi udara alami dan pencahayaan matahari yang optimal untuk efisiensi energi rumah tangga.',
      benefits: ['Gambar 3D fotorealistis berkualitas tinggi', 'Layout ruangan ergonomis & efisien', 'Gambar kerja teknis lengkap (DED)', 'Perhitungan struktur bangunan aman'],
    },
    {
      id: 'interior',
      title: 'Desain Interior',
      icon: <Armchair className="w-8 h-8 text-brand-green-500" />,
      description: 'Penataan interior sederhana namun fungsional untuk ruang tamu, kamar tidur, dapur, dengan kombinasi warna dan pencahayaan hangat.',
      longDescription: 'Ubah suasana dalam rumah menjadi lebih estetik dan menyenangkan tanpa harus menguras dompet. Kami memfokuskan pengerjaan interior pada tata ruang, pemilihan furnitur praktis, pemasangan kisi-kisi kayu modern, dan drop ceiling hangat.',
      benefits: ['Custom furnitur fungsional hemat ruang', 'Skema pencahayaan hangat & estetik', 'Pemilihan material awet & mudah dibersihkan', 'Visualisasi 3D interior presisi'],
    },
    {
      id: 'plafon',
      title: 'Pemasangan Plafon Gypsum',
      icon: <Columns3 className="w-8 h-8 text-brand-green-500" />,
      description: 'Pemasangan plafon gypsum dengan model flat minimalis, drop ceiling, atau shadowline yang mempercantik tampilan interior ruangan.',
      longDescription: 'Pekerjaan spesialis pemasangan langit-langit gypsum menggunakan rangka hollow galvanis anti karat. Kami menjamin hasil pengerjaan rata (flat), sambungan yang tidak terlihat bergelombang, serta pengecatan akhir yang mulus.',
      benefits: ['Menggunakan gypsum & hollow berkualitas tinggi', 'Hasil sambungan mulus & rata presisi', 'Pilihan desain flat atau drop ceiling', 'Pengerjaan cepat & minim kotoran'],
    },
    {
      id: 'kanopi',
      title: 'Pembuatan Kanopi',
      icon: <Umbrella className="w-8 h-8 text-brand-green-500" />,
      description: 'Pembuatan kanopi carport menggunakan rangka besi hollow/baja ringan berkekuatan tinggi dengan atap spandek, polycarbonate, atau Alderon.',
      longDescription: 'Lindungi kendaraan Anda dari panas matahari dan air hujan menggunakan kanopi besi berkualitas. Dilas dengan rapi, dilapisi cat anti karat, serta dipasang dengan kemiringan talang air yang ideal agar bebas bocor.',
      benefits: ['Rangka kokoh las rapi finishing anti karat', 'Atap Alderon peredam panas & bising suara', 'Sistem pembuangan air hujan terencana', 'Desain minimalis modern serasi dengan fasad'],
    },
    {
      id: 'roster',
      title: 'Pemasangan Batu Roster',
      icon: <Grid className="w-8 h-8 text-brand-green-500" />,
      description: 'Pembuatan sekat ruangan atau fasad rumah menggunakan bata roster tanah liat, semen, atau keramik untuk ventilasi udara yang estetik.',
      longDescription: 'Batu roster atau ventilation block sangat cocok untuk rumah beriklim tropis Indonesia. Memberikan sirkulasi udara segar alami sekaligus pencahayaan dekoratif yang indah ke dalam rumah tanpa mengorbankan privasi keluarga.',
      benefits: ['Menggunakan roster beton / semen mutu tinggi', 'Pemasangan rapi lurus dengan semen khusus', 'Meningkatkan estetika & sirkulasi udara', 'Desain pola roster custom estetik'],
    },
    {
      id: 'fasad',
      title: 'Pekerjaan Fasad Rumah',
      icon: <Building2 className="w-8 h-8 text-brand-green-500" />,
      description: 'Upgrade tampilan depan rumah (muka bangunan) dengan kombinasi cat eksterior premium, aksen batu alam, kayu, atau roster.',
      longDescription: 'Wajah rumah Anda mencerminkan karakter penghuninya. Kami mendesain dan mengeksekusi renovasi fasad agar rumah lama terlihat seperti baru, meningkatkan nilai estetika lingkungan dan harga properti Anda secara signifikan.',
      benefits: ['Cat eksterior premium tahan cuaca ekstrem', 'Kombinasi material modern yang seimbang', 'Pekerjaan rapi meningkatkan estetika jalanan', 'Struktur dudukan fasad kokoh & aman'],
    },
    {
      id: 'upgrade',
      title: 'Upgrade Ruangan',
      icon: <Sparkles className="w-8 h-8 text-brand-green-500" />,
      description: 'Renovasi parsial untuk merubah fungsi ruangan, seperti mengubah kamar kosong menjadi ruang kerja, upgrade dapur bersih, atau toilet.',
      longDescription: 'Sangat cocok bagi Anda yang hanya ingin merenovasi satu atau dua ruangan tertentu di dalam rumah secara cepat. Kami meminimalkan gangguan kebersihan area rumah lainnya selama proses pengerjaan berlangsung.',
      benefits: ['Durasi pengerjaan relatif singkat', 'Proteksi debu untuk area rumah lainnya', 'Layout disesuaikan hobi / kebutuhan baru', 'Hasil fungsional dengan sentuhan estetis'],
    },
    {
      id: 'laundry',
      title: 'Laundry Room Design',
      icon: <Droplets className="w-8 h-8 text-brand-green-500" />,
      description: 'Desain dan penataan area cuci jemur yang kompak, rapi, estetik, dan dilengkapi penyimpanan sabun terintegrasi pada ruang terbatas.',
      longDescription: 'Ubah sudut cuci jemur yang berantakan menjadi laundry room estetik ala hunian modern. Kami menata jalur pembuangan air mesin cuci, instalasi keran air bersih, rak penyimpanan gantung, hingga area jemur kering terlindungi.',
      benefits: ['Layout compact hemat tempat', 'Sistem kelistrikan & pembuangan air aman', 'Material tahan lembab & bebas jamur', 'Tampilan rapi sedap dipandang mata'],
    },
    {
      id: 'carport',
      title: 'Carport Renovation',
      icon: <Car className="w-8 h-8 text-brand-green-500" />,
      description: 'Pemasangan keramik carport bertekstur anti slip, batu sikat, keramik motif andesit, lengkap dengan talang air pembuangan rapi.',
      longDescription: 'Lantai carport sering retak atau kusam akibat beban kendaraan dan genangan air. Kami membongkar keramik lama, memadatkan dasar tanah, memasang tulangan besi wiremesh jika diperlukan, dan memasang keramik carport anti slip berkualitas.',
      benefits: ['Struktur beton dasar tebal anti amblas', 'Pilihan lantai batu alam atau keramik kasar', 'Kemiringan aliran air tepat anti tergenang', 'Mudah dibersihkan dari noda oli mobil'],
    },
    {
      id: 'konsultasi',
      title: 'Konsultasi Bangunan',
      icon: <MessageCircle className="w-8 h-8 text-brand-green-500" />,
      description: 'Layanan diskusi gratis untuk merencanakan anggaran, metode pengerjaan, pemilihan material, sebelum Anda memulai konstruksi.',
      longDescription: 'Hindari salah langkah dalam membangun atau merenovasi rumah yang bisa mengakibatkan bengkaknya biaya. Diskusikan rencana Anda dengan tim estimator kami untuk mendapatkan masukan teknis dan alternatif material hemat biaya.',
      benefits: ['100% Gratis tanpa komitmen kontrak', 'Analisis kebutuhan & estimasi awal', 'Saran pemilihan material efisien SNI', 'Tips urutan pengerjaan proyek efisien'],
    },
  ];

  const handleServiceClick = (service: any) => {
    setSelectedService(service);
  };

  const handleBookService = (title: string) => {
    setSelectedService(null);
    onSelectService(title);
  };

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange-500">LAYANAN UTAMA KAMI</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Solusi Konstruksi & Renovasi Lengkap
          </h2>
          <p className="mt-4 text-slate-600 font-light">
            Kami melayani segala kebutuhan perbaikan, pemodelan ulang, hingga pembangunan rumah baru dengan standar kualitas terjamin dan pengerjaan yang rapi.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              id={`service-card-${service.id}`}
              className="bg-white rounded-2xl border border-slate-100 hover:border-brand-green-100 hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between group cursor-pointer"
              onClick={() => handleServiceClick(service)}
            >
              <div>
                <div className="p-4 bg-brand-green-50 rounded-2xl w-fit mb-6 group-hover:bg-brand-green-500 group-hover:text-white transition-all duration-300">
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-brand-green-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green-600 group-hover:text-brand-orange-500 transition-colors mt-auto">
                Detail & Manfaat
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Service Detailed Modal */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                id="service-detail-modal"
                className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-brand-green-600 to-brand-green-500 p-6 text-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white/10 rounded-xl">
                      {selectedService.icon}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-xl">{selectedService.title}</h3>
                      <span className="text-xs text-brand-green-100 tracking-wide font-medium">Layanan Spesialis PWS</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="p-1.5 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto space-y-6 flex-1">
                  <div>
                    <h4 className="font-extrabold text-xs tracking-wider text-slate-400 uppercase mb-2">Deskripsi Layanan</h4>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {selectedService.longDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-xs tracking-wider text-slate-400 uppercase mb-3">Keuntungan & Komitmen</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedService.benefits.map((benefit: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-sm">
                          <span className="p-0.5 rounded bg-brand-orange-50 text-brand-orange-500 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3">
                    <ClipboardCheck className="w-5 h-5 text-brand-green-600 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm">Butuh penawaran resmi untuk proyek ini?</h5>
                      <p className="text-slate-500 text-xs mt-1">
                        Isi survey singkat kami untuk memperkirakan biaya pekerjaan ini di lokasi Anda secara gratis.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 bg-slate-50">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="w-full sm:w-1/3 py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Kembali
                  </button>
                  <button
                    onClick={() => handleBookService(selectedService.title)}
                    className="w-full sm:w-2/3 py-3 px-4 bg-brand-green-500 hover:bg-brand-green-600 text-white rounded-xl font-extrabold text-sm tracking-wide uppercase shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    Mulai Survey Proyek
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
