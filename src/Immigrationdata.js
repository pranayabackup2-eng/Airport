export const IMMIGRATION_DATA = {
  queueLength: { value: 52, deltaLabel: "waiting now" },
  processingTime: { value: "1m 30s", deltaLabel: "avg per passenger" },
  counterUtilization: { value: "88%", deltaLabel: "of counters open" },
  officerAvailability: { value: 18, of: 20, deltaLabel: "2 on break" },
  waitingTime: { value: "6m 45s", deltaLabel: "-20s vs. avg" },

  queueTrend: [
    { time: "5am", queue: 20 },
    { time: "7am", queue: 78 },
    { time: "9am", queue: 96 },
    { time: "11am", queue: 62 },
    { time: "1pm", queue: 84 },
    { time: "3pm", queue: 58 },
    { time: "5pm", queue: 90 },
    { time: "7pm", queue: 70 },
  ],

  counters: [
    { counter: "Counters 1-8 — E-gates", status: "open", queue: 10 },
    { counter: "Counters 9-14 — Foreign passports", status: "open", queue: 28 },
    { counter: "Counters 15-18 — Nationals", status: "open", queue: 14 },
    { counter: "Counter 19-20 — Diplomatic", status: "closed", queue: 0 },
  ],

  staffOnDuty: [
    { name: "Ravi Kumar", role: "Immigration Officer — E-gates", status: "on-duty", shift: "6 AM – 2 PM", area: "Counters 1-8" },
    { name: "Hana Suzuki", role: "Immigration Officer — Foreign passports", status: "on-duty", shift: "6 AM – 2 PM", area: "Counters 9-14" },
    { name: "Michael O'Brien", role: "Immigration Officer — Foreign passports", status: "on-duty", shift: "7 AM – 3 PM", area: "Counters 9-14" },
    { name: "Fatima Zohra", role: "Immigration Officer — Nationals", status: "on-duty", shift: "6 AM – 2 PM", area: "Counters 15-18" },
    { name: "Erik Johansson", role: "Immigration Officer — Nationals", status: "on-break", shift: "6 AM – 2 PM", area: "Counters 15-18" },
    { name: "Priyanka Das", role: "Shift Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "All counters" },
    { name: "Carlos Mendes", role: "Immigration Officer — Diplomatic", status: "off-duty", shift: "2 PM – 10 PM", area: "Counter 19-20" },
  ],
};