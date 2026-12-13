import { createHash } from "node:crypto";
import { fail, ok, type Answer } from "../transport/types.js";

const operations = new Set(["status", "enable", "disable", "open", "close", "invalidate", "approve", "revoke"]);
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;

/** Limit desktop requests to typed operator commands, scoped to the registry record.
 * Approval takes a server-issued pending request reference, never a submitted profile. */
export async function admissionCommand(
    id: string,
    request: unknown,
    send: (command: string) => Promise<Answer<string>>,
): Promise<Answer<unknown>> {
    if (!request || typeof request !== "object") return fail("invalid-request", "Choose an admission action.");
    const { action, reference } = request as Record<string, unknown>;
    if (typeof action !== "string" || !operations.has(action))
        return fail("invalid-request", "Unknown admission action.");
    const targeted = action === "approve" || action === "revoke";
    if (targeted ? typeof reference !== "string" || !uuid.test(reference) : reference !== undefined)
        return fail("invalid-request", "Refresh and select a current admission record.");
    const binding = createHash("sha256").update(id).digest("hex");
    const reply = await send(`worldlensadmission:wladmit ${binding} ${action}${targeted ? " " + String(reference) : ""}`);
    if (!reply.ok) return reply;
    const raw = reply.value.trim();
    if (!raw.startsWith("WL1:") || raw.length > 32768)
        return fail("unsupported", "No bound admission plugin answered. Check the server binding and plugin installation.");
    try {
        const state = JSON.parse(raw.slice(4));
        if (state.binding === binding && typeof state.active === "boolean" &&
            typeof state.visitors === "boolean" && typeof state.online === "boolean" &&
            typeof state.ready === "boolean" && typeof state.saved === "boolean" &&
            typeof state.result === "string" && Array.isArray(state.pending) &&
            Array.isArray(state.entries) && Array.isArray(state.history)) {
            if (typeof state.url !== "string" || !/^https:\/\/[a-z0-9.-]+(:[0-9]{1,5})?\/$/.test(state.url))
                state.url = "";
            return ok(state);
        }
    } catch { /* Never forward console output or parse diagnostics to a visitor. */ }
    return fail("command-failed", "Admission readback was incomplete. Refresh before another change.");
}
