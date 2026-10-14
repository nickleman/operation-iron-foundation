import { describe, expect, it } from "vitest";
import {
    parseRecordsExport,
    serializeRecords,
} from "./records-transfer";

describe("serializeRecords", () => {
    it("produces a versioned payload containing the entries", () => {
        const json = serializeRecords({
            "iron-foundation:assessment:abc": '{"id":"abc"}',
        });

        const parsed = JSON.parse(json);

        expect(parsed.version).toBe(1);
        expect(parsed.entries["iron-foundation:assessment:abc"]).toBe(
            '{"id":"abc"}',
        );
        expect(typeof parsed.exportedAt).toBe("string");
    });
});

describe("parseRecordsExport", () => {
    it("round-trips a serialized payload", () => {
        const entries = { "iron-foundation:training:week-1-day-1": "{}" };

        expect(parseRecordsExport(serializeRecords(entries))?.entries).toEqual(
            entries,
        );
    });

    it("returns null for malformed json", () => {
        expect(parseRecordsExport("{not json")).toBeNull();
    });

    it("returns null for an unknown version", () => {
        expect(
            parseRecordsExport(
                JSON.stringify({ version: 99, exportedAt: "", entries: {} }),
            ),
        ).toBeNull();
    });

    it("returns null when entries is not an object of strings", () => {
        expect(
            parseRecordsExport(
                JSON.stringify({
                    version: 1,
                    exportedAt: "",
                    entries: { key: 42 },
                }),
            ),
        ).toBeNull();
    });
});
