import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Lightbulb, HelpCircle, Scale, Gauge, Zap } from 'lucide-react';
import { LEARNING_CONFIG } from '../../config/learningConfig';
import { StudentState } from '../../types/learning';
import { MascotCallout } from '../MascotCallout';
import { soundFx } from '../../utils/soundFx';

interface Stage2ConceptsProps {
  state: StudentState;
  onUpdateMatching: (pairId: string, rightId: string) => void;
  onCheckMatching: () => void;
  onSelectMiniQuiz: (qId: string, optionIdx: number) => void;
  onSubmitMiniQuiz: (qId: string, isCorrect: boolean) => void;
  onRequestHint: (qId: string) => void;
  onComplete: () => void;
}

type ConceptTab = 'gaya' | 'massa_berat' | 'gerak_kelajuan' | 'newton';

export const Stage2Concepts: React.FC<Stage2ConceptsProps> = ({
  state,
  onUpdateMatching,
  onCheckMatching,
  onSelectMiniQuiz,
  onSubmitMiniQuiz,
  onRequestHint,
  onComplete,
}) => {
  const [activeTab, setActiveTab] = useState<ConceptTab>('gaya');
  const [errorMsg, setErrorMsg] = useState('');

  // Interactive Mini-Sim 1: Resultan Gaya Segaris (TP 4.1 & 4.2)
  const [fLeft, setFLeft] = useState(400);
  const [fRight, setFRight] = useState(900);
  const netForce = fRight - fLeft;

  // Interactive Mini-Sim 2: Massa vs Berat Bumi vs Bulan (TP 4.3)
  const [demoMass, setDemoMass] = useState(60);
  const [planet, setPlanet] = useState<'bumi' | 'bulan'>('bumi');
  const demoGravity = planet === 'bumi' ? 9.8 : 1.6;
  const demoWeight = demoMass * demoGravity;

  // Interactive Mini-Sim 3: Jarak vs Perpindahan (TP 4.4 & 4.5)
  const [lapProgress, setLapProgress] = useState(50); // 0 to 100% of half-circuit or full circuit

  const matchingPairs = LEARNING_CONFIG.matchingExercise.pairs;
  const allMatched = matchingPairs.every((p) => Boolean(state.matchingAnswers[p.id]));
  const matchingCorrectCount = matchingPairs.filter(
    (p) => state.matchingAnswers[p.id] === p.correctRightId
  ).length;

  const allMiniSubmitted = LEARNING_CONFIG.miniQuizzes.every((q) => state.miniQuizSubmitted[q.id]);

  const handleFinishMission2 = () => {
    if (!state.matchingChecked || matchingCorrectCount < matchingPairs.length) {
      setErrorMsg('Pastikan seluruh pasangan pada Latihan Menjodohkan Konsep sudah benar sebelum lanjut ke Lab Maya.');
      return;
    }
    if (!allMiniSubmitted) {
      setErrorMsg('Periksa dan selesaikan kedua Mini-Kuis Konsep terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    onComplete();
  };

  return (
    <div className="space-y-6">
      <MascotCallout
        message="Sebelum mengemudikan simulasi Lab Maya, pelajari 4 kartu konsep utama berikut dan uji pemahamanmu pada tantangan menjodohkan serta mini-kuis!"
        tip="Coba geser slider di dalam tab konsep untuk melihat langsung perbedaan resultan gaya serta massa vs berat."
      />

      {/* Interactive Concept Explorer */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900">Misi 2: Eksplorasi Konsep Fisika (TP 4.1 – 4.6)</h2>
          <span className="text-xs font-medium text-slate-600">Pilih 4 tab materi interaktif di bawah</span>
        </div>

        {/* Segmented Tab Controls */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-xl">
          {[
            { id: 'gaya' as const, label: '1. Gaya & Resultan' },
            { id: 'massa_berat' as const, label: '2. Massa vs Berat' },
            { id: 'gerak_kelajuan' as const, label: '3. Gerak & Kelajuan' },
            { id: 'newton' as const, label: '4. Hukum Newton I–III' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundFx.playClick();
                setActiveTab(tab.id);
              }}
              className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap truncate ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: GAYA & RESULTAN GAYA */}
        {activeTab === 'gaya' && (
          <div className="grid lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 space-y-3 text-sm text-slate-700 leading-relaxed">
              <div className="text-xs font-bold text-emerald-800">TP 4.1 &amp; TP 4.2 · Pengertian &amp; Resultan Gaya</div>
              <h3 className="text-lg font-bold text-slate-900">Gaya Mengubah Kecepatan, Arah, dan Bentuk</h3>
              <p>
                <strong>Gaya (F)</strong> adalah tarikan atau dorongan yang bekerja pada suatu benda, diukur menggunakan
                <strong> dinamometer / neraca pegas</strong> dalam satuan <strong>Newton (N)</strong>.
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Gaya searah:</strong> <span className="font-mono-tabular">ΣF = F₁ + F₂</span></li>
                <li><strong>Gaya berlawanan arah:</strong> <span className="font-mono-tabular">ΣF = F_kanan − F_kiri</span></li>
                <li><strong>Gaya seimbang (ΣF = 0 N):</strong> benda diam tetap diam, atau bergerak lurus beraturan.</li>
              </ul>
            </div>

            <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">Simulasi Mini Resultan Gaya Segaris</span>
                <span className="font-mono-tabular text-xs font-bold text-red-700">
                  ΣF = {Math.abs(netForce)} N {netForce > 0 ? '(Ke Kanan)' : netForce < 0 ? '(Ke Kiri)' : '(Seimbang)'}
                </span>
              </div>

              {/* Visual Force Tug Box */}
              <div className="relative h-24 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden px-4">
                <div className="flex items-center gap-3 transition-transform duration-300" style={{ transform: `translateX(${Math.max(-45, Math.min(45, netForce / 20))}px)` }}>
                  <div className="text-right text-xs font-mono-tabular font-bold text-amber-700">
                    ← {fLeft} N
                  </div>
                  <div className="px-4 py-2 rounded-lg bg-red-600 text-white font-bold text-xs shadow-sm">
                    Mobil Pit F1
                  </div>
                  <div className="text-left text-xs font-mono-tabular font-bold text-emerald-700">
                    {fRight} N →
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="fLeftSlider" className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Gaya ke Kiri (Hambat)</span>
                    <span className="font-mono-tabular text-amber-800">{fLeft} N</span>
                  </label>
                  <input
                    id="fLeftSlider"
                    type="range"
                    min={0}
                    max={1200}
                    step={100}
                    value={fLeft}
                    onChange={(e) => setFLeft(Number(e.target.value))}
                    className="race-slider w-full"
                  />
                </div>
                <div>
                  <label htmlFor="fRightSlider" className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Gaya ke Kanan (Dorong)</span>
                    <span className="font-mono-tabular text-emerald-800">{fRight} N</span>
                  </label>
                  <input
                    id="fRightSlider"
                    type="range"
                    min={0}
                    max={1200}
                    step={100}
                    value={fRight}
                    onChange={(e) => setFRight(Number(e.target.value))}
                    className="race-slider w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MASSA VS BERAT */}
        {activeTab === 'massa_berat' && (
          <div className="grid lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 space-y-3 text-sm text-slate-700 leading-relaxed">
              <div className="text-xs font-bold text-emerald-800">TP 4.3 · Meluruskan Miskonsepsi Massa vs Berat</div>
              <h3 className="text-lg font-bold text-slate-900">Massa Tetap di Mana Saja, Berat Bergantung Gravitasi</h3>
              <p>
                Dalam keseharian kita sering menyebut &ldquo;berat badan 50 kg&rdquo;, padahal dalam Fisika:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Massa (m):</strong> ukuran banyaknya materi benda. Satuan <strong>kilogram (kg)</strong>, diukur dengan <strong>Neraca Lengan / Ohaus</strong>. Nilainya selalu tetap di Bumi maupun di Bulan!
                </li>
                <li>
                  <strong>Berat (w):</strong> gaya tarik gravitasi pada benda (<span className="font-mono-tabular font-semibold">w = m · g</span>). Satuan <strong>Newton (N)</strong>, diukur dengan <strong>Neraca Pegas / Dinamometer</strong>.
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  Uji Timbangan Bumi vs Bulan
                </span>
                <div className="flex gap-1 p-1 bg-slate-200/70 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setPlanet('bumi')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md ${planet === 'bumi' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                  >
                    Bumi (g = 9,8 m/s²)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlanet('bulan')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md ${planet === 'bulan' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                  >
                    Bulan (g = 1,6 m/s²)
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="demoMassSlider" className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Atur Massa Benda / Pembalap (m)</span>
                  <span className="font-mono-tabular font-bold text-slate-900">{demoMass} kg</span>
                </label>
                <input
                  id="demoMassSlider"
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={demoMass}
                  onChange={(e) => setDemoMass(Number(e.target.value))}
                  className="race-slider w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                  <div className="text-xs text-slate-500">Neraca Ohaus (Massa)</div>
                  <div className="text-xl font-extrabold font-mono-tabular text-emerald-700 mt-1">{demoMass} kg</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Tetap sama di Bumi &amp; Bulan</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                  <div className="text-xs text-slate-500">Neraca Pegas (Berat w = m·g)</div>
                  <div className="text-xl font-extrabold font-mono-tabular text-red-600 mt-1">{demoWeight.toFixed(1)} N</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Berubah sesuai gravitasi lokasi</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GERAK, MACAM GERAK, KELAJUAN VS KECEPATAN */}
        {activeTab === 'gerak_kelajuan' && (
          <div className="grid lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 space-y-3 text-sm text-slate-700 leading-relaxed">
              <div className="text-xs font-bold text-emerald-800">TP 4.4 &amp; TP 4.5 · Pengertian Gerak, Kelajuan &amp; Kecepatan</div>
              <h3 className="text-lg font-bold text-slate-900">Benda Dikatakan Bergerak Terhadap Titik Acuan</h3>
              <p>
                <strong>Gerak</strong> adalah perubahan posisi suatu benda terhadap <strong>titik acuan</strong> tertentu (sifatnya relatif; ada juga gerak semu seperti pohon tampak berlari saat kita di dalam mobil).
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>GLB (Gerak Lurus Beraturan):</strong> lintasan lurus, kecepatan konstan (<span className="font-mono-tabular">a = 0</span>).</li>
                <li><strong>GLBB (Gerak Lurus Berubah Beraturan):</strong> lintasan lurus, kecepatan berubah teratur karena percepatan konstan (<span className="font-mono-tabular">a ≠ 0</span>).</li>
                <li><strong>Kelajuan (<span className="font-mono-tabular">v = s / t</span>):</strong> besaran skalar dari <em>panjang lintasan (jarak)</em>.</li>
                <li><strong>Kecepatan (<span className="font-mono-tabular">v⃗ = Δx / t</span>):</strong> besaran vektor dari <em>perpindahan</em> (posisi akhir − posisi awal) dan arahnya.</li>
              </ul>
            </div>

            <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Gauge className="w-4 h-4 text-sky-700" aria-hidden="true" />
                  Simulasi Jarak vs Perpindahan di Sirkuit
                </span>
                <span className="font-mono-tabular text-xs font-bold text-sky-800">{lapProgress}% Putaran</span>
              </div>

              <svg viewBox="0 0 320 150" className="w-full rounded-xl bg-white border border-slate-200" aria-label="Diagram lintasan melingkar jarak vs perpindahan">
                <ellipse cx="160" cy="75" rx="115" ry="48" fill="none" stroke="#cbd5e1" strokeWidth="14" />
                <ellipse cx="160" cy="75" rx="115" ry="48" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="6 4" />
                {/* Start marker at left (45, 75) */}
                <circle cx="45" cy="75" r="6" fill="#059669" />
                <text x="16" y="79" fontSize="10" fontWeight="bold" fill="#065f46">Start</text>
                {(() => {
                  const angle = Math.PI - (lapProgress / 100) * Math.PI * 2;
                  const cx = 160 + 115 * Math.cos(angle);
                  const cy = 75 - 48 * Math.sin(angle);
                  return (
                    <>
                      <line x1="45" y1="75" x2={cx} y2={cy} stroke="#dc2626" strokeWidth="2.5" strokeDasharray="4 3" />
                      <circle cx={cx} cy={cy} r="7" fill="#dc2626" />
                    </>
                  );
                })()}
              </svg>

              <div>
                <label htmlFor="lapProgressSlider" className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Gerakkan Mobil Mengitari Sirkuit (Keliling = 4.000 m)</span>
                  <span className="font-mono-tabular">t = {(lapProgress * 0.8).toFixed(0)} s</span>
                </label>
                <input
                  id="lapProgressSlider"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={lapProgress}
                  onChange={(e) => setLapProgress(Number(e.target.value))}
                  className="race-slider w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-slate-500">Jarak Tempuh (Skalar)</div>
                  <div className="font-mono-tabular font-bold text-slate-900 text-base">
                    {((lapProgress / 100) * 4000).toFixed(0)} m
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-slate-500">Perpindahan (Garis Merah)</div>
                  <div className="font-mono-tabular font-bold text-red-700 text-base">
                    {(() => {
                      const angle = (lapProgress / 100) * Math.PI * 2;
                      const dx = 636 * (1 - Math.cos(angle));
                      const dy = 636 * Math.sin(angle);
                      return Math.sqrt(dx * dx + dy * dy).toFixed(0);
                    })()} m
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                Perhatikan saat <strong>100% (1 putaran penuh)</strong>: jarak = 4.000 m (kelajuan = 50 m/s), tetapi perpindahan = 0 m sehingga <strong>kecepatan rata-rata = 0 m/s</strong>!
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: HUKUM NEWTON */}
        {activeTab === 'newton' && (
          <div className="space-y-4">
            <div className="text-xs font-bold text-emerald-800">TP 4.6 · Tiga Hukum Gerak Newton di Arena Balap &amp; Keseharian</div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-mono-tabular text-xs font-bold text-sky-800">Hukum I Newton (Inersia)</div>
                <h3 className="font-bold text-slate-900">ΣF = 0 (Kelembaman)</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Benda diam cenderung tetap diam, dan benda bergerak cenderung terus bergerak lurus beraturan jika resultan gaya = 0.
                </p>
                <p className="text-xs text-slate-600 pt-1">
                  <strong>Penerapan:</strong> Sabuk pengaman menahan tubuh pembalap saat mobil F1 direm mendadak.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-mono-tabular text-xs font-bold text-red-700">Hukum II Newton (Percepatan)</div>
                <h3 className="font-bold text-slate-900">a = ΣF / m</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Percepatan berbanding lurus dengan resultan gaya (<span className="font-mono-tabular">ΣF</span>) dan berbanding terbalik dengan massa (<span className="font-mono-tabular">m</span>).
                </p>
                <p className="text-xs text-slate-600 pt-1">
                  <strong>Penerapan:</strong> Bodi F1 dibuat super ringan agar percepatan maksimal di lintasan lurus.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-mono-tabular text-xs font-bold text-emerald-800">Hukum III Newton (Aksi–Reaksi)</div>
                <h3 className="font-bold text-slate-900">F_aksi = −F_reaksi</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Jika benda A mengerjakan gaya pada benda B, maka B mengerjakan gaya yang sama besar dan berlawanan arah pada A.
                </p>
                <p className="text-xs text-slate-600 pt-1">
                  <strong>Penerapan:</strong> Ban mendorong aspal ke belakang (aksi), aspal mendorong mobil maju ke depan (reaksi).
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Checkpoint 1: Menjodohkan Konsep */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-600" aria-hidden="true" />
              Aktivitas 2A: Jodohkan Konsep Fisika
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">Pasangkan pernyataan di kiri dengan konsep/alat ukur yang tepat di kanan.</p>
          </div>
          {state.matchingChecked && (
            <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
              matchingCorrectCount === matchingPairs.length ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
            }`}>
              Benar {matchingCorrectCount} dari {matchingPairs.length}
            </span>
          )}
        </div>

        <div className="space-y-3">
          {matchingPairs.map((pair) => {
            const selected = state.matchingAnswers[pair.id] || '';
            const isCorrect = selected === pair.correctRightId;
            return (
              <div
                key={pair.id}
                className="grid md:grid-cols-12 gap-3 items-center p-3.5 rounded-xl border border-slate-200 bg-slate-50/70"
              >
                <div className="md:col-span-6 text-sm font-semibold text-slate-800">{pair.left}</div>
                <div className="md:col-span-6">
                  <select
                    aria-label={`Pasangan untuk ${pair.left}`}
                    value={selected}
                    onChange={(e) => onUpdateMatching(pair.id, e.target.value)}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-sm bg-white ${
                      state.matchingChecked
                        ? isCorrect
                          ? 'border-emerald-500 text-emerald-900'
                          : 'border-red-400 text-red-900'
                        : 'border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="">-- Pilih Pasangan Konsep --</option>
                    {LEARNING_CONFIG.matchingExercise.options.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={!allMatched}
            onClick={() => {
              onCheckMatching();
              if (matchingPairs.every((p) => state.matchingAnswers[p.id] === p.correctRightId)) {
                soundFx.playSuccess();
              } else {
                soundFx.playTryAgain();
              }
            }}
            className="btn-tactile min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 disabled:bg-slate-300 text-white font-semibold text-sm"
          >
            Periksa Pasangan Konsep
          </button>
          {state.matchingChecked && matchingCorrectCount < matchingPairs.length && (
            <span className="text-xs font-medium text-red-700">
              Masih ada pasangan yang keliru. Ingat: Ohaus = Massa (kg), Pegas = Berat/Gaya (N).
            </span>
          )}
        </div>
      </section>

      {/* Checkpoint 2: Mini Kuis dengan Hint Bertingkat */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Aktivitas 2B: Mini-Kuis Pemahaman Konsep</h3>
          <p className="text-xs text-slate-600 mt-0.5">Jawab kedua soal berikut. Gunakan petunjuk bertingkat bila masih ragu!</p>
        </div>

        <div className="space-y-5">
          {LEARNING_CONFIG.miniQuizzes.map((q, idx) => {
            const chosen = state.miniQuizAnswers[q.id];
            const isSubmitted = Boolean(state.miniQuizSubmitted[q.id]);
            const isCorrect = chosen === q.correctIndex;
            const hintLevel = state.miniQuizHintLevel[q.id] || 0;

            return (
              <div key={q.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-800">{q.tpCode} · Soal {idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onRequestHint(q.id);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline"
                  >
                    <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                    {hintLevel === 0 ? 'Buka Petunjuk 1' : hintLevel === 1 ? 'Buka Petunjuk 2' : 'Petunjuk Terbuka'}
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
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => onSelectMiniQuiz(q.id, optIdx)}
                        className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-sm font-medium transition-colors ${
                          selected
                            ? 'bg-red-50 border-red-600 text-red-950 font-semibold'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}. {opt}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={chosen === null || chosen === undefined}
                    onClick={() => {
                      const correct = chosen === q.correctIndex;
                      onSubmitMiniQuiz(q.id, correct);
                      if (correct) soundFx.playSuccess();
                      else soundFx.playTryAgain();
                    }}
                    className="btn-tactile min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 disabled:bg-slate-300 text-white text-xs font-bold"
                  >
                    Cek Jawaban
                  </button>

                  {isSubmitted && (
                    <div className={`flex items-start gap-2 text-xs p-2.5 rounded-xl border flex-1 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-red-50 border-red-200 text-red-950'
                    }`}>
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <HelpCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <strong>{isCorrect ? 'Tepat sekali!' : 'Coba lagi atau perhatikan penjelasannya:'}</strong> {q.explanation}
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
            onClick={handleFinishMission2}
            className="btn-tactile min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2 shadow-[0_4px_0_#047857]"
          >
            Masuk Lab Maya (Misi 3)
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
