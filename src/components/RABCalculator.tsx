import { useState, useEffect } from 'react';
import { Calculator, Info, InfoIcon, ShieldCheck, Check, ArrowRight, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { RABInput, RABResult } from '../types';

interface RABCalculatorProps {
  onProceedToSurvey: (projectType: string, areaSize: string, estimatedBudget: string) => void;
}

export default function RABCalculator({ onProceedToSurvey }: RABCalculatorProps) {
  const [projectType, setProjectType] = useState<'bangun' | 'renovasi'>('renovasi');
  const [areaSize, setAreaSize] = useState<number>(60);
  const [floorsCount, setFloorsCount] = useState<number>(1);
  const [materialQuality, setMaterialQuality] = useState<'sederhana' | 'standar' | 'premium'>('standar');
  const [result, setResult] = useState<RABResult | null>(null);

  // Calculate RAB estimates based on realistic Indonesian contractor pricing (in IDR)
  const calculateRAB = () => {
    let minRate = 0;
    let maxRate = 0;

    if (projectType === 'bangun') {
      if (materialQuality === 'sederhana') {
        minRate = 3300000;
        maxRate = 4000000;
      } else if (materialQuality === 'standar') {
        minRate = 4500000;
        maxRate = 5500000;
      } else {
        minRate = 6000000;
        maxRate = 7500000;
      }
    } else { // Renovasi
      if (materialQuality === 'sederhana') {
        minRate = 1500000;
        maxRate = 2200000;
      } else if (materialQuality === 'standar') {
        minRate = 2500000;
        maxRate = 3500000;
      } else {
        minRate = 4000000;
        maxRate = 5500000;
      }
    }

    // Floor count structural multiplier
    let floorMultiplier = 1.0;
    if (floorsCount === 2) floorMultiplier = 1.85;
    if (floorsCount === 3) floorMultiplier = 2.70;

    const calculatedMin = areaSize * minRate * floorMultiplier;
    const calculatedMax = areaSize * maxRate * floorMultiplier;

    // Estimate duration
    let durationWeeks = 4;
    const totalM2 = areaSize * floorsCount;
    if (projectType === 'bangun') {
      if (totalM2 < 50) durationWeeks = 8;
      else if (totalM2 < 120) durationWeeks = 16;
      else if (totalM2 < 250) durationWeeks = 24;
      else durationWeeks = 32;
    } else {
      if (totalM2 < 40) durationWeeks = 3;
      else if (totalM2 < 100) durationWeeks = 6;
      else if (totalM2 < 200) durationWeeks = 10;
      else durationWeeks = 14;
    }

    // Format duration string
    const durationMonths = Math.floor(durationWeeks / 4);
    const durationWeeksRemainder = durationWeeks % 4;
    let durationStr = '';
    if (durationMonths > 0) {
      durationStr += `${durationMonths} Bulan `;
    }
    if (durationWeeksRemainder > 0 || durationMonths === 0) {
      durationStr += `${durationWeeksRemainder} Minggu`;
    }

    // Breakdown percentages
    const breakdown = [
      { category: 'Pondasi, Beton & Struktur', percentage: 28, estimatedCost: calculatedMin * 0.28 },
      { category: 'Dinding, Plesteran, & Kusen', percentage: 22, estimatedCost: calculatedMin * 0.22 },
      { category: 'Plafon Gypsum & Atap Baja', percentage: 18, estimatedCost: calculatedMin * 0.18 },
      { category: 'Lantai Keramik/Granit', percentage: 14, estimatedCost: calculatedMin * 0.14 },
      { category: 'Instalasi Listrik & Plumbing', percentage: 10, estimatedCost: calculatedMin * 0.10 },
      { category: 'Finishing & Cat Premium', percentage: 8, estimatedCost: calculatedMin * 0.08 },
    ];

    setResult({
      minCost: calculatedMin,
      maxCost: calculatedMax,
      duration: durationStr.trim(),
      breakdown,
    });
  };

  useEffect(() => {
    calculateRAB();
  }, [projectType, areaSize, floorsCount, materialQuality]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getBudgetString = () => {
    if (!result) return '50-100 juta';
    const mid = (result.minCost + result.maxCost) / 2;
    if (mid < 50000000) return '<50 juta';
    if (mid <= 100000000) return '50-100 juta';
    if (mid <= 250000000) return '100-250 juta';
    if (mid <= 500000000) return '250-500 juta';
    return '> 500 juta';
  };

  const handleProceedClick = () => {
    const projTypeStr = projectType === 'bangun' ? 'Bangun Rumah' : 'Renovasi Rumah';
    const areaStr = `${areaSize} m² (${floorsCount} Lantai)`;
    const budgetStr = getBudgetString();
    onProceedToSurvey(projTypeStr, areaStr, budgetStr);
  };

  return (
    <section id="rab-calculator" className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange-500">SIMULASI ANGGARAN</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Kalkulator RAB Interaktif
          </h2>
          <p className="mt-4 text-slate-600 font-light">
            Hitung perkiraan kasar rencana anggaran biaya bangun baru atau renovasi hunian Anda secara instan. Hasil kalkulasi didasarkan pada harga pasar riil Jabodetabek.
          </p>
        </div>

        {/* Calculator Card Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Inputs (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-8">
              {/* Jenis Proyek */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                  1. Jenis Pekerjaan
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setProjectType('renovasi')}
                    className={`p-4 rounded-2xl border-2 font-bold text-sm sm:text-base cursor-pointer transition-all duration-300 flex flex-col items-center gap-1.5 ${
                      projectType === 'renovasi'
                        ? 'border-brand-green-500 bg-brand-green-50 text-brand-green-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-lg">Renovasi Rumah</span>
                    <span className="text-[10px] font-normal text-slate-500">Perbaikan/Tambah Ruangan</span>
                  </button>
                  <button
                    onClick={() => setProjectType('bangun')}
                    className={`p-4 rounded-2xl border-2 font-bold text-sm sm:text-base cursor-pointer transition-all duration-300 flex flex-col items-center gap-1.5 ${
                      projectType === 'bangun'
                        ? 'border-brand-green-500 bg-brand-green-50 text-brand-green-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-lg">Bangun Baru</span>
                    <span className="text-[10px] font-normal text-slate-500">Mulai Dari Nol (Kunci)</span>
                  </button>
                </div>
              </div>

              {/* Luas Area Slider */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    2. Luas Area Bangunan
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={areaSize}
                      onChange={(e) => setAreaSize(Math.max(10, Math.min(500, Number(e.target.value))))}
                      className="w-16 px-2 py-1 text-center font-bold border border-slate-200 rounded-lg text-slate-700 bg-slate-50 text-sm focus:outline-brand-green-500 focus:bg-white"
                    />
                    <span className="text-sm font-bold text-slate-500">m²</span>
                  </div>
                </div>
                <input
                  type="range"
                  min="10"
                  max="300"
                  value={areaSize}
                  onChange={(e) => setAreaSize(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-green-500"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1.5">
                  <span>Tipe Kecil (10 m²)</span>
                  <span>Tipe Sedang (60 m²)</span>
                  <span>Tipe Besar (300 m²+)</span>
                </div>
              </div>

              {/* Jumlah Lantai */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                  3. Jumlah Lantai
                </label>
                <div className="flex gap-4">
                  {[1, 2, 3].map((num) => (
                    <button
                      key={num}
                      onClick={() => setFloorsCount(num)}
                      className={`flex-1 py-3 px-4 rounded-xl border-2 font-bold text-sm cursor-pointer transition-all duration-300 ${
                        floorsCount === num
                          ? 'border-brand-green-500 bg-brand-green-50 text-brand-green-700'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {num} Lantai
                    </button>
                  ))}
                </div>
              </div>

              {/* Kualitas Material */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                  4. Kualitas Material & Spesifikasi
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'sederhana', label: 'Sederhana', desc: 'Bahan standar SNI, cat ekonomis, ubin polos' },
                    { id: 'standar', label: 'Standar (Rekomendasi)', desc: 'Batu alam, kusen alumunium, granit, cat bermerek' },
                    { id: 'premium', label: 'Premium', desc: 'Granit impor, sanitari TOTO, cat premium weathershield' },
                  ].map((mat) => (
                    <button
                      key={mat.id}
                      onClick={() => setMaterialQuality(mat.id as any)}
                      className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                        materialQuality === mat.id
                          ? 'border-brand-green-500 bg-brand-green-50 text-brand-green-700'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span className="font-extrabold text-sm mb-1">{mat.label}</span>
                      <span className="text-[10px] text-slate-500 leading-tight font-light">{mat.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed">
              <Info className="w-5 h-5 text-brand-orange-500 shrink-0 mt-0.5" />
              <p>
                Kalkulator ini menggunakan kisaran rata-rata biaya upah pekerja dan material Jabodetabek. Sangat fungsional untuk perkiraan kasar awal Anda sebelum melakukan survey fisik.
              </p>
            </div>
          </div>

          {/* Outputs (5 cols) */}
          <div className="lg:col-span-5 bg-brand-green-700 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden">
            {/* Background design */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-brand-green-500/10 blur-2xl" />

            {result && (
              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-2 text-brand-green-200">
                  <Calculator className="w-5 h-5 text-brand-orange-500" />
                  <span className="text-xs font-bold uppercase tracking-wider">Hasil Perkiraan RAB</span>
                </div>

                {/* Costs */}
                <div>
                  <span className="text-xs text-brand-green-200 block mb-1">Kisaran Estimasi Biaya</span>
                  <div className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white leading-none">
                      {formatCurrency(result.minCost)}
                    </div>
                    <div className="text-sm font-medium text-brand-green-200 flex items-center gap-2">
                      <span>s/d</span>
                      <span className="text-lg font-bold text-brand-orange-500">{formatCurrency(result.maxCost)}</span>
                    </div>
                  </div>
                </div>

                {/* Duration */}
                <div className="border-t border-brand-green-600 pt-4 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-brand-green-200 block">Estimasi Durasi</span>
                    <span className="text-sm font-extrabold text-white">{result.duration}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-brand-green-200 block">Spek Material</span>
                    <span className="text-sm font-extrabold text-brand-orange-500 uppercase">{materialQuality}</span>
                  </div>
                </div>

                {/* Cost Breakdown Progress Bars */}
                <div className="border-t border-brand-green-600 pt-4 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green-200 block">
                    Estimasi Pembagian Alokasi Dana:
                  </span>
                  <div className="space-y-2">
                    {result.breakdown.map((item, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-medium text-brand-green-100">
                          <span>{item.category}</span>
                          <span>{item.percentage}%</span>
                        </div>
                        <div className="h-1 w-full bg-brand-green-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-brand-orange-500"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 space-y-4 relative z-10">
              <div className="p-3.5 bg-brand-green-800/50 border border-brand-green-600/30 rounded-xl flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-brand-orange-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-brand-green-100 leading-normal">
                  <strong>DISCLAIMER:</strong> Estimasi di atas bersifat sebagai gambaran awal (simulasi). Anggaran pasti akan dirumuskan tim kami dalam bentuk RAB resmi setelah survei lapangan langsung ke alamat Anda.
                </p>
              </div>

              <button
                id="calc-cta-survey"
                onClick={handleProceedClick}
                className="w-full py-4 px-6 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-extrabold text-sm tracking-wider uppercase rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
              >
                Lanjut Survey Proyek
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
