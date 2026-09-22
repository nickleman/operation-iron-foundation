import { getAssessmentForPhase, getMissionsForPhase } from "../data/progression";
import {
    loadAssessmentHistoryFor,
} from "./assessment-records";
import {
    loadTrainingRecord,
} from "./training-records";

export function arePhaseMissionsComplete(
    phaseId: string,
): boolean {
    const missions = getMissionsForPhase(phaseId);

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
    const assessment = getAssessmentForPhase(phaseId);

    if (!assessment) {
        return false;
    }

    const history = loadAssessmentHistoryFor(
        assessment.assessmentId,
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
