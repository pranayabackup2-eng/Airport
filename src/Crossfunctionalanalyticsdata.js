export const CROSS_FUNCTIONAL_ANALYTICS_DATA = {
  workforceProductivity: { value: "84%", deltaLabel: "+3% vs last week" },
  crowdDensity: { value: "Moderate", deltaLabel: "steady vs last hour" },
  complianceScore: { value: "97%", deltaLabel: "+1% vs last week" },
  openAlerts: { value: 5, deltaLabel: "2 resolved today" },

  modules: [
    { name: "Workforce Productivity", description: "Task throughput and utilization across all departments.", status: "live", updated: "1 min ago" },
    { name: "Workforce Movement", description: "Real-time staff positioning and zone transitions.", status: "live", updated: "1 min ago" },
    { name: "Crowd Analytics", description: "Passenger density and flow across the terminal.", status: "live", updated: "2 min ago" },
    { name: "Queue Analytics", description: "Wait times and queue length across every checkpoint.", status: "live", updated: "2 min ago" },
    { name: "Safety & Compliance", description: "Zone compliance, PPE checks and safety violations.", status: "attention", updated: "4 min ago" },
    { name: "Security Analytics", description: "Screening alerts and unauthorized access events.", status: "live", updated: "1 min ago" },
    { name: "Emergency Response", description: "Active incidents and response team status.", status: "standby", updated: "10 min ago" },
    { name: "Employee Detail Page", description: "Individual staff records, shifts and performance.", status: "live", updated: "5 min ago" },
    { name: "Reports & Analytics", description: "Scheduled and on-demand operational reporting.", status: "live", updated: "12 min ago" },
  ],
};