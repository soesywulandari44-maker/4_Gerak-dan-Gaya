import React, { useState } from 'react';
import { ArrowRight, AlertCircle, Wrench } from 'lucide-react';
import { StudentState } from '../../types/learning';
import { MascotCallout } from '../MascotCallout';
import { soundFx } from '../../utils/soundFx';

interface Stage5EngineeringProps {
  state: StudentState;
  onUpdateField: <K extends keyof StudentState>(key: K, value: StudentState[K]) => void;
  onComplete: () => void;
}

export const Stage5Engineering: React.FC<Stage5EngineeringProps> = ({
  state,
  onUpdateField,
  onComplete,
}) => {
  const [errorMsg, setErrorMsg] = useState('');

  // Estimasi fisika konseptual berdasarkan rancangan siswa (F_mesin standar = 5.000 N)
  const estMass = state.designBody === 'karbon' ? 800 : 1800;
  const estF1Friction = (state.designTire === 'slick' ? 350 : 650) + (state.designAero === 'sayap_rendah' ? 100 : 250);
  const estDakarFriction = (state.designTire === 'pacul' ? 1400 : 2800) + (state.designAero === 'sayap_rendah' ? 100 : 250);
  const estAccelF1 = (5000 - estF1Friction) / estMass;
  const estAccelDakar = (5000 - estDakarFriction) / estMass;

  const handleNext = () => {
    if (
      state.designPlan.trim().length < 10 ||
      state.designReason.trim().length < 10 ||
      state.designPrediction.trim().length < 10
    ) {
      setErrorMsg('Lengkapi uraian rancangan, alasan ilmiah, dan prediksi performa minimal 10 karakter pada setiap kolom.');
      return;
    }
    setErrorMsg('');
    onComplete();
  };

  return (
    <div className="space-y-6">
      <MascotCallout
        message="Sekarang saatnya menjadi Insinyur Pit Stop! Tim kita akan bertanding di Sirkuit F1 dan Reli Paris Dakar. Rancang spesifikasi mobil terbaikmu dan jelaskan alasannya secara fisika."
        tip="Perhatikan bagaimana pilihan bodi (massa), ban (gaya gesek), dan sayap memengaruhi percepatan a = ΣF / m!"
      />

      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Wrench className="w-5 h-5 text-red-600" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">Misi 5: Tantangan Rekayasa Mobil Balap</h2>
        </div>

        {/* Interactive Design Selector */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="text-xs font-bold text-slate-800">1. Material Rangka &amp; Bodi</div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onUpdateField('designBody', 'karbon');
                }}
                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold ${
                  state.designBody === 'karbon'
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                Serat Karbon (800 kg · Ringan)
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onUpdateField('designBody', 'baja');
                }}
                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold ${
                  state.designBody === 'baja'
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                Rangka Baja (1.800 kg · Tahan Benturan)
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="text-xs font-bold text-slate-800">2. Tipe Ban &amp; Traksi</div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onUpdateField('designTire', 'slick');
                }}
                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold ${
                  state.designTire === 'slick'
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                Ban Slick (Aspal F1 halus)
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onUpdateField('designTire', 'pacul');
                }}
                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold ${
                  state.designTire === 'pacul'
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                Ban Pacul Off-Road (Pasir Dakar)
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="text-xs font-bold text-slate-800">3. Paket Aerodinamika</div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onUpdateField('designAero', 'sayap_rendah');
                }}
                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold ${
                  state.designAero === 'sayap_rendah'
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                Sayap Hambatan Udara Rendah
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onUpdateField('designAero', 'sayap_tinggi');
                }}
                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold ${
                  state.designAero === 'sayap_tinggi'
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                Sayap Downforce Tinggi (Cengkeraman)
              </button>
            </div>
          </div>
        </div>

        {/* Live Design Estimate */}
        <div className="grid sm:grid-cols-2 gap-3 p-4 rounded-xl bg-amber-50/60 border border-amber-200 text-xs">
          <div>
            <div className="text-slate-600">Estimasi Percepatan Rancangan di Aspal F1 (F_mesin = 5.000 N):</div>
            <div className="font-mono-tabular text-lg font-extrabold text-emerald-800 mt-0.5">
              a ≈ {estAccelF1.toFixed(2)} m/s²
            </div>
          </div>
          <div>
            <div className="text-slate-600">Estimasi Percepatan Rancangan di Pasir Paris Dakar (F_mesin = 5.000 N):</div>
            <div className="font-mono-tabular text-lg font-extrabold text-amber-900 mt-0.5">
              a ≈ {estAccelDakar.toFixed(2)} m/s²
            </div>
          </div>
        </div>

        {/* Open-Ended Engineering Questions */}
        <div className="space-y-4">
          <div>
            <label htmlFor="designPlan" className="block text-sm font-semibold text-slate-900 mb-1">
              1. Uraikan Rancangan Mobil Pilihanmu (untuk lintasan mana?) <span className="text-red-600">*</span>
            </label>
            <textarea
              id="designPlan"
              rows={2}
              value={state.designPlan}
              onChange={(e) => onUpdateField('designPlan', e.target.value)}
              placeholder="Contoh: Saya merancang mobil F1 dengan bodi serat karbon, ban slick, dan sayap hambatan rendah untuk lintasan lurus beraspal..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>

          <div>
            <label htmlFor="designReason" className="block text-sm font-semibold text-slate-900 mb-1">
              2. Alasan Ilmiah (Kaitkan dengan Massa, Gaya Gesek &amp; Hukum Newton) <span className="text-red-600">*</span>
            </label>
            <textarea
              id="designReason"
              rows={2}
              value={state.designReason}
              onChange={(e) => onUpdateField('designReason', e.target.value)}
              placeholder="Contoh: Berdasarkan Hukum II Newton a = ΣF / m, massa yang lebih kecil membuat percepatan jauh lebih besar..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>

          <div>
            <label htmlFor="designPrediction" className="block text-sm font-semibold text-slate-900 mb-1">
              3. Prediksi Performa jika Mobil Ini Dipakai di Sirkuit Berlawanan <span className="text-red-600">*</span>
            </label>
            <textarea
              id="designPrediction"
              rows={2}
              value={state.designPrediction}
              onChange={(e) => onUpdateField('designPrediction', e.target.value)}
              placeholder="Contoh: Jika mobil ban slick masuk ke pasir Paris Dakar, gaya hambat/slip menjadi besar dan mobil sulit berakselerasi..."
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
            Simpan Rancangan &amp; Lanjut Misi 6
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
