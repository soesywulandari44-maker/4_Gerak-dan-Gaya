import React from 'react';
import { Check, Lock, Flag } from 'lucide-react';
import { LEARNING_CONFIG } from '../config/learningConfig';
import { MissionId } from '../types/learning';

interface MissionStepperProps {
  currentMission: MissionId;
  unlockedMission: MissionId;
  completedMissions: MissionId[];
  onSelectMission: (id: MissionId) => void;
}

export const MissionStepper: React.FC<MissionStepperProps> = ({
  currentMission,
  unlockedMission,
  completedMissions,
  onSelectMission,
}) => {
  const progressPct = Math.round((completedMissions.length / LEARNING_CONFIG.missions.length) * 100);

  return (
    <section aria-label="Peta Progres Misi" className="surface-card rounded-2xl p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Flag className="w-4 h-4 text-red-600" aria-hidden="true" />
          <span>Peta Misi Balap Sains</span>
        </div>
        <div className="text-xs font-medium text-slate-600 tabular-nums">
          <span>{completedMissions.length} dari {LEARNING_CONFIG.missions.length} tahap tuntas</span>
          <span aria-hidden="true"> · </span>
          <span className="font-bold text-emerald-700">{progressPct}%</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-4 border border-slate-200/70">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Stepper buttons */}
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
        {LEARNING_CONFIG.missions.map((m) => {
          const isCurrent = currentMission === m.id;
          const isCompleted = completedMissions.includes(m.id);
          const isUnlocked = m.id <= unlockedMission;

          return (
            <button
              key={m.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => onSelectMission(m.id)}
              aria-current={isCurrent ? 'step' : undefined}
              className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-left transition-colors flex flex-col justify-between gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                isCurrent
                  ? 'bg-red-600 border-red-700 text-white shadow-sm'
                  : isCompleted
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
                  : isUnlocked
                  ? 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                  : 'bg-slate-100/80 border-slate-200/70 text-slate-400 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center justify-between gap-1 w-full">
                <span className="text-[11px] font-bold font-mono-tabular">
                  {m.id === 0 ? '0' : `M${m.id}`}
                </span>
                {isCompleted ? (
                  <Check className={`w-3.5 h-3.5 ${isCurrent ? 'text-white' : 'text-emerald-700'}`} aria-label="Selesai" />
                ) : !isUnlocked ? (
                  <Lock className="w-3 h-3 text-slate-400" aria-label="Terkunci" />
                ) : null}
              </div>
              <span className="text-xs font-semibold leading-tight truncate w-full">
                {m.shortTitle}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
