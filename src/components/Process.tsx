import {
  MessageSquare, MapPin, BadgePercent, FileSpreadsheet, HardHat, ShieldCheck, Key, ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Konsultasi Gratis',
      desc: 'Hubungi kami via WhatsApp atau isi survey website. Sampaikan visi, rencana renovasi, dan estimasi anggaran yang Anda persiapkan.',
      icon: <MessageSquare className="w-5 h-5" />,
      color: 'bg-amber-500',
    },
    {
      num: '02',
      title: 'Survey Lokasi',
      desc: 'Tim estimator kami akan menjadwalkan kunjungan gratis ke lokasi rumah Anda untuk pengukuran bidang, cek struktur, dan analisis kondisi riil.',
      icon: <MapPin className="w-5 h-5" />,
      color: 'bg-emerald-500',
    },
    {
      num: '03',
      title: 'Estimasi Budget',
      desc: 'Kami menyusun estimasi awal kisaran anggaran konstruksi/renovasi berdasarkan luas area dan pilihan kualitas material yang disepakati.',
      icon: <BadgePercent className="w-5 h-5" />,
      color: 'bg-blue-500',
    },
    {
      num: '04',
      title: 'Penyusunan RAB Resmi',
      desc: 'Penyusunan Rencana Anggaran Biaya (RAB) yang mendetail per butir pekerjaan (itemized). Transparan, tanpa biaya tersembunyi, dan mengikat.',
      icon: <FileSpreadsheet className="w-5 h-5" />,
      color: 'bg-purple-500',
    },
    {
      num: '05',
      title: 'Pengerjaan & Pengawasan',
      desc: 'Proyek mulai dikerjakan oleh tukang berpengalaman sesuai jadwal. Anda akan menerima laporan mingguan berupa foto dan video progress.',
      icon: <HardHat className="w-5 h-5" />,
      color: 'bg-orange-500',
    },
    {
      num: '06',
      title: 'Serah Terima Kunci',
      desc: 'Setelah pekerjaan selesai 100%, kami melakukan checklist inspeksi bersama Anda untuk memastikan hasil akhir rapi dan memuaskan.',
      icon: <Key className="w-5 h-5" />,
      color: 'bg-indigo-500',
    },
    {
      num: '07',
      title: 'Garansi 1 Bulan',
      desc: 'Komitmen kami tidak berhenti di serah terima. Kami berikan garansi pemeliharaan selama 1 bulan penuh untuk perbaikan minor gratis.',
      icon: <ShieldCheck className="w-5 h-5" />,
      color: 'bg-teal-500',
    },
  ];

  return (
    <section id="process" className="py-20 bg-slate-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange-500">ALUR KERJA</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">
            Proses Rapi & Terstruktur Dari Awal Sampai Garansi
          </h2>
          <p className="mt-4 text-slate-400 font-light text-sm sm:text-base">
            Kami memastikan pengalaman renovasi rumah Anda bebas dari stres dengan metode kerja transparan tanpa biaya siluman yang tiba-tiba membengkak di akhir.
          </p>
        </div>

        {/* Horizontal scroll / responsive vertical timeline */}
        <div className="relative mt-12">
          {/* Connecting Line for desktop */}
          <div className="absolute top-[42px] left-8 right-8 h-0.5 bg-gradient-to-r from-brand-orange-500 via-brand-green-500 to-teal-500 hidden xl:block z-0 opacity-40" />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-7 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 relative flex flex-col justify-between hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
              >
                <div>
                  {/* Step Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl font-extrabold text-white/20 group-hover:text-brand-orange-500/30 transition-colors">
                      {step.num}
                    </span>
                    <div className={`p-2.5 rounded-xl text-white ${step.color} shadow-lg`}>
                      {step.icon}
                    </div>
                  </div>

                  <h3 className="font-bold text-base text-white mb-2 tracking-tight group-hover:text-brand-orange-500 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>

                {/* Mobile/Tablet Arrow decoration */}
                <div className="mt-4 flex items-center justify-end text-brand-orange-500 xl:hidden">
                  <ChevronRight className="w-4 h-4 rotate-90 md:rotate-0" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quality Commitment callout */}
        <div className="mt-16 bg-gradient-to-r from-brand-green-700/50 to-brand-green-600/30 border border-brand-green-500/20 rounded-3xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="p-4 bg-brand-green-500/20 text-brand-green-200 rounded-full border border-brand-green-500/30">
            <ShieldCheck className="w-8 h-8 text-brand-orange-500" />
          </div>
          <div>
            <h4 className="font-bold text-lg text-white mb-1">
              Komitmen Transparansi Biaya (No Markup)
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Semua rincian material, volume pekerjaan, dan upah pekerja ditulis secara gamblang di dalam Rencana Anggaran Biaya (RAB) resmi. Tidak ada perubahan harga sepihak di tengah jalan terkecuali ada permintaan revisi tertulis dari Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
