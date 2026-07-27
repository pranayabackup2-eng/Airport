export const QUEUE_DATA = {
  avgWaitTime: { value: "16m", deltaLabel: "+2m vs avg" },
  longestQueue: { value: "Security screening", deltaLabel: "34m wait" },
  queueAlerts: { value: 3, deltaLabel: "1 resolved today" },
  slaCompliance: { value: "88%", deltaLabel: "-2% vs target" },

  checkpoints: [
    { gate: "Check-in", status: "normal", queue: 12, updated: "1 min ago" },
    { gate: "Security screening", status: "breach", queue: 34, updated: "just now" },
    { gate: "Immigration", status: "elevated", queue: 21, updated: "2 min ago" },
    { gate: "Baggage drop", status: "normal", queue: 9, updated: "3 min ago" },
    { gate: "Boarding gate B12", status: "elevated", queue: 18, updated: "1 min ago" },
    { gate: "Customs", status: "normal", queue: 7, updated: "4 min ago" },
  ],
};