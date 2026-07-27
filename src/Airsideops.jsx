import { useState } from "react";
import { Plane, Truck, Gauge, ShieldCheck, Users, Video } from "lucide-react";
import { AIRSIDE_OPS_DATA } from "./airsideOpsData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  arrived: { bg: "#EFF6FF", fg: "#2563EB", ring: "#BFDBFE", label: "Arrived" },
  servicing: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Servicing" },
  ready: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Ready" },
  delayed: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Delayed" },
};

export default function AirsideOps() {
  const data = AIRSIDE_OPS_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    { label: "Aircraft turnaround", icon: Plane, value: data.aircraftTurnaround.value, unit: "average per aircraft", delta: data.aircraftTurnaround.deltaLabel },
    { label: "Vehicle movement", icon: Truck, value: data.vehicleMovement.value, unit: "active vehicles airside", delta: data.vehicleMovement.deltaLabel },
    { label: "Ground equipment utilization", icon: Gauge, value: data.equipmentUtilization.value, unit: "equipment in use", delta: data.equipmentUtilization.deltaLabel },
    { label: "Safety zone compliance", icon: ShieldCheck, value: data.safetyCompliance.value, unit: "zones compliant", delta: data.safetyCompliance.deltaLabel },
    { label: "Worker availability", icon: Users, value: `${data.workerAvailability.value}/${data.workerAvailability.of}`, unit: "ramp crew on duty", delta: data.workerAvailability.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Airside & ground operations</h1>
        <p>Ramp agents, marshals, pushback crew and refueling staff, all bays.</p>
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
            <h2>Turnaround board</h2>
            <p>Live bay and aircraft status, airside</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Bay & flight</th>
              <th>Status</th>
              <th>Vehicles</th>
              <th style={{ textAlign: "right" }}>Updated</th>
              <th style={{ textAlign: "right" }}>Camera</th>
            </tr>
          </thead>
          <tbody>
            {data.bays.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <tr key={row.gate}>
                  <td style={{ fontWeight: 600 }}>{row.gate}</td>
                  <td>
                    <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                      {color.label}
                    </span>
                  </td>
                  <td className="data-table__dim">{row.queue > 0 ? `${row.queue} on site` : "—"}</td>
                  <td className="data-table__dim" style={{ textAlign: "right" }}>{row.updated}</td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      type="button"
                      className="live-btn"
                      onClick={() => setActiveCamera({ label: row.gate, sublabel: "Airside bay camera feed" })}
                    >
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
          label={activeCamera.label}
          sublabel={activeCamera.sublabel}
          onClose={() => setActiveCamera(null)}
        />
      )}
    </>
  );
}