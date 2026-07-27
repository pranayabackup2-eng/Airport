export const BAGGAGE_DROP_DATA = {
  baggageDropTime: { value: "1m 45s", deltaLabel: "avg per passenger" },
  conveyorUtilization: { value: "81%", deltaLabel: "of belts active" },
  queueLength: { value: 30, deltaLabel: "waiting now" },
  baggageCongestion: { value: 2, deltaLabel: "zones flagged today" },
  handlingTime: { value: "3m 10s", deltaLabel: "avg per bag" },

  dropVolumeTrend: [
    { time: "5am", bags: 180 },
    { time: "7am", bags: 620 },
    { time: "9am", bags: 840 },
    { time: "11am", bags: 560 },
    { time: "1pm", bags: 720 },
    { time: "3pm", bags: 480 },
    { time: "5pm", bags: 900 },
    { time: "7pm", bags: 700 },
  ],

  belts: [
    { belt: "Belt 1 — Emirates", status: "active", queue: 10 },
    { belt: "Belt 2 — Lufthansa", status: "active", queue: 8 },
    { belt: "Belt 3 — Qatar Airways", status: "congested", queue: 22 },
    { belt: "Belt 4 — British Airways", status: "active", queue: 6 },
    { belt: "Belt 5 — Singapore Airlines", status: "idle", queue: 0 },
  ],
};