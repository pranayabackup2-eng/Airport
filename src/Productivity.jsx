import { TrendingUp, CheckCircle2, Clock, Timer } from "lucide-react";
import { PRODUCTIVITY_DATA } from "./Productivitydata";

const STATUS_COLOR = {
  "above-target": { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Above target" },
  "on-target": { bg: "#EFF6FF", fg: "#2563EB", ring: "#BFDBFE", label: "On target" },
  "below-target": { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Below target" },
};

export default function Productivity() {
  const data = PRODUCTIVITY_DATA;

  const statCards = [
    { label: "Productivity index", icon: TrendingUp, value: data.productivityIndex.value, unit: "terminal-wide average", delta: data.productivityIndex.deltaLabel },
    { label: "Tasks completed", icon: CheckCircle2, value: data.tasksCompleted.value, unit: "across all departments", delta: data.tasksCompleted.deltaLabel },
    { label: "Avg task duration", icon: Clock, value: data.avgTaskDuration.value, unit: "per completed task", delta: data.avgTaskDuration.deltaLabel },
    { label: "Overtime hours", icon: Timer, value: data.overtimeHours.value, unit: "logged this week", delta: data.overtimeHours.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Workforce productivity</h1>
        <p>Task throughput and utilization across every department.</p>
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
            <h2>Department productivity</h2>
            <p>Performance against target, by department</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Status</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.departments.map((row) => {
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