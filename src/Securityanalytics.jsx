import { ShieldAlert, ScanEye, UserX, Timer } from "lucide-react";
import { SECURITY_ANALYTICS_DATA } from "./Securityanalyticsdata";

const STATUS_COLOR = {
  investigating: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Investigating" },
  escalated: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Escalated" },
  resolved: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Resolved" },
};

export default function SecurityAnalytics() {
  const data = SECURITY_ANALYTICS_DATA;

  const statCards = [
    { label: "Active alerts", icon: ShieldAlert, value: data.activeAlerts.value, unit: "across all checkpoints", delta: data.activeAlerts.deltaLabel },
    { label: "Screening breaches", icon: ScanEye, value: data.screeningBreaches.value, unit: "today", delta: data.screeningBreaches.deltaLabel },
    { label: "Unauthorized attempts", icon: UserX, value: data.unauthorizedAttempts.value, unit: "access control events", delta: data.unauthorizedAttempts.deltaLabel },
    { label: "Avg alert response", icon: Timer, value: data.avgAlertResponse.value, unit: "dispatch to resolution", delta: data.avgAlertResponse.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Security analytics</h1>
        <p>Screening alerts and unauthorized access events, terminal-wide.</p>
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
            <h2>Alert log</h2>
            <p>Recent security events, all checkpoints</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Status</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.alerts.map((row) => {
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