import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./Dashboard";
import ArrivalAccess from "./Arrivalaccess";
import Entry from "./Entry";
import Checkin from "./Checkin";
import BaggageDrop from "./Baggagedrop";
import Immigration from "./Immigration";
import StaffDirectory from "./Staffdirectory";
import StaffDetail from "./StaffDetail";
import SecurityScreening from "./Securityscreening";
import Retail from "./Retail";
import Boarding from "./Boarding";
import Alerts from "./Alerts";
import Reports from "./Reports";

import AirsideOps from "./Airsideops";
import AircraftServicing from "./Aircraftservicing";
import Maintenance from "./Maintenance";
import ArrivalsExit from "./Arrivalsexit";
import SupportOps from "./Supportops";
import Productivity from "./Productivity";
import Movement from "./Movement";
import Crowd from "./Crowd";
import Queue from "./Queue";
import Safety from "./Safety";
import SecurityAnalytics from "./Securityanalytics";
import CrossFunctionalAnalytics from "./Crossfunctionalanalytics";
import Emergency from "./Emergency";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="arrival-access" element={<ArrivalAccess />} />
        <Route path="entry" element={<Entry />} />
        <Route path="checkin" element={<Checkin />} />
        <Route path="baggage-drop" element={<BaggageDrop />} />
        <Route path="immigration" element={<Immigration />} />
        <Route path="staff-directory" element={<StaffDirectory />} />
        <Route path="staff/:id" element={<StaffDetail />} />
        <Route path="security-screening" element={<SecurityScreening />} />
        <Route path="retail" element={<Retail />} />
        <Route path="boarding" element={<Boarding />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="reports" element={<Reports />} />
        <Route path="airside" element={<AirsideOps />} />
        <Route path="baggage-loading" element={<AircraftServicing />} />
        <Route path="maintenance" element={<Maintenance />} />
        <Route path="arrivals-exit" element={<ArrivalsExit />} />
        <Route path="support" element={<SupportOps />} />
        <Route path="productivity" element={<Productivity />} />
        <Route path="movement" element={<Movement />} />
        <Route path="crowd" element={<Crowd />} />
        <Route path="queue" element={<Queue />} />
        <Route path="safety" element={<Safety />} />
        <Route path="security-analytics" element={<SecurityAnalytics />} />
        <Route path="cross-functional-analytics" element={<CrossFunctionalAnalytics />} />
        <Route path="emergency" element={<Emergency />} />
      </Route>
    </Routes>
  );
}