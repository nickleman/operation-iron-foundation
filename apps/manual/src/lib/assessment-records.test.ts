import { describe, expect, it } from "vitest";
import { getAssessmentResult, parseDuration } from "./assessment-records";
import type { AssessmentRecord } from "../data/assessment-types";

const record: AssessmentRecord = {
    id: "test-record",
    assessmentId: "phase-2-assessment",
    date: "2026-10-13T00:00:00.000Z",
    results: [
        { exercise: "push-up", resultType: "repetitions", value: "14" },
        { exercise: "plank", resultType: "timed", value: "75" },
    ],
};

describe("getAssessmentResult", () => {
    it("returns the result matching the exercise", () => {
        expect(getAssessmentResult(record, "push-up")?.value).toBe("14");
    });

    it("returns null for an exercise with no result", () => {
        expect(getAssessmentResult(record, "inverted-row")).toBeNull();
    });
});

describe("parseDuration", () => {
    it("parses a plain seconds value", () => {
        expect(parseDuration("75")).toBe(75);
    });

    it("parses an mm:ss value", () => {
        expect(parseDuration("1:15")).toBe(75);
    });

    it("parses an hh:mm:ss value", () => {
        expect(parseDuration("1:02:03")).toBe(3723);
    });

    it("returns NaN for an unparseable value", () => {
        expect(parseDuration("not a number")).toBeNaN();
    });
});
