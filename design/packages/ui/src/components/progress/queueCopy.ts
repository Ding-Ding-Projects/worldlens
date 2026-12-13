import { languageMode } from "../setup/setupI18n.js";
import { applyVocabularyTemplate } from "../vocabulary/applyVocabulary.js";

export function q(en: string, yue: string): string {
    const mode = languageMode();
    return applyVocabularyTemplate(mode === "en" ? en : mode === "yue" ? yue : en + " / " + yue);
}

export function jobName(kind: "render" | "backup" | "restart" | "check"): string {
    switch (kind) {
        case "backup": return q("Back up", "備份");
        case "render": return q("Render map", "繪製地圖");
        case "restart": return q("Restart Worldlens to install", "重新啟動 Worldlens 安裝更新");
        case "check": return q("Check for updates", "檢查更新");
    }
}

export function queuedTime(at: number): string {
    const fields = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Toronto", hourCycle: "h23", year: "numeric", month: "2-digit",
        day: "2-digit", hour: "2-digit", minute: "2-digit", timeZoneName: "short",
    }).formatToParts(at);
    const get = (part: string) => fields.find(field => field.type === part)?.value;
    return get("year") + "-" + get("month") + "-" + get("day") + " " +
        get("hour") + ":" + get("minute") + " " + get("timeZoneName");
}
