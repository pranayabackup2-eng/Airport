import { useState } from "react";
import {
  Users,
  PackageSearch,
  ListOrdered,
  DoorOpen,
  Timer,
  Video,
} from "lucide-react";
import { ARRIVALS_EXIT_DATA } from "./arrivalsExitData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  active: {
    bg: "#ECFDF5",
    fg: "#059669",
    ring: "#A7F3D0",
    label: "Active",
  },
  delayed: {
    bg: "#FEF2F2",
    fg: "#DC2626",
    ring: "#FECACA",
    label: "Delayed",
  },
  scheduled: {
    bg: "#F1F5F9",
    fg: "#64748B",
    ring: "#E2E8F0",
    label: "Scheduled",
  },
  closed: {
    bg: "#F1F5F9",
    fg: "#64748B",
    ring: "#E2E8F0",
    label: "Closed",
  },
};

export default function ArrivalsExit() {
  const data = ARRIVALS_EXIT_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    {
      label: "Passenger flow",
      icon: Users,
      value: data.passengerFlow.value,
      unit: "arrivals last hour",
      delta: data.passengerFlow.deltaLabel,
    },
    {
      label: "Carousel occupancy",
      icon: PackageSearch,
      value: data.carouselOccupancy.value,
      unit: "carousels active",
      delta: data.carouselOccupancy.deltaLabel,
    },
    {
      label: "Customs queue",
      icon: ListOrdered,
      value: data.customsQueue.value,
      unit: "passengers waiting",
      delta: data.customsQueue.deltaLabel,
    },
    {
      label: "Exit congestion",
      icon: DoorOpen,
      value: data.exitCongestion.value,
      unit: "exit hall conditions",
      delta: data.exitCongestion.deltaLabel,
    },
    {
      label: "Pickup waiting time",
      icon: Timer,
      value: data.pickupWaitTime.value,
      unit: "average at curbside",
      delta: data.pickupWaitTime.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Arrivals & Exit</h1>
        <p>
          Arrival staff, customs, immigration and taxi management,
          terminal exit.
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
            <h2>Carousel Status</h2>
            <p>Live baggage claim activity, all carousels</p>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Carousel & Flight</th>
              <th>Status</th>
              <th>Queue</th>
              <th>Live Camera</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>

          <tbody>
            {data.carousels.map((row) => {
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
                    {row.queue > 0
                      ? `${row.queue} waiting`
                      : "—"}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="live-btn live-btn--icon"
                      onClick={() =>
                        setActiveCamera({
                          label: row.gate,
                          sublabel:
                            "Arrivals & Exit Camera Feed",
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