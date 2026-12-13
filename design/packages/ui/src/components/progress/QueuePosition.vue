<script setup lang="ts">
import { queue, type JobKind } from "./jobQueue.js";
import { q } from "./queueCopy.js";
defineProps<{ kind: JobKind }>();
const { waiting, open } = queue;
</script>

<template>
    <div v-for="(job, i) in waiting" :key="job.id">
        <div v-if="job.kind === kind" class="queue-position" role="status">
            <span>#{{ i + 1 }} · {{ queue.label(job) }}
                <template v-if="queue.after(i)"> · {{ q("Runs after", "排喺以下工作之後") }} {{ queue.after(i) }}</template>
            </span>
            <v-btn variant="text" @click="queue.remove(job.id)">{{ q("Cancel", "取消") }}</v-btn>
            <v-btn variant="tonal" @click="open = true">{{ q("Job queue", "工作佇列") }}</v-btn>
        </div>
    </div>
</template>

<style scoped>
.queue-position { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; overflow-wrap: anywhere; }
.queue-position .v-btn { min-height: 48px; }
</style>
