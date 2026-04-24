export const WeekHeader = {
    props: ["startOfWeek"],

    setup(props) {
        function getDays() {
            const days = [];

            for (let i = 0; i < 5; ++i) {
                const d = new Date(props.startOfWeek);
                d.setDate(d.getDate() + i);
                days.push(d);
            }

            return days;
        }

        function formatDate(date) {
            const parts = date.toISOString().split("-");
            const month = parts[1];
            const day = parts[2].split("T")[0];

            return `${month}/${day}`;
        }

        /* Mst kolla för att fatta denna , men den returnerar veckonummer */
        function getWeekNumber(date) {
            const d = new Date(date);
            d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
            const week1 = new Date(d.getFullYear(), 0, 4);

            return 1 + Math.round(
                ((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7
            );
        }
        return {
            getDays,
            formatDate,
            getWeekNumber
        };
    },
    template: `
        <div class="week-header">

            <div class="week-shown">
                <p> Vecka {{ getWeekNumber(startOfWeek) }}</p>
            </div>

            <div class="dates-shown">
                <div v-for="day in getDays()" :key="day">
                    <p> {{ formatDate(day) }} </p>
                </div>
            </div>

        </div>
    `
}