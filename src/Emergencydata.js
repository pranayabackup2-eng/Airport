export const EMERGENCY_DATA = {
  activeIncidents: { value: 1, deltaLabel: "steady vs yesterday" },
  avgResponseTime: { value: "5m", deltaLabel: "-1m vs target" },
  teamsDeployed: { value: 2, deltaLabel: "of 6 teams" },
  resolvedToday: { value: 4, deltaLabel: "+1 vs yesterday" },

  incidents: [
    { gate: "Medical · Passenger collapse, Gate C7", status: "responding", queue: 1, updated: "1 min ago" },
    { gate: "Fire alarm · Kitchen, Lounge B", status: "resolved", queue: 0, updated: "22 min ago" },
    { gate: "Spill · Baggage hall", status: "resolved", queue: 0, updated: "40 min ago" },
    { gate: "Wildlife · Runway 2 incursion", status: "resolved", queue: 0, updated: "1 hr ago" },
    { gate: "Security · Unattended bag, Concourse A", status: "resolved", queue: 0, updated: "2 hr ago" },
  ],
};