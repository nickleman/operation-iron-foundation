import { describe, expect, it } from "vitest";
import {
    phase1Assessment,
    phase2Assessment,
    phase3Checkpoint,
    phase3AssessmentStrength,
    phase3AssessmentCapacity,
} from "./assessments";

describe("phase 1 and 2 assessments are preserved", () => {
    it("phase 1 keeps exactly its three exercises", () => {
        expect(phase1Assessment.exercises.map((e) => e.exercise)).toEqual([
            "push-up",
            "air-squat",
            "plank",
        ]);
    });

    it("phase 2 keeps exactly its five exercises", () => {
        expect(phase2Assessment.exercises.map((e) => e.exercise)).toEqual([
            "push-up",
            "inverted-row",
            "air-squat",
            "plank",
            "phase-2-work-capacity",
        ]);
    });
});

describe("phase 3 assessments", () => {
    it("the checkpoint measures three re-calibration items", () => {
        expect(phase3Checkpoint.id).toBe("phase-3-checkpoint");
        expect(phase3Checkpoint.exercises.map((e) => e.exercise)).toEqual([
            "push-up",
            "air-squat",
            "plank",
        ]);
    });

    it("the strength assessment carries over all four phase 2 items", () => {
        expect(phase3AssessmentStrength.id).toBe(
            "phase-3-assessment-strength",
        );
        expect(
            phase3AssessmentStrength.exercises.map((e) => e.exercise),
        ).toEqual(["push-up", "inverted-row", "air-squat", "plank"]);
    });

    it("the capacity assessment uses a 12 minute circuit", () => {
        expect(phase3AssessmentCapacity.id).toBe(
            "phase-3-assessment-capacity",
        );

        const circuit = phase3AssessmentCapacity.exercises[0];

        expect(circuit.exercise).toBe("phase-3-work-capacity");
        expect(circuit.resultType).toBe("work-capacity");
        expect(circuit.durationSeconds).toBe(720);

        expect(
            phase3AssessmentCapacity.exercises.map((e) => e.exercise),
        ).toContain("wall-sit");
    });
});
