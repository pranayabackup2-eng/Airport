import { useState } from "react";
import {
  Timer,
  Wrench,
  AlertTriangle,
  UserCheck,
  Video,
} from "lucide-react";
import { MAINTENANCE_DATA } from "./maintenanceData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  open: {
    bg: "#F1F5F9",
    fg: "#64748B",
    ring: "#E2E8F0",
    label: "Open",
  },
  "in-progress": {
    bg: "#FFF7ED",
    fg: "#F7983A",
    ring: "#FED7AA",
    label: "In Progress",
  },
  resolved: {
    bg: "#ECFDF5",
    fg: "#059669",
    ring: "#A7F3D0",
    label: "Resolved",
  },
  critical: {
    bg: "#FEF2F2",
    fg: "#DC2626",
    ring: "#FECACA",
    label: "Critical",
  },
};

export default function Maintenance() {
  const data = MAINTENANCE_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    {
      label: "Maintenance response",
      icon: Timer,
      value: data.maintenanceResponse.value,
      unit: "average dispatch time",
      delta: data.maintenanceResponse.deltaLabel,
    },
    {
      label: "Repair duration",
      icon: Wrench,
      value: data.repairDuration.value,
      unit: "average per work order",
      delta: data.repairDuration.deltaLabel,
    },
    {
      label: "Equipment downtime",
      icon: AlertTriangle,
      value: data.equipmentDowntime.value,
      unit: "of terminal equipment",
      delta: data.equipmentDowntime.deltaLabel,
    },
    {
      label: "Technician availability",
      icon: UserCheck,
      value: `${data.technicianAvailability.value}/${data.technicianAvailability.of}`,
      unit: "engineers on duty",
      delta: data.technicianAvailability.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Maintenance</h1>
        <p>
          Engineers and technicians, terminal-wide equipment and facilities.
        </p>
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
            <h2>Work Orders</h2>
            <p>Open and recent maintenance activity</p>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Equipment & Issue</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Live Camera</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>

          <tbody>
            {data.workOrders.map((row) => {
              const color = STATUS_COLOR[row.status];

              return (
                <tr key={row.gate}>
                  <td style={{ fontWeight: 600 }}>
                    {row.gate}
                  </td>

                  <td>
                    <span
                      className="status-pill-inline"
                      style={{
                        background: color.bg,
                        color: color.fg,
                        border: `1px solid ${color.ring}`,
                      }}
                    >
                      {color.label}
                    </span>
                  </td>

                  <td className="data-table__dim">
                    {row.queue > 0 ? "1 Open" : "—"}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="live-btn live-btn--icon"
                      onClick={() =>
                        setActiveCamera({
                          label: row.gate,
                          sublabel: "Maintenance Camera Feed",
                        })
                      }
                    >
                      <span className="live-btn__dot" />
                      <Video size={13} />
                    </button>
                  </td>

                  <td
                    className="data-table__dim"
                    style={{ textAlign: "right" }}
                  >
                    {row.updated}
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