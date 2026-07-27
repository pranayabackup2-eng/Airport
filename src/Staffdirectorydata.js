// Consolidated staff directory — pulls the "on duty" lists already defined
// in each department's data file, tags each person with their department,
// and flattens everything into a single searchable list.

import { CHECKIN_DATA } from "./Checkindata";
import { BOARDING_DATA } from "./Boardingdata";
import { IMMIGRATION_DATA } from "./Immigrationdata";
import { MAINTENANCE_DATA } from "./Maintenancedata";
import { AIRSIDE_OPS_DATA } from "./Airsideopsdata";
import { ARRIVAL_ACCESS_DATA } from "./Arrivalaccessdata";

function withDept(list, department) {
  return list.map((person, i) => ({
    id: `${department}-${i}`,
    department,
    ...person,
  }));
}

export const STAFF_DIRECTORY = [
  ...withDept(CHECKIN_DATA.staffOnDuty, "Check-in"),
  ...withDept(BOARDING_DATA.staffOnDuty, "Boarding gates"),
  ...withDept(IMMIGRATION_DATA.staffOnDuty, "Immigration"),
  ...withDept(MAINTENANCE_DATA.staffOnDuty, "Maintenance"),
  ...withDept(AIRSIDE_OPS_DATA.staffOnDuty, "Airside & ground ops"),
  ...ARRIVAL_ACCESS_DATA.staff.flatMap((roleGroup, ri) =>
    roleGroup.people.map((person, pi) => ({
      id: `arrival-${ri}-${pi}`,
      department: "Arrival & access",
      ...person,
    }))
  ),
];