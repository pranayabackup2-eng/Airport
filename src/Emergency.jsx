import { Siren, Timer, Users, CheckCircle2 } from "lucide-react";
import { EMERGENCY_DATA } from "./Emergencydata";

const STATUS_COLOR = {
  responding: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Responding" },
  resolved: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Resolved" },
};

export default function Emergency() {
  const data = EMERGENCY_DATA;

  const statCards = [
    { label: "Active incidents", icon: Siren, value: data.activeIncidents.value, unit: "currently open", delta: data.activeIncidents.deltaLabel },
    { label: "Avg response time", icon: Timer, value: data.avgResponseTime.value, unit: "dispatch to arrival", delta: data.avgResponseTime.deltaLabel },
    { label: "Teams deployed", icon: Users, value: data.teamsDeployed.value, unit: "responding now", delta: data.teamsDeployed.deltaLabel },
    { label: "Resolved today", icon: CheckCircle2, value: data.resolvedToday.value, unit: "incidents closed", delta: data.resolvedToday.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Emergency response</h1>
        <p>Active incidents and response team status, terminal-wide.</p>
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
            <h2>Incident log</h2>
            <p>Recent and active incidents, all zones</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Incident</th>
              <th>Status</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.incidents.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <tr key={row.gate}>
                  <td style={{ fontWeight: 600 }}>{row.gate}</td>
                  <td>
                    <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                      {color.label}
                    </span>
                  </td>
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