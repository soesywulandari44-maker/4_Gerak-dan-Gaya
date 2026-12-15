import React, { useEffect, useState } from 'react';
import { Award, Download, CheckCircle2, BookOpen, Star } from 'lucide-react';
import { LEARNING_CONFIG } from '../../config/learningConfig';
import { StudentState } from '../../types/learning';
import { exportLkpdToPdf, getLevelInfo } from '../../utils/pdfExport';
import { MascotCallout } from '../MascotCallout';
import { soundFx } from '../../utils/soundFx';

interface Stage8SummaryPdfProps {
  state: StudentState;
}

export const Stage8SummaryPdf: React.FC<Stage8SummaryPdfProps> = ({ state }) => {
  const [pdfNotice, setPdfNotice] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  const evalQuestions = LEARNING_CONFIG.evaluationQuestions;
  const evalCorrect = evalQuestions.filter((q) => state.evalAnswers[q.id] === q.correctIndex).length;
  const evalScore = Math.round((evalCorrect / evalQuestions.length) * 100);
  const levelInfo = getLevelInfo(state.points, evalCorrect);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDownloadPdf = () => {
    soundFx.playSuccess();
    exportLkpdToPdf(state);
    setPdfNotice('LKPD PDF berhasil dibuat dan diunduh!');
  };

  return (
    <div className="space-y-6 relative">
      {showConfetti && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-16 z-40 flex justify-center gap-3 opacity-90"
        >
          {['#dc2626', '#059669', '#facc15', '#0284c7', '#ea580c', '#16a34a'].map((c, idx) => (
            <span
              key={idx}
              className="w-3 h-3 rounded-sm animate-bounce"
              style={{ backgroundColor: c, animationDelay: `${idx * 90}ms` }}
            />
          ))}
        </div>
      )}

      <MascotCallout
        message={`Selamat ${state.studentName || 'Pembalap'}! Kamu telah menuntaskan seluruh rangkaian Misi Gerak dan Gaya. Unduh dokumen LKPD PDF-mu untuk dikumpulkan kepada guru.`}
      />

      {/* Podium Rekap & Tombol PDF */}
      <section className="surface-card rounded-2xl p-6 space-y-6 bg-gradient-to-br from-white via-emerald-50/40 to-amber-50/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-emerald-800">{LEARNING_CONFIG.schoolName} · Finis Garis Akhir</div>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              {levelInfo.title}
            </h2>
            <p className="text-sm text-slate-600">
              {state.studentName} · Kelas {state.studentClass} · Absen {state.studentNumber} · {levelInfo.rank}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="btn-tactile min-h-[50px] px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm inline-flex items-center gap-2 shadow-[0_4px_0_#991b1b]"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            Unduh LKPD PDF Lengkap
          </button>
        </div>

        {pdfNotice && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{pdfNotice}</span>
          </div>
        )}

        {/* Metrics Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-white border border-slate-200">
            <div className="text-xs text-slate-500">Skor Evaluasi</div>
            <div className="text-2xl font-extrabold font-mono-tabular text-red-600 mt-1">{evalScore} / 100</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200">
            <div className="text-xs text-slate-500">Total Poin Misi</div>
            <div className="text-2xl font-extrabold font-mono-tabular text-amber-600 mt-1">{state.points}</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200">
            <div className="text-xs text-slate-500">Percobaan Lab Maya</div>
            <div className="text-2xl font-extrabold font-mono-tabular text-emerald-700 mt-1">{state.trials.length} Data</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200">
            <div className="text-xs text-slate-500">Misi Tuntas</div>
            <div className="text-2xl font-extrabold font-mono-tabular text-slate-900 mt-1">
              {state.completedMissions.length} / {LEARNING_CONFIG.missions.length}
            </div>
          </div>
        </div>

        {/* Lencana yang Diraih */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-600" aria-hidden="true" />
            Koleksi Lencana Pencapaian
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {LEARNING_CONFIG.missions.map((m) => {
              const earned = state.completedMissions.includes(m.id) || m.id === 8;
              return (
                <div
                  key={m.id}
                  className={`p-3 rounded-xl border text-xs flex items-center gap-2.5 ${
                    earned
                      ? 'bg-amber-50 border-amber-300 text-amber-950'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <Star className={`w-4 h-4 shrink-0 ${earned ? 'text-amber-500 fill-amber-400' : 'text-slate-300'}`} aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-bold truncate">{m.badge}</div>
                    <div className="text-[10px] opacity-80 truncate">{m.shortTitle}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ringkasan Jawaban Siswa */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Ringkasan Jawaban Tersimpan</h3>
        <div className="grid md:grid-cols-2 gap-4 text-xs text-slate-700">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">Misi 1 · Pertanyaan &amp; Hipotesis</div>
            <p><strong>Pertanyaan:</strong> {state.studentQuestion || '-'}</p>
            <p><strong>Hipotesis:</strong> {state.initialHypothesis || '-'}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">Misi 3 &amp; 4 · Variabel &amp; Analisis Grafik</div>
            <p><strong>Variabel Bebas:</strong> {state.varIndependent || '-'}</p>
            <p><strong>Interpretasi Grafik:</strong> {state.graphInterpretation || '-'}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">Misi 5 · Rekayasa Mobil</div>
            <p><strong>Rancangan:</strong> {state.designPlan || '-'}</p>
            <p><strong>Alasan Ilmiah:</strong> {state.designReason || '-'}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">Misi 6 · Simpulan &amp; Refleksi</div>
            <p><strong>Kesimpulan:</strong> {state.conclusionText || '-'}</p>
            <p><strong>Contoh Sehari-hari:</strong> {state.dailyLifeExample || '-'}</p>
          </div>
        </div>
      </section>

      {/* Fakta Sains / Sumber Rujukan */}
      <section className="surface-card rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          Fakta Sains &amp; Sumber Rujukan
        </h3>
        <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700">
          {LEARNING_CONFIG.references.map((ref, idx) => (
            <li key={idx}>{ref}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};
