import { Phone, Mail, MapPin, Construction, ChevronRight } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const seoKeywords = [
    'renovasi rumah jakarta',
    'jasa plafon gypsum jakarta',
    'jasa kanopi jakarta',
    'pemasangan batu roster jakarta',
    'kontraktor rumah jakarta',
    'jasa renovasi rumah jabodetabek',
    'kontraktor roster jakarta'
  ];

  return (
    <footer id="contact" className="bg-slate-950 text-slate-400 pt-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Company Profile Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onScrollToSection('home')}>
              <div className="p-2.5 bg-brand-green-500 rounded-xl text-white">
                <Construction className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-lg text-white tracking-wider block leading-none">
                  PROJECT WIN
                </span>
                <span className="text-xs font-semibold tracking-widest text-slate-300 block">
                  SOLUTION
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 font-light">
              Penyedia jasa kontraktor sipil dan spesialis renovasi rumah, plafon gypsum, kanopi, batu roster, fasad bangunan, dan interior rumah tinggal dengan proses rapi, transparan, dan garansi memuaskan.
            </p>
            <p className="text-xs text-brand-orange-500 font-bold italic">
              "Your Vision, Our Execution"
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider border-l-2 border-brand-orange-500 pl-3">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              {[
                { name: 'Home', id: 'home' },
                { name: 'Tentang Kami', id: 'about' },
                { name: 'Layanan Utama', id: 'services' },
                { name: 'Portofolio Proyek', id: 'portfolio' },
                { name: 'Kalkulator RAB', id: 'rab-calculator' },
                { name: 'Ajukan Survey', id: 'survey-section' },
                { name: 'Tanya Jawab (FAQ)', id: 'faq' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onScrollToSection(link.id)}
                    className="hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-orange-500 shrink-0" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Service Areas */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-white font-extrabold text-sm uppercase tracking-wider border-l-2 border-brand-orange-500 pl-3">
                Hubungi Kami
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-brand-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase leading-none mb-1">WhatsApp Official</span>
                    <a href="https://wa.me/6281287396867" target="_blank" rel="noreferrer" className="text-white font-semibold hover:text-brand-orange-500 transition-colors">
                      0812-8739-6867
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-brand-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase leading-none mb-1">Email Korespondensi</span>
                    <div className="space-y-1">
                      <a href="mailto:project.winsolution1@gmail.com" className="text-white text-xs hover:text-brand-orange-500 transition-colors block">
                        project.winsolution1@gmail.com
                      </a>
                      <a href="mailto:project.winsolution@gmail.com" className="text-white text-xs hover:text-brand-orange-500 transition-colors block">
                        project.winsolution@gmail.com
                      </a>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-extrabold text-sm uppercase tracking-wider border-l-2 border-brand-orange-500 pl-3">
                Cakupan Wilayah
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Jakarta, Alam Sutera, Ciomas, Jatinegara, Tangerang, dan Jabodetabek.
              </p>
            </div>
          </div>

          {/* Column 4: SEO Tags / popular tags */}
          <div className="space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider border-l-2 border-brand-orange-500 pl-3">
              Pencarian Terkait
            </h4>
            <p className="text-xs text-slate-500 leading-normal">
              Kami dipercaya untuk berbagai pekerjaan kontraktor dan perbaikan rumah dengan kata kunci pencarian populer berikut:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {seoKeywords.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1.5 bg-white/5 border border-white/10 hover:border-brand-green-500 hover:text-white rounded-lg text-[10px] font-mono tracking-wide text-slate-400 transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4 pb-12">
          <p>© 2026 Project Win Solution. All Rights Reserved.</p>
          <div className="flex items-center gap-6 text-slate-600">
            <span>Sesuai Standar SNI Konstruksi</span>
            <span>•</span>
            <span>Your Vision, Our Execution</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
