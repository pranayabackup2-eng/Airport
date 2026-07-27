export const RETAIL_DATA = {
  customerCount: { value: 2840, deltaLabel: "+6% vs. avg" },
  shopOccupancy: { value: "62%", deltaLabel: "of retail floor capacity" },
  queueLength: { value: 18, deltaLabel: "across all checkouts" },
  seatOccupancy: { value: "74%", deltaLabel: "lounge seating" },
  cleaningDuration: { value: "22 min", deltaLabel: "avg per area" },

  footfallByArea: [
    { area: "Duty free", customers: 980 },
    { area: "Retail shops", customers: 760 },
    { area: "F&B outlets", customers: 640 },
    { area: "Lounges", customers: 460 },
  ],

  areas: [
    { area: "Duty free — Zone A", status: "busy", updated: "10:10 AM" },
    { area: "Retail — Concourse B", status: "normal", updated: "10:05 AM" },
    { area: "Business lounge", status: "normal", updated: "9:50 AM" },
    { area: "F&B court", status: "busy", updated: "10:15 AM" },
  ],
};