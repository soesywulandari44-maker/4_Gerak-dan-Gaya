import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Lightbulb, HelpCircle, Trophy } from 'lucide-react';
import { LEARNING_CONFIG } from '../../config/learningConfig';
import { StudentState } from '../../types/learning';
import { MascotCallout } from '../MascotCallout';
import { soundFx } from '../../utils/soundFx';

interface Stage7EvaluationProps {
  state: StudentState;
  onSelectAnswer: (qId: string, idx: number) => void;
  onSubmitAnswer: (qId: string, isCorrect: boolean) => void;
  onRequestHint: (qId: string) => void;
  onComplete: () => void;
}

export const Stage7Evaluation: React.FC<Stage7EvaluationProps> = ({
  state,
  onSelectAnswer,
  onSubmitAnswer,
  onRequestHint,
  onComplete,
}) => {
  const [errorMsg, setErrorMsg] = useState('');

  const questions = LEARNING_CONFIG.evaluationQuestions;
  const allSubmitted = questions.every((q) => state.evalSubmitted[q.id]);
  const correctCount = questions.filter((q) => state.evalAnswers[q.id] === q.correctIndex).length;
  const score = Math.round((correctCount / questions.length) * 100);

  const handleFinish = () => {
    if (!allSubmitted) {
      setErrorMsg('Pastikan kelima soal evaluasi telah diperiksa jawabannya sebelum membuka Garis Finis & Unduh PDF.');
      return;
    }
    setErrorMsg('');
    onComplete();
  };

  return (
    <div className="space-y-6">
      <MascotCallout
        message="Ini dia putaran terakhir! Jawab 5 soal tantangan yang mencakup seluruh tujuan pembelajaran (TP 4.1 hingga 4.6). Kamu tetap bisa membuka Petunjuk 1 & 2 bila membutuhkan bantuan."
      />

      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-600" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-900">Misi 7: Evaluasi Akhir Kompetensi</h2>
          </div>
          <div className="text-xs font-bold font-mono-tabular text-slate-700">
            Skor Sementara: {score} / 100 ({correctCount}/{questions.length} benar)
          </div>
        </div>

        <div className="space-y-5">
          {questions.map((q, index) => {
            const chosen = state.evalAnswers[q.id];
            const isSubmitted = Boolean(state.evalSubmitted[q.id]);
            const isCorrect = chosen === q.correctIndex;
            const hintLevel = state.evalHintLevel[q.id] || 0;

            return (
              <div key={q.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-800">
                    Soal {index + 1} · {q.tpCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onRequestHint(q.id);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline"
                  >
                    <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                    {hintLevel === 0 ? 'Petunjuk 1' : hintLevel === 1 ? 'Petunjuk 2' : 'Semua Petunjuk Terbuka'}
                  </button>
                </div>

                <p className="text-sm font-semibold text-slate-900 leading-relaxed">{q.prompt}</p>

                {hintLevel >= 1 && (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
                    <div><strong>Petunjuk 1:</strong> {q.hint1}</div>
                    {hintLevel >= 2 && <div><strong>Petunjuk 2:</strong> {q.hint2}</div>}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const showRight = isSubmitted && optIdx === q.correctIndex;
                    const showWrong = isSubmitted && selected && optIdx !== q.correctIndex;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => onSelectAnswer(q.id, optIdx)}
                        className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-sm transition-colors ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-bold'
                            : showWrong
                            ? 'bg-red-50 border-red-500 text-red-950 font-semibold'
                            : selected
                            ? 'bg-sky-50 border-sky-600 text-sky-950 font-semibold'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}. {opt}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {!isSubmitted && (
                    <button
                      type="button"
                      disabled={chosen === null || chosen === undefined}
                      onClick={() => {
                        const correct = chosen === q.correctIndex;
                        onSubmitAnswer(q.id, correct);
                        if (correct) soundFx.playSuccess();
                        else soundFx.playTryAgain();
                      }}
                      className="btn-tactile min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 disabled:bg-slate-300 text-white text-xs font-bold"
                    >
                      Kunci &amp; Periksa Jawaban
                    </button>
                  )}

                  {isSubmitted && (
                    <div
                      className={`flex items-start gap-2 text-xs p-3 rounded-xl border flex-1 ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <HelpCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <strong>{isCorrect ? 'Benar!' : 'Belum tepat.'}</strong> {q.explanation}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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
            onClick={handleFinish}
            className="btn-tactile min-h-[46px] px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm inline-flex items-center gap-2 shadow-[0_4px_0_#991b1b]"
          >
            Lihat Rekap, Lencana &amp; Unduh PDF
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
