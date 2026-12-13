import { reactive, watch } from "vue";
import { languageMode } from "../setup/setupI18n.js";
import { setupStorage } from "../setup/setupPrefs.js";

export function wording(en: string, yue: string): string {
    const mode = languageMode();
    return mode === "en" ? en : mode === "yue" ? yue : en + " / " + yue;
}

const key = "worldlens.action-controls.v1";
export const defaults = {
    reminders: true, hours: 3, quiet: false, motion: true, shine: true,
    duration: 3600, delay: 0, easing: "ease-in-out", speed: 100,
};
export const curves = ["ease-in-out", "linear", "ease-in", "ease-out", "ease"] as const;
function readPreferences() {
    const result = { ...defaults };
    try {
        const stored = JSON.parse(setupStorage().read(key) ?? "{}");
        for (const flag of ["reminders", "quiet", "motion", "shine"] as const) {
            if (typeof stored[flag] === "boolean") result[flag] = stored[flag];
        }
        for (const [field, min, max] of [
            ["hours", 3, 24], ["duration", 2000, 9000], ["delay", 0, 4000], ["speed", 50, 200],
        ] as const) {
            if (Number.isInteger(stored[field]) && stored[field] >= min && stored[field] <= max)
                result[field] = stored[field];
        }
        if (curves.includes(stored.easing)) result.easing = stored.easing;
    } catch { /* Invalid saved values fall back to the standard controls. */ }
    return result;
}

export const controls = reactive(readPreferences());
export const actionStatus = reactive({ reduced: false, saved: true, clockAvailable: true });

export function installActionPreferences(): () => void {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
        actionStatus.reduced = media.matches || root.dataset.runtimeMotion === "reduced"
            || root.dataset.runtimeLowStimulation === "true";
        root.dataset.actionMotion = controls.motion && !actionStatus.reduced ? "on" : "off";
        root.dataset.actionShine = controls.shine ? "on" : "off";
        const factor = 100 / controls.speed;
        root.style.setProperty("--wl-shine-time", controls.duration * factor + "ms");
        root.style.setProperty("--wl-glow-time", controls.duration * factor * 26 / 36 + "ms");
        root.style.setProperty("--wl-shine-delay", controls.delay * factor + "ms");
        root.style.setProperty("--wl-shine-curve", controls.easing);
        root.style.setProperty("--wl-entry-time", 300 * factor + "ms");
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributeFilter: ["data-runtime-motion", "data-runtime-low-stimulation"] });
    media.addEventListener("change", update);
    const stop = watch(controls, () => {
        update();
        const storage = setupStorage();
        const value = JSON.stringify(controls);
        storage.write(key, value);
        actionStatus.saved = storage.read(key) === value;
    });
    const sync = (event: StorageEvent) => {
        if (event.key === key || event.key === null) Object.assign(controls, readPreferences());
    };
    window.addEventListener("storage", sync);
    return () => {
        stop();
        observer.disconnect();
        media.removeEventListener("change", update);
        window.removeEventListener("storage", sync);
    };
}
