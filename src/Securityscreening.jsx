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
import { Timer, PackageCheck, ListOrdered, ScanEye, Eye, Video } from "lucide-react";
import { SECURITY_SCREENING_DATA } from "./securityScreeningData";
import LiveCameraModal from "./LiveCameraModal";

const LEVEL_COLOR = { high: "#DC2626", medium: "#F7983A", low: "#64748B" };

export default function SecurityScreening() {
  const data = SECURITY_SCREENING_DATA;
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    { label: "Screening time", icon: Timer, value: data.screeningTime.value, unit: "average today", delta: data.screeningTime.deltaLabel },
    { label: "Tray utilization", icon: PackageCheck, value: data.trayUtilization.value, unit: "trays in circulation", delta: data.trayUtilization.deltaLabel },
    { label: "Queue length", icon: ListOrdered, value: data.queueLength.value, unit: "passengers waiting", delta: data.queueLength.deltaLabel },
    { label: "Lane occupancy", icon: ScanEye, value: data.laneOccupancy.value, unit: "lanes active", delta: data.laneOccupancy.deltaLabel },
    { label: "Suspicious behaviour", icon: Eye, value: data.suspiciousBehaviour.value, unit: "flagged today", delta: data.suspiciousBehaviour.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Security screening</h1>
        <p>Security officer and X-ray operator activity, terminal-wide.</p>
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

      <section className="panel-grid">
        <article className="panel panel--wide">
          <div className="panel__head">
            <div>
              <h2>Queue length, by lane</h2>
              <p>Passengers currently waiting</p>
            </div>
          </div>
          <div className="panel__chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.queueByLane} barGap={6}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="lane" tick={{ fill: "#64748B", fontSize: 11, fontFamily: "IBM Plex Mono" }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={30} />
                <Tooltip contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 8, fontFamily: "Inter", fontSize: 13 }} cursor={{ fill: "rgba(247, 152, 58, 0.06)" }} />
                <Bar dataKey="queue" fill="#F7983A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Security incidents</h2>
              <p>Most recent flagged events</p>
            </div>
          </div>
          <div className="alert-feed">
            {data.incidents.map((inc, i) => (
              <div className="alert-feed__row" key={i}>
                <span className="alert-feed__dot" style={{ background: LEVEL_COLOR[inc.level] }} />
                <div className="alert-feed__text">
                  <div className="alert-feed__title">{inc.type}</div>
                  <div className="alert-feed__detail">{inc.detail}</div>
                </div>
                <span className="alert-feed__time">{inc.time}</span>
                <button
                  type="button"
                  className="live-btn live-btn--icon"
                  onClick={() => setActiveCamera({ label: inc.type, sublabel: inc.detail })}
                >
                  <span className="live-btn__dot" />
                  <Video size={12} />
                </button>
              </div>
            ))}
          </div>
        </article>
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