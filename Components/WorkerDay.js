export const WorkerDay = {
    props: {
        day: {
            type: Date,
            required: true
        },
        bookings: {
            type: Array,
            required: true
        }
    },
    setup(props) {
        function normalize(date) {
            return new Date(date).setHours(0, 0, 0, 0);
        }

        function getBookingsForDay() {
            const currentDay = normalize(props.day);

            return props.bookings.filter(b => {
                const from = normalize(b.from);
                const to = normalize(b.to);

                return currentDay >= from && currentDay <= to;
            });
        }

        function getStatus() {
            const todayDate = normalize(new Date());
            const currentDay = normalize(props.day);
            if (currentDay < todayDate) return "past";

            const bookings = getBookingsForDay();

            let booked = 0;
            let preliminary = 0;
            let absent = false;

            for (const b of bookings) {
                if (b.status === "Absent") absent = true;
                if (b.status === "Booked") booked += b.percentage || 0;
                if (b.status === "Preliminary") preliminary += b.percentage || 0;
            }

            if (absent) return "absent";
            if (booked >= 100) return "booked-full";
            if (booked === 50) return "booked-half";
            if (preliminary >= 100) return "prelim-full";
            if (preliminary === 50) return "prelim-half";

            return "free";
        }
        return {
            getBookingsForDay,
            getStatus
        }
    },
    template: `
        
            <div class="worker-day" :class="getStatus()"></div>
       
    `
}