import React, { useState } from 'react';
import { Play, CheckCircle2, AlertCircle, BookOpen, Volume2, Award } from 'lucide-react';
import { LEARNING_CONFIG } from '../../config/learningConfig';
import { StudentState } from '../../types/learning';

interface Stage0IntroProps {
  state: StudentState;
  onUpdateField: <K extends keyof StudentState>(key: K, value: StudentState[K]) => void;
  onStartMission: () => void;
  onPlayBacksound: () => void;
  isMusicPlaying: boolean;
}

export const Stage0Intro: React.FC<Stage0IntroProps> = ({
  state,
  onUpdateField,
  onStartMission,
  onPlayBacksound,
  isMusicPlaying,
}) => {
  const [errorMsg, setErrorMsg] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);
  const [avatarImgError, setAvatarImgError] = useState(false);
  const [showOriginalPhoto, setShowOriginalPhoto] = useState(false);

  const handleContinue = () => {
    if (!state.studentName.trim() || !state.studentClass.trim() || !state.studentNumber.trim()) {
      setErrorMsg('Lengkapi Nama Lengkap, Kelas, dan Nomor Absen terlebih dahulu untuk menerbitkan Lisensi Pembalap.');
      return;
    }
    setErrorMsg('');
    if (!isMusicPlaying) {
      onPlayBacksound();
    }
    onStartMission();
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner Split — 2-column balanced layout */}
      <section className="surface-card rounded-3xl overflow-hidden bg-white">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <div className="text-xs font-semibold text-emerald-800 tracking-wide">
                {LEARNING_CONFIG.schoolName} · {LEARNING_CONFIG.subject} · {LEARNING_CONFIG.gradePhase}
              </div>
              <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
                Simulasi GLBB Balap Mobil Formula 1 &amp; Reli Paris Dakar
              </h1>
              <p className="mt-3 text-slate-700 leading-relaxed text-[15px] max-w-2xl">
                Selamat datang di Pit Stop Sains! Bersama <strong>{LEARNING_CONFIG.mascot.name}</strong> ({LEARNING_CONFIG.mascot.role}),
                kamu akan menyelidiki rahasia kecepatan mobil Formula 1 dan ketangguhan mobil reli gurun pasir menggunakan Lab Maya Fisika.
              </p>
            </div>

            {/* Mascot Card */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-emerald-50/60 to-white border border-slate-200/80">
              <div className="shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 border-amber-400 shadow-sm bg-amber-100 flex items-center justify-center">
                {!avatarImgError ? (
                  <img
                    src={showOriginalPhoto ? LEARNING_CONFIG.mascot.originalPhotoSrc : LEARNING_CONFIG.mascot.avatarSrc}
                    alt={`Ikon Jawara Formula 1 ${LEARNING_CONFIG.mascot.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Award className="w-9 h-9 text-amber-700" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-amber-800">Ikon Jawara Formula 1</div>
                <div className="text-lg font-extrabold text-slate-900">{LEARNING_CONFIG.mascot.name}</div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  &ldquo;Ayo taklukkan 7 misi fisika gerak dan gaya! Gunakan slider Lab Maya untuk menguji Hukum Newton secara langsung.&rdquo;
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowOriginalPhoto((v) => !v)}
                    className="text-xs font-semibold text-emerald-800 hover:underline focus-visible:outline-2 focus-visible:outline-emerald-600"
                  >
                    {showOriginalPhoto ? 'Tampilkan Ikon 3D Jawara F1' : 'Lihat Foto Lab Asli'}
                  </button>
                  <span className="text-slate-300" aria-hidden="true">|</span>
                  <button
                    type="button"
                    onClick={onPlayBacksound}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {isMusicPlaying ? 'Backsound Aktif' : 'Putar Lagu Semangat F1'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-emerald-900/10">
            {!heroImgError ? (
              <img
                src={LEARNING_CONFIG.mascot.circuitHeroSrc}
                alt="Ilustrasi Sirkuit Formula 1 bernuansa alam hijau menuju gurun Paris Dakar"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[240px] bg-gradient-to-br from-emerald-100 via-sky-100 to-amber-100 flex items-center justify-center p-6 text-center">
                <p className="text-sm font-semibold text-slate-700">Sirkuit Formula 1 &amp; Paris Dakar</p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5 text-white">
              <div className="text-xs font-medium text-amber-200">
                Durasi {LEARNING_CONFIG.duration} · {LEARNING_CONFIG.localContext}
              </div>
              <div className="text-sm font-bold mt-0.5">Topik {LEARNING_CONFIG.topicTitle}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Identitas Siswa + Tujuan Pembelajaran */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">1. Identitas Pembalap (Wajib Diisi)</h2>
            <p className="text-xs text-slate-600 mt-1">
              Data ini tersimpan otomatis di peramban dan dicetak pada halaman pertama LKPD PDF milikmu.
            </p>
          </div>

          <div className="space-y-3.5">
            <div>
              <label htmlFor="studentName" className="block text-sm font-semibold text-slate-800 mb-1">
                Nama Lengkap Siswa <span className="text-red-600">*</span>
              </label>
              <input
                id="studentName"
                type="text"
                value={state.studentName}
                onChange={(e) => onUpdateField('studentName', e.target.value)}
                placeholder="Contoh: Bintang Pratama"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="studentClass" className="block text-sm font-semibold text-slate-800 mb-1">
                  Kelas <span className="text-red-600">*</span>
                </label>
                <input
                  id="studentClass"
                  type="text"
                  value={state.studentClass}
                  onChange={(e) => onUpdateField('studentClass', e.target.value)}
                  placeholder="Contoh: 7A"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label htmlFor="studentNumber" className="block text-sm font-semibold text-slate-800 mb-1">
                  No. Absen <span className="text-red-600">*</span>
                </label>
                <input
                  id="studentNumber"
                  type="text"
                  value={state.studentNumber}
                  onChange={(e) => onUpdateField('studentNumber', e.target.value)}
                  placeholder="Contoh: 12"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-mono-tabular focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="dateStr" className="block text-sm font-semibold text-slate-800 mb-1">
                Tanggal Pengerjaan (Otomatis)
              </label>
              <input
                id="dateStr"
                type="text"
                readOnly
                value={state.dateStr}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 text-sm"
              />
            </div>
          </div>

          {errorMsg && (
            <div role="alert" className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-900">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleContinue}
            className="btn-tactile w-full min-h-[48px] px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_0_#991b1b]"
          >
            <Play className="w-5 h-5" aria-hidden="true" />
            Terbitkan Lisensi &amp; Masuk Misi 1
          </button>
        </section>

        {/* Tujuan Pembelajaran */}
        <section className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">Target Tujuan Pembelajaran</h2>
          </div>
          <p className="text-xs text-slate-600">
            Setelah menuntaskan seluruh misi dari Pit Stop sampai Garis Finis, kamu diharapkan mampu:
          </p>
          <ul className="space-y-2.5">
            {LEARNING_CONFIG.learningObjectives.map((tp) => (
              <li
                key={tp.code}
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-sm text-slate-800"
              >
                <span className="shrink-0 font-mono-tabular text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md mt-0.5">
                  {tp.code}
                </span>
                <span className="leading-snug">{tp.text}</span>
              </li>
            ))}
          </ul>
          <div className="pt-1 flex items-center gap-2 text-xs text-slate-600">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>Semua jawaban tersimpan otomatis. Siap melaju?</span>
          </div>
        </section>
      </div>
    </div>
  );
};
