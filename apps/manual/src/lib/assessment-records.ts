import type {
    AssessmentRecord,
    AssessmentResult,
    AssessmentResultHistoryEntry,
} from "../data/assessment-types";

const STORAGE_PREFIX = "iron-foundation:assessment:";

function storageKey(recordId: string): string {
    return `${STORAGE_PREFIX}${recordId}`;
}

export function loadAssessmentRecord(
    id: string,
): AssessmentRecord | null {
    if (typeof localStorage === "undefined") {
        return null;
    }

    try {
        const stored = localStorage.getItem(storageKey(id));

        if (!stored) {
            return null;
        }

        const parsed: unknown = JSON.parse(stored);

        return isAssessmentRecord(parsed) ? parsed : null;
    } catch {
        return null;
    }
}

export function saveAssessmentRecord(
    record: AssessmentRecord,
): void {
    if (typeof localStorage === "undefined") {
        return;
    }

    try {
        localStorage.setItem(
            storageKey(record.id),
            JSON.stringify(record),
        );
    } catch {
        // Ignore unavailable or full storage.
    }
}

export function clearAssessmentRecord(
    recordId: string,
): void {
    if (typeof localStorage === "undefined") {
        return;
    }

    try {
        localStorage.removeItem(storageKey(recordId));
    } catch {
        // Ignore unavailable storage.
    }
}

export function loadAssessmentHistory(): AssessmentRecord[] {
    if (typeof localStorage === "undefined") {
        return [];
    }

    const records: AssessmentRecord[] = [];

    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);

        if (
            !key ||
            !key.startsWith(STORAGE_PREFIX)
        ) {
            continue;
        }

        const recordId = key.slice(
            STORAGE_PREFIX.length,
        );

        const record = loadAssessmentRecord(recordId);

        if (record) {
            records.push(record);
        }
    }

    return records.sort(
        (a, b) =>
            new Date(b.date).getTime() -
            new Date(a.date).getTime(),
    );
}

export function loadAssessmentHistoryFor(
    assessmentId: string,
): AssessmentRecord[] {
    return loadAssessmentHistory().filter(
        (record) => record.assessmentId === assessmentId,
    );
}

export function getAssessmentResult(
    record: AssessmentRecord,
    exercise: string,
): AssessmentResult | null {
    return (
        record.results.find(
            (result) => result.exercise === exercise,
        ) ?? null
    );
}

export function getPersonalBest(
    assessmentId: string,
    exercise: string,
): AssessmentResult | null {
    const records = loadAssessmentHistoryFor(assessmentId);

    const results = records
        .map((record) =>
            getAssessmentResult(record, exercise),
        )
        .filter(
            (result): result is AssessmentResult =>
                result !== null,
        );

    if (results.length === 0) {
        return null;
    }

    const resultType = results[0].resultType;

    if (resultType === "repetitions") {
        return results.reduce((best, current) =>
            Number(current.value) > Number(best.value)
                ? current
                : best,
        );
    }

    if (resultType === "timed") {
        return results.reduce((best, current) =>
            parseDuration(current.value) >
                parseDuration(best.value)
                ? current
                : best,
        );
    }

    return results.reduce((best, current) =>
        compareWorkCapacity(current, best) > 0
            ? current
            : best,
    );
}

export function getAssessmentProgression(
    assessmentId: string,
    exercise: string,
): AssessmentRecord[] {
    return loadAssessmentHistoryFor(assessmentId)
        .filter(
            (record) =>
                getAssessmentResult(record, exercise) !== null,
        )
        .sort(
            (a, b) =>
                new Date(a.date).getTime() -
                new Date(b.date).getTime(),
        );
}

function compareWorkCapacity(
    current: AssessmentResult,
    best: AssessmentResult,
): number {
    const currentRounds = (current.rounds ?? Number(current.value)) || 0;
    const bestRounds = (best.rounds ?? Number(best.value)) || 0;

    if (currentRounds !== bestRounds) {
        return currentRounds - bestRounds;
    }

    return (current.additionalReps ?? 0) - (best.additionalReps ?? 0);
}

export function parseDuration(value: string): number {
    const parts = value.split(":").map(Number);

    if (parts.length === 2) {
        return parts[0] * 60 + parts[1];
    }

    if (parts.length === 3) {
        return (
            parts[0] * 3600 +
            parts[1] * 60 +
            parts[2]
        );
    }

    return Number(value);
}

export function saveAssessmentResult(
    recordId: string,
    exercise: string,
    resultType: AssessmentResult["resultType"],
    value: string,
): void {
    const record = loadAssessmentRecord(recordId);

    if (!record) {
        return;
    }

    const result: AssessmentResult = {
        exercise,
        resultType,
        value,
    };

    const resultIndex = record.results.findIndex(
        (existing) => existing.exercise === exercise,
    );

    if (resultIndex >= 0) {
        record.results[resultIndex] = result;
    } else {
        record.results.push(result);
    }

    saveAssessmentRecord(record);
}

export function loadAssessmentResult(
    recordId: string,
    exercise: string,
): AssessmentResult | null {
    const record = loadAssessmentRecord(recordId);

    if (!record) {
        return null;
    }

    return (
        record.results.find(
            (result) => result.exercise === exercise,
        ) ?? null
    );
}

export function clearAssessmentResult(
    recordId: string,
    exercise: string,
): void {
    const record = loadAssessmentRecord(recordId);

    if (!record) {
        return;
    }

    record.results = record.results.filter(
        (result) => result.exercise !== exercise,
    );

    saveAssessmentRecord(record);
}

export function loadAssessmentResultHistory(
    assessmentId: string,
    exercise: string,
): AssessmentResultHistoryEntry[] {
    return loadAssessmentHistoryFor(assessmentId)
        .sort(
            (a, b) =>
                new Date(a.date).getTime() -
                new Date(b.date).getTime(),
        )
        .map((record) => {
            const result = getAssessmentResult(
                record,
                exercise,
            );

            return result
                ? {
                    date: record.date,
                    result,
                }
                : null;
        })
        .filter(
            (
                entry,
            ): entry is AssessmentResultHistoryEntry =>
                entry !== null,
        );
}

function isAssessmentRecord(value: unknown): value is AssessmentRecord {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const record = value as Record<string, unknown>;

    // Validate every required AssessmentRecord field here.
    // Keep this aligned with the AssessmentRecord interface.
    if (
        typeof record.id !== "string" ||
        typeof record.assessmentId !== "string" ||
        typeof record.date !== "string" ||
        Number.isNaN(Date.parse(record.date)) ||
        !Array.isArray(record.results)
    ) {
        return false;
    }

    if (record.notes !== undefined && typeof record.notes !== "string") {
        return false;
    }

    return record.results.every((result) => {
        if (typeof result !== "object" || result === null) {
            return false;
        }

        const entry = result as Record<string, unknown>;

        return (
            typeof entry.exercise === "string" &&
            (entry.resultType === "repetitions" ||
                entry.resultType === "timed" ||
                entry.resultType === "work-capacity") &&
            typeof entry.value === "string" &&
            (entry.modification === undefined ||
                typeof entry.modification === "string") &&
            (entry.rounds === undefined ||
                typeof entry.rounds === "number") &&
            (entry.additionalReps === undefined ||
                typeof entry.additionalReps === "number")
        );
    });
}
