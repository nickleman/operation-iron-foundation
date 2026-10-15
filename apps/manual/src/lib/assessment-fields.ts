import type {
    Assessment,
    AssessmentExercise,
    AssessmentResult,
} from "../data/assessment-types";

/**
 * Small words used in generated copy ("Enter all three assessment results…",
 * "six minutes"). Only covers the range actually used by today's
 * assessments; falls back to the numeral for anything larger.
 */
const NUMBER_WORDS: Record<number, string> = {
    1: "one",
    2: "two",
    3: "three",
    4: "four",
    5: "five",
    6: "six",
    7: "seven",
    8: "eight",
    9: "nine",
    10: "ten",
    11: "eleven",
    12: "twelve",
};

export function numberWord(value: number): string {
    return NUMBER_WORDS[value] ?? String(value);
}

type WorkCapacityExercise = "phase-2-work-capacity" | "phase-3-work-capacity";

export interface AssessmentFieldPlan {
    pushUp: boolean;
    invertedRow: boolean;
    airSquat: { present: boolean; label: string };
    plank: boolean;
    wallSit: boolean;
    workCapacity: {
        present: boolean;
        exercise: WorkCapacityExercise | null;
        title: string;
        description: string;
    };
    /** Word form of the number of results this assessment saves, e.g. "three". */
    resultCountWord: string;
}

function findExercise(
    assessment: Assessment,
    exercise: string,
): AssessmentExercise | undefined {
    return assessment.exercises.find((item) => item.exercise === exercise);
}

function minutesFromSeconds(durationSeconds: number | undefined): number | null {
    if (!durationSeconds) return null;
    return Math.round(durationSeconds / 60);
}

/**
 * Maps an Assessment definition to the set of input fields
 * AssessmentRecord.astro should render, driven entirely by
 * `assessment.exercises` rather than the assessment id.
 */
export function planAssessmentFields(assessment: Assessment): AssessmentFieldPlan {
    const airSquat = findExercise(assessment, "air-squat");
    const airSquatMinutes = minutesFromSeconds(airSquat?.durationSeconds);

    const workCapacityExercise =
        findExercise(assessment, "phase-2-work-capacity") ??
        findExercise(assessment, "phase-3-work-capacity");
    const workCapacityMinutes = minutesFromSeconds(
        workCapacityExercise?.durationSeconds,
    );

    return {
        pushUp: Boolean(findExercise(assessment, "push-up")),
        invertedRow: Boolean(findExercise(assessment, "inverted-row")),
        airSquat: {
            present: Boolean(airSquat),
            label:
                airSquatMinutes !== null
                    ? `Air Squats — ${airSquatMinutes} Minutes`
                    : "Air Squats",
        },
        plank: Boolean(findExercise(assessment, "plank")),
        wallSit: Boolean(findExercise(assessment, "wall-sit")),
        workCapacity: {
            present: Boolean(workCapacityExercise),
            exercise: (workCapacityExercise?.exercise as WorkCapacityExercise) ?? null,
            title: `${workCapacityMinutes ?? 0}-Minute Work-Capacity Circuit`,
            description: `Repeat the prescribed circuit for ${numberWord(
                workCapacityMinutes ?? 0,
            )} minutes. Record completed rounds and any additional repetitions completed after the last full round.`,
        },
        resultCountWord: numberWord(assessment.exercises.length),
    };
}

export interface AssessmentRawValues {
    pushUps: string;
    invertedRows: string;
    rowModification: string;
    airSquats: string;
    plank: string;
    wallSit: string;
    capacityRounds: string;
    capacityReps: string;
}

export const EMPTY_RAW_VALUES: AssessmentRawValues = {
    pushUps: "",
    invertedRows: "",
    rowModification: "",
    airSquats: "",
    plank: "",
    wallSit: "",
    capacityRounds: "",
    capacityReps: "",
};

function numberValue(raw: string): number | null {
    if (raw.trim() === "") return null;
    const value = Number(raw);
    return Number.isInteger(value) && value >= 0 ? value : null;
}

export type AssessmentSubmissionResult =
    | { ok: true; results: AssessmentResult[] }
    | { ok: false; error: string };

/**
 * Maps raw form field values to the AssessmentResult[] payload, validating
 * only the fields the given assessment actually defines. Preserves the
 * exact result shape/order emitted today for Phase 1 and Phase 2.
 */
export function buildAssessmentSubmission(
    assessment: Assessment,
    raw: AssessmentRawValues,
): AssessmentSubmissionResult {
    const results: AssessmentResult[] = [];
    const invalid = (): AssessmentSubmissionResult => ({
        ok: false,
        error: `Enter all ${numberWord(
            assessment.exercises.length,
        )} assessment results before saving.`,
    });

    for (const exercise of assessment.exercises) {
        switch (exercise.exercise) {
            case "push-up": {
                const value = numberValue(raw.pushUps);
                if (value === null) return invalid();
                results.push({
                    exercise: "push-up",
                    resultType: "repetitions",
                    value: String(value),
                });
                break;
            }
            case "air-squat": {
                const value = numberValue(raw.airSquats);
                if (value === null) return invalid();
                results.push({
                    exercise: "air-squat",
                    resultType: "repetitions",
                    value: String(value),
                });
                break;
            }
            case "inverted-row": {
                const value = numberValue(raw.invertedRows);
                if (value === null) return invalid();
                results.push({
                    exercise: "inverted-row",
                    resultType: "repetitions",
                    value: String(value),
                    modification: raw.rowModification.trim() || "Standard",
                });
                break;
            }
            case "plank": {
                const value = raw.plank.trim();
                if (value === "") return invalid();
                results.push({
                    exercise: "plank",
                    resultType: "timed",
                    value,
                });
                break;
            }
            case "wall-sit": {
                const value = raw.wallSit.trim();
                if (value === "") return invalid();
                results.push({
                    exercise: "wall-sit",
                    resultType: "timed",
                    value,
                });
                break;
            }
            case "phase-2-work-capacity":
            case "phase-3-work-capacity": {
                const rounds = numberValue(raw.capacityRounds);
                const additionalReps = numberValue(raw.capacityReps);
                if (rounds === null || additionalReps === null) return invalid();
                results.push({
                    exercise: exercise.exercise,
                    resultType: "work-capacity",
                    value: String(rounds),
                    rounds,
                    additionalReps,
                });
                break;
            }
            default:
                return invalid();
        }
    }

    return { ok: true, results };
}

/**
 * Inverse of buildAssessmentSubmission: given a previously saved record's
 * results, reconstructs the raw field values used to repopulate the form.
 */
export function extractRawValuesFromRecord(
    assessment: Assessment,
    results: AssessmentResult[],
): AssessmentRawValues {
    const values: AssessmentRawValues = { ...EMPTY_RAW_VALUES };
    const find = (exercise: string) =>
        results.find((result) => result.exercise === exercise);

    for (const exercise of assessment.exercises) {
        switch (exercise.exercise) {
            case "push-up": {
                const result = find("push-up");
                if (result) values.pushUps = result.value;
                break;
            }
            case "air-squat": {
                const result = find("air-squat");
                if (result) values.airSquats = result.value;
                break;
            }
            case "inverted-row": {
                const result = find("inverted-row");
                if (result) {
                    values.invertedRows = result.value;
                    values.rowModification = result.modification ?? "Standard";
                }
                break;
            }
            case "plank": {
                const result = find("plank");
                if (result) values.plank = result.value;
                break;
            }
            case "wall-sit": {
                const result = find("wall-sit");
                if (result) values.wallSit = result.value;
                break;
            }
            case "phase-2-work-capacity":
            case "phase-3-work-capacity": {
                const result = find(exercise.exercise);
                if (result) {
                    values.capacityRounds = String(result.rounds ?? "");
                    values.capacityReps = String(result.additionalReps ?? "");
                }
                break;
            }
            default:
                break;
        }
    }

    return values;
}
