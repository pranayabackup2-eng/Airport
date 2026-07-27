import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Timer, PackageCheck, ListOrdered, AlertTriangle, Luggage, Video } from "lucide-react";
import { BAGGAGE_DROP_DATA } from "./baggageDropData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  active: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Active" },
  congested: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Congested" },
  idle: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Idle" },
};

export default function BaggageDrop() {
  const data = BAGGAGE_DROP_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    { label: "Baggage drop time", icon: Timer, value: data.baggageDropTime.value, unit: "average today", delta: data.baggageDropTime.deltaLabel },
    { label: "Conveyor utilization", icon: PackageCheck, value: data.conveyorUtilization.value, unit: "belts active", delta: data.conveyorUtilization.deltaLabel },
    { label: "Queue length", icon: ListOrdered, value: data.queueLength.value, unit: "passengers waiting", delta: data.queueLength.deltaLabel },
    { label: "Baggage congestion", icon: AlertTriangle, value: data.baggageCongestion.value, unit: "zones flagged", delta: data.baggageCongestion.deltaLabel },
    { label: "Handling time", icon: Luggage, value: data.handlingTime.value, unit: "average per bag", delta: data.handlingTime.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Baggage drop</h1>
        <p>Baggage staff and conveyor operations, terminal-wide.</p>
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
            <h2>Baggage volume, through the day</h2>
            <p>Bags processed each hour, terminal-wide</p>
          </div>
        </div>
        <div className="panel__chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.dropVolumeTrend}>
              <defs>
                <linearGradient id="bagFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F7983A" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#F7983A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="time" tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 8, fontFamily: "Inter", fontSize: 13 }} />
              <Area type="monotone" dataKey="bags" stroke="#F7983A" strokeWidth={2} fill="url(#bagFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Conveyor belt status</h2>
            <p>Live baggage drop belts</p>
          </div>
        </div>
        <div className="status-list">
          {data.belts.map((row) => {
            const color = STATUS_COLOR[row.status];
            return (
              <div className="status-list__row" key={row.belt}>
                <span className="status-list__label">{row.belt}</span>
                <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                  {color.label}
                </span>
                <span className="status-list__time">{row.status !== "idle" ? `${row.queue} in queue` : "—"}</span>
                <button
                  type="button"
                  className="live-btn live-btn--icon"
                  onClick={() => setActiveCamera({ label: row.belt, sublabel: "Baggage belt camera feed" })}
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