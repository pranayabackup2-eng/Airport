import { useState } from "react";
import { ListOrdered, DoorOpen, Timer, AlertTriangle, UserCheck, Video } from "lucide-react";
import { BOARDING_DATA } from "./boardingData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  boarding: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Boarding" },
  closing: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Closing" },
  delayed: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Delayed" },
  scheduled: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Scheduled" },
};

export default function Boarding() {
  const data = BOARDING_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    { label: "Boarding queue", icon: ListOrdered, value: data.boardingQueue.value, unit: "passengers waiting", delta: data.boardingQueue.deltaLabel },
    { label: "Gate occupancy", icon: DoorOpen, value: data.gateOccupancy.value, unit: "gates occupied", delta: data.gateOccupancy.deltaLabel },
    { label: "Boarding time", icon: Timer, value: data.boardingTime.value, unit: "average per flight", delta: data.boardingTime.deltaLabel },
    { label: "Boarding delay", icon: AlertTriangle, value: data.boardingDelay.value, unit: "flights delayed", delta: data.boardingDelay.deltaLabel },
    { label: "Staff availability", icon: UserCheck, value: `${data.staffAvailability.value}/${data.staffAvailability.of}`, unit: "agents on duty", delta: data.staffAvailability.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Boarding gates</h1>
        <p>Boarding agent and gate supervisor operations, terminal-wide.</p>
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
            <h2>Gate status</h2>
            <p>Live boarding activity, all gates</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Gate & flight</th>
              <th>Status</th>
              <th>Queue</th>
              <th style={{ textAlign: "right" }}>Updated</th>
              <th style={{ textAlign: "right" }}>Camera</th>
            </tr>
          </thead>
          <tbody>
            {data.gates.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <tr key={row.gate}>
                  <td style={{ fontWeight: 600 }}>{row.gate}</td>
                  <td>
                    <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                      {color.label}
                    </span>
                  </td>
                  <td className="data-table__dim">{row.queue > 0 ? `${row.queue} waiting` : "—"}</td>
                  <td className="data-table__dim" style={{ textAlign: "right" }}>{row.updated}</td>
                  <td style={{ textAlign: "right" }}>
                    <button type="button" className="live-btn" onClick={() => setActiveCamera(row.gate)}>
                      <span className="live-btn__dot" />
                      <Video size={12} />
                      Live
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {activeCamera && (
        <LiveCameraModal
          label={activeCamera}
          sublabel="Gate camera feed"
          onClose={() => setActiveCamera(null)}
        />
      )}
    </>
  );
}