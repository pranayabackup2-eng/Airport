import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ListOrdered, ClipboardCheck, Timer, UserCheck, PhoneCall, Video } from "lucide-react";
import { CHECKIN_DATA } from "./checkinData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  open: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Open" },
  closed: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Closed" },
};

export default function Checkin() {
  const data = CHECKIN_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    { label: "Queue length", icon: ListOrdered, value: data.queueLength.value, unit: "passengers waiting", delta: data.queueLength.deltaLabel },
    { label: "Counter utilization", icon: ClipboardCheck, value: data.counterUtilization.value, unit: "counters open", delta: data.counterUtilization.deltaLabel },
    { label: "Passenger processing time", icon: Timer, value: data.processingTime.value, unit: "average today", delta: data.processingTime.deltaLabel },
    { label: "Staff availability", icon: UserCheck, value: `${data.staffAvailability.value}/${data.staffAvailability.of}`, unit: "agents on duty", delta: data.staffAvailability.deltaLabel },
    { label: "Counter response time", icon: PhoneCall, value: data.counterResponseTime.value, unit: "average today", delta: data.counterResponseTime.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Check-in</h1>
        <p>Check-in agent and airline supervisor operations, terminal-wide.</p>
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
            <h2>Queue length, by airline</h2>
            <p>Passengers currently waiting</p>
          </div>
        </div>
        <div className="panel__chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.queueByAirline} barGap={6}>
              <CartesianGrid vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="airline" tick={{ fill: "#64748B", fontSize: 11, fontFamily: "IBM Plex Mono" }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={30} />
              <Tooltip contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 8, fontFamily: "Inter", fontSize: 13 }} cursor={{ fill: "rgba(247, 152, 58, 0.06)" }} />
              <Bar dataKey="queue" fill="#F7983A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Counter status</h2>
            <p>Live check-in counter activity</p>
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
                  onClick={() => setActiveCamera({ label: row.counter, sublabel: "Check-in counter camera feed" })}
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