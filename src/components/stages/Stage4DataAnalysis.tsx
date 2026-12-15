import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, AlertCircle, BarChart3, Calculator } from 'lucide-react';
import { StudentState } from '../../types/learning';
import { MascotCallout } from '../MascotCallout';
import { drawKinematicsChart } from '../../utils/pdfExport';

interface Stage4DataAnalysisProps {
  state: StudentState;
  onUpdateField: <K extends keyof StudentState>(key: K, value: StudentState[K]) => void;
  onComplete: () => void;
}

export const Stage4DataAnalysis: React.FC<Stage4DataAnalysisProps> = ({
  state,
  onUpdateField,
  onComplete,
}) => {
  const vtCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (vtCanvasRef.current) {
      drawKinematicsChart(vtCanvasRef.current, state.trials, 'vt');
    }
    if (stCanvasRef.current) {
      drawKinematicsChart(stCanvasRef.current, state.trials, 'st');
    }
  }, [state.trials]);

  const handleNext = () => {
    if (state.graphInterpretation.trim().length < 15) {
      setErrorMsg('Tuliskan interpretasi pola grafik v–t dan s–t minimal 15 karakter berdasarkan data percobaanmu.');
      return;
    }
    setErrorMsg('');
    onComplete();
  };

  return (
    <div className="space-y-6">
      <MascotCallout
        message="Hebat! Sekarang lihat bagaimana data simulasi dari Misi 3 berubah menjadi perhitungan matematis dan dua grafik kinematika secara otomatis."
        tip="Perhatikan kemiringan garis pada grafik v–t (menunjukkan percepatan a) dan bentuk melengkung pada grafik s–t (parabola GLBB)."
      />

      {/* Perhitungan Otomatis dari Data Siswa */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-emerald-700" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">Misi 4: Olah Data Matematis &amp; Grafik Otomatis</h2>
        </div>

        <p className="text-xs text-slate-600">
          Verifikasi rumus Hukum II Newton (<span className="font-mono-tabular font-semibold">a = (F_mesin − f_gesek) / m</span>) dan GLBB (<span className="font-mono-tabular font-semibold">v_t = v₀ + a·t</span>) pada data simulasi yang telah kamu rekam:
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {state.trials.map((t) => (
            <div key={t.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div className="font-bold text-slate-900">
                Percobaan {t.trialNumber} · {t.trackLabel}
              </div>
              <div className="font-mono-tabular text-slate-700">
                ΣF = {t.engineForceN} − {t.frictionForceN} = <strong>{t.netForceN} N</strong>
              </div>
              <div className="font-mono-tabular text-emerald-800">
                a = {t.netForceN} / {t.massKg} = <strong>{t.accelerationMs2.toFixed(2)} m/s²</strong>
              </div>
              <div className="font-mono-tabular text-red-700">
                v_t = {t.initialVelocityMs} + ({t.accelerationMs2.toFixed(2)} × {t.timeS.toFixed(1)}) = <strong>{t.finalVelocityMs.toFixed(1)} m/s</strong>
              </div>
              <div className="font-mono-tabular text-sky-800">
                s = <strong>{t.distanceM.toFixed(1)} m</strong> dalam t = {t.timeS.toFixed(1)} s
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dual Charts */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-red-600" aria-hidden="true" />
          <h3 className="text-lg font-bold text-slate-900">Grafik Hubungan Kecepatan (v–t) &amp; Jarak (s–t)</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-hidden">
            <canvas
              ref={vtCanvasRef}
              width={760}
              height={360}
              className="w-full h-auto block"
              aria-label="Grafik kecepatan terhadap waktu dari data simulasi"
            />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-hidden">
            <canvas
              ref={stCanvasRef}
              width={760}
              height={360}
              className="w-full h-auto block"
              aria-label="Grafik jarak tempuh terhadap waktu dari data simulasi"
            />
          </div>
        </div>

        <div>
          <label htmlFor="graphInterpretation" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Interpretasi Pola Grafik &amp; Perhitunganmu <span className="text-red-600">*</span>
          </label>
          <textarea
            id="graphInterpretation"
            rows={4}
            value={state.graphInterpretation}
            onChange={(e) => onUpdateField('graphInterpretation', e.target.value)}
            placeholder="Jelaskan: (1) Bagaimana bentuk garis pada grafik v–t dan s–t? (2) Percobaan mana yang memiliki percepatan paling besar dan mengapa? (3) Apa perbedaan antara grafik F1 dan Paris Dakar?"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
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
            Simpan Analisis &amp; Masuk Rekayasa (Misi 5)
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
