export const ARRIVAL_ACCESS_DATA = {
  vehicleCongestion: { value: "Moderate", deltaLabel: "Drop-off lane, 12 min avg dwell" },
  parkingOccupancy: { value: "78%", deltaLabel: "of 2,400 bays occupied" },
  passengerFlow: { value: 1240, deltaLabel: "passengers/hr, all access points" },
  entranceQueue: { value: 22, deltaLabel: "avg wait 3m 40s" },
  unauthorizedParking: { value: 4, deltaLabel: "flagged today" },

  flowByArea: [
    { area: "Drop-off", vehicles: 340 },
    { area: "Parking", vehicles: 210 },
    { area: "Taxi", vehicles: 180 },
    { area: "Bus bay", vehicles: 96 },
  ],

  staff: [
    {
      role: "Traffic Marshals", onDuty: 8, of: 10, area: "Drop-off & Taxi",
      people: [
        { name: "Bilal Ahmed", role: "Traffic Marshal", status: "on-duty", shift: "6 AM – 2 PM", area: "Drop-off lane" },
        { name: "Grace Osei", role: "Traffic Marshal", status: "on-duty", shift: "6 AM – 2 PM", area: "Taxi bay" },
        { name: "Marco Bianchi", role: "Traffic Marshal", status: "on-duty", shift: "7 AM – 3 PM", area: "Drop-off lane" },
        { name: "Sara Lindqvist", role: "Traffic Marshal", status: "on-break", shift: "6 AM – 2 PM", area: "Taxi bay" },
        { name: "Dev Patel", role: "Traffic Marshal Lead", status: "on-duty", shift: "6 AM – 2 PM", area: "Drop-off & Taxi" },
        { name: "Chloe Martin", role: "Traffic Marshal", status: "off-duty", shift: "2 PM – 10 PM", area: "Bus bay" },
      ],
    },
    {
      role: "Parking Staff", onDuty: 12, of: 14, area: "Parking structure",
      people: [
        { name: "Hassan Ali", role: "Parking Attendant", status: "on-duty", shift: "6 AM – 2 PM", area: "Level 1-2" },
        { name: "Yuna Kim", role: "Parking Attendant", status: "on-duty", shift: "6 AM – 2 PM", area: "Level 3-4" },
        { name: "Peter Novak", role: "Parking Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "Parking structure" },
        { name: "Amara Chukwu", role: "Payment Booth Attendant", status: "on-duty", shift: "7 AM – 3 PM", area: "Exit booths" },
        { name: "Liu Yang", role: "Parking Attendant", status: "on-break", shift: "6 AM – 2 PM", area: "Level 1-2" },
      ],
    },
    {
      role: "Security", onDuty: 6, of: 6, area: "All access points",
      people: [
        { name: "James Okafor", role: "Security Officer", status: "on-duty", shift: "6 AM – 2 PM", area: "Terminal entrance" },
        { name: "Elena Petrov", role: "Security Officer", status: "on-duty", shift: "6 AM – 2 PM", area: "Drop-off lane" },
        { name: "Tariq Mahmood", role: "Security Officer", status: "on-duty", shift: "6 AM – 2 PM", area: "Parking structure" },
        { name: "Sofia Almeida", role: "Security Supervisor", status: "on-duty", shift: "6 AM – 2 PM", area: "All access points" },
      ],
    },
    {
      role: "Customer Assistance", onDuty: 5, of: 6, area: "Terminal forecourt",
      people: [
        { name: "Nadia Rahman", role: "Customer Assistance", status: "on-duty", shift: "8 AM – 4 PM", area: "Terminal forecourt" },
        { name: "Oliver Brooks", role: "Customer Assistance", status: "on-duty", shift: "8 AM – 4 PM", area: "Terminal forecourt" },
        { name: "Priya Choudhary", role: "Customer Assistance", status: "on-break", shift: "8 AM – 4 PM", area: "Terminal forecourt" },
        { name: "Mateus Rocha", role: "Customer Assistance Lead", status: "on-duty", shift: "8 AM – 4 PM", area: "Terminal forecourt" },
      ],
    },
  ],

  incidents: [
    { type: "Unauthorized parking", detail: "Vehicle in restricted zone, Bus bay 2", level: "medium", time: "9:40 AM" },
    { type: "Congestion", detail: "Drop-off lane backed up 15+ min", level: "medium", time: "8:15 AM" },
    { type: "Unauthorized parking", detail: "Overstay in short-term lot, Bay C14", level: "low", time: "10:05 AM" },
  ],
};