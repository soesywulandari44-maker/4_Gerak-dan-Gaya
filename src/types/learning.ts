export type MissionId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type TrackModeId = 'f1_ideal' | 'f1_nyata' | 'dakar_pasir';

export interface TrialRecord {
  id: string;
  trialNumber: number;
  trackLabel: string;
  trackMode: TrackModeId;
  massKg: number;
  engineForceN: number;
  frictionForceN: number;
  netForceN: number;
  initialVelocityMs: number;
  accelerationMs2: number;
  timeS: number;
  finalVelocityMs: number;
  distanceM: number;
  weightN: number;
  timestamp: string;
}

export interface StudentState {
  // Stage 0: Identity
  studentName: string;
  studentClass: string;
  studentNumber: string;
  dateStr: string;

  // Stage 1: Problem & Hypothesis
  studentQuestion: string;
  initialHypothesis: string;

  // Stage 2: Concept Checkpoints
  matchingAnswers: Record<string, string>; // pairId -> selectedTargetId
  matchingChecked: boolean;
  miniQuizAnswers: Record<string, number | null>;
  miniQuizSubmitted: Record<string, boolean>;
  miniQuizHintLevel: Record<string, number>;

  // Stage 3: Virtual Lab
  trials: TrialRecord[];
  varIndependent: string;
  varDependent: string;
  varControl: string;
  labNotes: string;

  // Stage 4: Data Analysis
  graphInterpretation: string;

  // Stage 5: Engineering Design
  designBody: 'karbon' | 'baja';
  designTire: 'slick' | 'pacul';
  designAero: 'sayap_rendah' | 'sayap_tinggi';
  designPlan: string;
  designReason: string;
  designPrediction: string;

  // Stage 6: Conclusion & Reflection
  conclusionText: string;
  dailyLifeExample: string;
  reflectionFeeling: 'sangat_paham' | 'cukup_paham' | 'perlu_latihan' | '';
  reflectionText: string;

  // Stage 7: Evaluation
  evalAnswers: Record<string, number | null>;
  evalSubmitted: Record<string, boolean>;
  evalHintLevel: Record<string, number>;

  // Progress & Gamification
  unlockedMission: MissionId;
  completedMissions: MissionId[];
  points: number;
}
