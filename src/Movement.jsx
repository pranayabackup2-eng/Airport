import { Users, ArrowLeftRight, Clock, UserMinus } from "lucide-react";
import { MOVEMENT_DATA } from "./Movementdata";

const STATUS_COLOR = {
  active: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Active" },
  "low-activity": { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Low activity" },
};

export default function Movement() {
  const data = MOVEMENT_DATA;

  const statCards = [
    { label: "Staff tracked", icon: Users, value: data.staffTracked.value, unit: "currently on shift", delta: data.staffTracked.deltaLabel },
    { label: "Zone transitions", icon: ArrowLeftRight, value: data.zoneTransitions.value, unit: "movements last hour", delta: data.zoneTransitions.deltaLabel },
    { label: "Avg dwell time", icon: Clock, value: data.avgDwellTime.value, unit: "per zone", delta: data.avgDwellTime.deltaLabel },
    { label: "Idle staff", icon: UserMinus, value: data.idleStaff.value, unit: "no zone activity 15m+", delta: data.idleStaff.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Workforce movement</h1>
        <p>Real-time staff positioning and zone transitions, terminal-wide.</p>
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
            <h2>Zone activity</h2>
            <p>Staff present, by zone</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Zone</th>
              <th>Status</th>
              <th>Staff present</th>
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
                  <td className="data-table__dim">{row.queue}</td>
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