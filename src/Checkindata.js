export const CHECKIN_DATA = {
  queueLength: { value: 68, deltaLabel: "waiting now" },
  counterUtilization: { value: "74%", deltaLabel: "of counters open" },
  processingTime: { value: "2m 40s", deltaLabel: "avg per passenger" },
  staffAvailability: { value: 22, of: 28, deltaLabel: "2 on break" },
  counterResponseTime: { value: "18s", deltaLabel: "avg call-to-counter" },

  queueByAirline: [
    { airline: "Emirates", queue: 24 },
    { airline: "Lufthansa", queue: 16 },
    { airline: "Qatar Airways", queue: 14 },
    { airline: "British Airways", queue: 10 },
    { airline: "Singapore Airlines", queue: 4 },
  ],

  counters: [
    { counter: "Counter 1-6 — Emirates", status: "open", queue: 24 },
    { counter: "Counter 7-10 — Lufthansa", status: "open", queue: 16 },
    { counter: "Counter 11-14 — Qatar Airways", status: "open", queue: 14 },
    { counter: "Counter 15-18 — British Airways", status: "open", queue: 10 },
    { counter: "Counter 19-20 — Singapore Airlines", status: "closed", queue: 0 },
  ],

  staffOnDuty: [
    { name: "Ananya Rao", role: "Check-in Agent — Emirates", status: "on-duty", shift: "6 AM – 2 PM", area: "Counter 1-6" },
    { name: "Farhan Sheikh", role: "Check-in Agent — Emirates", status: "on-duty", shift: "6 AM – 2 PM", area: "Counter 1-6" },
    { name: "Priya Nair", role: "Check-in Agent — Lufthansa", status: "on-duty", shift: "7 AM – 3 PM", area: "Counter 7-10" },
    { name: "Daniel Fischer", role: "Check-in Agent — Lufthansa", status: "on-break", shift: "7 AM – 3 PM", area: "Counter 7-10" },
    { name: "Omar Al-Sayed", role: "Check-in Agent — Qatar Airways", status: "on-duty", shift: "6 AM – 2 PM", area: "Counter 11-14" },
    { name: "Lina Haddad", role: "Check-in Agent — Qatar Airways", status: "on-duty", shift: "6 AM – 2 PM", area: "Counter 11-14" },
    { name: "James Whitfield", role: "Check-in Agent — British Airways", status: "on-duty", shift: "8 AM – 4 PM", area: "Counter 15-18" },
    { name: "Meera Pillai", role: "Airline Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "Floor" },
    { name: "Rahul Verma", role: "Check-in Agent — Singapore Airlines", status: "off-duty", shift: "2 PM – 10 PM", area: "Counter 19-20" },
    { name: "Grace Tan", role: "Baggage Tag Support", status: "on-break", shift: "6 AM – 2 PM", area: "Counter 1-6" },
  ],
};