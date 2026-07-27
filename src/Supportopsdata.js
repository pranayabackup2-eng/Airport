export const SUPPORT_OPS_DATA = {
  responseTime: { value: "6m", deltaLabel: "-1m vs target" },
  taskCompletion: { value: "89%", deltaLabel: "+2% vs yesterday" },
  zoneCoverage: { value: "94%", deltaLabel: "1 zone unmanned" },
  facilityAvailability: { value: "98%", deltaLabel: "steady vs avg" },

  dispatches: [
    { gate: "IT · Terminal 2 kiosks", status: "responding", queue: 2, updated: "1 min ago" },
    { gate: "Medical · Gate B14", status: "responding", queue: 1, updated: "3 min ago" },
    { gate: "Housekeeping · Zone C", status: "resolved", queue: 0, updated: "9 min ago" },
    { gate: "Fire & Rescue · Standby", status: "standby", queue: 0, updated: "15 min ago" },
    { gate: "Wildlife Control · Runway 2", status: "alert", queue: 1, updated: "just now" },
    { gate: "AOCC · Ops center", status: "standby", queue: 0, updated: "20 min ago" },
  ],
};