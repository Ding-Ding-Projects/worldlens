<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { wording as w } from "../appearance/actionControls.js";
import { loadRuntimeSettings, updateRuntimeValues, RUNTIME_SETTINGS_STORAGE_KEY } from "../runtimeSettings/store.js";
import { recordAppSetting } from "../../stores/appSettingsHistorySync.js";

const narrator = ref(loadRuntimeSettings().values.narrator);
const saved = ref(true);
let channel: BroadcastChannel | undefined;
function reload() {
    narrator.value = loadRuntimeSettings().values.narrator;
}
function sync(event: StorageEvent) {
    if (event.key === RUNTIME_SETTINGS_STORAGE_KEY || event.key === null) reload();
}
onMounted(() => {
    if (typeof BroadcastChannel !== "undefined") {
        channel = new BroadcastChannel("worldlens-runtime-settings");
        channel.onmessage = reload;
    }
    window.addEventListener("storage", sync);
});
onUnmounted(() => {
    channel?.close();
    window.removeEventListener("storage", sync);
});
function setWindow(patch: Partial<Pick<typeof narrator.value, "quietHours" | "quietStart" | "quietEnd">>) {
    try {
        const current = loadRuntimeSettings();
        const state = updateRuntimeValues(current, { narrator: { ...current.values.narrator, ...patch } });
        recordAppSetting("runtimeSettings", state);
        channel?.postMessage({ type: "runtime-settings-updated" });
        reload();
        saved.value = Object.entries(patch).every(([key, value]) => narrator.value[key as keyof typeof patch] === value);
    } catch {
        saved.value = false;
        reload();
    }
}
</script>

<template>
    <fieldset>
        <legend>{{ w("Quiet hours", "靜音時段") }}</legend>
        <label><input type="checkbox" :checked="narrator.quietHours" @change="setWindow({ quietHours: ($event.target as HTMLInputElement).checked })">
            {{ w("Pause reminders, narration and sounds", "暫停提醒、旁白同音效") }}</label>
        <label>{{ w("From", "開始") }}<input type="time" :value="narrator.quietStart" required @change="setWindow({ quietStart: ($event.target as HTMLInputElement).value })"></label>
        <label>{{ w("Until", "結束") }}<input type="time" :value="narrator.quietEnd" required @change="setWindow({ quietEnd: ($event.target as HTMLInputElement).value })"></label>
        <small>{{ w("Device time. Matching times silence the whole day.", "跟裝置時間。開始同結束時間相同就全日靜音。") }}</small>
        <p v-if="!saved" role="status">{{ w("Quiet hours could not be saved.", "儲存唔到靜音時段。") }}</p>
    </fieldset>
</template>
