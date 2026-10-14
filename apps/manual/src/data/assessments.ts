import type { Assessment } from "./assessment-types";

export const phase1Assessment: Assessment = {
    id: "phase-1-assessment",
    name: "Phase 1 Assessment",
    exercises: [
        {
            exercise: "push-up",
            resultType: "repetitions",
        },
        {
            exercise: "air-squat",
            resultType: "repetitions",
        },
        {
            exercise: "plank",
            resultType: "timed",
        },
    ],
};

export const phase2Assessment: Assessment = {
    id: "phase-2-assessment",
    name: "Phase 2 Assessment",
    exercises: [
        {
            exercise: "push-up",
            resultType: "repetitions",
        },
        {
            exercise: "inverted-row",
            resultType: "repetitions",
        },
        {
            exercise: "air-squat",
            resultType: "repetitions",
            durationSeconds: 120,
        },
        {
            exercise: "plank",
            resultType: "timed",
        },
        {
            exercise: "phase-2-work-capacity",
            resultType: "work-capacity",
            durationSeconds: 360,
        },
    ],
};

export const phase3Checkpoint: Assessment = {
    id: "phase-3-checkpoint",
    name: "Phase 3 Checkpoint",
    exercises: [
        {
            exercise: "push-up",
            resultType: "repetitions",
        },
        {
            exercise: "air-squat",
            resultType: "repetitions",
            durationSeconds: 120,
        },
        {
            exercise: "plank",
            resultType: "timed",
        },
    ],
};

export const phase3AssessmentStrength: Assessment = {
    id: "phase-3-assessment-strength",
    name: "Phase 3 Assessment — Strength",
    exercises: [
        {
            exercise: "push-up",
            resultType: "repetitions",
        },
        {
            exercise: "inverted-row",
            resultType: "repetitions",
        },
        {
            exercise: "air-squat",
            resultType: "repetitions",
            durationSeconds: 120,
        },
        {
            exercise: "plank",
            resultType: "timed",
        },
    ],
};

export const phase3AssessmentCapacity: Assessment = {
    id: "phase-3-assessment-capacity",
    name: "Phase 3 Assessment — Capacity",
    exercises: [
        {
            exercise: "phase-3-work-capacity",
            resultType: "work-capacity",
            durationSeconds: 720,
        },
        {
            exercise: "wall-sit",
            resultType: "timed",
        },
    ],
};
