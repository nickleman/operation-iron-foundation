import { phase1Assessment } from "../data/assessments";
import {
    getNextPhase,
    getPhase,
} from "../data/progression";
import {
    getAssessmentResult,
    loadAssessmentHistoryFor,
} from "./assessment-records";
import { isPhaseComplete } from "./progression";

export interface GraduationAssessmentResult {
    exercise: string;
    resultType: "repetitions" | "timed" | "work-capacity";
    value: string;
    modification?: string;
    rounds?: number;
    additionalReps?: number;
}

export interface GraduationSummary {
    phaseId: string;
    phaseName: string;
    completed: boolean;
    assessmentId: string;
    assessmentName: string;
    assessmentRecordId?: string;
    assessmentDate?: string;
    results: GraduationAssessmentResult[];
    nextPhaseId?: string;
    nextPhaseName?: string;
}

export function getGraduationSummary(
    phaseId: string,
): GraduationSummary | null {
    const phase = getPhase(phaseId);

    if (!phase) {
        return null;
    }

    const assessment =
        phaseId === "phase-1"
            ? phase1Assessment
            : null;

    if (!assessment) {
        return null;
    }

    const history = loadAssessmentHistoryFor(
        assessment.id,
    );

    const latest = history[0];

    const results: GraduationAssessmentResult[] =
        latest
            ? assessment.exercises.flatMap((exercise) => {
                const result = getAssessmentResult(
                    latest,
                    exercise.exercise,
                );

                if (!result) {
                    return [];
                }

                return [
                    {
                        exercise: result.exercise,
                        resultType: result.resultType,
                        value: result.value,
                        modification: result.modification,
                        rounds: result.rounds,
                        additionalReps: result.additionalReps,
                    },
                ];
            })
            : [];

    const nextPhase = getNextPhase(phaseId);

    return {
        phaseId,
        phaseName: phase.name,
        completed: isPhaseComplete(phaseId),
        assessmentId: assessment.id,
        assessmentName: assessment.name,
        assessmentRecordId: latest?.id,
        assessmentDate: latest?.date,
        results,
        nextPhaseId: nextPhase?.id,
        nextPhaseName: nextPhase?.name,
    };
}
