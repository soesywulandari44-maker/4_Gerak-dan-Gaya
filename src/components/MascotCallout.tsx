import React, { useState } from 'react';
import { Award } from 'lucide-react';
import { LEARNING_CONFIG } from '../config/learningConfig';

interface MascotCalloutProps {
  message: string;
  tip?: string;
}

export const MascotCallout: React.FC<MascotCalloutProps> = ({ message, tip }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-5 flex items-start gap-4 bg-gradient-to-br from-emerald-50/60 via-white to-amber-50/50">
      <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-slate-200 bg-amber-100 flex items-center justify-center">
        {!imgError ? (
          <img
            src={LEARNING_CONFIG.mascot.avatarSrc}
            alt={`Ikon Jawara Formula 1 ${LEARNING_CONFIG.mascot.name}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-amber-800 p-2 text-center">
            <Award className="w-7 h-7" aria-hidden="true" />
            <span className="text-[10px] font-bold leading-tight mt-1">Jawara F1</span>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-emerald-800">
          <span>{LEARNING_CONFIG.mascot.name}</span>
          <span aria-hidden="true">·</span>
          <span className="text-slate-600 font-medium">{LEARNING_CONFIG.mascot.role}</span>
        </div>
        <p className="mt-1.5 text-slate-800 leading-relaxed text-[15px]">{message}</p>
        {tip && (
          <p className="mt-2 text-sm text-amber-900 bg-amber-50 border border-amber-200/80 rounded-xl px-3 py-2">
            <strong className="font-semibold">Petunjuk Jawara:</strong> {tip}
          </p>
        )}
      </div>
    </div>
  );
};
