export const MAINTENANCE_DATA = {
  maintenanceResponse: { value: "9m", deltaLabel: "-2m vs target" },
  repairDuration: { value: "42m", deltaLabel: "+5m vs avg" },
  equipmentDowntime: { value: "3.2%", deltaLabel: "-0.4% vs last week" },
  technicianAvailability: { value: 14, of: 18, deltaLabel: "4 on call" },

  workOrders: [
    { gate: "Jet bridge 6 · Hydraulic fault", status: "in-progress", queue: 1, updated: "2 min ago" },
    { gate: "Conveyor B3 · Belt jam", status: "open", queue: 1, updated: "5 min ago" },
    { gate: "X-Ray L2 · Calibration", status: "resolved", queue: 0, updated: "18 min ago" },
    { gate: "GPU Unit 9 · Overheating", status: "critical", queue: 1, updated: "1 min ago" },
    { gate: "Escalator T2 · Routine check", status: "open", queue: 1, updated: "11 min ago" },
    { gate: "Baggage carousel 4 · Motor noise", status: "in-progress", queue: 1, updated: "7 min ago" },
  ],

  staffOnDuty: [
    { name: "Vikram Singh", role: "Electrical Technician", status: "on-duty", shift: "6 AM – 2 PM", area: "Jet bridges" },
    { name: "Anna Kowalski", role: "Mechanical Technician", status: "on-duty", shift: "6 AM – 2 PM", area: "Baggage systems" },
    { name: "Samuel Osei", role: "HVAC Technician", status: "on-duty", shift: "7 AM – 3 PM", area: "Terminal 2" },
    { name: "Diego Fernandez", role: "Security Equipment Technician", status: "on-duty", shift: "6 AM – 2 PM", area: "X-Ray / Screening" },
    { name: "Aisha Bello", role: "Maintenance Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "Terminal-wide" },
    { name: "Tom Bakker", role: "GPU / Ground Equipment Technician", status: "on-call", shift: "On call", area: "Apron" },
    { name: "Yuki Tanaka", role: "Escalator & Elevator Technician", status: "on-break", shift: "6 AM – 2 PM", area: "Terminal 1" },
    { name: "Ben Foster", role: "Conveyor Technician", status: "off-duty", shift: "2 PM – 10 PM", area: "Baggage hall" },
  ],
};