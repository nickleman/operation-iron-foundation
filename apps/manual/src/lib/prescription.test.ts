import { describe, expect, it } from "vitest";
import { resolvePrescription } from "./prescription";
import type { ExercisePrescription } from "../data/training-types";
import type { AssessmentRecord } from "../data/assessment-types";

function recordWith(
    assessmentId: string,
    exercise: string,
    value: string,
): AssessmentRecord {
    return {
        id: `${assessmentId}-record`,
        assessmentId,
        date: "2026-10-13T00:00:00.000Z",
        results: [
            { exercise, resultType: "repetitions", value },
        ],
    };
}

const scaledPushUp: ExercisePrescription = {
    exercise: "push-up",
    type: "fixed",
    sets: 1,
    target: 5,
    unit: "reps",
    basis: {
        source: "assessment",
        assessmentId: "phase-2-assessment",
        exercise: "push-up",
        percent: 40,
        min: 3,
    },
};

describe("resolvePrescription", () => {
    it("returns the authored target when there is no basis", () => {
        const plain: ExercisePrescription = {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 12,
            unit: "reps",
        };

        const result = resolvePrescription(plain, {
            loadLatest: () => {
                throw new Error("storage must not be consulted");
            },
        });

        expect(result).toEqual({ value: 12, source: "authored" });
    });

    it("scales from a recorded assessment result", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "push-up", "14"),
        });

        // 14 * 40% = 5.6 -> 6
        expect(result.value).toBe(6);
        expect(result.source).toBe("scaled");
        expect(result.reference).toEqual({
            assessmentId: "phase-2-assessment",
            exercise: "push-up",
            value: 14,
        });
    });

    it("falls back to min when no record exists", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () => null,
        });

        expect(result).toEqual({ value: 3, source: "authored" });
    });

    it("falls back to min when the record lacks the exercise", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "inverted-row", "8"),
        });

        expect(result).toEqual({ value: 3, source: "authored" });
    });

    it("falls back to min when the stored value is unparseable", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "push-up", "lots"),
        });

        expect(result).toEqual({ value: 3, source: "authored" });
    });

    it("clamps to min", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "push-up", "2"),
        });

        // 2 * 40% = 0.8 -> clamped up to 3
        expect(result.value).toBe(3);
        expect(result.source).toBe("scaled");
    });

    it("clamps to max", () => {
        const capped: ExercisePrescription = {
            ...scaledPushUp,
            basis: { ...scaledPushUp.basis!, max: 10 },
        };

        const result = resolvePrescription(capped, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "push-up", "100"),
        });

        expect(result.value).toBe(10);
    });

    it("rounds to the nearest multiple", () => {
        const plank: ExercisePrescription = {
            exercise: "plank",
            type: "fixed",
            sets: 1,
            target: 30,
            unit: "seconds",
            basis: {
                source: "assessment",
                assessmentId: "phase-2-assessment",
                exercise: "plank",
                percent: 35,
                min: 20,
                round: 5,
            },
        };

        const result = resolvePrescription(plank, {
            loadLatest: () => recordWith("phase-2-assessment", "plank", "75"),
        });

        // 75 * 35% = 26.25 -> nearest 5 -> 25
        expect(result.value).toBe(25);
    });

    it("prefers preferAssessmentId when that record exists", () => {
        const rebased: ExercisePrescription = {
            ...scaledPushUp,
            basis: {
                ...scaledPushUp.basis!,
                percent: 50,
                preferAssessmentId: "phase-3-checkpoint",
            },
        };

        const result = resolvePrescription(rebased, {
            loadLatest: (id) =>
                id === "phase-3-checkpoint"
                    ? recordWith("phase-3-checkpoint", "push-up", "18")
                    : recordWith("phase-2-assessment", "push-up", "14"),
        });

        // 18 * 50% = 9
        expect(result.value).toBe(9);
        expect(result.reference?.assessmentId).toBe("phase-3-checkpoint");
    });

    it("falls back to assessmentId when the preferred record is absent", () => {
        const rebased: ExercisePrescription = {
            ...scaledPushUp,
            basis: {
                ...scaledPushUp.basis!,
                percent: 50,
                preferAssessmentId: "phase-3-checkpoint",
            },
        };

        const result = resolvePrescription(rebased, {
            loadLatest: (id) =>
                id === "phase-2-assessment"
                    ? recordWith("phase-2-assessment", "push-up", "14")
                    : null,
        });

        // 14 * 50% = 7
        expect(result.value).toBe(7);
        expect(result.reference?.assessmentId).toBe("phase-2-assessment");
    });
});
