import type {
    PhaseAssessment,
    ProgramMission,
    ProgramPhase,
    ProgramWeek,
} from "./progression-types";

import {
    loadAssessmentHistoryFor,
} from "../lib/assessment-records";

import type {
    Readiness,
    ReadinessGuidance,
} from "./progression-types";

export const phase1: ProgramPhase = {
    id: "phase-1",
    name: "Foundations",
    weeks: [1, 2, 3, 4],
    assessmentId: "phase-1-assessment",
};

export const phase1Weeks: ProgramWeek[] = [
    {
        phaseId: "phase-1",
        week: 1,
        missionSlugs: [
            "week-1-day-1",
            "week-1-day-2",
            "week-1-day-3",
            "week-1-day-4",
            "week-1-day-5",
        ],
    },
    {
        phaseId: "phase-1",
        week: 2,
        missionSlugs: [
            "week-2-day-1",
            "week-2-day-2",
            "week-2-day-3",
            "week-2-day-4",
            "week-2-day-5",
        ],
    },
    {
        phaseId: "phase-1",
        week: 3,
        missionSlugs: [
            "week-3-day-1",
            "week-3-day-2",
            "week-3-day-3",
            "week-3-day-4",
            "week-3-day-5",
        ],
    },
    {
        phaseId: "phase-1",
        week: 4,
        missionSlugs: [
            "week-4-day-1",
            "week-4-day-2",
            "week-4-day-3",
            "week-4-day-4",
            "week-4-day-5",
        ],
    },
];

export const phase1Missions: ProgramMission[] =
    phase1Weeks.flatMap((week) =>
        week.missionSlugs.map((workoutSlug) => ({
            phaseId: week.phaseId,
            week: week.week,
            workoutSlug,
        })),
    );

export const phase1Assessment: PhaseAssessment = {
    phaseId: "phase-1",
    assessmentId: "phase-1-assessment",
};

export function getPhase(
    phaseId: string,
): ProgramPhase | null {
    return phaseId === phase1.id ? phase1 : null;
}

export function getWeek(
    phaseId: string,
    weekNumber: number,
): ProgramWeek | null {
    if (phaseId !== phase1.id) {
        return null;
    }

    return (
        phase1Weeks.find(
            (week) => week.week === weekNumber,
        ) ?? null
    );
}

export function getMission(
    workoutSlug: string,
): ProgramMission | null {
    return (
        phase1Missions.find(
            (mission) => mission.workoutSlug === workoutSlug,
        ) ?? null
    );
}

export function getAssessmentForPhase(
    phaseId: string,
): PhaseAssessment | null {
    if (phaseId !== phase1.id) {
        return null;
    }

    return phase1Assessment;
}

export function getNextPhase(
    phaseId: string,
): ProgramPhase | null {
    const phase = getPhase(phaseId);

    if (!phase?.nextPhaseId) {
        return null;
    }

    return getPhase(phase.nextPhaseId);
}

export function getReadiness(
    phaseId: string,
): Readiness {
    const assessment = getAssessmentForPhase(phaseId);

    if (!assessment) {
        return {
            phaseId,
            assessmentId: "",
            status: "not-assessed",
        };
    }

    const history = loadAssessmentHistoryFor(
        assessment.assessmentId,
    );

    const latest = history[0];

    if (!latest) {
        return {
            phaseId,
            assessmentId: assessment.assessmentId,
            status: "not-assessed",
        };
    }

    return {
        phaseId,
        assessmentId: assessment.assessmentId,
        assessmentRecordId: latest.id,
        status: "needs-work",
    };
}

export function getProgressionGuidance(
    phaseId: string,
): ReadinessGuidance {
    const readiness = getReadiness(phaseId);

    switch (readiness.status) {
        case "ready":
            return {
                status: "ready",
                guidance:
                    "Review assessment results and proceed to the next phase.",
            };

        case "needs-work":
            return {
                status: "needs-work",
                guidance:
                    "Review assessment results and continue building the foundation before progressing.",
            };

        case "not-assessed":
        default:
            return {
                status: "not-assessed",
                guidance:
                    "Complete the phase assessment before determining readiness for progression.",
            };
    }
}
