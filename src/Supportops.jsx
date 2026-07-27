import { useState } from "react";
import {
  Timer,
  CheckCircle2,
  MapPin,
  Building2,
  Video,
} from "lucide-react";
import { SUPPORT_OPS_DATA } from "./supportOpsData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  responding: {
    bg: "#FFF7ED",
    fg: "#F7983A",
    ring: "#FED7AA",
    label: "Responding",
  },
  resolved: {
    bg: "#ECFDF5",
    fg: "#059669",
    ring: "#A7F3D0",
    label: "Resolved",
  },
  standby: {
    bg: "#F1F5F9",
    fg: "#64748B",
    ring: "#E2E8F0",
    label: "Standby",
  },
  alert: {
    bg: "#FEF2F2",
    fg: "#DC2626",
    ring: "#FECACA",
    label: "Alert",
  },
};

export default function SupportOps() {
  const data = SUPPORT_OPS_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    {
      label: "Response time",
      icon: Timer,
      value: data.responseTime.value,
      unit: "average dispatch to arrival",
      delta: data.responseTime.deltaLabel,
    },
    {
      label: "Task completion",
      icon: CheckCircle2,
      value: data.taskCompletion.value,
      unit: "support tasks closed",
      delta: data.taskCompletion.deltaLabel,
    },
    {
      label: "Zone coverage",
      icon: MapPin,
      value: data.zoneCoverage.value,
      unit: "terminal zones staffed",
      delta: data.zoneCoverage.deltaLabel,
    },
    {
      label: "Facility availability",
      icon: Building2,
      value: data.facilityAvailability.value,
      unit: "facilities operational",
      delta: data.facilityAvailability.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Support Operations</h1>
        <p>
          AOCC, housekeeping, IT, medical, fire & rescue and wildlife
          control, terminal-wide.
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
            <h2>Team Dispatch</h2>
            <p>Live support team activity across all terminal zones</p>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Team & Zone</th>
              <th>Status</th>
              <th>Open Tasks</th>
              <th>Live Camera</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>

          <tbody>
            {data.dispatches.map((row) => {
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
                    {row.queue > 0 ? `${row.queue} open` : "—"}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="live-btn live-btn--icon"
                      onClick={() =>
                        setActiveCamera({
                          label: row.gate,
                          sublabel: "Support Operations Camera Feed",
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