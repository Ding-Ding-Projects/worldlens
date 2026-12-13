import { watch } from "vue";
import { notices, raiseNotice } from "../../stores/notices.js";
import { controls, actionStatus, wording } from "../appearance/actionControls.js";
import { narratorQuietNow } from "../runtimeSettings/model.js";
import { loadRuntimeSettings } from "../runtimeSettings/store.js";
import { setupStorage } from "../setup/setupPrefs.js";

const clockKey = "worldlens.housekeeping.clock.v1";
const hour = 3_600_000;

function interrupted(): boolean {
    return document.hidden || !!document.fullscreenElement || !document.hasFocus()
        || !!document.querySelector(
            '[aria-modal="true"],[role="alert"],[data-recording="true"],[data-presenting="true"],[data-installing="true"]',
        )
        || notices.history.some(n => n.id > notices.reviewedId && ["warning", "error"].includes(n.level));
}

export function installHousekeeping(): () => void {
    let stopped = false;
    let activeId: number | undefined;
    let expiry: number | undefined;
    const live = document.createElement("div");
    live.className = "wl-housekeeping-live";
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");
    document.body.append(live);

    function dismiss(): void {
        window.clearTimeout(expiry);
        const index = notices.history.findIndex(n => n.id === activeId);
        if (index >= 0) notices.history.splice(index, 1);
        activeId = undefined;
        live.textContent = "";
    }

    function present(): void {
        const title = wording("Did you clean the mess yet?", "執咗啲嘢未？");
        const message = wording(
            "Your brother's expectations are sky high. Even an atom growing wrong will start a war!",
            "你兄弟要求高到上天，連一粒原子生錯咗都會開戰！",
        );
        activeId = raiseNotice("info", message, {
            title, category: "housekeeping",
            actions: [
                { id: "cleaned", label: wording("Cleaned", "執好咗"), run: dismiss },
                { id: "later", label: wording("Remind me in " + controls.hours + " hours", controls.hours + " 小時後再提醒"), run: dismiss },
                { id: "disable", label: wording("Turn off", "關閉"), run: () => { controls.reminders = false; dismiss(); } },
                { id: "dismiss", label: wording("Dismiss", "收起"), run: dismiss },
            ],
        }).id;
        live.textContent = title + " " + message;
        expiry = window.setTimeout(dismiss, 60_000);
    }

    // Read, reserve and verify the next interval inside the same origin-wide lock.
    // Without a shared clock, skip delivery rather than risk duplicate interruptions.
    function reserve(): void {
        if (stopped) return;
        const storage = setupStorage();
        const now = Date.now();
        const last = Number(storage.read(clockKey));
        const first = !Number.isSafeInteger(last) || last <= 0 || last > now;
        const values = loadRuntimeSettings().values;
        const silent = !controls.reminders || controls.quiet || narratorQuietNow(values.narrator)
            || values.accommodations.lowStimulation || values.accommodations.focus
            || document.documentElement.dataset.runtimeLowStimulation === "true"
            || document.documentElement.dataset.runtimeFocus === "true";
        if (silent && activeId !== undefined) dismiss();
        if (!first && now - last < Math.max(3, controls.hours) * hour) return;
        if (!first && !silent && interrupted()) return;
        storage.write(clockKey, String(now));
        actionStatus.clockAvailable = storage.read(clockKey) === String(now);
        if (actionStatus.clockAvailable && !first && !silent) present();
    }
    function tick(): void {
        if (!navigator.locks) {
            actionStatus.clockAvailable = false;
            return;
        }
        void navigator.locks.request(clockKey, reserve).catch(() => { actionStatus.clockAvailable = false; });
    }
    tick();
    const stop = watch(() => [controls.quiet, controls.reminders, controls.hours], tick);
    const interval = window.setInterval(tick, 30_000);
    document.addEventListener("visibilitychange", tick);
    return () => {
        stopped = true;
        stop();
        window.clearInterval(interval);
        document.removeEventListener("visibilitychange", tick);
        dismiss();
        live.remove();
    };
}
