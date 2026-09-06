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
