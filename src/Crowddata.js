export const CROWD_DATA = {
  totalFootfall: { value: 8420, deltaLabel: "+340 vs last hour" },
  peakDensity: { value: "82%", deltaLabel: "Concourse B" },
  avgDwellTime: { value: "46m", deltaLabel: "+3m vs avg" },
  crowdAlerts: { value: 2, deltaLabel: "1 resolved today" },

  zones: [
    { gate: "Check-in hall", status: "high", queue: 78, updated: "1 min ago" },
    { gate: "Concourse B", status: "critical", queue: 91, updated: "just now" },
    { gate: "Security screening", status: "moderate", queue: 54, updated: "2 min ago" },
    { gate: "Retail & duty free", status: "moderate", queue: 47, updated: "3 min ago" },
    { gate: "Boarding gates", status: "high", queue: 69, updated: "1 min ago" },
    { gate: "Baggage claim", status: "low", queue: 22, updated: "5 min ago" },
  ],
};