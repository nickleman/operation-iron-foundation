const STORAGE_PREFIX = "iron-foundation:";

export interface RecordsExport {
    version: 1;
    exportedAt: string;
    entries: Record<string, string>;
}

export function serializeRecords(
    entries: Record<string, string>,
): string {
    const payload: RecordsExport = {
        version: 1,
        exportedAt: new Date().toISOString(),
        entries,
    };

    return JSON.stringify(payload, null, 2);
}

export function parseRecordsExport(
    json: string,
): RecordsExport | null {
    try {
        const parsed: unknown = JSON.parse(json);

        if (typeof parsed !== "object" || parsed === null) {
            return null;
        }

        const candidate = parsed as Record<string, unknown>;

        if (candidate.version !== 1) {
            return null;
        }

        const entries = candidate.entries;

        if (typeof entries !== "object" || entries === null) {
            return null;
        }

        for (const value of Object.values(entries)) {
            if (typeof value !== "string") {
                return null;
            }
        }

        return {
            version: 1,
            exportedAt:
                typeof candidate.exportedAt === "string"
                    ? candidate.exportedAt
                    : "",
            entries: entries as Record<string, string>,
        };
    } catch {
        return null;
    }
}

export function collectRecords(): Record<string, string> {
    if (typeof localStorage === "undefined") {
        return {};
    }

    const entries: Record<string, string> = {};

    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);

        if (!key || !key.startsWith(STORAGE_PREFIX)) {
            continue;
        }

        const value = localStorage.getItem(key);

        if (value !== null) {
            entries[key] = value;
        }
    }

    return entries;
}

export function restoreRecords(data: RecordsExport): number {
    if (typeof localStorage === "undefined") {
        return 0;
    }

    let restored = 0;

    for (const [key, value] of Object.entries(data.entries)) {
        if (!key.startsWith(STORAGE_PREFIX)) {
            continue;
        }

        try {
            localStorage.setItem(key, value);
            restored += 1;
        } catch {
            // Storage may be unavailable, blocked, or full.
        }
    }

    return restored;
}
