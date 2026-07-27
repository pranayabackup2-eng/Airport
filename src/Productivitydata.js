export const PRODUCTIVITY_DATA = {
  productivityIndex: { value: "84%", deltaLabel: "+3% vs last week" },
  tasksCompleted: { value: 1842, deltaLabel: "+126 vs yesterday" },
  avgTaskDuration: { value: "14m", deltaLabel: "-1m vs avg" },
  overtimeHours: { value: 92, deltaLabel: "+8h vs last week" },

  departments: [
    { gate: "Check-in", status: "on-target", queue: 0, updated: "3 min ago" },
    { gate: "Security screening", status: "below-target", queue: 0, updated: "5 min ago" },
    { gate: "Baggage handling", status: "on-target", queue: 0, updated: "2 min ago" },
    { gate: "Boarding gates", status: "above-target", queue: 0, updated: "1 min ago" },
    { gate: "Immigration", status: "on-target", queue: 0, updated: "6 min ago" },
    { gate: "Ground operations", status: "below-target", queue: 0, updated: "4 min ago" },
  ],
};