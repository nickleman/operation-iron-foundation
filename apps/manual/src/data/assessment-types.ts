export type AssessmentResultType = "repetitions" | "timed";

export interface AssessmentExercise {
    exercise: string;
    resultType: AssessmentResultType;
}

export interface AssessmentResult {
    exercise: string;
    resultType: AssessmentResultType;
    value: string;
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
}

export interface AssessmentResultHistoryEntry {
    date: string;
    result: AssessmentResult;
}
