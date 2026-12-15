import React, { useEffect, useRef, useState } from 'react';
import {
  Volume2,
  VolumeX,
  Music,
  Pause,
  RotateCcw,
  Type,
  AlertTriangle,
} from 'lucide-react';
import { LEARNING_CONFIG } from './config/learningConfig';
import { MissionId, StudentState, TrialRecord } from './types/learning';
import { soundFx } from './utils/soundFx';
import { MissionStepper } from './components/MissionStepper';
import { TeacherGuideModal } from './components/TeacherGuideModal';
import { Stage0Intro } from './components/stages/Stage0Intro';
import { Stage1Problem } from './components/stages/Stage1Problem';
import { Stage2Concepts } from './components/stages/Stage2Concepts';
import { Stage3VirtualLab } from './components/stages/Stage3VirtualLab';
import { Stage4DataAnalysis } from './components/stages/Stage4DataAnalysis';
import { Stage5Engineering } from './components/stages/Stage5Engineering';
import { Stage6Conclusion } from './components/stages/Stage6Conclusion';
import { Stage7Evaluation } from './components/stages/Stage7Evaluation';
import { Stage8SummaryPdf } from './components/stages/Stage8SummaryPdf';

const STORAGE_KEY = 'jawara_f1_fisika_smp10_jember_v1';

function createInitialState(): StudentState {
  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return {
    studentName: '',
    studentClass: '',
    studentNumber: '',
    dateStr: today,
    studentQuestion: '',
    initialHypothesis: '',
    matchingAnswers: {},
    matchingChecked: false,
    miniQuizAnswers: {},
    miniQuizSubmitted: {},
    miniQuizHintLevel: {},
    trials: [],
    varIndependent: '',
    varDependent: '',
    varControl: '',
    labNotes: '',
    graphInterpretation: '',
    designBody: 'karbon',
    designTire: 'slick',
    designAero: 'sayap_rendah',
    designPlan: '',
    designReason: '',
    designPrediction: '',
    conclusionText: '',
    dailyLifeExample: '',
    reflectionFeeling: '',
    reflectionText: '',
    evalAnswers: {},
    evalSubmitted: {},
    evalHintLevel: {},
    unlockedMission: 0,
    completedMissions: [],
    points: 0,
  };
}

function loadSavedState(): StudentState {
  const fallback = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StudentState>;
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [state, setState] = useState<StudentState>(() => loadSavedState());
  const [currentMission, setCurrentMission] = useState<MissionId>(() => {
    const saved = loadSavedState();
    return saved.unlockedMission;
  });

  // UI & Accessibility Controls
  const [largeFont, setLargeFont] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [showTeacherGuide, setShowTeacherGuide] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Backsound Audio Controller
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.35);

  // Save state automatically to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan jika penyimpanan lokal penuh atau diblokir
    }
  }, [state]);

  useEffect(() => {
    soundFx.muted = sfxMuted;
  }, [sfxMuted]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = musicVolume;
    }
  }, [musicVolume]);

  const startBacksound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = musicVolume;
    audio
      .play()
      .then(() => {
        setIsMusicPlaying(true);
      })
      .catch(() => {
        setIsMusicPlaying(false);
      });
  };

  const toggleBacksound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      startBacksound();
    }
  };

  const updateField = <K extends keyof StudentState>(key: K, value: StudentState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const completeMission = (missionId: MissionId, bonusPoints = 50) => {
    soundFx.playSuccess();
    setState((prev) => {
      const alreadyDone = prev.completedMissions.includes(missionId);
      const nextCompleted = alreadyDone ? prev.completedMissions : [...prev.completedMissions, missionId];
      const nextMission = Math.min(8, missionId + 1) as MissionId;
      const nextUnlocked = Math.max(prev.unlockedMission, nextMission) as MissionId;
      return {
        ...prev,
        completedMissions: nextCompleted,
        unlockedMission: nextUnlocked,
        points: alreadyDone ? prev.points : prev.points + bonusPoints,
      };
    });
    const nextStage = Math.min(8, missionId + 1) as MissionId;
    setCurrentMission(nextStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMission = (id: MissionId) => {
    if (id <= state.unlockedMission) {
      soundFx.playClick();
      setCurrentMission(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetAll = () => {
    const fresh = createInitialState();
    setState(fresh);
    setCurrentMission(0);
    setShowResetConfirm(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#f4f8f6] text-slate-900 ${largeFont ? 'text-[17px]' : 'text-[15px]'}`}>
      {/* Backsound Audio Element */}
      <audio
        ref={audioRef}
        src={LEARNING_CONFIG.audio.src}
        loop
        preload="metadata"
        onEnded={() => setIsMusicPlaying(false)}
      />

      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => handleSelectMission(0)}
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left"
          >
            {LEARNING_CONFIG.appTitle}
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => handleSelectMission(0)}
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => {
                if (state.unlockedMission >= 2) handleSelectMission(2);
                else handleSelectMission(state.unlockedMission);
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Materi Konsep
            </button>
            <button
              type="button"
              onClick={() => {
                if (state.unlockedMission >= 3) handleSelectMission(3);
                else handleSelectMission(state.unlockedMission);
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Lab Maya
            </button>
            <button
              type="button"
              onClick={() => setShowTeacherGuide(true)}
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Panduan Guru
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={toggleBacksound}
              className={`btn-tactile min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${
                isMusicPlaying
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isMusicPlaying ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Music className="w-3.5 h-3.5" aria-hidden="true" />}
              <span>{isMusicPlaying ? 'Jeda Musik' : 'Putar Musik'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Workspace Utility Toolbar (below header, zero-pill clean metadata + real controls) */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-600 font-medium">
            <span className="font-bold text-slate-900">{LEARNING_CONFIG.schoolName}</span>
            <span aria-hidden="true">·</span>
            <span>{LEARNING_CONFIG.gradePhase}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular font-bold text-amber-700">Poin: {state.points}</span>
            {state.studentName && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-800 font-semibold">Pembalap: {state.studentName}</span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Volume slider when audio is active or available */}
            <label htmlFor="bgmVolume" className="hidden sm:inline-flex items-center gap-1.5 text-slate-600 font-medium mr-1">
              <span>Vol Musik</span>
              <input
                id="bgmVolume"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={musicVolume}
                onChange={(e) => setMusicVolume(Number(e.target.value))}
                className="w-20 accent-emerald-600"
              />
            </label>

            <button
              type="button"
              onClick={() => setSfxMuted((m) => !m)}
              className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold inline-flex items-center gap-1.5"
              title="Aktifkan atau bisukan efek suara"
            >
              {sfxMuted ? <VolumeX className="w-3.5 h-3.5 text-red-600" aria-hidden="true" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />}
              <span>{sfxMuted ? 'SFX Bisu' : 'SFX Aktif'}</span>
            </button>

            <button
              type="button"
              onClick={() => setLargeFont((f) => !f)}
              className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold inline-flex items-center gap-1.5"
            >
              <Type className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{largeFont ? 'Teks Normal' : 'Perbesar Teks'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowTeacherGuide(true)}
              className="md:hidden min-h-[36px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold"
            >
              Panduan Guru
            </button>

            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-red-200 bg-red-50/70 hover:bg-red-100 text-red-800 font-semibold inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mulai Ulang</span>
            </button>
          </div>
        </div>

        {/* Mission Stepper */}
        <MissionStepper
          currentMission={currentMission}
          unlockedMission={state.unlockedMission}
          completedMissions={state.completedMissions}
          onSelectMission={handleSelectMission}
        />

        {/* Active Stage */}
        {currentMission === 0 && (
          <Stage0Intro
            state={state}
            onUpdateField={updateField}
            onStartMission={() => completeMission(0, 40)}
            onPlayBacksound={startBacksound}
            isMusicPlaying={isMusicPlaying}
          />
        )}

        {currentMission === 1 && (
          <Stage1Problem
            state={state}
            onUpdateField={updateField}
            onComplete={() => completeMission(1, 50)}
          />
        )}

        {currentMission === 2 && (
          <Stage2Concepts
            state={state}
            onUpdateMatching={(pairId, rightId) =>
              setState((prev) => ({
                ...prev,
                matchingAnswers: { ...prev.matchingAnswers, [pairId]: rightId },
              }))
            }
            onCheckMatching={() =>
              setState((prev) => ({ ...prev, matchingChecked: true }))
            }
            onSelectMiniQuiz={(qId, optionIdx) =>
              setState((prev) => ({
                ...prev,
                miniQuizAnswers: { ...prev.miniQuizAnswers, [qId]: optionIdx },
              }))
            }
            onSubmitMiniQuiz={(qId, isCorrect) =>
              setState((prev) => ({
                ...prev,
                miniQuizSubmitted: { ...prev.miniQuizSubmitted, [qId]: true },
                points:
                  !prev.miniQuizSubmitted[qId] && isCorrect
                    ? prev.points + 25
                    : prev.points,
              }))
            }
            onRequestHint={(qId) =>
              setState((prev) => ({
                ...prev,
                miniQuizHintLevel: {
                  ...prev.miniQuizHintLevel,
                  [qId]: Math.min(2, (prev.miniQuizHintLevel[qId] || 0) + 1),
                },
              }))
            }
            onComplete={() => completeMission(2, 60)}
          />
        )}

        {currentMission === 3 && (
          <Stage3VirtualLab
            state={state}
            onAddTrial={(trial: TrialRecord) =>
              setState((prev) => ({
                ...prev,
                trials: [...prev.trials, trial],
                points: prev.points + 15,
              }))
            }
            onRemoveTrial={(id: string) =>
              setState((prev) => ({
                ...prev,
                trials: prev.trials
                  .filter((t) => t.id !== id)
                  .map((t, idx) => ({ ...t, trialNumber: idx + 1 })),
              }))
            }
            onUpdateField={updateField}
            onComplete={() => completeMission(3, 70)}
          />
        )}

        {currentMission === 4 && (
          <Stage4DataAnalysis
            state={state}
            onUpdateField={updateField}
            onComplete={() => completeMission(4, 60)}
          />
        )}

        {currentMission === 5 && (
          <Stage5Engineering
            state={state}
            onUpdateField={updateField}
            onComplete={() => completeMission(5, 60)}
          />
        )}

        {currentMission === 6 && (
          <Stage6Conclusion
            state={state}
            onUpdateField={updateField}
            onComplete={() => completeMission(6, 50)}
          />
        )}

        {currentMission === 7 && (
          <Stage7Evaluation
            state={state}
            onSelectAnswer={(qId, idx) =>
              setState((prev) => ({
                ...prev,
                evalAnswers: { ...prev.evalAnswers, [qId]: idx },
              }))
            }
            onSubmitAnswer={(qId, isCorrect) =>
              setState((prev) => ({
                ...prev,
                evalSubmitted: { ...prev.evalSubmitted, [qId]: true },
                points:
                  !prev.evalSubmitted[qId] && isCorrect
                    ? prev.points + 30
                    : prev.points,
              }))
            }
            onRequestHint={(qId) =>
              setState((prev) => ({
                ...prev,
                evalHintLevel: {
                  ...prev.evalHintLevel,
                  [qId]: Math.min(2, (prev.evalHintLevel[qId] || 0) + 1),
                },
              }))
            }
            onComplete={() => completeMission(7, 80)}
          />
        )}

        {currentMission === 8 && <Stage8SummaryPdf state={state} />}
      </main>

      {/* Clean quiet footer */}
      <footer className="mt-8 border-t border-slate-200 bg-white py-4 px-4 text-center text-xs text-slate-500">
        {LEARNING_CONFIG.schoolName} · {LEARNING_CONFIG.subject} · Pendamping Sains: {LEARNING_CONFIG.mascot.name}
      </footer>

      {/* Teacher Guide & Langkah 0 Modal */}
      <TeacherGuideModal
        isOpen={showTeacherGuide}
        onClose={() => setShowTeacherGuide(false)}
      />

      {/* Safe In-App Reset Confirmation Modal (No window.confirm) */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 id="reset-dialog-title" className="text-base font-bold text-slate-900">
                  Mulai Ulang Semua Misi?
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Seluruh jawaban, data tabel simulasi, dan poin yang tersimpan akan dihapus dan kembali ke Tahap 0.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleResetAll}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700"
              >
                Ya, Mulai Ulang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
