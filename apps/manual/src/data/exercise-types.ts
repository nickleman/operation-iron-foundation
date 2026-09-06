export interface ExerciseStep {
  title?: string;
  description: string;
}

export interface ExerciseIllustration {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
}

export interface Exercise {
  number: string;
  slug: string;
  name: string;
  subtitle: string;

  difficulty: string;
  equipment: string;
  primary: string;
  secondary: string;

  mission: string;

  setup: ExerciseStep[];
  execution: ExerciseStep[];

  commonMistakes: string[];
  coachTips: string[];

  regressions: string[];
  progressions: string[];

  illustration?: ExerciseIllustration;
}
