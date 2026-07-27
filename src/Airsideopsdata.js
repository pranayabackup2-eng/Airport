export const AIRSIDE_OPS_DATA = {
  aircraftTurnaround: { value: "34m", deltaLabel: "-2m vs target" },
  vehicleMovement: { value: 47, deltaLabel: "+6 vs last hour" },
  equipmentUtilization: { value: "78%", deltaLabel: "+4% vs avg" },
  safetyCompliance: { value: "96%", deltaLabel: "2 zone flags" },
  workerAvailability: { value: 61, of: 70, deltaLabel: "9 on break" },

  bays: [
    { gate: "Bay 4 · QR118", status: "servicing", queue: 3, updated: "1 min ago" },
    { gate: "Bay 7 · EK502", status: "ready", queue: 0, updated: "3 min ago" },
    { gate: "Bay 9 · AI302", status: "arrived", queue: 5, updated: "just now" },
    { gate: "Bay 12 · SQ421", status: "delayed", queue: 2, updated: "6 min ago" },
    { gate: "Bay 15 · TK716", status: "servicing", queue: 4, updated: "2 min ago" },
    { gate: "Bay 18 · LH760", status: "ready", queue: 0, updated: "8 min ago" },
  ],

  staffOnDuty: [
    { name: "Miguel Santos", role: "Ramp Agent", status: "on-duty", shift: "6 AM – 2 PM", area: "Bay 4-9" },
    { name: "Wei Lin", role: "Pushback Crew", status: "on-duty", shift: "6 AM – 2 PM", area: "Bay 4" },
    { name: "Ahmed Farouk", role: "Refueling Technician", status: "on-duty", shift: "7 AM – 3 PM", area: "Bay 7 / 9" },
    { name: "Nina Kowalczyk", role: "Ground Marshal", status: "on-duty", shift: "6 AM – 2 PM", area: "Bay 12" },
    { name: "Ravi Patel", role: "Ramp Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "All bays" },
    { name: "Lucas Silva", role: "Baggage Loader", status: "on-break", shift: "6 AM – 2 PM", area: "Bay 15" },
    { name: "Emily Carter", role: "Ramp Agent", status: "off-duty", shift: "2 PM – 10 PM", area: "Bay 18" },
    { name: "Josef Novak", role: "Ground Power Unit Operator", status: "on-call", shift: "On call", area: "Apron-wide" },
  ],
};