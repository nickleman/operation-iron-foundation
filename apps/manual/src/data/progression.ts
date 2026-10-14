import { phase2Workouts } from "./phase-2";
import { phase3Workouts } from "./phase-3";
import {
    phase2Assessment,
    phase3AssessmentCapacity,
    phase3AssessmentStrength,
} from "./assessments";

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
    nextPhaseId: "phase-2",
};

export const phase2: ProgramPhase = {
    id: "phase-2",
    name: "Development",
    weeks: [1, 2, 3, 4],
    assessmentId: "phase-2-assessment",
    nextPhaseId: "phase-3",
};

export const phase3: ProgramPhase = {
    id: "phase-3",
    name: "Operational Readiness",
    weeks: [1, 2, 3, 4, 5, 6],
    assessmentId: "phase-3-assessment-strength",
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

export const phase2Missions: ProgramMission[] =
    phase2Workouts.map((workout) => ({
        phaseId: "phase-2",
        week: workout.week,
        workoutSlug: workout.slug,
    }));

export const phase3Missions: ProgramMission[] =
    phase3Workouts.map((workout) => ({
        phaseId: "phase-3",
        week: workout.week,
        workoutSlug: workout.slug,
    }));

export const phase1Assessment: PhaseAssessment = {
    phaseId: "phase-1",
    assessmentId: "phase-1-assessment",
};

export function getPhase(
    phaseId: string,
): ProgramPhase | null {
    if (phaseId === phase1.id) {
        return phase1;
    }

    if (phaseId === phase2.id) {
        return phase2;
    }

    if (phaseId === phase3.id) {
        return phase3;
    }

    return null;
}

export function getWeek(
    phaseId: string,
    weekNumber: number,
): ProgramWeek | null {
    if (phaseId === phase1.id) {
        return (
            phase1Weeks.find(
                (week) => week.week === weekNumber,
            ) ?? null
        );
    }

    if (phaseId === phase2.id) {
        const missionSlugs = phase2Missions
            .filter((mission) => mission.week === weekNumber)
            .map((mission) => mission.workoutSlug);

        if (missionSlugs.length === 0) {
            return null;
        }

        return {
            phaseId,
            week: weekNumber,
            missionSlugs,
        };
    }

    if (phaseId === phase3.id) {
        const missionSlugs = phase3Missions
            .filter((mission) => mission.week === weekNumber)
            .map((mission) => mission.workoutSlug);

        if (missionSlugs.length === 0) {
            return null;
        }

        return {
            phaseId,
            week: weekNumber,
            missionSlugs,
        };
    }

    return null;
}

export function getMission(
    workoutSlug: string,
): ProgramMission | null {
    return (
        [
            ...phase1Missions,
            ...phase2Missions,
            ...phase3Missions,
        ].find((mission) => mission.workoutSlug === workoutSlug) ?? null
    );
}

export function getAssessmentsForPhase(
    phaseId: string,
): PhaseAssessment[] {
    if (phaseId === phase1.id) {
        return [phase1Assessment];
    }

    if (phaseId === phase2.id) {
        return [
            {
                phaseId: phase2.id,
                assessmentId: phase2Assessment.id,
            },
        ];
    }

    if (phaseId === phase3.id) {
        return [
            {
                phaseId: phase3.id,
                assessmentId: phase3AssessmentStrength.id,
            },
            {
                phaseId: phase3.id,
                assessmentId: phase3AssessmentCapacity.id,
            },
        ];
    }

    return [];
}

export function getAssessmentForPhase(
    phaseId: string,
): PhaseAssessment | null {
    return getAssessmentsForPhase(phaseId)[0] ?? null;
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

export function getMissionsForPhase(
    phaseId: string,
): ProgramMission[] {
    return [
        ...phase1Missions,
        ...phase2Missions,
        ...phase3Missions,
    ].filter((mission) => mission.phaseId === phaseId);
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
        status: "assessed",
    };
}

export function getProgressionGuidance(
    phaseId: string,
): ReadinessGuidance {
    const readiness = getReadiness(phaseId);

    switch (readiness.status) {
        case "assessed":
            return {
                status: "assessed",
                guidance:
                    "Review the recorded assessment results and training-completion evidence when determining progression",
            };

        case "not-assessed":
        default:
            return {
                status: "not-assessed",
                guidance:
                    "Complete the phase assessment before reviewing progression evidence.",
            };
    }
}
