export interface TrainingRecord {
    completed: boolean;
    effort: string;
    pushUps: string;
    plank: string;
    airSquats: string;
    notes: string;
    updatedAt: string;
}

export interface TrainingHistoryEntry extends TrainingRecord {
    workoutSlug: string;
}

const STORAGE_PREFIX = "iron-foundation:training:";
const CHECKLIST_STORAGE_PREFIX = "iron-foundation:checklist:";

function storageKey(workoutSlug: string): string {
    return `${STORAGE_PREFIX}${workoutSlug}`;
}

export function loadTrainingRecord(workoutSlug: string): TrainingRecord | null {
    if (typeof localStorage === "undefined") {
        return null;
    }

    try {
        const stored = localStorage.getItem(storageKey(workoutSlug));

        if (!stored) {
            return null;
        }

        const parsed: unknown = JSON.parse(stored);

        return isTrainingRecord(parsed) ? parsed : null;
    } catch {
        return null;
    }
}

export function saveTrainingRecord(
    workoutSlug: string,
    record: TrainingRecord
): void {
    if (typeof localStorage === "undefined") {
        return;
    }

    try {
        localStorage.setItem(
            storageKey(workoutSlug),
            JSON.stringify({
                ...record,
                updatedAt: new Date().toISOString(),
            })
        );
    } catch {
        // Storage may be unavailable, blocked, or full.
        // Training should continue to function without persistence.
    }
}

export function clearTrainingRecord(
    workoutSlug: string
): void {
    if (typeof localStorage === "undefined") {
        return;
    }

    try {
        localStorage.removeItem(storageKey(workoutSlug));
    } catch {
        // Ignore unavailable storage
    }
}

export function loadTrainingHistory(): TrainingHistoryEntry[] {
    if (typeof localStorage === "undefined") {
        return [];
    }

    const entries: TrainingHistoryEntry[] = [];

    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);

        if (!key || !key.startsWith(STORAGE_PREFIX)) {
            continue;
        }

        const workoutSlug = key.slice(STORAGE_PREFIX.length);
        const record = loadTrainingRecord(workoutSlug);

        if (record) {
            entries.push({
                workoutSlug,
                ...record,
            });
        }
    }

    return entries.sort(
        (a, b) =>
            new Date(b.updatedAt).getTime() -
            new Date(a.updatedAt).getTime()
    );
}

function checklistStorageKey(
    workoutSlug: string,
    exerciseSlug: string,
    index: number,
): string {
    return `${CHECKLIST_STORAGE_PREFIX}${workoutSlug}:${exerciseSlug}:${index}`;
}

export function loadChecklistItem(
    workoutSlug: string,
    exerciseSlug: string,
    index: number,
): boolean {
    if (typeof localStorage === "undefined") {
        return false;
    }

    try {
        return localStorage.getItem(
            checklistStorageKey(workoutSlug, exerciseSlug, index),
        ) === "true";
    } catch {
        return false;
    }
}

export function saveChecklistItem(
    workoutSlug: string,
    exerciseSlug: string,
    index: number,
    completed: boolean,
): void {
    if (typeof localStorage === "undefined") {
        return;
    }

    try {
        localStorage.setItem(
            checklistStorageKey(workoutSlug, exerciseSlug, index),
            String(completed),
        );
    } catch {
        // Ignore unavailable storage.
    }
}

function isTrainingRecord(value: unknown): value is TrainingRecord {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const record = value as Record<string, unknown>;

    return (
        typeof record.completed === "boolean" &&
        typeof record.effort === "string" &&
        typeof record.pushUps === "string" &&
        typeof record.plank === "string" &&
        typeof record.airSquats === "string" &&
        typeof record.notes === "string" &&
        typeof record.updatedAt === "string" &&
        !Number.isNaN(Date.parse(record.updatedAt))
    );
}

