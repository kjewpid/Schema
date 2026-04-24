import { WorkerRow } from "./WorkerRow.js";

export const ProfessionSection = {
    components: { 
        WorkerRow
    },
    props: {
        profession: {
            type: String,
            required: true
        },
        workers: {
            type: Array,
            required: true
        },
        days: {
            type: Array,
            required: true
        }
    },
    template: `
    <div class="profession-section">
        <h2>{{ profession }} ({{ workers.length }})</h2>
        <WorkerRow v-for="worker in workers"
            :key="worker.name"
            :worker="worker"
            :days="days"
        />
    </div>
    `
}