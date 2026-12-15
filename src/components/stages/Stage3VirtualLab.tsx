import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  PlusCircle,
  StepForward,
  Trash2,
  ArrowRight,
  AlertCircle,
  Info,
} from 'lucide-react';
import { LEARNING_CONFIG } from '../../config/learningConfig';
import { StudentState, TrackModeId, TrialRecord } from '../../types/learning';
import { MascotCallout } from '../MascotCallout';
import { soundFx } from '../../utils/soundFx';

interface Stage3VirtualLabProps {
  state: StudentState;
  onAddTrial: (trial: TrialRecord) => void;
  onRemoveTrial: (id: string) => void;
  onUpdateField: <K extends keyof StudentState>(key: K, value: StudentState[K]) => void;
  onComplete: () => void;
}

/**
 * MODEL ILMIAH LAB MAYA (GLBB & HUKUM II NEWTON 1D HORIZONTAL):
 * 1. Gaya resultan horizontal: SigmaF = F_mesin - f_gesek
 * 2. Jika F_mesin > f_gesek: a = (F_mesin - f_gesek) / m (GLBB dipercepat)
 * 3. Jika F_mesin <= f_gesek dan v0 = 0: mobil belum mampu mengatasi hambatan -> a = 0, v = 0
 * 4. Jika F_mesin < f_gesek dan v0 > 0: mobil diperlambat (a < 0) hingga berhenti pada t_stop = -v0 / a
 * 5. Kinematika: v(t) = v0 + a*t, s(t) = v0*t + 0.5*a*t^2
 * 6. Berat benda: w = m * g, dengan g = 9.8 m/s^2
 */
function computeKinematicsAtTime(
  engineForceN: number,
  frictionN: number,
  massKg: number,
  v0: number,
  t: number
) {
  const rawNet = engineForceN - frictionN;
  const weightN = massKg * LEARNING_CONFIG.simulation.gravityMs2;

  if (rawNet <= 0 && v0 <= 0) {
    return {
      netForceN: 0,
      effectiveAccel: 0,
      velocityMs: 0,
      distanceM: 0,
      stopped: true,
      weightN,
    };
  }

  const rawAccel = rawNet / massKg;

  if (rawAccel < 0) {
    const tStop = -v0 / rawAccel;
    if (t >= tStop) {
      const sStop = v0 * tStop + 0.5 * rawAccel * tStop * tStop;
      return {
        netForceN: rawNet,
        effectiveAccel: 0,
        velocityMs: 0,
        distanceM: Math.max(0, sStop),
        stopped: true,
        weightN,
      };
    }
  }

  const v = Math.max(0, v0 + rawAccel * t);
  const s = Math.max(0, v0 * t + 0.5 * rawAccel * t * t);
  return {
    netForceN: rawNet,
    effectiveAccel: rawAccel,
    velocityMs: v,
    distanceM: s,
    stopped: false,
    weightN,
  };
}

export const Stage3VirtualLab: React.FC<Stage3VirtualLabProps> = ({
  state,
  onAddTrial,
  onRemoveTrial,
  onUpdateField,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const [trackMode, setTrackMode] = useState<TrackModeId>('f1_nyata');
  const [engineForceN, setEngineForceN] = useState(LEARNING_CONFIG.simulation.sliders.engineForceN.defaultValue);
  const [massKg, setMassKg] = useState(LEARNING_CONFIG.simulation.sliders.massKg.defaultValue);
  const [initialVelocityMs, setInitialVelocityMs] = useState(LEARNING_CONFIG.simulation.sliders.initialVelocityMs.defaultValue);

  const [simTime, setSimTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [recordFlash, setRecordFlash] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const activeTrack = LEARNING_CONFIG.simulation.trackModes.find((m) => m.id === trackMode) || LEARNING_CONFIG.simulation.trackModes[0];
  const physics = computeKinematicsAtTime(engineForceN, activeTrack.frictionN, massKg, initialVelocityMs, simTime);

  const resetSimulation = useCallback(() => {
    setIsRunning(false);
    setSimTime(0);
    lastFrameRef.current = null;
  }, []);

  // Animation loop
  useEffect(() => {
    if (!isRunning) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      setSimTime((prev) => {
        const next = prev + dt;
        if (next >= LEARNING_CONFIG.simulation.maxTimeS) {
          setIsRunning(false);
          return LEARNING_CONFIG.simulation.maxTimeS;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isRunning]);

  // Draw 3D-inspired playful nature + racing canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isDakar = trackMode === 'dakar_pasir';
    const pxPerMeter = 12;
    const cameraOffsetPx = physics.distanceM * pxPerMeter;

    // 1. Langit cerah
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.65);
    if (isDakar) {
      skyGrad.addColorStop(0, '#38bdf8');
      skyGrad.addColorStop(1, '#fef3c7');
    } else {
      skyGrad.addColorStop(0, '#0ea5e9');
      skyGrad.addColorStop(1, '#bae6fd');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Matahari
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(w - 72, 48, 22, 0, Math.PI * 2);
    ctx.fill();

    // Awan parallax lambat
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 240 - cameraOffsetPx * 0.08) % (w + 180) + (w + 180)) % (w + 180) - 90;
      const cy = 42 + (i % 2) * 24;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.arc(cx + 18, cy - 5, 22, 0, Math.PI * 2);
      ctx.arc(cx + 38, cy, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Bukit / Gumuk Pasir latar
    ctx.fillStyle = isDakar ? '#f59e0b' : '#34d399';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    for (let x = 0; x <= w; x += 40) {
      const worldX = x + cameraOffsetPx * 0.2;
      const hillY = h * 0.56 + Math.sin(worldX * 0.008) * 18 + Math.cos(worldX * 0.004) * 10;
      ctx.lineTo(x, hillY);
    }
    ctx.lineTo(w, h * 0.65);
    ctx.lineTo(0, h * 0.65);
    ctx.closePath();
    ctx.fill();

    // 3. Lapisan alam (pohon hijau F1 atau kaktus Dakar)
    const propSpacing = 160;
    const firstProp = Math.floor((cameraOffsetPx * 0.6) / propSpacing) * propSpacing;
    for (let wx = firstProp - propSpacing; wx < cameraOffsetPx * 0.6 + w + propSpacing; wx += propSpacing) {
      const sx = wx - cameraOffsetPx * 0.6;
      if (isDakar) {
        // Kaktus gurun
        ctx.fillStyle = '#15803d';
        ctx.fillRect(sx, h * 0.52, 8, 32);
        ctx.fillRect(sx - 7, h * 0.56, 7, 6);
        ctx.fillRect(sx + 8, h * 0.54, 7, 6);
      } else {
        // Pohon rindang sirkuit alam
        ctx.fillStyle = '#78350f';
        ctx.fillRect(sx + 10, h * 0.55, 7, 26);
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.arc(sx + 13, h * 0.52, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(sx + 8, h * 0.49, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Bahu jalan / Pembatas sirkuit
    const roadTop = h * 0.64;
    const roadHeight = h * 0.36;
    ctx.fillStyle = isDakar ? '#d97706' : '#15803d';
    ctx.fillRect(0, roadTop - 8, w, 12);

    if (!isDakar) {
      // Kerb merah-putih F1
      const kerbW = 28;
      const startKerb = Math.floor(cameraOffsetPx / kerbW) * kerbW;
      for (let kx = startKerb - kerbW; kx < cameraOffsetPx + w + kerbW; kx += kerbW) {
        const sx = kx - cameraOffsetPx;
        const idx = Math.round(kx / kerbW);
        ctx.fillStyle = idx % 2 === 0 ? '#dc2626' : '#ffffff';
        ctx.fillRect(sx, roadTop - 3, kerbW, 7);
      }
    }

    // 5. Lintasan Utama
    ctx.fillStyle = isDakar ? '#b45309' : '#334155';
    ctx.fillRect(0, roadTop + 4, w, roadHeight);

    // Marka jalan putus-putus & penanda jarak setiap 25 meter
    const markerEveryM = 25;
    const firstMeter = Math.floor(physics.distanceM / markerEveryM) * markerEveryM - 25;
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';

    for (let m = Math.max(0, firstMeter); m < physics.distanceM + 80; m += markerEveryM) {
      const sx = 140 + (m - physics.distanceM) * pxPerMeter;
      if (sx > -40 && sx < w + 40) {
        ctx.fillStyle = isDakar ? '#fde68a' : '#e2e8f0';
        ctx.fillRect(sx - 1, roadTop + 4, 2, 14);
        ctx.fillText(`${m} m`, sx, roadTop + roadHeight - 10);
      }
    }

    // Garis tengah aspal
    if (!isDakar) {
      const dashSpacing = 48;
      const firstDash = Math.floor(cameraOffsetPx / dashSpacing) * dashSpacing;
      ctx.fillStyle = '#f8fafc';
      for (let dx = firstDash - dashSpacing; dx < cameraOffsetPx + w + dashSpacing; dx += dashSpacing) {
        ctx.fillRect(dx - cameraOffsetPx, roadTop + roadHeight * 0.48, 24, 4);
      }
    }

    // 6. Mobil Balap (F1 atau Reli Paris Dakar)
    const carX = 140;
    const carY = roadTop + roadHeight * 0.42;

    // Bayangan 3D di bawah mobil
    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.beginPath();
    ctx.ellipse(carX, carY + 20, 56, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isDakar) {
      // Mobil Reli Dakar Tangguh (oranye-emas)
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.roundRect(carX - 48, carY - 18, 96, 26, 6);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(carX - 24, carY - 30, 48, 15, 4);
      ctx.fill();
      // Kaca depan
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(carX + 6, carY - 27, 14, 10);
    } else {
      // Mobil Formula 1 Merah-Emas
      // Sayap belakang
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(carX - 54, carY - 22, 10, 18);
      // Bodi utama aerodinamis
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(carX - 48, carY + 8);
      ctx.lineTo(carX - 44, carY - 10);
      ctx.lineTo(carX - 8, carY - 14);
      ctx.lineTo(carX + 48, carY + 2);
      ctx.lineTo(carX + 52, carY + 10);
      ctx.closePath();
      ctx.fill();
      // Sayap depan
      ctx.fillStyle = '#facc15';
      ctx.fillRect(carX + 40, carY + 4, 18, 6);
      // Kokpit & Helm Kuning Jawara
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(carX - 4, carY - 12, 8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(carX - 4, carY - 14, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Roda berputar
    const wheelAngle = (physics.distanceM / 0.35) % (Math.PI * 2);
    [carX - 30, carX + 30].forEach((wx) => {
      const wy = carY + 12;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(wx, wy, isDakar ? 13 : 11, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wx + Math.cos(wheelAngle) * 7, wy + Math.sin(wheelAngle) * 7);
      ctx.lineTo(wx - Math.cos(wheelAngle) * 7, wy - Math.sin(wheelAngle) * 7);
      ctx.stroke();
    });

    // 7. Vektor Panah Gaya (F_mesin ke kanan, f_gesek ke kiri)
    const drawArrow = (x1: number, y1: number, length: number, dir: 1 | -1, color: string, label: string) => {
      if (length < 8) return;
      const x2 = x1 + dir * length;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y1);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x2, y1);
      ctx.lineTo(x2 - dir * 9, y1 - 5);
      ctx.lineTo(x2 - dir * 9, y1 + 5);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = dir === 1 ? 'left' : 'right';
      ctx.fillText(label, x2 + dir * 6, y1 + 4);
    };

    const thrustLen = Math.min(115, (engineForceN / 10000) * 115);
    const frictionLen = Math.min(85, (activeTrack.frictionN / 2500) * 85);

    drawArrow(carX + 58, carY - 8, thrustLen, 1, '#059669', `F mesin = ${engineForceN.toLocaleString('id-ID')} N`);
    if (activeTrack.frictionN > 0) {
      drawArrow(carX - 58, carY + 6, frictionLen, -1, '#dc2626', `f gesek = ${activeTrack.frictionN.toLocaleString('id-ID')} N`);
    }
  }, [trackMode, engineForceN, activeTrack.frictionN, physics.distanceM]);

  const handleRecordTrial = () => {
    soundFx.playRecord();
    setRecordFlash(true);
    setTimeout(() => setRecordFlash(false), 500);

    const newTrial: TrialRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      trialNumber: state.trials.length + 1,
      trackLabel: activeTrack.shortLabel,
      trackMode,
      massKg,
      engineForceN,
      frictionForceN: activeTrack.frictionN,
      netForceN: physics.netForceN,
      initialVelocityMs: initialVelocityMs,
      accelerationMs2: physics.effectiveAccel,
      timeS: Number(simTime.toFixed(1)),
      finalVelocityMs: Number(physics.velocityMs.toFixed(2)),
      distanceM: Number(physics.distanceM.toFixed(2)),
      weightN: Number(physics.weightN.toFixed(1)),
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    onAddTrial(newTrial);
  };

  const handleCompleteMission3 = () => {
    if (state.trials.length < 3) {
      setErrorMsg('Rekam minimal 3 percobaan berbeda ke dalam tabel (misal: ubah gaya mesin, massa, atau jenis lintasan) sebelum lanjut ke Misi 4.');
      return;
    }
    if (
      state.varIndependent.trim().length < 4 ||
      state.varDependent.trim().length < 4 ||
      state.varControl.trim().length < 4
    ) {
      setErrorMsg('Lengkapi kolom Variabel Bebas, Variabel Terikat, dan Variabel Kontrol terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    onComplete();
  };

  return (
    <div className="space-y-6">
      <MascotCallout
        message="Selamat datang di Lab Maya GLBB! Atur slider Gaya Dorong Mesin, Massa Mobil, Kecepatan Awal, serta pilih lintasan F1 atau Paris Dakar, lalu tekan Mulai dan Rekam Data minimal 3 percobaan."
        tip="Coba bandingkan percobaan dengan massa 800 kg vs 1.600 kg pada gaya dorong yang sama, atau lintasan F1 Aspal vs Pasir Dakar!"
      />

      {/* Two-Zone Lab Sandbox */}
      <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">Misi 3: Lab Maya Simulasi GLBB Balap Mobil</h2>
          <span className="text-xs font-semibold text-slate-600">
            Data Simulasi · Model Hukum II Newton (<span className="font-mono-tabular">a = ΣF / m</span>)
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left / Top Zone: Visual Canvas + Telemetry Readout */}
          <div className="lg:col-span-7 space-y-3">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-sky-50">
              <canvas
                ref={canvasRef}
                width={760}
                height={300}
                className="w-full h-auto block"
                aria-label="Simulasi kanvas gerak lurus berubah beraturan mobil balap"
              />
            </div>

            {/* Telemetry Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-500">Waktu (t)</div>
                <div className="text-lg font-extrabold font-mono-tabular text-slate-900">{simTime.toFixed(1)} s</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-500">Percepatan (a)</div>
                <div className="text-lg font-extrabold font-mono-tabular text-emerald-700">{physics.effectiveAccel.toFixed(2)} m/s²</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-500">Kecepatan (v)</div>
                <div className="text-lg font-extrabold font-mono-tabular text-red-600">{physics.velocityMs.toFixed(1)} m/s</div>
                <div className="text-[10px] font-mono-tabular text-slate-500">{(physics.velocityMs * 3.6).toFixed(0)} km/jam</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-500">Jarak (s)</div>
                <div className="text-lg font-extrabold font-mono-tabular text-sky-700">{physics.distanceM.toFixed(1)} m</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
                <div className="text-[11px] font-semibold text-slate-500">Berat (w = m·g)</div>
                <div className="text-base font-extrabold font-mono-tabular text-slate-800">{physics.weightN.toFixed(0)} N</div>
              </div>
            </div>

            {/* Asumsi Simulasi (Mandatory Rule) */}
            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Info className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                <span>Asumsi &amp; Keterbatasan Simulasi:</span>
              </div>
              <ul className="list-disc pl-5 space-y-0.5 text-amber-900">
                {LEARNING_CONFIG.simulation.assumptions.map((a, idx) => (
                  <li key={idx}>{a}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right / Bottom Zone: Control & Parameter Deck */}
          <div className="lg:col-span-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div>
              <div className="text-xs font-bold text-slate-700 mb-2">Pilih Jenis Lintasan Sirkuit:</div>
              <div className="grid grid-cols-1 gap-1.5">
                {LEARNING_CONFIG.simulation.trackModes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setTrackMode(mode.id);
                      resetSimulation();
                    }}
                    className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs font-semibold transition-colors ${
                      trackMode === mode.id
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <div>{mode.label}</div>
                    <div className={`text-[11px] font-normal mt-0.5 ${trackMode === mode.id ? 'text-slate-300' : 'text-slate-500'}`}>
                      {mode.surfaceDescription}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 1: Gaya Dorong Mesin */}
            <div>
              <label htmlFor="sliderForce" className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
                <span>Gaya Dorong Mesin (F_mesin)</span>
                <span className="font-mono-tabular font-bold text-emerald-800">{engineForceN.toLocaleString('id-ID')} N</span>
              </label>
              <input
                id="sliderForce"
                type="range"
                min={LEARNING_CONFIG.simulation.sliders.engineForceN.min}
                max={LEARNING_CONFIG.simulation.sliders.engineForceN.max}
                step={LEARNING_CONFIG.simulation.sliders.engineForceN.step}
                value={engineForceN}
                onChange={(e) => {
                  setEngineForceN(Number(e.target.value));
                  resetSimulation();
                }}
                className="race-slider w-full"
              />
              <div className="flex justify-between text-[10px] font-mono-tabular text-slate-500 mt-0.5">
                <span>1.000 N</span>
                <span>5.500 N</span>
                <span>10.000 N</span>
              </div>
            </div>

            {/* Slider 2: Massa Mobil */}
            <div>
              <label htmlFor="sliderMass" className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
                <span>Massa Mobil (m)</span>
                <span className="font-mono-tabular font-bold text-slate-900">{massKg.toLocaleString('id-ID')} kg</span>
              </label>
              <input
                id="sliderMass"
                type="range"
                min={LEARNING_CONFIG.simulation.sliders.massKg.min}
                max={LEARNING_CONFIG.simulation.sliders.massKg.max}
                step={LEARNING_CONFIG.simulation.sliders.massKg.step}
                value={massKg}
                onChange={(e) => {
                  setMassKg(Number(e.target.value));
                  resetSimulation();
                }}
                className="race-slider w-full"
              />
              <div className="flex justify-between text-[10px] font-mono-tabular text-slate-500 mt-0.5">
                <span>750 kg (F1)</span>
                <span>1.400 kg</span>
                <span>2.000 kg (Reli)</span>
              </div>
            </div>

            {/* Slider 3: Kecepatan Awal */}
            <div>
              <label htmlFor="sliderV0" className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
                <span>Kecepatan Awal (v₀)</span>
                <span className="font-mono-tabular font-bold text-sky-800">{initialVelocityMs} m/s</span>
              </label>
              <input
                id="sliderV0"
                type="range"
                min={LEARNING_CONFIG.simulation.sliders.initialVelocityMs.min}
                max={LEARNING_CONFIG.simulation.sliders.initialVelocityMs.max}
                step={LEARNING_CONFIG.simulation.sliders.initialVelocityMs.step}
                value={initialVelocityMs}
                onChange={(e) => {
                  setInitialVelocityMs(Number(e.target.value));
                  resetSimulation();
                }}
                className="race-slider w-full"
              />
              <div className="flex justify-between text-[10px] font-mono-tabular text-slate-500 mt-0.5">
                <span>0 m/s (Diam)</span>
                <span>15 m/s</span>
                <span>30 m/s</span>
              </div>
            </div>

            {/* Resultan gaya ringkas */}
            <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs flex items-center justify-between">
              <span className="font-semibold text-slate-700">Resultan Gaya (ΣF):</span>
              <span className="font-mono-tabular font-bold text-slate-900">
                {engineForceN.toLocaleString('id-ID')} − {activeTrack.frictionN.toLocaleString('id-ID')} = {(engineForceN - activeTrack.frictionN).toLocaleString('id-ID')} N
              </span>
            </div>

            {/* Playback Buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  if (simTime >= LEARNING_CONFIG.simulation.maxTimeS) {
                    setSimTime(0);
                  }
                  setIsRunning((r) => !r);
                }}
                className="btn-tactile min-h-[44px] px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"
              >
                {isRunning ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
                <span>{isRunning ? 'Jeda' : 'Mulai'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setIsRunning(false);
                  setSimTime((t) => Math.min(LEARNING_CONFIG.simulation.maxTimeS, Number((t + 0.5).toFixed(1))));
                }}
                className="btn-tactile min-h-[44px] px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1"
              >
                <StepForward className="w-4 h-4" aria-hidden="true" />
                <span>+0,5 s</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  resetSimulation();
                }}
                className="btn-tactile min-h-[44px] px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleRecordTrial}
              className={`btn-tactile w-full min-h-[46px] px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors ${
                recordFlash
                  ? 'bg-amber-500 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_4px_0_#047857]'
              }`}
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>{recordFlash ? 'Data Berhasil Direkam!' : 'Rekam Data Percobaan ke Tabel'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tabel Data Simulasi & Identifikasi Variabel */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Tabel Data Simulasi Percobaan</h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Seluruh angka pada tabel ini adalah <strong>data simulasi</strong>. Rekam minimal 3 percobaan ({state.trials.length}/3 terekam).
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-100 text-slate-800 font-bold">
              <tr>
                <th className="p-2.5 border-b border-slate-200">No</th>
                <th className="p-2.5 border-b border-slate-200">Sirkuit (Data Simulasi)</th>
                <th className="p-2.5 border-b border-slate-200 text-right">m (kg)</th>
                <th className="p-2.5 border-b border-slate-200 text-right">F mesin (N)</th>
                <th className="p-2.5 border-b border-slate-200 text-right">f gesek (N)</th>
                <th className="p-2.5 border-b border-slate-200 text-right">a (m/s²)</th>
                <th className="p-2.5 border-b border-slate-200 text-right">v₀ (m/s)</th>
                <th className="p-2.5 border-b border-slate-200 text-right">t (s)</th>
                <th className="p-2.5 border-b border-slate-200 text-right">v_t (m/s)</th>
                <th className="p-2.5 border-b border-slate-200 text-right">s (m)</th>
                <th className="p-2.5 border-b border-slate-200 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono-tabular">
              {state.trials.length === 0 ? (
                <tr>
                  <td colSpan={11} className="p-5 text-center font-sans text-slate-500">
                    Belum ada data simulasi. Jalankan simulasi selama beberapa detik lalu klik <strong>Rekam Data Percobaan ke Tabel</strong>.
                  </td>
                </tr>
              ) : (
                state.trials.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold">{t.trialNumber}</td>
                    <td className="p-2.5 font-sans font-medium text-slate-800">{t.trackLabel}</td>
                    <td className="p-2.5 text-right">{t.massKg}</td>
                    <td className="p-2.5 text-right">{t.engineForceN}</td>
                    <td className="p-2.5 text-right">{t.frictionForceN}</td>
                    <td className="p-2.5 text-right font-bold text-emerald-700">{t.accelerationMs2.toFixed(2)}</td>
                    <td className="p-2.5 text-right">{t.initialVelocityMs}</td>
                    <td className="p-2.5 text-right">{t.timeS.toFixed(1)}</td>
                    <td className="p-2.5 text-right font-bold text-red-600">{t.finalVelocityMs.toFixed(1)}</td>
                    <td className="p-2.5 text-right text-sky-700">{t.distanceM.toFixed(1)}</td>
                    <td className="p-2.5 text-center">
                      <button
                        type="button"
                        onClick={() => onRemoveTrial(t.id)}
                        aria-label={`Hapus percobaan ${t.trialNumber}`}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Identifikasi Variabel Wajib */}
        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label htmlFor="varIndependent" className="block text-xs font-bold text-slate-800 mb-1">
              Variabel Bebas (yang kamu ubah) <span className="text-red-600">*</span>
            </label>
            <input
              id="varIndependent"
              type="text"
              value={state.varIndependent}
              onChange={(e) => onUpdateField('varIndependent', e.target.value)}
              placeholder="Contoh: Gaya dorong mesin / massa mobil / jenis lintasan"
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>
          <div>
            <label htmlFor="varDependent" className="block text-xs font-bold text-slate-800 mb-1">
              Variabel Terikat (hasil yang diukur) <span className="text-red-600">*</span>
            </label>
            <input
              id="varDependent"
              type="text"
              value={state.varDependent}
              onChange={(e) => onUpdateField('varDependent', e.target.value)}
              placeholder="Contoh: Percepatan, kecepatan akhir, dan jarak tempuh"
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>
          <div>
            <label htmlFor="varControl" className="block text-xs font-bold text-slate-800 mb-1">
              Variabel Kontrol (yang dibuat tetap) <span className="text-red-600">*</span>
            </label>
            <input
              id="varControl"
              type="text"
              value={state.varControl}
              onChange={(e) => onUpdateField('varControl', e.target.value)}
              placeholder="Contoh: Kecepatan awal v0 = 0 m/s dan waktu pengamatan"
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="labNotes" className="block text-xs font-bold text-slate-800 mb-1">
            Catatan Pengamatan Lab (Opsional)
          </label>
          <textarea
            id="labNotes"
            rows={2}
            value={state.labNotes}
            onChange={(e) => onUpdateField('labNotes', e.target.value)}
            placeholder="Catat hal menarik yang kamu amati ketika membandingkan lintasan F1 dan Paris Dakar..."
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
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
            onClick={handleCompleteMission3}
            className="btn-tactile min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2 shadow-[0_4px_0_#047857]"
          >
            Olah Data &amp; Lihat Grafik (Misi 4)
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
