import { Star, Quote, UserRound } from 'lucide-react';
import { motion } from 'motion/react';
import { TestimonialItem } from '../types';

export default function Testimonials() {
  const testimonials: TestimonialItem[] = [
    {
      id: 't1',
      name: 'Budi Santoso',
      location: 'Jatinegara, Jakarta Timur',
      projectType: 'Renovasi Fasad & Pemasangan Roster',
      rating: 5,
      comment: 'Sangat puas dengan pekerjaan roster di rumah saya. Hasilnya lurus, rapi, dan cepat selesai. Hubungan komunikasi dengan pengawas proyek juga mudah sekali. Sangat direkomendasikan!',
      date: '12 Mei 2026',
    },
    {
      id: 't2',
      name: 'Anita Wijaya',
      location: 'Alam Sutera, Tangerang',
      projectType: 'Laundry Room & Carport Keramik',
      rating: 5,
      comment: 'Sulit mencari kontraktor yang mau mengerjakan laundry room kecil tapi Project Win Solution mau melayani dengan profesional. Desainnya compact sekali, sekarang area jemur jadi estetik.',
      date: '30 April 2026',
    },
    {
      id: 't3',
      name: 'Rudy Hermawan',
      location: 'Ciomas, Bogor',
      projectType: 'Pemasangan Kanopi Baja Ringan',
      rating: 5,
      comment: 'Kalkulasi anggaran di awal transparan sekali, tidak ada biaya tambahan siluman di tengah jalan. Kanopi terpasang dengan kokoh, pengerjaan las sangat rapi dan lurus. Mantap!',
      date: '18 Juni 2026',
    },
    {
      id: 't4',
      name: 'Feri Handoko',
      location: 'Kebon Jeruk, Jakarta Barat',
      projectType: 'Plafon Gypsum & Drop Ceiling',
      rating: 5,
      comment: 'Hasil compound plafonnya mulus banget tidak kelihatan gelombang saat lampu dinyalakan. Tukangnya profesional, bekerja dengan rapi dan membersihkan bekas debu sisa semen sebelum pulang.',
      date: '22 Maret 2026',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange-500">TESTIMONI PELANGGAN</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Apa Kata Pemilik Rumah Tentang Kami?
          </h2>
          <p className="mt-4 text-slate-600 font-light">
            Dengarkan ulasan jujur dan kepuasan langsung dari pelanggan yang telah mempercayakan pengerjaan renovasi rumah mereka kepada Project Win Solution.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <div>
                <Quote className="w-8 h-8 text-brand-green-100 absolute top-6 right-6 select-none pointer-events-none" />
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-orange-500 text-brand-orange-500" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic font-light">
                  "{item.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-brand-green-50 text-brand-green-600 flex items-center justify-center shrink-0">
                  <UserRound className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm leading-none">{item.name}</h4>
                  <span className="text-[10px] text-slate-400 font-bold block mt-1 uppercase">{item.location}</span>
                  <span className="text-[10px] text-brand-green-600 font-medium block mt-0.5">{item.projectType}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500">
            *Semua testimoni di atas bersumber dari pengerjaan proyek nyata yang terdokumentasi lengkap.
          </p>
        </div>
      </div>
    </section>
  );
}
