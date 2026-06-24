import { useState, useEffect } from 'react';
import {
  Wrench, Check, ArrowRight, ArrowLeft, Phone, Calendar, User, MapPin, Layout, CircleDollarSign, Compass, Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SurveyState } from '../types';

interface SurveyWizardProps {
  prefilledType?: string;
  prefilledArea?: string;
  prefilledBudget?: string;
}

export default function SurveyWizard({ prefilledType = '', prefilledArea = '', prefilledBudget = '' }: SurveyWizardProps) {
  const [step, setStep] = useState<number>(1);
  const totalSteps = 7;

  const [form, setForm] = useState<SurveyState>({
    projectType: '',
    areaSize: '',
    location: '',
    budget: '',
    targetStart: '',
    clientName: '',
    clientWhatsApp: '',
  });

  const [errors, setErrors] = useState<string>('');

  // Apply pre-filled values if they change (e.g., from RAB Calculator)
  useEffect(() => {
    if (prefilledType) {
      // Map 'Bangun Rumah' or 'Renovasi Rumah'
      let type = prefilledType;
      if (prefilledType === 'Bangun Rumah') type = 'Bangun Rumah';
      if (prefilledType === 'Renovasi Rumah') type = 'Renovasi Rumah';
      
      setForm((prev) => ({
        ...prev,
        projectType: type,
        areaSize: prefilledArea ? prefilledArea.replace(' m²', '') : prev.areaSize,
        budget: prefilledBudget || prev.budget,
      }));
      setStep(1); // Return to first step to review or proceed
    }
  }, [prefilledType, prefilledArea, prefilledBudget]);

  const projectTypes = [
    'Renovasi Rumah',
    'Bangun Rumah',
    'Kanopi',
    'Plafon',
    'Batu Roster',
    'Interior',
    'Fasad Rumah',
    'Lainnya',
  ];

  const budgetRanges = [
    '<50 juta',
    '50-100 juta',
    '100-250 juta',
    '250-500 juta',
    '> 500 juta',
  ];

  const targetTimes = [
    'Secepatnya',
    '1 Bulan',
    '3 Bulan',
    '6 Bulan',
  ];

  const locationsList = [
    'Jakarta',
    'Tangerang',
    'Alam Sutera',
    'Jatinegara',
    'Ciomas',
    'Depok',
    'Bekasi',
    'Bogor / Jabodetabek Lainnya',
  ];

  const validateStep = () => {
    setErrors('');
    switch (step) {
      case 1:
        if (!form.projectType) return 'Silakan pilih jenis proyek Anda.';
        break;
      case 2:
        if (!form.areaSize || isNaN(Number(form.areaSize)) || Number(form.areaSize) <= 0) {
          return 'Silakan masukkan perkiraan luas area yang valid (angka dalam m²).';
        }
        break;
      case 3:
        if (!form.location) return 'Silakan isi lokasi proyek Anda.';
        break;
      case 4:
        if (!form.budget) return 'Silakan tentukan budget yang Anda anggarkan.';
        break;
      case 5:
        if (!form.targetStart) return 'Silakan tentukan target mulai pengerjaan.';
        break;
      case 6:
        if (!form.clientName.trim()) return 'Silakan masukkan nama lengkap Anda.';
        break;
      case 7:
        const phoneRegex = /^[0-9+]{8,15}$/;
        if (!form.clientWhatsApp.trim() || !phoneRegex.test(form.clientWhatsApp.replace(/\s+/g, ''))) {
          return 'Silakan masukkan nomor WhatsApp yang valid (contoh: 081287396867).';
        }
        break;
    }
    return '';
  };

  const handleNext = () => {
    const errorMsg = validateStep();
    if (errorMsg) {
      setErrors(errorMsg);
      return;
    }
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Complete! Show summary
      setStep(8);
    }
  };

  const handleBack = () => {
    setErrors('');
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSelectOption = (field: keyof SurveyState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors('');
    // Automatically advance on button choices
    if (field === 'projectType' && step === 1) setTimeout(() => setStep(2), 200);
    if (field === 'budget' && step === 4) setTimeout(() => setStep(5), 200);
    if (field === 'targetStart' && step === 5) setTimeout(() => setStep(6), 200);
  };

  const sendToWhatsApp = () => {
    const targetPhone = '6281287396867'; // PWS Official WhatsApp
    const message = `Halo Project Win Solution,

Saya telah mengisi survey proyek.

Nama:
${form.clientName}

Jenis Proyek:
${form.projectType}

Lokasi:
${form.location}

Luas:
${form.areaSize} m²

Budget:
${form.budget}

Target Mulai:
${form.targetStart}

Mohon konsultasi lebih lanjut.`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${targetPhone}?text=${encodedMessage}`;
    window.open(waUrl, '_blank');
  };

  const progressPercentage = (step / totalSteps) * 100;

  return (
    <section id="survey-section" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange-500">SURVEY PRA-KONSULTASI</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Ajukan Survey Proyek Gratis
          </h2>
          <p className="mt-3 text-slate-600 text-sm font-light">
            Silakan lengkapi survey 7 langkah berikut untuk menyaring kebutuhan Anda. Tim kami akan menjadwalkan survey lokasi fisik gratis setelah review data ini.
          </p>
        </div>

        {/* Survey Wizard Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden min-h-[480px] flex flex-col justify-between">
          
          {/* Header Progress Bar */}
          {step <= totalSteps && (
            <div className="bg-slate-50 p-4 border-b border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-extrabold text-brand-green-600 uppercase tracking-widest">
                  Langkah {step} dari {totalSteps}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  {Math.round(progressPercentage)}% Selesai
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-brand-green-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          )}

          {/* Form Content Area */}
          <div className="p-6 sm:p-10 flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {/* Step 1: Jenis Proyek */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 mb-2 text-brand-green-600 font-extrabold text-sm uppercase tracking-wide">
                    <Layout className="w-5 h-5 text-brand-orange-500" />
                    Pilih Kategori Pekerjaan
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    Apa jenis proyek konstruksi atau renovasi yang Anda rencanakan?
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {projectTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => handleSelectOption('projectType', type)}
                        className={`p-4 rounded-2xl border-2 font-bold text-xs sm:text-sm text-center cursor-pointer transition-all duration-300 ${
                          form.projectType === type
                            ? 'border-brand-green-500 bg-brand-green-50 text-brand-green-700'
                            : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Luas Area */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 mb-2 text-brand-green-600 font-extrabold text-sm uppercase tracking-wide">
                    <Maximize2 className="w-5 h-5 text-brand-orange-500" />
                    Dimensi / Volume
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    Berapa perkiraan total luas area lantai / bidang yang akan dikerjakan?
                  </h3>
                  <div className="max-w-xs mx-auto">
                    <div className="relative mt-4">
                      <input
                        type="number"
                        placeholder="Contoh: 60"
                        value={form.areaSize}
                        onChange={(e) => handleSelectOption('areaSize', e.target.value)}
                        className="w-full text-center py-4 px-6 border-2 border-slate-200 focus:border-brand-green-500 focus:ring-0 focus:outline-none rounded-2xl font-bold text-xl text-slate-700"
                        autoFocus
                      />
                      <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-lg">
                        m²
                      </span>
                    </div>
                    <p className="text-center text-xs text-slate-400 mt-2">
                      *Tuliskan angka taksiran luas dalam meter persegi.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Lokasi Proyek */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 mb-2 text-brand-green-600 font-extrabold text-sm uppercase tracking-wide">
                    <MapPin className="w-5 h-5 text-brand-orange-500" />
                    Lokasi Wilayah
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    Di wilayah mana lokasi properti atau rumah Anda berada?
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {locationsList.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => handleSelectOption('location', loc)}
                        className={`p-4 rounded-2xl border-2 font-bold text-xs sm:text-sm text-center cursor-pointer transition-all duration-300 ${
                          form.location === loc
                            ? 'border-brand-green-500 bg-brand-green-50 text-brand-green-700'
                            : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                  <div className="max-w-md mx-auto">
                    <input
                      type="text"
                      placeholder="Atau tulis alamat spesifik di sini..."
                      value={locationsList.includes(form.location) ? '' : form.location}
                      onChange={(e) => handleSelectOption('location', e.target.value)}
                      className="w-full px-5 py-3 border border-slate-200 focus:outline-brand-green-500 rounded-xl text-sm"
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 4: Budget */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 mb-2 text-brand-green-600 font-extrabold text-sm uppercase tracking-wide">
                    <CircleDollarSign className="w-5 h-5 text-brand-orange-500" />
                    Alokasi Anggaran
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    Berapa perkiraan total budget maksimal yang Anda persiapkan?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 max-w-3xl mx-auto">
                    {budgetRanges.map((bud) => (
                      <button
                        key={bud}
                        onClick={() => handleSelectOption('budget', bud)}
                        className={`p-4 rounded-2xl border-2 font-extrabold text-xs sm:text-sm text-center cursor-pointer transition-all duration-300 ${
                          form.budget === bud
                            ? 'border-brand-green-500 bg-brand-green-50 text-brand-green-700'
                            : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        {bud}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 5: Target Mulai */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 mb-2 text-brand-green-600 font-extrabold text-sm uppercase tracking-wide">
                    <Calendar className="w-5 h-5 text-brand-orange-500" />
                    Timeline Proyek
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    Kapan target rencana pengerjaan fisik proyek ini dimulai?
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
                    {targetTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => handleSelectOption('targetStart', time)}
                        className={`p-5 rounded-2xl border-2 font-bold text-sm text-center cursor-pointer transition-all duration-300 ${
                          form.targetStart === time
                            ? 'border-brand-green-500 bg-brand-green-50 text-brand-green-700'
                            : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 6: Nama */}
              {step === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 max-w-md mx-auto"
                >
                  <div className="flex items-center gap-2 mb-2 text-brand-green-600 font-extrabold text-sm uppercase tracking-wide">
                    <User className="w-5 h-5 text-brand-orange-500" />
                    Data Pemohon
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    Siapa nama lengkap Anda?
                  </h3>
                  <input
                    type="text"
                    placeholder="Masukkan nama lengkap Anda..."
                    value={form.clientName}
                    onChange={(e) => handleSelectOption('clientName', e.target.value)}
                    className="w-full px-5 py-4 border-2 border-slate-200 focus:outline-brand-green-500 focus:border-brand-green-500 rounded-xl text-base font-medium text-slate-700"
                    autoFocus
                  />
                </motion.div>
              )}

              {/* Step 7: Nomor WhatsApp */}
              {step === 7 && (
                <motion.div
                  key="step7"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 max-w-md mx-auto"
                >
                  <div className="flex items-center gap-2 mb-2 text-brand-green-600 font-extrabold text-sm uppercase tracking-wide">
                    <Phone className="w-5 h-5 text-brand-orange-500" />
                    Kontak WhatsApp
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    Berapa nomor WhatsApp aktif Anda?
                  </h3>
                  <p className="text-xs text-slate-400 leading-normal mb-2">
                    *Tuliskan nomor lengkap Anda (contoh: 081287396867) untuk mempermudah koordinasi survey lapangan.
                  </p>
                  <input
                    type="tel"
                    placeholder="Contoh: 081287396867"
                    value={form.clientWhatsApp}
                    onChange={(e) => handleSelectOption('clientWhatsApp', e.target.value)}
                    className="w-full px-5 py-4 border-2 border-slate-200 focus:outline-brand-green-500 focus:border-brand-green-500 rounded-xl text-base font-semibold text-slate-700"
                    autoFocus
                  />
                </motion.div>
              )}

              {/* Step 8: Summary */}
              {step === 8 && (
                <motion.div
                  key="step8"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center max-w-lg mx-auto"
                >
                  <div className="p-3 bg-brand-green-50 rounded-full w-fit mx-auto text-brand-green-600 mb-2">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Survey Selesai Diisi!
                  </h3>
                  <p className="text-sm text-slate-500 leading-normal">
                    Berikut ringkasan data yang Anda ajukan. Klik tombol di bawah untuk mengirim data langsung ke WhatsApp coordinator kami.
                  </p>

                  {/* Summary Box */}
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-left space-y-3.5">
                    <div className="flex justify-between items-center border-b border-slate-200/60 pb-2 text-sm">
                      <span className="font-medium text-slate-400">Nama Lengkap</span>
                      <span className="font-extrabold text-slate-800">{form.clientName}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-200/60 pb-2 text-sm">
                      <span className="font-medium text-slate-400">Jenis Proyek</span>
                      <span className="font-extrabold text-brand-green-600">{form.projectType}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-200/60 pb-2 text-sm">
                      <span className="font-medium text-slate-400">Lokasi Proyek</span>
                      <span className="font-extrabold text-slate-800">{form.location}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-200/60 pb-2 text-sm">
                      <span className="font-medium text-slate-400">Luas Area</span>
                      <span className="font-extrabold text-slate-800">{form.areaSize} m²</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-200/60 pb-2 text-sm">
                      <span className="font-medium text-slate-400">Budget</span>
                      <span className="font-extrabold text-brand-orange-500">{form.budget}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium text-slate-400">Target Mulai</span>
                      <span className="font-extrabold text-slate-800">{form.targetStart}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Error Message */}
          {errors && (
            <div className="px-6 py-3 bg-red-50 text-red-600 text-xs sm:text-sm font-semibold text-center border-t border-red-100">
              {errors}
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="bg-slate-50 p-6 border-t border-slate-200 flex justify-between items-center">
            {step > 1 && step <= totalSteps ? (
              <button
                onClick={handleBack}
                className="flex items-center gap-2 py-3 px-5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl font-bold text-sm cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </button>
            ) : (
              <div />
            )}

            {step <= totalSteps ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 py-3 px-6 bg-brand-green-500 hover:bg-brand-green-600 text-white rounded-xl font-extrabold text-sm tracking-wider uppercase shadow-md cursor-pointer transition-colors ml-auto group"
              >
                Lanjut
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            ) : step === 8 ? (
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <button
                  onClick={() => setStep(1)}
                  className="w-full sm:w-1/3 py-3 px-5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl font-bold text-sm cursor-pointer text-center"
                >
                  Ulangi Survey
                </button>
                <button
                  onClick={sendToWhatsApp}
                  className="w-full sm:w-2/3 py-3.5 px-6 bg-brand-orange-500 hover:bg-brand-orange-600 text-white rounded-xl font-extrabold text-sm tracking-widest uppercase shadow-lg shadow-brand-orange-500/20 cursor-pointer text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5 fill-current" />
                  Kirim Ke WhatsApp
                </button>
              </div>
            ) : null}
          </div>

        </div>
      </div>
    </section>
  );
}
