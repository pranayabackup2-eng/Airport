export const SAFETY_DATA = {
  complianceScore: { value: "97%", deltaLabel: "+1% vs last week" },
  openViolations: { value: 4, deltaLabel: "-2 vs yesterday" },
  ppeCompliance: { value: "94%", deltaLabel: "steady vs avg" },
  auditsCompleted: { value: 18, deltaLabel: "+3 vs last week" },

  zones: [
    { gate: "Airside apron", status: "compliant", queue: 0, updated: "2 min ago" },
    { gate: "Baggage handling", status: "violation", queue: 1, updated: "5 min ago" },
    { gate: "Fuel storage", status: "compliant", queue: 0, updated: "8 min ago" },
    { gate: "Maintenance bay 3", status: "under-review", queue: 1, updated: "1 min ago" },
    { gate: "Security screening", status: "compliant", queue: 0, updated: "4 min ago" },
    { gate: "Ground equipment yard", status: "violation", queue: 1, updated: "just now" },
  ],
};