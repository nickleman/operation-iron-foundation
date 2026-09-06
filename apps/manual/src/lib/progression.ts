import { phase1Assessment } from "../data/assessments";
import { phase1Missions } from "../data/progression";
import {
    loadAssessmentHistoryFor,
} from "./assessment-records";
import {
    loadTrainingRecord,
} from "./training-records";

export function arePhaseMissionsComplete(
    phaseId: string,
): boolean {
    const missions = phase1Missions.filter(
        (mission) => mission.phaseId === phaseId,
    );

    if (missions.length === 0) {
        return false;
    }

    return missions.every((mission) => {
        const record = loadTrainingRecord(
            mission.workoutSlug,
        );

        return record?.completed === true;
    });
}

export function isPhaseAssessmentComplete(
    phaseId: string,
): boolean {
    if (phaseId !== "phase-1") {
        return false;
    }

    const history = loadAssessmentHistoryFor(
        phase1Assessment.id,
    );

    return history.length > 0;
}

export function isPhaseComplete(
    phaseId: string,
): boolean {
    return (
        arePhaseMissionsComplete(phaseId) &&
        isPhaseAssessmentComplete(phaseId)
    );
}
