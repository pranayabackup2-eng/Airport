import { PackageCheck, Gauge, CheckCircle2, Clock, Wrench } from "lucide-react";
import { AIRCRAFT_SERVICING_DATA } from "./aircraftServicingData";

const STATUS_COLOR = {
  pending: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Pending" },
  "in-progress": { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "In progress" },
  completed: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Completed" },
  delayed: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Delayed" },
};

export default function AircraftServicing() {
  const data = AIRCRAFT_SERVICING_DATA;

  const statCards = [
    { label: "Loading time", icon: PackageCheck, value: data.loadingTime.value, unit: "average per aircraft", delta: data.loadingTime.deltaLabel },
    { label: "Conveyor utilization", icon: Gauge, value: data.conveyorUtilization.value, unit: "belts in use", delta: data.conveyorUtilization.deltaLabel },
    { label: "Task completion", icon: CheckCircle2, value: data.taskCompletion.value, unit: "servicing tasks closed", delta: data.taskCompletion.deltaLabel },
    { label: "Service duration", icon: Clock, value: data.serviceDuration.value, unit: "average per task", delta: data.serviceDuration.deltaLabel },
    { label: "Equipment utilization", icon: Wrench, value: data.equipmentUtilization.value, unit: "servicing equipment in use", delta: data.equipmentUtilization.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Baggage loading & aircraft servicing</h1>
        <p>Loaders, catering, cleaning and water/lavatory service, all aircraft.</p>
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
            <h2>Service tasks</h2>
            <p>Live loading and servicing activity, all aircraft</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Aircraft & task</th>
              <th>Status</th>
              <th>Queue</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.tasks.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <tr key={row.gate}>
                  <td style={{ fontWeight: 600 }}>{row.gate}</td>
                  <td>
                    <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                      {color.label}
                    </span>
                  </td>
                  <td className="data-table__dim">{row.queue > 0 ? `${row.queue} pending` : "—"}</td>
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