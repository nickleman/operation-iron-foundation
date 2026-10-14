import { describe, expect, it } from "vitest";
import {
    getAssessmentForPhase,
    getAssessmentsForPhase,
    getMission,
    getMissionsForPhase,
    getNextPhase,
    getPhase,
    getWeek,
} from "./progression";

describe("phase 1 and 2 progression is preserved", () => {
    it("still resolves phase 1 and its 20 missions", () => {
        expect(getPhase("phase-1")?.name).toBe("Foundations");
        expect(getMissionsForPhase("phase-1")).toHaveLength(20);
    });

    it("still resolves phase 2 and its 20 missions", () => {
        expect(getPhase("phase-2")?.name).toBe("Development");
        expect(getMissionsForPhase("phase-2")).toHaveLength(20);
    });

    it("keeps a single assessment for phases 1 and 2", () => {
        expect(getAssessmentsForPhase("phase-1")).toHaveLength(1);
        expect(getAssessmentsForPhase("phase-2")).toHaveLength(1);
        expect(getAssessmentForPhase("phase-1")?.assessmentId).toBe(
            "phase-1-assessment",
        );
        expect(getAssessmentForPhase("phase-2")?.assessmentId).toBe(
            "phase-2-assessment",
        );
    });

    it("still resolves a phase 1 and a phase 2 mission", () => {
        expect(getMission("week-1-day-1")?.phaseId).toBe("phase-1");
        expect(getMission("phase-2-week-1-day-1")?.phaseId).toBe("phase-2");
    });
});

describe("phase 3 is registered", () => {
    it("resolves the phase", () => {
        expect(getPhase("phase-3")?.name).toBe("Operational Readiness");
        expect(getPhase("phase-3")?.weeks).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it("links phase 2 to phase 3", () => {
        expect(getNextPhase("phase-2")?.id).toBe("phase-3");
    });

    it("resolves week 1 missions", () => {
        expect(getWeek("phase-3", 1)?.missionSlugs).toEqual([
            "phase-3-week-1-day-1",
            "phase-3-week-1-day-2",
            "phase-3-week-1-day-3",
            "phase-3-week-1-day-4",
            "phase-3-week-1-day-5",
        ]);
    });

    it("resolves an individual mission", () => {
        expect(getMission("phase-3-week-1-day-1")?.phaseId).toBe("phase-3");
    });

    it("requires both phase 3 assessments, not the checkpoint", () => {
        const ids = getAssessmentsForPhase("phase-3").map(
            (a) => a.assessmentId,
        );

        expect(ids).toEqual([
            "phase-3-assessment-strength",
            "phase-3-assessment-capacity",
        ]);
        expect(ids).not.toContain("phase-3-checkpoint");
    });
});
