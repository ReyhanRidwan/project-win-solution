import { useState } from 'react';
import { MapPin, Clock, Check, Eye, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Public folder asset paths
const heroImg = '/images/hero_indonesia_house_1782282595303.jpg';
const rosterImg = '/images/proyek_roster_1782282612271.jpg';
const kanopiImg = '/images/proyek_kanopi_1782282629931.jpg';
const plafonImg = '/images/proyek_plafon_1782282646097.jpg';

interface PortfolioProps {
  onSelectService: (serviceName: string) => void;
}

export default function Portfolio({ onSelectService }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [zoomedProject, setZoomedProject] = useState<any | null>(null);

  const categories = [
    { name: 'Semua Proyek', id: 'all' },
    { name: 'Renovasi Rumah', id: 'renovasi' },
    { name: 'Kanopi', id: 'kanopi' },
    { name: 'Batu Roster', id: 'roster' },
    { name: 'Plafon Gypsum', id: 'plafon' },
    { name: 'Laundry Room', id: 'laundry' },
    { name: 'Interior', id: 'interior' },
    { name: 'Fasad Rumah', id: 'fasad' },
  ];

  const projects = [
    {
      id: 'p1',
      title: 'Renovasi Fasad & Carport Minimalis',
      category: 'renovasi',
      image: heroImg,
      description: 'Pengerjaan renovasi total area depan rumah tinggal 1 lantai di perumahan kelas menengah dengan penambahan roster dan kanopi.',
      location: 'Alam Sutera, Tangerang',
      duration: '4 Minggu',
      scope: ['Pembongkaran fasad lama', 'Pemasangan dinding roster semen', 'Pembuatan carport batu sikat', 'Pengecatan ulang Weather Shield'],
    },
    {
      id: 'p2',
      title: 'Pemasangan Dinding Sekat Roster Semen',
      category: 'roster',
      image: rosterImg,
      description: 'Pembuatan sekat partisi carport dan taman belakang menggunakan batu roster beton abu-abu untuk sirkulasi udara optimal.',
      location: 'Jatinegara, Jakarta Timur',
      duration: '5 Hari',
      scope: ['Perataan pondasi dudukan', 'Penyusunan batu roster presisi', 'Pemasangan angkur besi penguat', 'Finishing coating anti jamur'],
    },
    {
      id: 'p3',
      title: 'Kanopi Carport Baja Ringan Minimalis',
      category: 'kanopi',
      image: kanopiImg,
      description: 'Pemasangan kanopi carport rangka besi hollow hitam dengan penutup atap Alderon double layer berdaya tahan tinggi.',
      location: 'Ciomas, Bogor',
      duration: '3 Hari',
      scope: ['Fabrikasi rangka hollow di lokasi', 'Pengelasan presisi & cat anti karat', 'Pemasangan atap Alderon peredam bising', 'Instalasi talap pembuangan air'],
    },
    {
      id: 'p4',
      title: 'Upgrade Plafon Gypsum Drop Ceiling',
      category: 'plafon',
      image: plafonImg,
      description: 'Pemasangan plafon ruang tamu dengan model drop ceiling hangat lengkap dengan dudukan lampu LED strip.',
      location: 'Tangerang Kota, Banten',
      duration: '6 Hari',
      scope: ['Pemasangan rangka hollow galvanis', 'Penyekrupan lembaran gypsum 9mm', 'Pekerjaan jointing & compound rata', 'Pengecatan akhir putih super mate'],
    },
    {
      id: 'p5',
      title: 'Fasad Rumah Tropis Aksen Batu Roster',
      category: 'fasad',
      image: rosterImg,
      description: 'Modifikasi wajah depan rumah tua tipe 36 menjadi bergaya tropis modern menggunakan perpaduan cat abu-abu dan panel roster semen.',
      location: 'Kebon Jeruk, Jakarta Barat',
      duration: '14 Hari',
      scope: ['Pengerokan cat dinding usang', 'Pemasangan roster pembatas teras', 'Pembuatan pilar fasad minimalis', 'Instalasi lampu sorot eksterior'],
    },
    {
      id: 'p6',
      title: 'Pembuatan Laundry Room Compact Estetik',
      category: 'laundry',
      image: plafonImg,
      description: 'Renovasi area belakang ukuran 2x1.5 meter menjadi ruang cuci jemur compact yang rapi, fungsional, dan anti tampias air.',
      location: 'Cipondoh, Tangerang',
      duration: '8 Hari',
      scope: ['Pemasangan jalur air bersih & kotor', 'Instalasi stop kontak khusus mesin cuci', 'Pembuatan rak gantung deterjen', 'Pemasangan atap kaca transparan tempered'],
    },
    {
      id: 'p7',
      title: 'Penataan Interior Ruang Tamu Sederhana',
      category: 'interior',
      image: plafonImg,
      description: 'Pengecatan kombinasi warna hangat, pemasangan kisi-kisi kayu di belakang TV, dan upgrade tata cahaya ruangan.',
      location: 'Bintaro, Jakarta Selatan',
      duration: '10 Hari',
      scope: ['Pemasangan wall panel kisi-kisi kayu', 'Pengecatan interior warna beige', 'Instalasi lampu downlight hangat', 'Pemasangan colokan kabel tersembunyi'],
    },
    {
      id: 'p8',
      title: 'Renovasi Carport & Teras Keramik Kasar',
      category: 'carport',
      image: heroImg,
      description: 'Penggantian lantai teras lama yang licin dengan keramik kasar berukuran 40x40 motif andesit abu-abu gelap tahan beban mobil.',
      location: 'Pamulang, Tangerang Selatan',
      duration: '7 Hari',
      scope: ['Pembongkaran lantai keramik lama', 'Pengecoran plat beton carport', 'Pemasangan keramik kasar anti slip', 'Instalasi drainase air pembuangan carport'],
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange-500">GALERI PORTFOLIO</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Dokumentasi Hasil Pekerjaan Nyata
            </h2>
            <p className="mt-3 text-slate-600 font-light">
              Kami berkomitmen menyajikan hasil proyek yang realistis dari rumah-rumah warga Indonesia kelas menengah. Tanpa rekayasa, rapi, dan sesuai standar ketat kami.
            </p>
          </div>
        </div>

        {/* Categories Tab Filter */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2 overflow-x-auto scrollbar-thin">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap ${
                activeFilter === cat.id
                  ? 'bg-brand-green-500 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                id={`project-card-${project.id}`}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:border-brand-green-200 group hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <button
                      onClick={() => setZoomedProject(project)}
                      className="flex items-center gap-2 py-2 px-4 rounded-xl bg-white text-slate-900 font-bold text-xs uppercase shadow-lg hover:bg-brand-orange-500 hover:text-white transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      Detail Proyek
                    </button>
                  </div>
                  <span className="absolute top-3 left-3 px-3 py-1 bg-brand-green-500 text-white font-bold text-[10px] tracking-wider uppercase rounded-full shadow-sm">
                    {project.category}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Location & Time tag */}
                    <div className="flex items-center gap-3 text-xs text-slate-500 mb-2 font-medium">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-orange-500 shrink-0" />
                        {project.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {project.duration}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-slate-800 text-base leading-tight group-hover:text-brand-green-600 transition-colors mb-2">
                      {project.title}
                    </h3>

                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Highlights of scope */}
                  <div className="mt-4 pt-4 border-t border-slate-200/60">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Cakupan Kerja:</span>
                    <ul className="space-y-1">
                      {project.scope.slice(0, 2).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-1.5 text-xs text-slate-700">
                          <Check className="w-3 h-3 text-brand-green-500 shrink-0 stroke-[3]" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                      {project.scope.length > 2 && (
                        <li className="text-[10px] text-brand-green-600 font-bold">
                          +{project.scope.length - 2} Pekerjaan Lainnya
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detailed Zoom Modal */}
        <AnimatePresence>
          {zoomedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                id="portfolio-detail-modal"
                className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[92vh]"
              >
                {/* Image & Close button */}
                <div className="relative aspect-[16/10] bg-slate-100">
                  <img
                    src={zoomedProject.image}
                    alt={zoomedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                  <button
                    onClick={() => setZoomedProject(null)}
                    className="absolute top-4 right-4 p-2 bg-slate-950/50 text-white hover:bg-slate-950/80 rounded-full transition-colors cursor-pointer"
                  >
                    <Check className="w-5 h-5 rotate-45 stroke-[2.5]" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="px-3 py-1 bg-brand-orange-500 font-bold text-[10px] tracking-wider uppercase rounded-full shadow-sm mb-2 inline-block">
                      {zoomedProject.category.toUpperCase()}
                    </span>
                    <h3 className="font-extrabold text-lg sm:text-xl md:text-2xl drop-shadow-md leading-tight">
                      {zoomedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 overflow-y-auto space-y-6 flex-1">
                  <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-brand-orange-500" />
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">LOKASI PROYEK</span>
                        <span className="font-bold text-slate-800">{zoomedProject.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-brand-green-500" />
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">DURASI PENGERJAAN</span>
                        <span className="font-bold text-slate-800">{zoomedProject.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-xs tracking-wider text-slate-400 uppercase mb-2">Ringkasan Pekerjaan</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {zoomedProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-xs tracking-wider text-slate-400 uppercase mb-3">Detail Cakupan Kerja Kontraktor</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {zoomedProject.scope.map((item: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-sm">
                          <span className="p-0.5 rounded-full bg-brand-green-50 text-brand-green-600 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="p-6 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setZoomedProject(null)}
                    className="w-full sm:w-1/3 py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Tutup
                  </button>
                  <button
                    onClick={() => {
                      setZoomedProject(null);
                      onSelectService(zoomedProject.title);
                    }}
                    className="w-full sm:w-2/3 py-3 px-4 bg-brand-green-500 hover:bg-brand-green-600 text-white rounded-xl font-extrabold text-sm tracking-wide uppercase shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    Ingin Proyek Seperti Ini?
                    <ChevronRight className="w-4 h-4" />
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
