export type TrainingDayType =
  | "training"
  | "recovery"
  | "assessment";

export type ExerciseUnit =
  | "reps"
  | "seconds"
  | "minutes";

export type PrescriptionType =
  | "fixed"
  | "maximum"
  | "timed"
  | "optional";

export interface PrescriptionBasis {
  /** Only assessment-derived bases exist today. */
  source: "assessment";

  /** Assessment supplying the reference value, e.g. "phase-2-assessment". */
  assessmentId: string;

  /** Assessment exercise whose recorded result is the reference. */
  exercise: string;

  /** Share of the reference value, as a percentage. */
  percent: number;

  /**
   * Floor for the scaled value. Note: when no assessment record exists,
   * WorkoutChecklist.astro returns early (source !== "scaled") and the
   * authored `target` is displayed instead — `min` is not used as a
   * fallback in that case.
   */
  min: number;

  /** Optional ceiling. */
  max?: number;

  /** Round the computed value to the nearest multiple. Defaults to 1. */
  round?: number;

  /** Consulted before `assessmentId`; falls back to it when absent. */
  preferAssessmentId?: string;
}

export interface ExercisePrescription {
  exercise: string;

  type: PrescriptionType;

  sets?: number;
  target?: number;
  unit?: "reps" | "seconds" | "minutes";

  rest?: number;

  note?: string;

  /**
   * Optional label used when the prescription needs
   * a human-readable instruction.
   */
  instruction?: string;

  /**
   * When present, `target` is a build-time fallback and the displayed
   * value is derived from a recorded assessment result.
   */
  basis?: PrescriptionBasis;
}

export interface WorkoutExercise extends ExercisePrescription {}
export interface WarmupItem {
  name: string;
  duration?: number;
  unit?: "seconds" | "minutes";
  reps?: number;
  note?: string;
}

export interface WorkoutBlock {
  name: string;
  duration?: number;
  exercises: ExercisePrescription[];
  rounds?: number;
  restBetweenRounds?: number;
  note?: string;
}

export interface RecoveryItem {
  name: string;
  duration?: number;
  unit?: "seconds" | "minutes";
  note?: string;
}

export interface SupplementalSession {
  name: string;
  duration: 10;
  description: string;
  exercises: ExercisePrescription[];
}

export interface Workout {
  slug: string;

  phase: number;
  week: number;
  day: number;

  title: string;
  mission: string;

  type: TrainingDayType;

  /**
   * Primary morning session duration in minutes.
   */
  duration: 30;

  warmup: WarmupItem[];

  blocks: WorkoutBlock[];

  recovery: RecoveryItem[];

  supplemental?: SupplementalSession;

  coachTips: string[];

  notes?: string;
}
