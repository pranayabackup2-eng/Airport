export const MOVEMENT_DATA = {
  staffTracked: { value: 486, deltaLabel: "+22 vs last hour" },
  zoneTransitions: { value: 312, deltaLabel: "+18 vs avg" },
  avgDwellTime: { value: "38m", deltaLabel: "-4m vs avg" },
  idleStaff: { value: 14, deltaLabel: "-3 vs last hour" },

  zones: [
    { gate: "Check-in hall", status: "active", queue: 62, updated: "1 min ago" },
    { gate: "Security screening", status: "active", queue: 48, updated: "1 min ago" },
    { gate: "Boarding concourse A", status: "active", queue: 71, updated: "2 min ago" },
    { gate: "Airside apron", status: "low-activity", queue: 19, updated: "5 min ago" },
    { gate: "Immigration hall", status: "active", queue: 33, updated: "2 min ago" },
    { gate: "Baggage claim", status: "low-activity", queue: 21, updated: "4 min ago" },
  ],
};