const { ref, onMounted, watch, computed } = Vue;

import { WeekHeader } from "./WeekHeader.js";
import { ProfessionSection } from "./ProfessionSection.js";

export const App = {
    components: {
        WeekHeader,
        ProfessionSection
    },

    setup() {
        const workers = ref([]);
        const startDate = ref(new Date());

        async function getBookings(start, end) {
            try {
                const resp = await fetch(`https://yrgo-web-services.netlify.app/bookings?start=${start}&end=${end}`);

                if (!resp.ok) {
                    throw new Error("HTTP Error: " + resp.status);
                }

                const data = await resp.json();
             
                workers.value = data || [];
            } catch (err) {
                console.error("Failed to fetch bookings: ", err);
            }
        }
        
        function addDays(date, days) {
            const d = new Date(date);
            d.setDate(d.getDate() + days);
            return d;
        }

        async function fetchData() {
            const start = formatDate(startDate.value);

            const endDate = addDays(startDate.value, 28);
            const end = formatDate(endDate);

            await getBookings(start, end);
        }

        watch(startDate, () => {
            fetchData();
        });

        function nextWeek() {
            startDate.value = addDays(startDate.value, 7);
        }

        function previousWeek() {
            startDate.value = addDays(startDate.value, -7);
        }

        function nextPeriod() {
            startDate.value = addDays(startDate.value, 28);
        }

        function previousPeriod() {
            startDate.value = addDays(startDate.value, -28);

        }

        function formatDate(date) {
            return date.toISOString().split("T")[0];
        }

        onMounted(() => {
            fetchData();
        })

        /* För att resetta till måndag för första veckan*/
        function getMonday(date) {
            const d = new Date(date);
            const day = d.getDay();

            const difference = day === 0 ? -6 : 1 - day;
            d.setDate(d.getDate() + difference);
            return d;
        }

        function getWeeks() {
            const weeks = [];

            let currentDate = getMonday(startDate.value);

            for (let i = 0; i < 4; ++i) {
                weeks.push(new Date(currentDate));
                currentDate.setDate(currentDate.getDate() + 7);
            }

            return weeks;
        }

        function getDays() {
            const days = [];

            let currentDate = getMonday(startDate.value);

            for (let i = 0; i < 28; ++i) {
                days.push(new Date(currentDate));
                currentDate.setDate(currentDate.getDate() + 1);
            }

            return days;
        }

        const groupedWorkers = computed(() => {
            return workers.value.reduce((acc, worker) => {
                (worker.professions || []).forEach((profession) => {
                    if (!acc[profession]) {
                        acc[profession] = [];
                    }
                    acc[profession].push(worker);
                });
                return acc;
            }, {});
        });

        return {
            workers,
            startDate,
            nextWeek,
            previousWeek,
            nextPeriod,
            previousPeriod,
            formatDate,
            getWeeks,
            getDays,
            groupedWorkers
        };
    },
    template: `
            <div id="app-container">
                <header>
                    <div id="header-navigation">
                        <div class="go-back-container">
                            <img src="Images/doubleArrow.png" alt="double arrow" @click="previousPeriod">
                            <img src="Images/singleArrow.png" alt="single arrow" @click="previousWeek">
                            <p>Föregående</p>
                        </div>
                        <div class="pick-date-container">
                            <p>Välj startdatum</p>
                            <img src="Images/calendar.png" alt="calendar icon">
                        </div>
                        <div class="go-forward-container">
                            <p>Nästa</p>
                            <img src="Images/singleArrowRight.png" alt="single arrow" @click="nextWeek">
                            <img src="Images/doubleArrowRight.png" alt="double arrow" @click="nextPeriod">
                        </div>
                    </div>
                    <div id="show-date-container">
                        <WeekHeader 
                            v-for="week in getWeeks()"
                            :key="week"
                            :startOfWeek="week"
                        />
                    </div>
                </header>

                <main>
                    <ProfessionSection 
                        v-for="(workers, profession) in groupedWorkers"
                        :key="profession"
                        :profession="profession"
                        :workers="workers"
                        :days="getDays()"
                    />
                </main>
            </div>
         `
}
