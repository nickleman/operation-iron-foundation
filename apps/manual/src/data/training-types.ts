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
