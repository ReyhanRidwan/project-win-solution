import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQItem } from '../types';

export default function FAQ() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const faqs: FAQItem[] = [
    {
      id: 'faq1',
      question: 'Apakah survey lokasi dan estimasi budget benar-benar gratis?',
      answer: 'Ya, 100% Gratis! Kami tidak memungut biaya sepeser pun untuk jasa survei lapangan, pengukuran bidang, konsultasi awal, hingga pembuatan estimasi budget untuk seluruh wilayah Jabodetabek.',
    },
    {
      id: 'faq2',
      question: 'Apakah melayani pekerjaan renovasi sebagian (parsial) saja?',
      answer: 'Ya, tentu saja! Kami melayani renovasi sebagian maupun borongan total. Anda bisa memesan pekerjaan khusus seperti pembuatan kanopi, pemasangan bata roster dekoratif, pemasangan plafon gypsum, pembuatan laundry room jemuran, renovasi toilet, atau upgrade carport saja.',
    },
    {
      id: 'faq3',
      question: 'Apakah bisa membantu dalam proses pembuatan desain gambar kerja?',
      answer: 'Bisa sekali. Kami memiliki tim drafter dan perancang yang siap membantu membuatkan layout tata letak, tampak 3D eksterior, hingga gambar kerja teknis (DED) lengkap sebagai acuan pelaksanaan tukang agar hasilnya presisi sesuai keinginan Anda.',
    },
    {
      id: 'faq4',
      question: 'Berapa lama pengerjaan proyek bangun baru atau renovasi?',
      answer: 'Durasi pengerjaan sangat bervariasi bergantung pada skala volume pekerjaan. Pekerjaan minor seperti kanopi atau sekat roster membutuhkan waktu 3-7 hari kerja. Renovasi ruang tamu/kamar tidur 1-2 minggu. Sedangkan bangun rumah baru dari nol berkisar antara 3-6 bulan kerja.',
    },
    {
      id: 'faq5',
      question: 'Apakah ada jaminan garansi setelah pekerjaan serah terima selesai?',
      answer: 'Tentu ada. Kami memberikan garansi pemeliharaan tertulis selama 1 bulan penuh setelah penandatanganan berita acara serah terima pekerjaan selesai. Garansi ini melindungi Anda dari cacat pengerjaan minor seperti cat mengelupas, plafon retak rambut, talang bocor, atau kelistrikan.',
    },
  ];

  const toggleFAQ = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange-500">TANYA JAWAB</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-3 text-slate-600 font-light text-sm sm:text-base">
            Temukan jawaban cepat seputar sistem kerja, metode pembayaran, survey gratis, dan garansi pemeliharaan Project Win Solution.
          </p>
        </div>

        {/* FAQs List Accordion */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = activeId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`border rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? 'border-brand-green-500 bg-brand-green-50/10 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 font-bold text-sm sm:text-base text-slate-800 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-brand-green-500' : 'text-slate-400'}`} />
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180 text-brand-green-500' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
