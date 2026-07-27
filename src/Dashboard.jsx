import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Users,
  UserCheck,
  Plane,
  ListOrdered,
  ShieldCheck,
  DoorOpen,
  Luggage,
  HardHat,
  ShieldAlert,
  AlertTriangle,
  Video,
} from "lucide-react";
import { DASHBOARD_DATA } from "./dashboardData";
import LiveCameraModal from "./LiveCameraModal";

const STATUS_COLOR = {
  boarding: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Boarding" },
  closing: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Closing" },
  delayed: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Delayed" },
  scheduled: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Scheduled" },
  active: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Active" },
  idle: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Idle" },
};

export default function Dashboard() {
  const data = DASHBOARD_DATA;
  const navigate = useNavigate();
  const [activeCamera, setActiveCamera] = useState(null);

  const statCards = [
    {
      label: "Employees on duty",
      icon: UserCheck,
      value: data.employeesOnDuty.value,
      unit: `of ${data.employeesOnDuty.of} scheduled`,
      delta: data.employeesOnDuty.deltaLabel,
      onClick: () => navigate("/staff-directory"),
    },
    {
      label: "Passenger count",
      icon: Users,
      value: data.passengerCount.value,
      unit: "today, terminal-wide",
      delta: data.passengerCount.deltaLabel,
    },
    {
      label: "Active flights",
      icon: Plane,
      value: data.activeFlights.value,
      unit: "in progress today",
      delta: data.activeFlights.deltaLabel,
    },
    {
      label: "Check-in queue",
      icon: ListOrdered,
      value: data.checkinQueue.value,
      unit: "passengers waiting",
      delta: data.checkinQueue.deltaLabel,
    },
    {
      label: "Security queue",
      icon: ShieldCheck,
      value: data.securityQueue.value,
      unit: "passengers waiting",
      delta: data.securityQueue.deltaLabel,
    },
    {
      label: "Boarding status",
      icon: DoorOpen,
      value: data.boardingStatus.value,
      unit: "gates active",
      delta: data.boardingStatus.deltaLabel,
    },
    {
      label: "Baggage status",
      icon: Luggage,
      value: data.baggageStatus.value,
      unit: "belts active",
      delta: data.baggageStatus.deltaLabel,
    },
    {
      label: "Airside workforce",
      icon: HardHat,
      value: `${data.airsideWorkforce.value}/${data.airsideWorkforce.of}`,
      unit: "ground staff on duty",
      delta: data.airsideWorkforce.deltaLabel,
      onClick: () => navigate("/staff-directory"),
    },
    {
      label: "Safety alerts",
      icon: ShieldAlert,
      value: data.safetyAlerts.value,
      unit: "open right now",
      delta: data.safetyAlerts.deltaLabel,
    },
    {
      label: "Security alerts",
      icon: AlertTriangle,
      value: data.securityAlerts.value,
      unit: "open right now",
      delta: data.securityAlerts.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Main dashboard</h1>
        <p>Real-time overview of terminal workforce and passenger operations.</p>
      </div>

      <section className="stat-grid">
        {statCards.map((card) => (
          <article
            className={`stat-card${card.onClick ? " stat-card--clickable" : ""}`}
            key={card.label}
            onClick={card.onClick}
            role={card.onClick ? "button" : undefined}
            tabIndex={card.onClick ? 0 : undefined}
          >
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
              <h2>Passenger flow, through the day</h2>
              <p>Passengers processed each hour, terminal-wide</p>
            </div>
          </div>
          <div className="panel__chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.passengerFlowTrend}>
                <defs>
                  <linearGradient id="passengerFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F7983A" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#F7983A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="time"
                  tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }}
                  axisLine={{ stroke: "#E2E8F0" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }}
                  axisLine={false}
                  tickLine={false}
                  width={44}
                />
                <Tooltip
                  contentStyle={{
                    background: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: 8,
                    fontFamily: "Inter",
                    fontSize: 13,
                    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                  }}
                />
                <Area type="monotone" dataKey="passengers" stroke="#F7983A" strokeWidth={2} fill="url(#passengerFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Boarding status</h2>
              <p>Live gate activity</p>
            </div>
          </div>
          <div className="status-list">
            {data.boardingGates.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <div className="status-list__row" key={row.gate}>
                  <span className="status-list__label">{row.gate}</span>
                  <span
                    className="status-pill-inline"
                    style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}
                  >
                    {color.label}
                  </span>
                  <span className="status-list__time">{row.updated}</span>
                  <button
                    type="button"
                    className="live-btn live-btn--icon"
                    onClick={() => setActiveCamera({ label: row.gate, sublabel: "Gate camera feed" })}
                  >
                    <span className="live-btn__dot" />
                    <Video size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Baggage status</h2>
            <p>Live belt activity, terminal-wide</p>
          </div>
        </div>
        <div className="status-list">
          {data.baggageBelts.map((row) => {
            const color = STATUS_COLOR[row.status];
            return (
              <div className="status-list__row" key={row.belt}>
                <span className="status-list__label">{row.belt}</span>
                <span
                  className="status-pill-inline"
                  style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}
                >
                  {color.label}
                </span>
                <span className="status-list__time">{row.updated}</span>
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