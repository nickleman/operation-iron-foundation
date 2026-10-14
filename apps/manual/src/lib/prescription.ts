import type {
    ExercisePrescription,
    PrescriptionBasis,
} from "../data/training-types";
import type { AssessmentRecord } from "../data/assessment-types";
import {
    getAssessmentResult,
    loadAssessmentHistoryFor,
    parseDuration,
} from "./assessment-records";

export interface ResolvedPrescription {
    /** Value to display. */
    value: number;

    /** "scaled" only when an assessment result was actually applied. */
    source: "authored" | "scaled";

    /** Present only when `source` is "scaled". */
    reference?: {
        assessmentId: string;
        exercise: string;
        value: number;
    };
}

export interface PrescriptionContext {
    /**
     * Returns the most recent record for an assessment, or null.
     * Injectable so the resolver is testable without storage.
     */
    loadLatest?: (assessmentId: string) => AssessmentRecord | null;
}

function defaultLoadLatest(
    assessmentId: string,
): AssessmentRecord | null {
    return loadAssessmentHistoryFor(assessmentId)[0] ?? null;
}

function referenceValue(
    basis: PrescriptionBasis,
    loadLatest: (assessmentId: string) => AssessmentRecord | null,
): { assessmentId: string; value: number } | null {
    const candidates = basis.preferAssessmentId
        ? [basis.preferAssessmentId, basis.assessmentId]
        : [basis.assessmentId];

    for (const assessmentId of candidates) {
        const record = loadLatest(assessmentId);

        if (!record) {
            continue;
        }

        const result = getAssessmentResult(record, basis.exercise);

        if (!result) {
            continue;
        }

        const value =
            result.resultType === "timed"
                ? parseDuration(result.value)
                : Number.parseInt(result.value, 10);

        if (!Number.isFinite(value) || value <= 0) {
            continue;
        }

        return { assessmentId, value };
    }

    return null;
}

export function resolvePrescription(
    prescription: ExercisePrescription,
    context: PrescriptionContext = {},
): ResolvedPrescription {
    const { basis } = prescription;

    if (!basis) {
        return {
            value: prescription.target ?? 0,
            source: "authored",
        };
    }

    const loadLatest = context.loadLatest ?? defaultLoadLatest;
    const reference = referenceValue(basis, loadLatest);

    if (!reference) {
        return { value: basis.min, source: "authored" };
    }

    const step = basis.round ?? 1;
    const raw = (reference.value * basis.percent) / 100;
    const rounded = Math.round(raw / step) * step;

    const clamped = Math.min(
        basis.max ?? Number.POSITIVE_INFINITY,
        Math.max(basis.min, rounded),
    );

    return {
        value: clamped,
        source: "scaled",
        reference: {
            assessmentId: reference.assessmentId,
            exercise: basis.exercise,
            value: reference.value,
        },
    };
}
