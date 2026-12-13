<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount } from "vue";
import type { UpdatesController } from "../update/useUpdates.js";
import { connectQueue, queue } from "./jobQueue.js";
import { q, jobName, queuedTime } from "./queueCopy.js";

const props = defineProps<{ updates: UpdatesController; notify: (text: string) => void }>();
const { waiting, prompt, paused, ready, durable, blockers, open, restartPending } = queue;
let disconnect: (() => void) | undefined;
onMounted(() => { disconnect = connectQueue(props.updates, props.notify); });
onBeforeUnmount(() => disconnect?.());
const overriding = computed(() => !!prompt.value && waiting.value.includes(prompt.value));
const head = computed(() => waiting.value[0]);
const canRecover = computed(() => ready.value && !blockers.value.length && !restartPending.value);
function refresh() {
    window.dispatchEvent(new Event("worldlens:show-job-queue"));
}
</script>

<template>
    <v-dialog v-model="open" max-width="580" aria-labelledby="job-list-heading" scrollable>
        <v-card class="job-sheet">
            <h2 id="job-list-heading">{{ q("Job queue", "工作佇列") }}</h2>
            <v-card-text class="job-body">
                <div role="status">
                    <p v-if="!ready">
                        {{ q("Waiting for active jobs to be identified.", "正在查詢執行中的工作。") }}
                        <v-btn variant="text" @click="refresh">{{ q("Try again", "再試") }}</v-btn>
                    </p>
                    <p v-if="!durable">{{ q("Storage unavailable. Keep this window open.", "無法儲存，請保持視窗開啟。") }}</p>
                    <p v-else>{{ q("After reopening, select each task again to confirm its inputs.", "重新開啟後，請重新選擇每項工作並確認內容。") }}</p>
                    <p v-if="restartPending">{{ q("Restart requested. Review remaining jobs after reopening.", "已要求重新啟動。請稍後重新查看餘下工作。") }}</p>
                    <p v-for="name in blockers" :key="name">● {{ q("Running", "執行中") }} · {{ name }}</p>
                    <p v-if="!waiting.length">{{ q("No waiting jobs", "沒有等候中的工作") }}</p>
                    <p v-if="waiting.length >= 100">{{ q("Queue full. Cancel a job to add another.", "佇列已滿，請先取消一項工作。") }}</p>
                </div>
                <section v-if="paused && head" role="alert">
                    <strong>{{ jobName(paused) }} · {{ q("Failed. Queue paused.", "失敗，佇列已暫停。") }}</strong>
                    <p>{{ q("Check the original task for details before continuing.", "繼續前請查看原工作詳情。") }}</p>
                    <div v-if="head.execute && canRecover" class="controls">
                        <v-btn variant="tonal" @click="queue.retry">{{ q("Try again", "再試") }} · {{ jobName(head.kind) }}</v-btn>
                        <v-btn v-if="queue.canSkip()" variant="text" @click="queue.runNow">{{ q("Run now", "立即執行") }} · {{ jobName(waiting[1]!.kind) }}</v-btn>
                    </div>
                </section>
                <ol>
                    <li v-for="(row, i) in waiting" :key="row.id">
                        <strong>{{ queue.label(row) }}</strong>
                        <p>{{ queuedTime(row.at) }}</p>
                        <p v-if="!row.execute">{{ q("Restored reminder. Remove it and submit the task again.", "已還原提示。請移除後重新提交工作。") }}</p>
                        <p v-else-if="queue.after(i)">{{ q("Runs after", "排喺以下工作之後") }} {{ queue.after(i) }}</p>
                        <div class="controls">
                            <v-btn v-if="queue.canMove(i,-1)" variant="text" @click="queue.move(i,-1)">{{ q("Move up", "上移") }}</v-btn>
                            <v-btn v-if="queue.canMove(i,1)" variant="text" @click="queue.move(i,1)">{{ q("Move down", "下移") }}</v-btn>
                            <v-btn variant="text" @click="queue.remove(row.id)">{{ q("Cancel", "取消") }}</v-btn>
                        </div>
                    </li>
                </ol>
            </v-card-text>
            <div class="controls">
                <v-btn v-if="waiting.length" variant="text" @click="queue.remove()">{{ q("Cancel all waiting jobs", "取消所有等候工作") }}</v-btn>
                <v-btn variant="tonal" @click="open = false">{{ q("Close", "關閉") }}</v-btn>
            </div>
        </v-card>
    </v-dialog>
    <v-dialog :model-value="!!prompt" max-width="480" aria-labelledby="job-confirm" @update:model-value="if (!$event) prompt = null">
        <v-card v-if="prompt" class="job-sheet">
            <h2 id="job-confirm">{{ queue.label(prompt) }}</h2>
            <p v-if="overriding">{{ q("Continue without successfully finishing", "未成功完成以下工作仍繼續") }} {{ head && queue.label(head) }}?</p>
            <p v-else>{{ queue.queueLabel() }}?</p>
            <p v-if="prompt.kind === 'restart'">{{ q("Worldlens will close and install this version when ready. Save your work first.", "輪到時 Worldlens 會關閉並安裝此版本。請先儲存工作。") }}</p>
            <div class="controls">
                <v-btn variant="text" @click="prompt = null">{{ q("Cancel", "取消") }}</v-btn>
                <v-btn color="primary" @click="queue.confirm">{{ overriding ? q("Run now", "立即執行") : q("Queue", "加入佇列") }}</v-btn>
            </div>
        </v-card>
    </v-dialog>
</template>

<style scoped>
.job-sheet { padding: 18px; overflow-wrap: anywhere; gap: 12px; }
.job-body { padding: 0 4px !important; }
.job-body p { margin-block: 6px; }
.job-body ol { padding-inline-start: 24px; }
.job-body li, .job-body section { padding-block: 10px; border-top: 1px solid rgba(var(--v-theme-on-surface), .18); }
.controls { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
.job-sheet .v-btn { min-height: 48px; height: auto; max-width: 100%; }
.job-sheet :deep(.v-btn__content) { white-space: normal; overflow-wrap: anywhere; }
</style>
