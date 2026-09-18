export type AssessmentResultType = "repetitions" | "timed" | "work-capacity";

export interface AssessmentExercise {
    exercise: string;
    resultType: AssessmentResultType;
    durationSeconds?: number;
}

export interface AssessmentResult {
    exercise: string;
    resultType: AssessmentResultType;
    value: string;
    modification?: string;
    rounds?: number;
    additionalReps?: number;
}

export interface Assessment {
    id: string;
    name: string;
    exercises: AssessmentExercise[];
}

export interface AssessmentRecord {
    id: string;
    assessmentId: string;
    date: string;
    results: AssessmentResult[];
    notes?: string;
}

export interface AssessmentResultHistoryEntry {
    date: string;
    result: AssessmentResult;
}
