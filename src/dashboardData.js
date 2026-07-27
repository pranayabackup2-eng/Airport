// Mock data source for the Main Dashboard.
// Swap for real API data later.

export const DASHBOARD_DATA = {
  employeesOnDuty: { value: 412, of: 460, deltaLabel: "+14 vs. yesterday" },
  passengerCount: { value: "18,240", deltaLabel: "+3.1% vs. avg" },
  activeFlights: { value: 86, deltaLabel: "12 departing this hour" },
  checkinQueue: { value: 34, deltaLabel: "avg wait 6m 10s" },
  securityQueue: { value: 58, deltaLabel: "avg wait 9m 40s" },
  boardingStatus: { value: 6, deltaLabel: "gates boarding now" },
  baggageStatus: { value: 4, deltaLabel: "belts active now" },
  airsideWorkforce: { value: 96, of: 110, deltaLabel: "+2 vs. yesterday" },
  safetyAlerts: { value: 2, deltaLabel: "0 high priority" },
  securityAlerts: { value: 3, deltaLabel: "1 high priority" },

  passengerFlowTrend: [
    { time: "5am", passengers: 620 },
    { time: "7am", passengers: 1840 },
    { time: "9am", passengers: 2460 },
    { time: "11am", passengers: 2120 },
    { time: "1pm", passengers: 2680 },
    { time: "3pm", passengers: 2340 },
    { time: "5pm", passengers: 2980 },
    { time: "7pm", passengers: 2560 },
    { time: "9pm", passengers: 1480 },
    { time: "11pm", passengers: 640 },
  ],

  boardingGates: [
    { gate: "Gate A3 — Flight EK202", status: "boarding", updated: "10:15 AM" },
    { gate: "Gate B7 — Flight LH440", status: "boarding", updated: "10:22 AM" },
    { gate: "Gate C1 — Flight QR018", status: "closing", updated: "10:28 AM" },
    { gate: "Gate A9 — Flight BA112", status: "delayed", updated: "10:05 AM" },
    { gate: "Gate D4 — Flight SQ326", status: "scheduled", updated: "—" },
  ],

  baggageBelts: [
    { belt: "Belt 3 — Flight EK202", status: "active", updated: "10:20 AM" },
    { belt: "Belt 7 — Flight LH440", status: "active", updated: "10:18 AM" },
    { belt: "Belt 1 — Flight QR018", status: "delayed", updated: "10:30 AM" },
    { belt: "Belt 5 — Flight BA112", status: "idle", updated: "—" },
  ],

  employeesOnDutyList: [
    { name: "Meera Pillai", role: "Check-in Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "Check-in" },
    { name: "Priyanka Das", role: "Immigration Shift Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "Immigration" },
    { name: "Sofia Almeida", role: "Security Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "Arrival & access" },
    { name: "Thabo Nkosi", role: "Gate Supervisor", status: "on-duty", shift: "7 AM – 3 PM", area: "Boarding" },
    { name: "Aisha Bello", role: "Maintenance Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "Maintenance" },
    { name: "Ravi Patel", role: "Ramp Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "Airside" },
    { name: "Grace Tan", role: "Retail Floor Lead", status: "on-duty", shift: "8 AM – 4 PM", area: "Retail" },
    { name: "Daniel Fischer", role: "Check-in Agent", status: "on-break", shift: "7 AM – 3 PM", area: "Check-in" },
    { name: "Carlos Mendes", role: "Immigration Officer", status: "off-duty", shift: "2 PM – 10 PM", area: "Immigration" },
    { name: "Josef Novak", role: "Ground Power Unit Operator", status: "on-call", shift: "On call", area: "Airside" },
  ],

  airsideWorkforceList: [
    { name: "Miguel Santos", role: "Ramp Agent", status: "on-duty", shift: "6 AM – 2 PM", area: "Bay 4-9" },
    { name: "Wei Lin", role: "Pushback Crew", status: "on-duty", shift: "6 AM – 2 PM", area: "Bay 4" },
    { name: "Ahmed Farouk", role: "Refueling Technician", status: "on-duty", shift: "7 AM – 3 PM", area: "Bay 7 / 9" },
    { name: "Nina Kowalczyk", role: "Ground Marshal", status: "on-duty", shift: "6 AM – 2 PM", area: "Bay 12" },
    { name: "Ravi Patel", role: "Ramp Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "All bays" },
    { name: "Lucas Silva", role: "Baggage Loader", status: "on-break", shift: "6 AM – 2 PM", area: "Bay 15" },
    { name: "Emily Carter", role: "Ramp Agent", status: "off-duty", shift: "2 PM – 10 PM", area: "Bay 18" },
  ],
};