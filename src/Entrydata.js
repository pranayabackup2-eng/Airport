export const ENTRY_DATA = {
  entryQueue: { value: 46, deltaLabel: "waiting now" },
  waitingTime: { value: "5m 20s", deltaLabel: "-30s vs. avg" },
  idVerificationTime: { value: "24s", deltaLabel: "avg per passenger" },
  unauthorizedEntry: { value: 1, deltaLabel: "flagged today" },
  tailgating: { value: 2, deltaLabel: "detected today" },
  laneUtilization: { value: "82%", deltaLabel: "of lanes active" },

  queueTrend: [
    { time: "5am", queue: 12 },
    { time: "7am", queue: 58 },
    { time: "9am", queue: 74 },
    { time: "11am", queue: 50 },
    { time: "1pm", queue: 66 },
    { time: "3pm", queue: 44 },
    { time: "5pm", queue: 80 },
    { time: "7pm", queue: 62 },
  ],

  lanes: [
    { lane: "Lane 1 — Standard", status: "active", queue: 14 },
    { lane: "Lane 2 — Standard", status: "active", queue: 18 },
    { lane: "Lane 3 — Fast track", status: "active", queue: 6 },
    { lane: "Lane 4 — Standard", status: "closed", queue: 0 },
  ],

  incidents: [
    { type: "Tailgating", detail: "Two passengers on single verification, Lane 2", level: "medium", time: "8:20 AM" },
    { type: "Unauthorized entry", detail: "Attempted bypass, Lane 1", level: "high", time: "9:05 AM" },
    { type: "Tailgating", detail: "Follow-through detected, Lane 3", level: "low", time: "7:50 AM" },
  ],
};