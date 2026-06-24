import { Calculator, Calendar, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const heroImg = '/images/hero_indonesia_house_1782282595303.jpg';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[95vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 text-white pt-16">
      {/* Background Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Project Win Solution Renovasi Rumah Indonesia"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-[pulse_8s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-slate-950/80" />
      </div>

      {/* Decorative Roster Background Pattern in Corner */}
      <div className="absolute top-24 right-0 opacity-15 hidden md:block select-none pointer-events-none">
        <div className="grid grid-cols-4 gap-2 p-4">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="w-8 h-8 border-2 border-brand-orange-500 rounded flex items-center justify-center text-[8px] font-bold text-brand-orange-500">
              PWS
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 flex flex-col items-center text-center">
        {/* Company Badge */}
        <motion.div
          id="hero-badge"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-brand-green-500/20 border border-brand-green-500/30 px-4 py-1.5 rounded-full text-brand-green-200 text-xs font-semibold tracking-wider uppercase mb-8"
        >
          <ShieldCheck className="w-4 h-4 text-brand-orange-500" />
          KONTRAKTOR TERPERCAYA JABODETABEK
        </motion.div>

        {/* Tagline / Headline */}
        <motion.h1
          id="hero-headline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight"
        >
          Jasa Renovasi & Bangun Rumah yang <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange-500 to-amber-400">Rapi, Transparan</span>, dan Sesuai Budget
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          id="hero-subheadline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl leading-relaxed font-light"
        >
          Melayani renovasi rumah, plafon, kanopi, roster, interior, dan pembangunan rumah baru dengan proses yang jelas dan hasil yang memuaskan.
          <span className="block mt-2 font-medium text-brand-green-200 italic">"Your Vision, Our Execution"</span>
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          id="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md sm:max-w-none"
        >
          <button
            id="hero-cta-rab"
            onClick={() => onScrollToSection('rab-calculator')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-orange-500 text-white font-extrabold text-sm tracking-wider uppercase shadow-lg shadow-brand-orange-500/20 hover:bg-brand-orange-600 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
          >
            <Calculator className="w-5 h-5" />
            Hitung Estimasi RAB
          </button>
          <button
            id="hero-cta-survey"
            onClick={() => onScrollToSection('survey-section')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-slate-900 font-extrabold text-sm tracking-wider uppercase hover:bg-slate-100 border border-slate-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
          >
            <Calendar className="w-5 h-5 text-brand-green-500" />
            Survey Gratis
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>
        </motion.div>

        {/* Quick Highlights Grid */}
        <motion.div
          id="hero-highlights"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl border-t border-white/10 pt-10"
        >
          {[
            { label: 'Gratis Survey', desc: 'Tanpa Biaya Sepeserpun' },
            { label: 'Garansi 1 Bulan', desc: 'Jaminan Kualitas Rapi' },
            { label: 'Gratis Estimasi RAB', desc: 'Transparan & Terbuka' },
            { label: 'Tim Berpengalaman', desc: 'Hasil Kerja Berkualitas' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <CheckCircle2 className="w-6 h-6 text-brand-green-500 mb-2" />
              <span className="font-bold text-sm tracking-wide text-white">{item.label}</span>
              <span className="text-xs text-slate-400 mt-1">{item.desc}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
