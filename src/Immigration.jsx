import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ListOrdered, Timer, Stamp, UserCheck, Hourglass, Video } from "lucide-react";
import { IMMIGRATION_DATA } from "./immigrationData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  open: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Open" },
  closed: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Closed" },
};

export default function Immigration() {
  const data = IMMIGRATION_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    { label: "Queue length", icon: ListOrdered, value: data.queueLength.value, unit: "passengers waiting", delta: data.queueLength.deltaLabel },
    { label: "Processing time", icon: Timer, value: data.processingTime.value, unit: "average today", delta: data.processingTime.deltaLabel },
    { label: "Counter utilization", icon: Stamp, value: data.counterUtilization.value, unit: "counters open", delta: data.counterUtilization.deltaLabel },
    { label: "Officer availability", icon: UserCheck, value: `${data.officerAvailability.value}/${data.officerAvailability.of}`, unit: "officers on duty", delta: data.officerAvailability.deltaLabel },
    { label: "Waiting time", icon: Hourglass, value: data.waitingTime.value, unit: "average today", delta: data.waitingTime.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Immigration</h1>
        <p>Immigration officer operations, terminal-wide.</p>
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

      <section className="panel" style={{ marginBottom: 16 }}>
        <div className="panel__head">
          <div>
            <h2>Queue length, through the day</h2>
            <p>Passengers waiting, hourly</p>
          </div>
        </div>
        <div className="panel__chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.queueTrend}>
              <CartesianGrid vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="time" tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={30} />
              <Tooltip contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 8, fontFamily: "Inter", fontSize: 13 }} />
              <Line type="monotone" dataKey="queue" stroke="#F7983A" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Counter status</h2>
            <p>Live immigration counters</p>
          </div>
        </div>
        <div className="status-list">
          {data.counters.map((row) => {
            const color = STATUS_COLOR[row.status];
            return (
              <div className="status-list__row" key={row.counter}>
                <span className="status-list__label">{row.counter}</span>
                <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                  {color.label}
                </span>
                <span className="status-list__time">{row.status === "open" ? `${row.queue} in line` : "—"}</span>
                <button
                  type="button"
                  className="live-btn live-btn--icon"
                  onClick={() => setActiveCamera({ label: row.counter, sublabel: "Immigration counter camera feed" })}
                >
                  <span className="live-btn__dot" />
                  <Video size={12} />
                </button>
              </div>
            );
          })}
        </div>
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