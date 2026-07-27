export const BOARDING_DATA = {
  boardingQueue: { value: 64, deltaLabel: "across all gates" },
  gateOccupancy: { value: "8/14", deltaLabel: "gates occupied" },
  boardingTime: { value: "24 min", deltaLabel: "avg per flight" },
  boardingDelay: { value: 2, deltaLabel: "flights delayed" },
  staffAvailability: { value: 26, of: 30, deltaLabel: "4 reassigned" },

  gates: [
    { gate: "Gate A3 — EK202 to Dubai", status: "boarding", queue: 42, updated: "10:15 AM" },
    { gate: "Gate B7 — LH440 to Frankfurt", status: "boarding", queue: 38, updated: "10:22 AM" },
    { gate: "Gate C1 — QR018 to Doha", status: "closing", queue: 12, updated: "10:28 AM" },
    { gate: "Gate A9 — BA112 to London", status: "delayed", queue: 0, updated: "10:05 AM" },
    { gate: "Gate D4 — SQ326 to Singapore", status: "scheduled", queue: 0, updated: "—" },
  ],

  staffOnDuty: [
    { name: "Arjun Mehta", role: "Boarding Agent — Gate A3", status: "on-duty", shift: "8 AM – 4 PM", area: "Gate A3" },
    { name: "Sofia Novak", role: "Boarding Agent — Gate A3", status: "on-duty", shift: "8 AM – 4 PM", area: "Gate A3" },
    { name: "Kenji Watanabe", role: "Boarding Agent — Gate B7", status: "on-duty", shift: "9 AM – 5 PM", area: "Gate B7" },
    { name: "Layla Karam", role: "Boarding Agent — Gate C1", status: "on-duty", shift: "8 AM – 4 PM", area: "Gate C1" },
    { name: "Thabo Nkosi", role: "Gate Supervisor", status: "on-duty", shift: "7 AM – 3 PM", area: "Concourse-wide" },
    { name: "Isabella Rossi", role: "Boarding Agent — Gate A9", status: "off-duty", shift: "4 PM – 12 AM", area: "Gate A9" },
    { name: "Chen Wei", role: "Boarding Agent — Gate D4", status: "on-break", shift: "9 AM – 5 PM", area: "Gate D4" },
    { name: "Noah Peterson", role: "Ramp Liaison", status: "on-duty", shift: "8 AM – 4 PM", area: "Gate B7 / C1" },
  ],
};