import { describe, expect, it } from "vitest";
import {
    buildAssessmentSubmission,
    extractRawValuesFromRecord,
    EMPTY_RAW_VALUES,
    numberWord,
    planAssessmentFields,
    type AssessmentRawValues,
} from "./assessment-fields";
import {
    phase1Assessment,
    phase2Assessment,
    phase3AssessmentCapacity,
    phase3AssessmentStrength,
    phase3Checkpoint,
} from "../data/assessments";
import type { AssessmentResult } from "../data/assessment-types";

describe("numberWord", () => {
    it("spells out small numbers", () => {
        expect(numberWord(2)).toBe("two");
        expect(numberWord(3)).toBe("three");
        expect(numberWord(5)).toBe("five");
        expect(numberWord(6)).toBe("six");
        expect(numberWord(12)).toBe("twelve");
    });

    it("falls back to the numeral outside the known range", () => {
        expect(numberWord(42)).toBe("42");
    });
});

describe("planAssessmentFields", () => {
    it("Phase 1: push-up, air-squat, plank only — no row, wall-sit, or capacity", () => {
        const plan = planAssessmentFields(phase1Assessment);

        expect(plan.pushUp).toBe(true);
        expect(plan.invertedRow).toBe(false);
        expect(plan.airSquat).toEqual({ present: true, label: "Air Squats" });
        expect(plan.plank).toBe(true);
        expect(plan.wallSit).toBe(false);
        expect(plan.workCapacity.present).toBe(false);
        expect(plan.resultCountWord).toBe("three");
    });

    it("Phase 2: all five fields, including inverted row and capacity", () => {
        const plan = planAssessmentFields(phase2Assessment);

        expect(plan.pushUp).toBe(true);
        expect(plan.invertedRow).toBe(true);
        expect(plan.airSquat).toEqual({
            present: true,
            label: "Air Squats — 2 Minutes",
        });
        expect(plan.plank).toBe(true);
        expect(plan.wallSit).toBe(false);
        expect(plan.workCapacity).toEqual({
            present: true,
            exercise: "phase-2-work-capacity",
            title: "6-Minute Work-Capacity Circuit",
            description:
                "Repeat the prescribed circuit for six minutes. Record completed rounds and any additional repetitions completed after the last full round.",
        });
        expect(plan.resultCountWord).toBe("five");
    });

    it("Phase 3 Checkpoint: push-up, air-squat, plank only", () => {
        const plan = planAssessmentFields(phase3Checkpoint);

        expect(plan.pushUp).toBe(true);
        expect(plan.invertedRow).toBe(false);
        expect(plan.airSquat.present).toBe(true);
        expect(plan.plank).toBe(true);
        expect(plan.wallSit).toBe(false);
        expect(plan.workCapacity.present).toBe(false);
        expect(plan.resultCountWord).toBe("three");
    });

    it("Phase 3 Strength: push-up, inverted row, air-squat, plank — no capacity, no wall-sit", () => {
        const plan = planAssessmentFields(phase3AssessmentStrength);

        expect(plan.pushUp).toBe(true);
        expect(plan.invertedRow).toBe(true);
        expect(plan.airSquat.present).toBe(true);
        expect(plan.plank).toBe(true);
        expect(plan.wallSit).toBe(false);
        expect(plan.workCapacity.present).toBe(false);
        expect(plan.resultCountWord).toBe("four");
    });

    it("Phase 3 Capacity: only capacity circuit and wall-sit", () => {
        const plan = planAssessmentFields(phase3AssessmentCapacity);

        expect(plan.pushUp).toBe(false);
        expect(plan.invertedRow).toBe(false);
        expect(plan.airSquat.present).toBe(false);
        expect(plan.plank).toBe(false);
        expect(plan.wallSit).toBe(true);
        expect(plan.workCapacity).toEqual({
            present: true,
            exercise: "phase-3-work-capacity",
            title: "12-Minute Work-Capacity Circuit",
            description:
                "Repeat the prescribed circuit for twelve minutes. Record completed rounds and any additional repetitions completed after the last full round.",
        });
        expect(plan.resultCountWord).toBe("two");
    });
});

const valid = {
    pushUps: "20",
    invertedRows: "8",
    rowModification: "Standard",
    airSquats: "30",
    plank: "1:15",
    wallSit: "2:00",
    capacityRounds: "4",
    capacityReps: "6",
};

describe("buildAssessmentSubmission", () => {
    it("Phase 1 produces exactly today's result shape", () => {
        const outcome = buildAssessmentSubmission(phase1Assessment, valid);

        expect(outcome).toEqual({
            ok: true,
            results: [
                { exercise: "push-up", resultType: "repetitions", value: "20" },
                { exercise: "air-squat", resultType: "repetitions", value: "30" },
                { exercise: "plank", resultType: "timed", value: "1:15" },
            ],
        });
    });

    it("Phase 2 produces exactly today's result shape", () => {
        const outcome = buildAssessmentSubmission(phase2Assessment, valid);

        expect(outcome).toEqual({
            ok: true,
            results: [
                { exercise: "push-up", resultType: "repetitions", value: "20" },
                {
                    exercise: "inverted-row",
                    resultType: "repetitions",
                    value: "8",
                    modification: "Standard",
                },
                { exercise: "air-squat", resultType: "repetitions", value: "30" },
                { exercise: "plank", resultType: "timed", value: "1:15" },
                {
                    exercise: "phase-2-work-capacity",
                    resultType: "work-capacity",
                    value: "4",
                    rounds: 4,
                    additionalReps: 6,
                },
            ],
        });
    });

    it("Phase 3 Strength includes inverted-row (previously dropped)", () => {
        const outcome = buildAssessmentSubmission(
            phase3AssessmentStrength,
            valid,
        );

        expect(outcome.ok).toBe(true);
        if (outcome.ok) {
            expect(outcome.results.map((r) => r.exercise)).toEqual([
                "push-up",
                "inverted-row",
                "air-squat",
                "plank",
            ]);
        }
    });

    it("Phase 3 Capacity is saveable with just its own two measures", () => {
        const outcome = buildAssessmentSubmission(phase3AssessmentCapacity, {
            ...EMPTY_RAW_VALUES,
            capacityRounds: "5",
            capacityReps: "3",
            wallSit: "1:30",
        });

        expect(outcome).toEqual({
            ok: true,
            results: [
                {
                    exercise: "phase-3-work-capacity",
                    resultType: "work-capacity",
                    value: "5",
                    rounds: 5,
                    additionalReps: 3,
                },
                { exercise: "wall-sit", resultType: "timed", value: "1:30" },
            ],
        });
    });

    it("Phase 3 Capacity is blocked only on its own fields, not push-ups/squats/plank", () => {
        const outcome = buildAssessmentSubmission(
            phase3AssessmentCapacity,
            EMPTY_RAW_VALUES,
        );

        expect(outcome).toEqual({
            ok: false,
            error: "Enter all two assessment results before saving.",
        });
    });

    it("blocks Phase 1 save when a required field is missing", () => {
        const outcome = buildAssessmentSubmission(phase1Assessment, {
            ...valid,
            plank: "",
        });

        expect(outcome).toEqual({
            ok: false,
            error: "Enter all three assessment results before saving.",
        });
    });

    it("blocks Phase 2 save when only the capacity fields are missing", () => {
        const outcome = buildAssessmentSubmission(phase2Assessment, {
            ...valid,
            capacityRounds: "",
        });

        expect(outcome).toEqual({
            ok: false,
            error: "Enter all five assessment results before saving.",
        });
    });

    it("defaults row modification to Standard when blank", () => {
        const outcome = buildAssessmentSubmission(phase2Assessment, {
            ...valid,
            rowModification: "",
        });

        expect(outcome.ok).toBe(true);
        if (outcome.ok) {
            const row = outcome.results.find(
                (r) => r.exercise === "inverted-row",
            );
            expect(row?.modification).toBe("Standard");
        }
    });
});

describe("extractRawValuesFromRecord", () => {
    it("round-trips a Phase 2 record back into raw field values", () => {
        const results: AssessmentResult[] = [
            { exercise: "push-up", resultType: "repetitions", value: "18" },
            {
                exercise: "inverted-row",
                resultType: "repetitions",
                value: "7",
                modification: "More Upright Regression",
            },
            { exercise: "air-squat", resultType: "repetitions", value: "28" },
            { exercise: "plank", resultType: "timed", value: "1:05" },
            {
                exercise: "phase-2-work-capacity",
                resultType: "work-capacity",
                value: "3",
                rounds: 3,
                additionalReps: 9,
            },
        ];

        const raw = extractRawValuesFromRecord(phase2Assessment, results);

        expect(raw).toEqual<AssessmentRawValues>({
            pushUps: "18",
            invertedRows: "7",
            rowModification: "More Upright Regression",
            airSquats: "28",
            plank: "1:05",
            wallSit: "",
            capacityRounds: "3",
            capacityReps: "9",
        });
    });

    it("ignores extra fields on a historical Phase 1 record that also has Phase 2 data", () => {
        // Regression: a trainee's stored Phase 1 record may contain extra
        // Phase 2-shaped fields from older app behavior. Restoring it against
        // the Phase 1 definition must not surface those extra fields.
        const results: AssessmentResult[] = [
            { exercise: "push-up", resultType: "repetitions", value: "12" },
            { exercise: "air-squat", resultType: "repetitions", value: "22" },
            { exercise: "plank", resultType: "timed", value: "0:45" },
            {
                exercise: "inverted-row",
                resultType: "repetitions",
                value: "5",
                modification: "Standard",
            },
            {
                exercise: "phase-2-work-capacity",
                resultType: "work-capacity",
                value: "2",
                rounds: 2,
                additionalReps: 4,
            },
        ];

        const raw = extractRawValuesFromRecord(phase1Assessment, results);

        expect(raw).toEqual<AssessmentRawValues>({
            pushUps: "12",
            invertedRows: "",
            rowModification: "",
            airSquats: "22",
            plank: "0:45",
            wallSit: "",
            capacityRounds: "",
            capacityReps: "",
        });
    });

    it("extracts a Phase 3 Capacity record", () => {
        const results: AssessmentResult[] = [
            {
                exercise: "phase-3-work-capacity",
                resultType: "work-capacity",
                value: "6",
                rounds: 6,
                additionalReps: 2,
            },
            { exercise: "wall-sit", resultType: "timed", value: "2:10" },
        ];

        const raw = extractRawValuesFromRecord(
            phase3AssessmentCapacity,
            results,
        );

        expect(raw).toEqual<AssessmentRawValues>({
            ...EMPTY_RAW_VALUES,
            capacityRounds: "6",
            capacityReps: "2",
            wallSit: "2:10",
        });
    });
});
