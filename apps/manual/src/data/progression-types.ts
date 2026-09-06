export interface ProgramPhase {
    id: string;
    name: string;
    weeks: number[];
    assessmentId?: string;
    nextPhaseId?: string;
}

export interface ProgramWeek {
    phaseId: string;
    week: number;
    missionSlugs: string[];
}

export interface ProgramMission {
    phaseId: string;
    week: number;
    workoutSlug: string;
}

export interface PhaseAssessment {
    phaseId: string;
    assessmentId: string;
}

export type ReadinessStatus =
    | "not-assessed"
    | "ready"
    | "needs-work";

export interface Readiness {
    phaseId: string;
    assessmentId: string;
    assessmentRecordId?: string;
    status: ReadinessStatus;
}

export interface ReadinessGuidance {
    status: ReadinessStatus;
    guidance: string;
}

export interface ProgressionGuidance {
    phaseId: string;
    nextPhaseId?: string;
    readiness: ReadinessStatus;
    guidance: string;
}
