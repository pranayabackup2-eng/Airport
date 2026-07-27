import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Car, ParkingCircle, Users, ListOrdered, ShieldX } from "lucide-react";
import { ARRIVAL_ACCESS_DATA } from "./arrivalAccessData";

const LEVEL_COLOR = { high: "#DC2626", medium: "#F7983A", low: "#64748B" };

export default function ArrivalAccess() {
  const data = ARRIVAL_ACCESS_DATA;

  const statCards = [
    { label: "Vehicle congestion", icon: Car, value: data.vehicleCongestion.value, unit: "current status", delta: data.vehicleCongestion.deltaLabel },
    { label: "Parking occupancy", icon: ParkingCircle, value: data.parkingOccupancy.value, unit: "bays occupied", delta: data.parkingOccupancy.deltaLabel },
    { label: "Passenger flow", icon: Users, value: data.passengerFlow.value, unit: "current rate", delta: data.passengerFlow.deltaLabel },
    { label: "Entrance queue", icon: ListOrdered, value: data.entranceQueue.value, unit: "waiting now", delta: data.entranceQueue.deltaLabel },
    { label: "Unauthorized parking", icon: ShieldX, value: data.unauthorizedParking.value, unit: "flagged today", delta: data.unauthorizedParking.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Arrival & access</h1>
        <p>Drop-off, parking, taxi, and bus bay — vehicle and passenger flow monitoring.</p>
      </div>

      <section className="stat-grid">
        {statCards.map((card) => (
          <article className="stat-card" key={card.label}>
            <div className="stat-card__top">
              <span className="stat-card__label">{card.label}</span>
              <card.icon size={16} strokeWidth={2} />
            </div>
            <div className="stat-card__value">{card.value}</div>
            <p className="stat-card__helper">{card.unit}</p>
            <div className="stat-card__meta">
              <span className="stat-card__delta">{card.delta}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="panel-grid">
        <article className="panel panel--wide">
          <div className="panel__head">
            <div>
              <h2>Vehicle flow, by area</h2>
              <p>Vehicles processed today</p>
            </div>
          </div>
          <div className="panel__chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.flowByArea} barGap={6}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="area" tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={36} />
                <Tooltip contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 8, fontFamily: "Inter", fontSize: 13 }} cursor={{ fill: "rgba(247, 152, 58, 0.06)" }} />
                <Bar dataKey="vehicles" fill="#F7983A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Incidents</h2>
              <p>Flagged events today</p>
            </div>
          </div>
          <div className="alert-feed">
            {data.incidents.map((inc, i) => (
              <div className="alert-feed__row" key={i}>
                <span className="alert-feed__dot" style={{ background: LEVEL_COLOR[inc.level] }} />
                <div className="alert-feed__text">
                  <div className="alert-feed__title">{inc.type}</div>
                  <div className="alert-feed__detail">{inc.detail}</div>
                </div>
                <span className="alert-feed__time">{inc.time}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Staff coverage</h2>
            <p>Traffic marshals, parking staff, security, and customer assistance</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Role</th>
              <th>On duty</th>
              <th style={{ textAlign: "right" }}>Coverage area</th>
            </tr>
          </thead>
          <tbody>
            {data.staff.map((row) => (
              <tr key={row.role}>
                <td style={{ fontWeight: 600 }}>{row.role}</td>
                <td className="data-table__dim">{row.onDuty}/{row.of}</td>
                <td className="data-table__dim" style={{ textAlign: "right" }}>{row.area}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}