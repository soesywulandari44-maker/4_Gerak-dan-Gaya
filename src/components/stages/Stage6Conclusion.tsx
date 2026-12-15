import React, { useState } from 'react';
import { ArrowRight, AlertCircle, MessageSquareQuote } from 'lucide-react';
import { StudentState } from '../../types/learning';
import { MascotCallout } from '../MascotCallout';

interface Stage6ConclusionProps {
  state: StudentState;
  onUpdateField: <K extends keyof StudentState>(key: K, value: StudentState[K]) => void;
  onComplete: () => void;
}

export const Stage6Conclusion: React.FC<Stage6ConclusionProps> = ({
  state,
  onUpdateField,
  onComplete,
}) => {
  const [errorMsg, setErrorMsg] = useState('');

  const handleNext = () => {
    if (
      state.conclusionText.trim().length < 15 ||
      state.dailyLifeExample.trim().length < 10 ||
      !state.reflectionFeeling
    ) {
      setErrorMsg('Lengkapi kesimpulan terhadap hipotesis, contoh kehidupan sehari-hari, dan pilih tingkat pemahamanmu.');
      return;
    }
    setErrorMsg('');
    onComplete();
  };

  return (
    <div className="space-y-6">
      <MascotCallout
        message="Sebentar lagi garis finis! Mari bandingkan hasil eksperimen Lab Maya dengan dugaan awalmu di Misi 1, lalu hubungkan dengan kejadian sehari-hari di sekitar kita."
      />

      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <MessageSquareQuote className="w-5 h-5 text-emerald-700" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">Misi 6: Simpulkan &amp; Refleksi Diri</h2>
        </div>

        {/* Remind student of their Mission 1 hypothesis */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm">
          <div className="text-xs font-bold text-slate-500">Hipotesis Awalmu di Misi 1:</div>
          <p className="mt-1 text-slate-800 italic">
            &ldquo;{state.initialHypothesis || '(Belum ada hipotesis)'}&rdquo;
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="conclusionText" className="block text-sm font-semibold text-slate-900 mb-1">
              1. Kesimpulan Terhadap Hipotesis Awalmu <span className="text-red-600">*</span>
            </label>
            <textarea
              id="conclusionText"
              rows={3}
              value={state.conclusionText}
              onChange={(e) => onUpdateField('conclusionText', e.target.value)}
              placeholder="Apakah dugaan awalmu terbukti oleh data simulasi? Jelaskan hubungan F, m, gaya gesek, dan percepatan (a)..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>

          <div>
            <label htmlFor="dailyLifeExample" className="block text-sm font-semibold text-slate-900 mb-1">
              2. Penerapan Gerak &amp; Gaya dalam Kehidupan Sehari-hari <span className="text-red-600">*</span>
            </label>
            <textarea
              id="dailyLifeExample"
              rows={3}
              value={state.dailyLifeExample}
              onChange={(e) => onUpdateField('dailyLifeExample', e.target.value)}
              placeholder="Contoh: Saat bersepeda di jalan beraspal vs jalan berkerikil, mengerem motor (Hukum I Newton), atau menimbang barang di pasar (massa kg vs gaya berat N)..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>

          <div>
            <div className="block text-sm font-semibold text-slate-900 mb-2">
              3. Refleksi Pemahamanmu Hari Ini <span className="text-red-600">*</span>
            </div>
            <div className="grid sm:grid-cols-3 gap-2.5">
              {[
                { id: 'sangat_paham' as const, label: 'Sangat Paham & Siap Uji' },
                { id: 'cukup_paham' as const, label: 'Cukup Paham (Perlu Review)' },
                { id: 'perlu_latihan' as const, label: 'Masih Perlu Latihan Lagi' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateField('reflectionFeeling', opt.id)}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                    state.reflectionFeeling === opt.id
                      ? 'bg-emerald-600 border-emerald-700 text-white'
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="reflectionText" className="block text-sm font-semibold text-slate-900 mb-1">
              Catatan Refleksi (Bagian apa yang paling menarik atau masih menantang?)
            </label>
            <textarea
              id="reflectionText"
              rows={2}
              value={state.reflectionText}
              onChange={(e) => onUpdateField('reflectionText', e.target.value)}
              placeholder="Tuliskan pengalaman belajarmu hari ini..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>
        </div>

        {errorMsg && (
          <div role="alert" className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-900">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="btn-tactile min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2 shadow-[0_4px_0_#047857]"
          >
            Menuju Evaluasi Akhir (Misi 7)
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
