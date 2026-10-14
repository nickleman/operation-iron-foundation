import { describe, expect, it } from "vitest";
import { phase3Workouts } from "./phase-3";
import { resolvePrescription } from "../lib/prescription";
import type { AssessmentRecord } from "./assessment-types";
import type { ExercisePrescription } from "./training-types";

/**
 * The worked example from the design spec, §6.1:
 * push-up 14, inverted-row 8, air squats 45, plank 75s.
 */
const phase2Record: AssessmentRecord = {
    id: "worked-example",
    assessmentId: "phase-2-assessment",
    date: "2026-10-13T00:00:00.000Z",
    results: [
        { exercise: "push-up", resultType: "repetitions", value: "14" },
        { exercise: "inverted-row", resultType: "repetitions", value: "8" },
        { exercise: "air-squat", resultType: "repetitions", value: "45" },
        { exercise: "plank", resultType: "timed", value: "75" },
    ],
};

const loadLatest = (id: string) =>
    id === "phase-2-assessment" ? phase2Record : null;

function prescriptionsOf(slug: string): ExercisePrescription[] {
    const workout = phase3Workouts.find((w) => w.slug === slug);
    expect(workout, `workout ${slug} should exist`).toBeDefined();
    return workout!.blocks.flatMap((block) => block.exercises);
}

function resolvedFor(slug: string, exercise: string): number {
    const prescription = prescriptionsOf(slug).find(
        (p) => p.exercise === exercise && p.basis !== undefined,
    );
    expect(
        prescription,
        `${slug} should have a scaled ${exercise}`,
    ).toBeDefined();
    return resolvePrescription(prescription!, { loadLatest }).value;
}

describe("phase 3 week 1 resolves to the spec's worked example", () => {
    it("day 1 matches spec §6.1 week 1", () => {
        expect(resolvedFor("phase-3-week-1-day-1", "push-up")).toBe(6);
        expect(resolvedFor("phase-3-week-1-day-1", "air-squat")).toBe(11);
        expect(resolvedFor("phase-3-week-1-day-1", "inverted-row")).toBe(3);
        expect(resolvedFor("phase-3-week-1-day-1", "plank")).toBe(25);
    });

    it("falls back to authored targets with no record", () => {
        const noRecord = { loadLatest: () => null };

        const pushUp = prescriptionsOf("phase-3-week-1-day-1").find(
            (p) => p.exercise === "push-up" && p.basis,
        )!;

        const result = resolvePrescription(pushUp, noRecord);

        expect(result.source).toBe("authored");
        expect(result.value).toBe(pushUp.basis!.min);
    });
});

describe("phase 3 week 2 resolves to the spec's worked example", () => {
    it("day 1 matches spec §6.1 week 2", () => {
        expect(resolvedFor("phase-3-week-2-day-1", "push-up")).toBe(6);
        expect(resolvedFor("phase-3-week-2-day-1", "air-squat")).toBe(13);
        expect(resolvedFor("phase-3-week-2-day-1", "inverted-row")).toBe(4);
        expect(resolvedFor("phase-3-week-2-day-1", "plank")).toBe(30);
    });
});

describe("phase 3 week 3 resolves to the spec's worked example", () => {
    it("day 1 matches spec §6.1 week 3", () => {
        expect(resolvedFor("phase-3-week-3-day-1", "push-up")).toBe(6);
        expect(resolvedFor("phase-3-week-3-day-1", "air-squat")).toBe(12);
        expect(resolvedFor("phase-3-week-3-day-1", "inverted-row")).toBe(3);
        expect(resolvedFor("phase-3-week-3-day-1", "plank")).toBe(30);
    });
});

describe("phase 3 week 1 structure", () => {
    it("has five missions, all 30 minutes and phase 3", () => {
        const week1 = phase3Workouts.filter((w) => w.week === 1);

        expect(week1).toHaveLength(5);
        expect(week1.every((w) => w.duration === 30)).toBe(true);
        expect(week1.every((w) => w.phase === 3)).toBe(true);
        expect(week1.map((w) => w.day)).toEqual([1, 2, 3, 4, 5]);
    });

    it("makes day 3 a recovery day with no scaled prescriptions", () => {
        const day3 = phase3Workouts.find(
            (w) => w.slug === "phase-3-week-1-day-3",
        )!;

        expect(day3.type).toBe("recovery");
        expect(
            day3.blocks.flatMap((b) => b.exercises).some((p) => p.basis),
        ).toBe(false);
    });
});

describe("phase 3 week 2 structure", () => {
    it("has five missions, all 30 minutes and phase 3", () => {
        const week2 = phase3Workouts.filter((w) => w.week === 2);

        expect(week2).toHaveLength(5);
        expect(week2.every((w) => w.duration === 30)).toBe(true);
        expect(week2.every((w) => w.phase === 3)).toBe(true);
        expect(week2.map((w) => w.day)).toEqual([1, 2, 3, 4, 5]);
    });

    it("makes day 3 a recovery day with no scaled prescriptions", () => {
        const day3 = phase3Workouts.find(
            (w) => w.slug === "phase-3-week-2-day-3",
        )!;

        expect(day3.type).toBe("recovery");
        expect(
            day3.blocks.flatMap((b) => b.exercises).some((p) => p.basis),
        ).toBe(false);
    });
});

describe("phase 3 week 3 structure", () => {
    it("has five missions, all 30 minutes and phase 3, day 5 as the checkpoint", () => {
        const week3 = phase3Workouts.filter((w) => w.week === 3);

        expect(week3).toHaveLength(5);
        expect(week3.every((w) => w.duration === 30)).toBe(true);
        expect(week3.every((w) => w.phase === 3)).toBe(true);
        expect(week3.map((w) => w.day)).toEqual([1, 2, 3, 4, 5]);

        const day5 = week3.find((w) => w.day === 5)!;
        expect(day5.type).toBe("assessment");
        expect(
            day5.blocks.flatMap((b) => b.exercises).some((p) => p.basis),
        ).toBe(false);
    });
});

describe("phase 3 week 4 resolves to the spec's worked example", () => {
    it("day 1 falls back to the Phase 2 assessment when no checkpoint is recorded", () => {
        expect(resolvedFor("phase-3-week-4-day-1", "push-up")).toBe(7);
        expect(resolvedFor("phase-3-week-4-day-1", "air-squat")).toBe(14);
        expect(resolvedFor("phase-3-week-4-day-1", "inverted-row")).toBe(4);
        expect(resolvedFor("phase-3-week-4-day-1", "plank")).toBe(35);
    });
});

describe("phase 3 week 4 structure", () => {
    it("has five missions, all 30 minutes and phase 3", () => {
        const week4 = phase3Workouts.filter((w) => w.week === 4);

        expect(week4).toHaveLength(5);
        expect(week4.every((w) => w.duration === 30)).toBe(true);
        expect(week4.every((w) => w.phase === 3)).toBe(true);
        expect(week4.map((w) => w.day)).toEqual([1, 2, 3, 4, 5]);
    });
});

describe("phase 3 week 4 rebases against the checkpoint", () => {
    const checkpointRecord: AssessmentRecord = {
        id: "checkpoint-example",
        assessmentId: "phase-3-checkpoint",
        date: "2026-10-13T00:00:00.000Z",
        results: [
            { exercise: "push-up", resultType: "repetitions", value: "18" },
            { exercise: "air-squat", resultType: "repetitions", value: "52" },
            { exercise: "plank", resultType: "timed", value: "90" },
        ],
    };

    const loadLatestWithCheckpoint = (id: string) => {
        if (id === "phase-3-checkpoint") {
            return checkpointRecord;
        }
        if (id === "phase-2-assessment") {
            return phase2Record;
        }
        return null;
    };

    it("resolves push-up from the checkpoint (18), not the Phase 2 assessment (14)", () => {
        const pushUp = prescriptionsOf("phase-3-week-4-day-1").find(
            (p) => p.exercise === "push-up" && p.basis,
        )!;

        const result = resolvePrescription(pushUp, {
            loadLatest: loadLatestWithCheckpoint,
        });

        // 18 * 50% = 9
        expect(result.value).toBe(9);
        expect(result.reference?.value).toBe(18);
        expect(result.reference?.assessmentId).toBe("phase-3-checkpoint");
    });

    it("still resolves inverted-row from the Phase 2 assessment, since the checkpoint has no inverted-row result", () => {
        const invertedRow = prescriptionsOf("phase-3-week-4-day-1").find(
            (p) => p.exercise === "inverted-row" && p.basis,
        )!;

        const result = resolvePrescription(invertedRow, {
            loadLatest: loadLatestWithCheckpoint,
        });

        // 8 * 50% = 4
        expect(result.value).toBe(4);
        expect(result.reference?.value).toBe(8);
        expect(result.reference?.assessmentId).toBe("phase-2-assessment");
    });
});

describe("phase 3 week 5 resolves to the spec's worked example", () => {
    it("day 1 falls back to the Phase 2 assessment when no checkpoint is recorded", () => {
        expect(resolvedFor("phase-3-week-5-day-1", "push-up")).toBe(8);
        expect(resolvedFor("phase-3-week-5-day-1", "air-squat")).toBe(16);
        expect(resolvedFor("phase-3-week-5-day-1", "inverted-row")).toBe(4);
        expect(resolvedFor("phase-3-week-5-day-1", "plank")).toBe(40);
    });
});

describe("phase 3 week 5 structure", () => {
    it("has five missions, all 30 minutes and phase 3", () => {
        const week5 = phase3Workouts.filter((w) => w.week === 5);

        expect(week5).toHaveLength(5);
        expect(week5.every((w) => w.duration === 30)).toBe(true);
        expect(week5.every((w) => w.phase === 3)).toBe(true);
        expect(week5.map((w) => w.day)).toEqual([1, 2, 3, 4, 5]);
    });
});

describe("phase 3 week 6 resolves to the spec's worked example", () => {
    it("day 1 falls back to the Phase 2 assessment when no checkpoint is recorded", () => {
        expect(resolvedFor("phase-3-week-6-day-1", "push-up")).toBe(4);
        expect(resolvedFor("phase-3-week-6-day-1", "air-squat")).toBe(9);
        expect(resolvedFor("phase-3-week-6-day-1", "plank")).toBe(20);
    });

    it("clamps inverted-row up to its floor of 3 even though 30% of 8 rounds to 2", () => {
        expect(resolvedFor("phase-3-week-6-day-1", "inverted-row")).toBe(3);
    });
});

describe("phase 3 week 6 day 1 carries the displaced scapular-pull", () => {
    it("places an authored scapular-pull immediately after inverted-row, with no basis", () => {
        const exercises = prescriptionsOf("phase-3-week-6-day-1");
        const invertedRowIndex = exercises.findIndex(
            (p) => p.exercise === "inverted-row",
        );
        const scapularPullIndex = exercises.findIndex(
            (p) => p.exercise === "scapular-pull",
        );

        expect(scapularPullIndex).toBe(invertedRowIndex + 1);

        const scapularPull = exercises[scapularPullIndex];
        expect(scapularPull.target).toBe(6);
        expect(scapularPull.unit).toBe("reps");
        expect(scapularPull.basis).toBeUndefined();
    });

    it("does not add scapular-pull to day 2", () => {
        const day2Exercises = prescriptionsOf("phase-3-week-6-day-2");
        expect(
            day2Exercises.some((p) => p.exercise === "scapular-pull"),
        ).toBe(false);
    });
});

describe("phase 3 week 6 structure", () => {
    it("has five missions, all 30 minutes and phase 3, days 4 and 5 as the two assessments", () => {
        const week6 = phase3Workouts.filter((w) => w.week === 6);

        expect(week6).toHaveLength(5);
        expect(week6.every((w) => w.duration === 30)).toBe(true);
        expect(week6.every((w) => w.phase === 3)).toBe(true);
        expect(week6.map((w) => w.day)).toEqual([1, 2, 3, 4, 5]);

        const day4 = week6.find((w) => w.day === 4)!;
        const day5 = week6.find((w) => w.day === 5)!;

        expect(day4.type).toBe("assessment");
        expect(day5.type).toBe("assessment");

        expect(
            day4.blocks.flatMap((b) => b.exercises).some((p) => p.basis),
        ).toBe(false);
        expect(
            day5.blocks.flatMap((b) => b.exercises).some((p) => p.basis),
        ).toBe(false);
    });
});

describe("the whole Phase 3 program", () => {
    it("has exactly 30 missions across six weeks of five missions each", () => {
        expect(phase3Workouts).toHaveLength(30);

        for (let week = 1; week <= 6; week++) {
            const missions = phase3Workouts.filter((w) => w.week === week);
            expect(missions, `week ${week}`).toHaveLength(5);
        }
    });
});

describe("the display regex rewrites only the target number", () => {
    const rewrite = (authored: string, value: number) =>
        authored.replace(/(\d+)(?!.*\d)/, String(value));

    it("rewrites reps without touching the set count", () => {
        expect(rewrite("1 × 5 reps", 6)).toBe("1 × 6 reps");
        expect(rewrite("3 × 10 reps", 16)).toBe("3 × 16 reps");
    });

    it("rewrites multi-digit seconds", () => {
        expect(rewrite("1 × 25 seconds", 40)).toBe("1 × 40 seconds");
    });
});
