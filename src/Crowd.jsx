import { Users2, Gauge, Clock, AlertTriangle } from "lucide-react";
import { CROWD_DATA } from "./Crowddata";

const STATUS_COLOR = {
  low: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Low" },
  moderate: { bg: "#EFF6FF", fg: "#2563EB", ring: "#BFDBFE", label: "Moderate" },
  high: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "High" },
  critical: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Critical" },
};

export default function Crowd() {
  const data = CROWD_DATA;

  const statCards = [
    { label: "Total footfall", icon: Users2, value: data.totalFootfall.value, unit: "passengers in terminal", delta: data.totalFootfall.deltaLabel },
    { label: "Peak zone density", icon: Gauge, value: data.peakDensity.value, unit: "of capacity", delta: data.peakDensity.deltaLabel },
    { label: "Avg dwell time", icon: Clock, value: data.avgDwellTime.value, unit: "per passenger", delta: data.avgDwellTime.deltaLabel },
    { label: "Crowd alerts", icon: AlertTriangle, value: data.crowdAlerts.value, unit: "active zones over capacity", delta: data.crowdAlerts.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Crowd analytics</h1>
        <p>Passenger density and flow across the terminal.</p>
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

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Zone density</h2>
            <p>Live crowd levels, by zone</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Zone</th>
              <th>Status</th>
              <th>Density</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.zones.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <tr key={row.gate}>
                  <td style={{ fontWeight: 600 }}>{row.gate}</td>
                  <td>
                    <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                      {color.label}
                    </span>
                  </td>
                  <td className="data-table__dim">{row.queue}%</td>
                  <td className="data-table__dim" style={{ textAlign: "right" }}>{row.updated}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </>
  );
}