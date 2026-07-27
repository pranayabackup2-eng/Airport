export const SECURITY_SCREENING_DATA = {
  screeningTime: { value: "42s", deltaLabel: "avg per passenger" },
  trayUtilization: { value: "76%", deltaLabel: "of trays in circulation" },
  queueLength: { value: 84, deltaLabel: "waiting now" },
  laneOccupancy: { value: "8/10", deltaLabel: "lanes active" },
  suspiciousBehaviour: { value: 3, deltaLabel: "flagged today" },

  queueByLane: [
    { lane: "Lane 1", queue: 12 },
    { lane: "Lane 2", queue: 8 },
    { lane: "Lane 3", queue: 14 },
    { lane: "Lane 4", queue: 6 },
    { lane: "Lane 5 (Fast track)", queue: 4 },
  ],

  incidents: [
    { type: "Suspicious behaviour", detail: "Passenger flagged for secondary screening, Lane 3", level: "high", time: "9:15 AM" },
    { type: "Queue overflow", detail: "Lane 2 exceeded 15+ min wait", level: "medium", time: "8:40 AM" },
    { type: "Suspicious behaviour", detail: "Unattended item reported, Lane 1", level: "high", time: "10:02 AM" },
  ],
};