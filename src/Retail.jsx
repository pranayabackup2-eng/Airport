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
import { Users, Store, ListOrdered, Armchair, SprayCan, Video } from "lucide-react";
import { RETAIL_DATA } from "./retailData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  busy: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Busy" },
  normal: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Normal" },
};

export default function Retail() {
  const data = RETAIL_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    { label: "Customer count", icon: Users, value: data.customerCount.value, unit: "today, all outlets", delta: data.customerCount.deltaLabel },
    { label: "Shop occupancy", icon: Store, value: data.shopOccupancy.value, unit: "of retail floor capacity", delta: data.shopOccupancy.deltaLabel },
    { label: "Queue length", icon: ListOrdered, value: data.queueLength.value, unit: "across all checkouts", delta: data.queueLength.deltaLabel },
    { label: "Seat occupancy", icon: Armchair, value: data.seatOccupancy.value, unit: "lounge seating", delta: data.seatOccupancy.deltaLabel },
    { label: "Cleaning duration", icon: SprayCan, value: data.cleaningDuration.value, unit: "average per area", delta: data.cleaningDuration.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Retail, duty free & lounge</h1>
        <p>Sales staff, cashiers, lounge staff, and housekeeping across commercial areas.</p>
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
            <h2>Footfall, by area</h2>
            <p>Customers today</p>
          </div>
        </div>
        <div className="panel__chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.footfallByArea} barGap={6}>
              <CartesianGrid vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="area" tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 8, fontFamily: "Inter", fontSize: 13 }} cursor={{ fill: "rgba(247, 152, 58, 0.06)" }} />
              <Bar dataKey="customers" fill="#F7983A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Area status</h2>
            <p>Live occupancy across commercial zones</p>
          </div>
        </div>
        <div className="status-list">
          {data.areas.map((row) => {
            const color = STATUS_COLOR[row.status];
            return (
              <div className="status-list__row" key={row.area}>
                <span className="status-list__label">{row.area}</span>
                <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                  {color.label}
                </span>
                <span className="status-list__time">{row.updated}</span>
                <button
                  type="button"
                  className="live-btn live-btn--icon"
                  onClick={() => setActiveCamera({ label: row.area, sublabel: "Commercial zone camera feed" })}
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