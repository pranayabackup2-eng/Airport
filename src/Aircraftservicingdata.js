export const AIRCRAFT_SERVICING_DATA = {
  loadingTime: { value: "18m", deltaLabel: "-1m vs avg" },
  conveyorUtilization: { value: "82%", deltaLabel: "+5% vs avg" },
  taskCompletion: { value: "91%", deltaLabel: "+3% vs yesterday" },
  serviceDuration: { value: "26m", deltaLabel: "on target" },
  equipmentUtilization: { value: "74%", deltaLabel: "-2% vs avg" },

  tasks: [
    { gate: "QR118 · Loading", status: "in-progress", queue: 2, updated: "1 min ago" },
    { gate: "EK502 · Catering", status: "completed", queue: 0, updated: "4 min ago" },
    { gate: "AI302 · Cleaning", status: "pending", queue: 1, updated: "just now" },
    { gate: "SQ421 · Water/Lavatory", status: "delayed", queue: 1, updated: "7 min ago" },
    { gate: "TK716 · Loading", status: "in-progress", queue: 3, updated: "2 min ago" },
    { gate: "LH760 · Catering", status: "completed", queue: 0, updated: "9 min ago" },
  ],
};