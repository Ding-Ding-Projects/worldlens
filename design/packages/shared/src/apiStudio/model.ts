export interface RequestDraft {
    name: string;
    folder: string;
    method: string;
    url: string;
    headers: string;
    body: string;
    expected: number;
    assertion: string;
    example: string;
}
export interface Collection {
    name: string;
    requests: RequestDraft[];
}
export type Variables = Record<string, string>;

export function blank(): RequestDraft {
    return { name: "New request", folder: "", method: "GET", url: "{{baseUrl}}/", headers: "Accept: application/json",
        body: "", expected: 200, assertion: "", example: "" };
}

export const example: Collection = {
    name: "Worldlens / Example collection · v1",
    requests: [
        { ...blank(), name: "Inspect map health", folder: "Map readiness", url: "{{baseUrl}}/health",
            assertion: "ready=true", example: '{"ready":true,"authentication":"required","access":"configured","operationId":null,"contextFingerprint":null}' },
        { ...blank(), name: "Inspect session", folder: "Map readiness", url: "{{baseUrl}}/bridge/managed-session",
            assertion: "required=true", example: '{"required":true,"signedIn":false,"state":"configured"}' },
        { ...blank(), name: "Verify anonymous restriction", folder: "Annotations",
            url: "{{baseUrl}}/bridge/annotations?projectId=sample&mapId=world&dimension=overworld",
            expected: 401, example: '{"error":"Sign in first."}' },
    ],
};

export class InputError extends Error {}

export function variables(text: string): Variables {
    let value: unknown;
    try { value = JSON.parse(text || "{}"); } catch { throw new InputError("Check variables JSON."); }
    if (!value || Array.isArray(value) || typeof value !== "object") throw new InputError("Enter a JSON object of variables.");
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => {
        if (!/^[\w.-]+$/.test(key) || !["string", "number", "boolean"].includes(typeof entry)) throw new InputError("Use simple names and scalar values.");
        return [key, String(entry)];
    }));
}

export function expand(template: string, values: Variables): string {
    return template.replace(/\{\{([\w.-]+)\}\}/g, (_, key: string) => {
        if (!Object.hasOwn(values, key)) throw new InputError("A variable has no value. Check the environment and data.");
        return values[key]!;
    });
}

const privateName = /auth|cookie|key|password|passwd|token|signature|secret|session|credential|csrf|jwt/i;
export function headers(text: string): [string,string][] {
    return text.split(/\r?\n/).filter(line => line.trim()).map(line => {
        const index = line.indexOf(":");
        const name = line.slice(0,index).trim();
        if (index < 1 || !/^[\w-]+$/.test(name) || privateName.test(name) || /^(host|origin|referer|content-length|sec-.+|proxy-.+)$/i.test(name))
            throw new InputError("Use public Name: value headers only. Set authentication separately.");
        return [name, line.slice(index + 1).trim()];
    });
}

export function validateTemplate(item: RequestDraft): void {
    if (!item.name.trim() || !/^[A-Z][A-Z0-9-]{0,31}$/.test(item.method) || /^(CONNECT|TRACE|TRACK)$/.test(item.method))
        throw new InputError("Enter a name and a browser-compatible uppercase method.");
    if (!Number.isInteger(item.expected) || item.expected < 100 || item.expected > 599) throw new InputError("Expected status must be 100 through 599.");
    if (/[\u0000-\u0020\\@#]/.test(item.url) || !/^(https?:\/\/|\{\{baseUrl\}\}\/)/.test(item.url))
        throw new InputError("Use an HTTP(S) URL without user information, spaces or fragments.");
    if (/%(?![0-9a-f]{2})/i.test(item.url)) throw new InputError("Check URL encoding.");
    for (const param of (item.url.split("?")[1] || "").split("&")) {
        let name: string;
        try { name = decodeURIComponent(param.split("=")[0]!); } catch { throw new InputError("Check query encoding."); }
        if (privateName.test(name)) throw new InputError("Remove sensitive query parameters.");
    }
    headers(item.headers);
    if (item.body && /^(GET|HEAD)$/.test(item.method)) throw new InputError("Remove the body for GET or HEAD.");
    if (/(?:bearer|basic)\s+\S+|(?:password|token|key|secret|authorization|cookie)["']?\s*[:=]/i.test(JSON.stringify([item.name,item.folder]) + item.body + item.headers + item.assertion))
        throw new InputError("Remove sensitive fields before saving or sending.");
}

export function checkField(body: string, assertion: string): boolean {
    if (!assertion.trim()) return true;
    const index = assertion.indexOf("=");
    if (index < 1) return false;
    try {
        let value: unknown = JSON.parse(body);
        for (const part of assertion.slice(0,index).trim().split(".")) {
            if (!value || typeof value !== "object" || !Object.hasOwn(value,part)) return false;
            value = (value as Record<string,unknown>)[part];
        }
        return String(value) === assertion.slice(index + 1).trim();
    } catch { return false; }
}
