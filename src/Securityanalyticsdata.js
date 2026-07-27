export const SECURITY_ANALYTICS_DATA = {
  activeAlerts: { value: 3, deltaLabel: "1 resolved today" },
  screeningBreaches: { value: 1, deltaLabel: "steady vs yesterday" },
  unauthorizedAttempts: { value: 2, deltaLabel: "-1 vs last week" },
  avgAlertResponse: { value: "4m", deltaLabel: "-1m vs target" },

  alerts: [
    { gate: "Lane 3 · Suspicious item flagged", status: "investigating", queue: 1, updated: "2 min ago" },
    { gate: "Gate B14 · Tailgating detected", status: "resolved", queue: 0, updated: "12 min ago" },
    { gate: "Perimeter fence · Sensor trigger", status: "investigating", queue: 1, updated: "just now" },
    { gate: "Immigration · Watchlist match", status: "escalated", queue: 1, updated: "1 min ago" },
    { gate: "Lane 6 · Tray recheck", status: "resolved", queue: 0, updated: "18 min ago" },
    { gate: "Staff entry · Access anomaly", status: "resolved", queue: 0, updated: "25 min ago" },
  ],
};