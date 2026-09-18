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

