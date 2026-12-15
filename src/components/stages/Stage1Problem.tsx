import React, { useState } from 'react';
import { ArrowRight, AlertCircle, Compass, HelpCircle } from 'lucide-react';
import { StudentState } from '../../types/learning';
import { MascotCallout } from '../MascotCallout';

interface Stage1ProblemProps {
  state: StudentState;
  onUpdateField: <K extends keyof StudentState>(key: K, value: StudentState[K]) => void;
  onComplete: () => void;
}

export const Stage1Problem: React.FC<Stage1ProblemProps> = ({
  state,
  onUpdateField,
  onComplete,
}) => {
  const [errorMsg, setErrorMsg] = useState('');

  const handleNext = () => {
    if (state.studentQuestion.trim().length < 10 || state.initialHypothesis.trim().length < 10) {
      setErrorMsg('Tuliskan pertanyaan investigasi dan dugaan awalmu minimal 10 karakter agar kita bisa mengujinya di Lab Maya.');
      return;
    }
    setErrorMsg('');
    onComplete();
  };

  return (
    <div className="space-y-6">
      <MascotCallout
        message="Setiap penelitian sains dimulai dari rasa ingin tahu! Amati perbedaan dua arena balap dunia berikut sebelum kita masuk ke Lab Maya."
        tip="Pikirkan apa yang membuat mobil melaju cepat (gaya dorong & massa) dan apa yang menghambatnya (gaya gesek)."
      />

      <section className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2 text-slate-900">
          <Compass className="w-5 h-5 text-red-600" aria-hidden="true" />
          <h2 className="text-xl font-bold">Misi 1: Fenomena Sirkuit Formula 1 vs Sirkuit Reli Paris Dakar</h2>
        </div>

        {/* Contrast two contexts */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-2">
            <div className="text-xs font-bold text-emerald-800">Arena A · Sirkuit Aspal Formula 1</div>
            <h3 className="text-base font-bold text-slate-900">Ringan, Aerodinamis &amp; Aspal Halus</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Mobil Formula 1 dirancang sangat ringan (sekitar <strong>800 kg</strong>) dengan mesin bertenaga besar
              dan ban halus di atas aspal rata. Dalam beberapa detik sejak garis start, kecepatannya melonjak drastis.
              Namun saat mengerem mendadak sebelum tikungan, tubuh pembalap terasa terdorong kuat ke depan!
            </p>
          </div>

          <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 space-y-2">
            <div className="text-xs font-bold text-amber-800">Arena B · Sirkuit Gurun Paris Dakar</div>
            <h3 className="text-base font-bold text-slate-900">Tangguh, Berat &amp; Medan Pasir Tebal</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Sebaliknya, mobil Reli Paris Dakar memiliki rangka jauh lebih berat (sekitar <strong>1.800 kg</strong>)
              dan harus menerjang hamparan pasir gurun yang memberikan gaya gesek jauh lebih besar.
              Meskipun gaya dorong mesinnya besar, percepatan mobil di pasir tidak secepat mobil F1 di aspal.
            </p>
          </div>
        </div>

        {/* Pemantik */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <HelpCircle className="w-4 h-4 text-sky-700" aria-hidden="true" />
            <span>Pertanyaan Pemantik untuk Kamu Pikirkan:</span>
          </div>
          <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
            <li>Mengapa mobil F1 yang lebih ringan dapat mengalami percepatan lebih besar dibanding mobil reli berat jika gaya mesinnya sama?</li>
            <li>Bagaimana pengaruh gaya gesek permukaan (aspal vs pasir) terhadap gerak lurus berubah beraturan (GLBB) mobil?</li>
            <li>Mengapa pembalap membutuhkan sabuk pengaman khusus saat mobil direm mendadak?</li>
          </ul>
        </div>

        {/* Student Inputs */}
        <div className="space-y-4 pt-1">
          <div>
            <label htmlFor="studentQuestion" className="block text-sm font-semibold text-slate-900 mb-1.5">
              1. Pertanyaan Investigasimu <span className="text-red-600">*</span>
            </label>
            <textarea
              id="studentQuestion"
              rows={3}
              value={state.studentQuestion}
              onChange={(e) => onUpdateField('studentQuestion', e.target.value)}
              placeholder="Contoh: Bagaimana pengaruh besar gaya dorong mesin dan massa mobil terhadap percepatan mobil di Sirkuit F1 dan Paris Dakar?"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          <div>
            <label htmlFor="initialHypothesis" className="block text-sm font-semibold text-slate-900 mb-1.5">
              2. Dugaan Awal (Hipotesis) <span className="text-red-600">*</span>
            </label>
            <textarea
              id="initialHypothesis"
              rows={3}
              value={state.initialHypothesis}
              onChange={(e) => onUpdateField('initialHypothesis', e.target.value)}
              placeholder="Contoh: Menurut saya, semakin besar gaya mesin dan semakin kecil massa mobil, maka percepatannya semakin besar. Di pasir Paris Dakar gesekan lebih besar sehingga percepatannya lebih kecil."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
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
            Simpan Hipotesis &amp; Lanjut Misi 2
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
