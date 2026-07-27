import { Timer, ListOrdered, AlertTriangle, Gauge } from "lucide-react";
import { QUEUE_DATA } from "./Queuedata";

const STATUS_COLOR = {
  normal: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Normal" },
  elevated: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Elevated" },
  breach: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "SLA breach" },
};

export default function Queue() {
  const data = QUEUE_DATA;

  const statCards = [
    { label: "Avg wait time", icon: Timer, value: data.avgWaitTime.value, unit: "terminal-wide average", delta: data.avgWaitTime.deltaLabel },
    { label: "Longest queue", icon: ListOrdered, value: data.longestQueue.value, unit: "current longest wait", delta: data.longestQueue.deltaLabel },
    { label: "Queue alerts", icon: AlertTriangle, value: data.queueAlerts.value, unit: "checkpoints over SLA", delta: data.queueAlerts.deltaLabel },
    { label: "SLA compliance", icon: Gauge, value: data.slaCompliance.value, unit: "checkpoints within target", delta: data.slaCompliance.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Queue analytics</h1>
        <p>Wait times and queue length across every checkpoint.</p>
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
            <h2>Checkpoint queues</h2>
            <p>Live wait times, by checkpoint</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Checkpoint</th>
              <th>Status</th>
              <th>Waiting</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.checkpoints.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <tr key={row.gate}>
                  <td style={{ fontWeight: 600 }}>{row.gate}</td>
                  <td>
                    <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                      {color.label}
                    </span>
                  </td>
                  <td className="data-table__dim">{row.queue} waiting</td>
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