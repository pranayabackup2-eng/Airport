export const REPORTS_DATA = {
  reportsGeneratedToday: { value: 12, deltaLabel: "+2 vs yesterday" },
  scheduledReports: { value: 8, deltaLabel: "daily & weekly" },
  customReports: { value: 3, deltaLabel: "requested this week" },
  failedExports: { value: 1, deltaLabel: "retry queued" },

  reports: [
    { gate: "Daily operations summary", status: "ready", queue: 0, updated: "10 min ago" },
    { gate: "Weekly safety & compliance", status: "ready", queue: 0, updated: "1 hr ago" },
    { gate: "Passenger flow trend, Q3", status: "scheduled", queue: 0, updated: "not yet run" },
    { gate: "Staff overtime report", status: "failed", queue: 0, updated: "20 min ago" },
    { gate: "Security incident summary", status: "ready", queue: 0, updated: "2 hr ago" },
    { gate: "Custom board KPI export", status: "scheduled", queue: 0, updated: "not yet run" },
  ],
};