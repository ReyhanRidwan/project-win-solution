import { Check, Shield, Award, Users, MessageSquare, LineChart, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const keunggulan = [
    {
      title: 'Gratis Survey Lokasi',
      desc: 'Kami datang ke lokasi Anda untuk mengukur dan menganalisis kondisi lapangan secara langsung tanpa biaya.',
      icon: <CheckCircle className="w-6 h-6 text-brand-orange-500" />,
    },
    {
      title: 'Gratis Konsultasi & Estimasi',
      desc: 'Diskusikan visi rumah impian Anda dan kami buatkan estimasi budget yang transparan dan bersahabat.',
      icon: <MessageSquare className="w-6 h-6 text-brand-orange-500" />,
    },
    {
      title: 'Garansi Pekerjaan 1 Bulan',
      desc: 'Kami berikan jaminan garansi 1 bulan setelah serah terima proyek untuk memastikan kepuasan Anda.',
      icon: <Shield className="w-6 h-6 text-brand-orange-500" />,
    },
    {
      title: 'Tim Berpengalaman',
      desc: 'Dikerjakan oleh tukang spesialis yang berpengalaman di bidang renovasi, kanopi, plafon, dan roster.',
      icon: <Users className="w-6 h-6 text-brand-orange-500" />,
    },
    {
      title: 'Progress Report Berkala',
      desc: 'Anda akan mendapatkan laporan foto/video perkembangan proyek secara transparan setiap minggunya.',
      icon: <LineChart className="w-6 h-6 text-brand-orange-500" />,
    },
    {
      title: 'Komunikasi Mudah',
      desc: 'Satu kontak person (Project Coordinator) yang komunikatif dan siap membantu Anda kapan saja.',
      icon: <Award className="w-6 h-6 text-brand-orange-500" />,
    },
  ];

  const areas = ['Jakarta', 'Alam Sutera', 'Ciomas', 'Jatinegara', 'Tangerang', 'Jabodetabek'];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Company Intro (5 cols) */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange-500 block mb-2">TENTANG KAMI</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Partner Terpercaya Mewujudkan Hunian Nyaman & Estetis
            </h2>
            <div className="h-1 w-20 bg-brand-green-500 rounded my-6" />
            <p className="text-slate-600 leading-relaxed">
              <strong>Project Win Solution (PWS)</strong> adalah perusahaan kontraktor dan penyedia solusi bangunan yang berbasis di Jakarta.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              Kami membantu klien mewujudkan hunian dan bangunan yang tidak hanya fungsional tetapi juga nyaman, estetis, dan memiliki karakter yang sesuai kebutuhan pemiliknya.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              Mulai dari pembangunan baru, renovasi rumah, desain interior, hingga pekerjaan spesialis seperti plafon, kanopi, roster, dan fasad bangunan, Project Win Solution hadir sebagai partner terpercaya dalam setiap tahap pengerjaan.
            </p>

            {/* Service Areas */}
            <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 text-brand-green-600 font-extrabold text-sm uppercase tracking-wider mb-4">
                <MapPin className="w-5 h-5 text-brand-orange-500" />
                Area Layanan Kami
              </div>
              <div className="flex flex-wrap gap-2">
                {areas.map((area, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-full shadow-sm flex items-center gap-1.5 hover:border-brand-green-200 hover:text-brand-green-600 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green-500" />
                    {area}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-4">
                *Melayani seluruh wilayah Jabodetabek dan sekitarnya untuk pekerjaan renovasi harian & borongan.
              </p>
            </div>
          </div>

          {/* Core Values / Keunggulan (7 cols) */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green-600 block mb-2">KEUNGGULAN KAMI</span>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Kenapa Memilih Project Win Solution?</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {keunggulan.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-brand-green-100 hover:bg-brand-green-50/20 transition-all duration-300 group"
                >
                  <div className="p-3 bg-white rounded-xl w-fit shadow-sm border border-slate-100 mb-4 group-hover:bg-brand-green-50 transition-colors">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-slate-800 text-base mb-2 group-hover:text-brand-green-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
