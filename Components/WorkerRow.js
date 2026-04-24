const { computed } = Vue;
import { WorkerDay } from "./WorkerDay.js";

export const WorkerRow = {
    components: {
        WorkerDay
    },
    props: {
        worker: {
            type: Object,
            required: true
        },
        days: {
            type: Array,
            required: true
        }
    },

    setup(props) {

        const groupedDays = computed(() => {
            const size = 5;

            const weekdays = props.days.filter(d => {
                const day = new Date(d).getDay();
                return day !== 0 && day !== 6; 
            });

            const groups = [];

            for (let i = 0; i < weekdays.length; i += size) {
                groups.push(weekdays.slice(i, i + size));
            }

            return groups;
        });
        return {
            groupedDays
        };
    },

    

    template: `
        <div class="worker-row">
            <div class="worker-name">
                <p>{{ worker.name }}</p>
            </div>

            <div class="grid">
                <div 
                    class="week-group"
                    v-for="(group, i) in groupedDays"
                    :key="i"
                >
                    <WorkerDay 
                        v-for="day in group"
                        :key="day.toISOString()"
                        :day="day"
                        :bookings="worker.bookings"
                    />
            </div>
        </div>
    </div>
    `
};