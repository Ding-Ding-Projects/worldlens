import { computed, ref, shallowRef, watch } from "vue";
import { jobName, q } from "./queueCopy.js";
import { resolveBackupBridge } from "../backup/backupBridge.js";
import { resolveWorldBridge } from "../world/worldBridge.js";
import type { UpdatesController } from "../update/useUpdates.js";

export type JobKind = "backup" | "render" | "restart" | "check";
export type Outcome = "done" | "cancelled" | "failed";
interface Job {
    kind: JobKind;
    at: number;
    id: number;
    detail: string;
    execute?: () => Promise<Outcome>;
}
const key = "worldlens.jobs.v1";
let serial = 0;
const waiting = shallowRef<Job[]>([]);
const running = shallowRef<Job | null>(null);
const prompt = shallowRef<Job | null>(null);
const active = ref(new Map<string, JobKind>());
const paused = ref<JobKind | null>(null);
const ready = ref(false);
const durable = ref(true);
const open = ref(false);
const restartPending = ref(false);
let updates: UpdatesController | undefined;
let notify = (_text: string) => {};
const label = (job: Job) => [jobName(job.kind), job.detail].filter(Boolean).join(" · ");
const blockers = computed(() => {
    const names = new Set([...active.value.values()].map(jobName));
    if (running.value) {
        names.delete(jobName(running.value.kind));
        names.add(label(running.value));
    }
    return [...names];
});
const after = (index: number) => {
    const prior = waiting.value[index - 1];
    return prior ? label(prior) : blockers.value.join(", ") || (paused.value ? jobName(paused.value) : "");
};
const blocked = computed(() => blockers.value.length > 0 || waiting.value.length > 0 || restartPending.value);
const queueLabel = () => q("Queue after", "排喺以下工作之後") + " " + after(waiting.value.length);

// Never persist an executable instruction, upload consent, a folder path, or map configuration.
// A restored row requires a fresh selection. A stored version is only a display/recheck hint.
function save() {
    try {
        const rows = running.value ? [running.value, ...waiting.value] : waiting.value;
        localStorage.setItem(key, JSON.stringify(rows.map(({ kind, at, detail }) =>
            ({ kind, at, version: kind === "restart" ? detail : "" }))));
        durable.value = true;
    } catch { durable.value = false; }
}
function restore() {
    try {
        const rows: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
        if (!Array.isArray(rows)) throw new Error();
        waiting.value = rows.slice(0, 100).flatMap(row => {
            if (!row || !["backup", "render", "restart", "check"].includes(row.kind) ||
                !Number.isSafeInteger(row.at) || row.at < 0 || row.at > 8640000000000000) return [];
            return [{ kind: row.kind as JobKind, at: row.at, id: ++serial,
                detail: row.kind === "restart" && typeof row.version === "string" ? row.version.slice(0, 80) : "" }];
        });
    } catch { durable.value = false; }
}
function stopAfter(kind: JobKind) {
    if (waiting.value.length) {
        paused.value = kind;
        open.value = true;
    }
}
async function drain() {
    const job = waiting.value[0];
    if (!ready.value || !job?.execute || paused.value || blockers.value.length || restartPending.value) return;
    running.value = job;
    waiting.value = waiting.value.slice(1);
    save();
    notify(q("Started", "已開始") + " · " + label(job));
    let outcome: Outcome;
    try { outcome = await job.execute(); } catch { outcome = "failed"; }
    running.value = null;
    if (outcome === "failed") {
        // A failed operation must be retried explicitly. Do not repeat a write on its own.
        waiting.value = [job, ...waiting.value];
        stopAfter(job.kind);
    } else if (job.kind === "restart" && outcome === "done") {
        restartPending.value = true;
    }
    save();
    const result = outcome === "failed" ? q("Failed", "失敗") :
        outcome === "cancelled" ? q("Cancelled", "已取消") :
        job.kind === "restart" ? q("Restart requested", "已要求重新啟動") : q("Finished", "完成");
    notify(result + " · " + label(job));
    void drain();
}
function request(kind: JobKind, detail: string, execute: () => Promise<Outcome>) {
    if (prompt.value || restartPending.value || waiting.value.length >= 100) {
        open.value = true;
        return;
    }
    const job = { kind, detail, execute, id: ++serial, at: Date.now() };
    if (blocked.value || !ready.value) {
        prompt.value = job;
        return;
    }
    waiting.value = [job];
    void drain();
}
function confirm() {
    const job = prompt.value;
    if (!job) return;
    prompt.value = null;
    if (waiting.value.includes(job)) paused.value = null;
    else waiting.value = [...waiting.value, job];
    save();
    open.value = true;
    void drain();
}
function remove(id?: number) {
    waiting.value = waiting.value.filter(job => id !== undefined && job.id !== id);
    if (!waiting.value.length) paused.value = null;
    save();
    void drain();
}
function move(index: number, offset: number) {
    const rows = [...waiting.value];
    const row = rows[index];
    if (!row || !rows[index + offset]) return;
    rows.splice(index, 1);
    rows.splice(index + offset, 0, row);
    waiting.value = rows;
    save();
    void drain();
}
function updateJob(kind: "restart" | "check") {
    const version = updates?.state.value.readyVersion ?? "";
    if (!updates || (kind === "restart" && !version)) return;
    request(kind, kind === "restart" ? version : "", async () => {
        if (!updates?.available) return "failed";
        if (kind === "restart") {
            if (!updates.status.value.canRestart || updates.state.value.readyVersion !== version) return "failed";
            return (await updates.restart()).ok ? "done" : "failed";
        }
        if (!updates.status.value.canCheck) return "failed";
        await updates.check();
        return updates.refusal.value || updates.state.value.status === "failed" ? "failed" : "done";
    });
}
export const queue = {
    waiting, running, ready, durable, prompt, paused, open, blocked, blockers, restartPending,
    label, after, queueLabel, request, confirm, remove, move, updateJob,
    retry() { paused.value = null; void drain(); },
    runNow() { prompt.value = waiting.value[0] ?? null; },
};

// Listen for operations launched in other panels too. Subscribe before taking snapshots,
// so an old snapshot cannot resurrect a task whose terminal event just arrived.
export function connectQueue(controller: UpdatesController, announce: (text: string) => void) {
    updates = controller;
    notify = announce;
    restore();
    const backup = resolveBackupBridge();
    const world = resolveWorldBridge();
    const changed = new Set<string>();
    let disposed = false;
    function event(kind: JobKind, id: string, type: string) {
        const name = kind + ":" + id;
        if (!ready.value) changed.add(name);
        if (["cancelled", "failed", "finished"].includes(type)) {
            active.value.delete(name);
            if (type === "failed") stopAfter(kind);
            queueMicrotask(() => void drain());
        } else active.value.set(name, kind);
    }
    const unbackup = backup?.onBackupEvent(e => event("backup", e.backupId, e.type));
    const unrender = world?.onRenderEvent(e => event("render", e.renderId, e.type));
    const unwatch = watch(controller.state, (state, prior) => {
        if (state.renderInProgress) active.value.set("renderer", "render");
        else active.value.delete("renderer");
        if (state.checking || state.status === "downloading") active.value.set("updater", "check");
        else active.value.delete("updater");
        if (state.status === "failed" && prior?.checking) stopAfter("check");
        queueMicrotask(() => void drain());
    }, { immediate: true });
    async function reconcile() {
        try {
            const [backups, renders] = await Promise.all([backup?.activeBackups(), world?.activeRenders()]);
            if (disposed) return;
            for (const id of backups ?? []) if (!changed.has("backup:" + id)) active.value.set("backup:" + id, "backup");
            for (const id of renders ?? []) if (!changed.has("render:" + id)) active.value.set("render:" + id, "render");
            ready.value = true;
            void drain();
        } catch { open.value = true; }
    }
    void reconcile();
    const show = () => { open.value = true; if (!ready.value) void reconcile(); };
    window.addEventListener("worldlens:show-job-queue", show);
    return () => {
        disposed = true;
        ready.value = false;
        unwatch();
        unrender?.();
        unbackup?.();
        window.removeEventListener("worldlens:show-job-queue", show);
    };
}
