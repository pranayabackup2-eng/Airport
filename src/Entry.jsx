import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ListOrdered, Timer, ScanEye, ShieldX, Users2, DoorOpen } from "lucide-react";
import { ENTRY_DATA } from "./entryData";

const STATUS_COLOR = {
  active: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Active" },
  closed: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Closed" },
};

const LEVEL_COLOR = { high: "#DC2626", medium: "#F7983A", low: "#64748B" };

export default function Entry() {
  const data = ENTRY_DATA;

  const statCards = [
    { label: "Entry queue", icon: ListOrdered, value: data.entryQueue.value, unit: "waiting now", delta: data.entryQueue.deltaLabel },
    { label: "Waiting time", icon: Timer, value: data.waitingTime.value, unit: "average today", delta: data.waitingTime.deltaLabel },
    { label: "ID verification time", icon: ScanEye, value: data.idVerificationTime.value, unit: "average today", delta: data.idVerificationTime.deltaLabel },
    { label: "Unauthorized entry", icon: ShieldX, value: data.unauthorizedEntry.value, unit: "detected today", delta: data.unauthorizedEntry.deltaLabel },
    { label: "Tailgating", icon: Users2, value: data.tailgating.value, unit: "detected today", delta: data.tailgating.deltaLabel },
    { label: "Lane utilization", icon: DoorOpen, value: data.laneUtilization.value, unit: "lanes active", delta: data.laneUtilization.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Airport entry</h1>
        <p>Entry verification and access control, terminal-wide.</p>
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
              <h2>Entry queue, through the day</h2>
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
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Lane status</h2>
            <p>Live entry verification lanes</p>
          </div>
        </div>
        <div className="status-list">
          {data.lanes.map((row) => {
            const color = STATUS_COLOR[row.status];
            return (
              <div className="status-list__row" key={row.lane}>
                <span className="status-list__label">{row.lane}</span>
                <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                  {color.label}
                </span>
                <span className="status-list__time">{row.status === "active" ? `${row.queue} in queue` : "—"}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}