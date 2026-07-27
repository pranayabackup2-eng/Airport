import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  LogIn,
  Users,
  Timer,
  CalendarDays,
  Activity,
  ShieldCheck,
  BarChart3,
  Brain,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { STAFF_DIRECTORY } from "./Staffdirectorydata";

const STATUS_STYLE = {
  "on-duty": { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "On Duty" },
  "on-break": { bg: "#FFF7ED", fg: "#F59E0B", ring: "#FCD34D", label: "On Break" },
  "off-duty": { bg: "#F1F5F9", fg: "#64748B", ring: "#CBD5E1", label: "Off Duty" },
  "on-call": { bg: "#EFF6FF", fg: "#2563EB", ring: "#BFDBFE", label: "On Call" },
};

function initials(name = "") {
  return name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase();
}

const productivityData = [
  { day: "Mon", score: 88 },
  { day: "Tue", score: 90 },
  { day: "Wed", score: 89 },
  { day: "Thu", score: 91 },
  { day: "Fri", score: 94 },
  { day: "Sat", score: 90 },
  { day: "Sun", score: 89 },
];

const behaviourMetrics = [
  { label: "Focus Level", value: 96, display: "96%" },
  { label: "Customer Interaction", value: 94, display: "94%" },
  { label: "Workstation Presence", value: 98, display: "98%" },
  { label: "Queue Efficiency", value: 97, display: "97%" },
  { label: "Idle Time", value: 9, display: "11 mins" },
];

const complianceRows = [
  { label: "Uniform Compliance", value: "Passed", ok: true },
  { label: "ID Badge", value: "Verified", ok: true },
  { label: "Restricted Area Access", value: "No Violations", ok: true },
  { label: "Safety Compliance", value: "98%", ok: true },
  { label: "Phone Usage", value: "1 Instance", ok: false },
];

const timelineEvents = [
  { time: "05:56 AM", event: "Logged into system", color: "#10B981" },
  { time: "06:02 AM", event: "Started Check-in Counter C12", color: "#3B82F6" },
  { time: "07:45 AM", event: "Handled VIP Passenger", color: "#F7983A" },
  { time: "09:12 AM", event: "Break Started", color: "#F59E0B" },
  { time: "09:31 AM", event: "Returned from Break", color: "#10B981" },
  { time: "11:18 AM", event: "Peak Passenger Load", color: "#EF4444" },
  { time: "12:42 PM", event: "200th Passenger Served", color: "#8B5CF6" },
];

export default function StaffDetail() {
  const { id } = useParams();
  const decodedId = decodeURIComponent(id);
  const person = STAFF_DIRECTORY.find((p) => p.id === decodedId);

  if (!person) {
    return (
      <>
        <div className="content__heading">
          <h1>Employee not found</h1>
          <p>The requested employee does not exist in the directory.</p>
        </div>
        <Link to="/staff-directory" className="back-link">
          <ArrowLeft size={16} />
          Back to Staff Directory
        </Link>
      </>
    );
  }

  const status = STATUS_STYLE[person.status] || STATUS_STYLE["on-duty"];
  const performance = 94;
  const loginTime = "05:56 AM";
  const passengersServed = 218;
  const averageService = "1m 42s";
  const breakTaken = "18 mins";
  const attendance = "100%";
  const focusScore = 96;
  const compliance = 98;
  const shiftProgress = 68;

  const statCards = [
    { label: "Login Time", icon: LogIn, value: loginTime, helper: "Shift started on time" },
    { label: "Shift Progress", icon: Clock, value: `${shiftProgress}%`, helper: "06:00 AM – 02:00 PM" },
    { label: "Passengers Served", icon: Users, value: passengersServed, helper: "+14 above average" },
    { label: "Avg Service Time", icon: Timer, value: averageService, helper: "Faster than terminal average" },
    { label: "Break Taken", icon: Clock, value: breakTaken, helper: "Within allowed limit" },
    { label: "Focus Score", icon: Brain, value: `${focusScore}%`, helper: "AI monitored continuously" },
    { label: "Compliance", icon: ShieldCheck, value: `${compliance}%`, helper: "No violations detected" },
    { label: "Attendance", icon: CalendarDays, value: "Present", helper: `30-day attendance: ${attendance}` },
  ];

  return (
    <>
      <style>{`
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          text-decoration: none;
          color: var(--text-dim, #64748B);
          font-weight: 500;
          font-size: 14px;
        }
        .back-link:hover { color: var(--accent, #F7983A); }

        .staff-hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }
        .staff-hero__left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .staff-hero__avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #FFF3E6;
          color: #F7983A;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 20px;
          flex-shrink: 0;
        }
        .staff-hero__name {
          margin: 0;
          font-size: 19px;
          font-weight: 700;
        }
        .staff-hero__role {
          margin: 4px 0 10px;
          color: #64748B;
          font-size: 13.5px;
        }
        .staff-hero__badges { display: flex; gap: 8px; flex-wrap: wrap; }
        .staff-hero__pill {
          padding: 5px 11px;
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 600;
        }
        .staff-hero__score {
          text-align: right;
        }
        .staff-hero__score-value {
          font-size: 38px;
          font-weight: 800;
          color: #10B981;
          line-height: 1;
        }
        .staff-hero__score-label {
          margin-top: 4px;
          color: #64748B;
          font-size: 12.5px;
        }

        .analytics-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 18px;
          margin-top: 20px;
        }
        .lower-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 18px;
          margin-top: 18px;
          align-items: start;
        }
        @media (max-width: 900px) {
          .analytics-grid, .lower-grid { grid-template-columns: 1fr; }
        }

        .panel__title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .panel__title h2 { margin: 0; font-size: 16px; font-weight: 700; }

        .perf-bar { margin-bottom: 18px; }
        .perf-bar:last-child { margin-bottom: 0; }
        .perf-bar__head {
          display: flex;
          justify-content: space-between;
          font-size: 13.5px;
          margin-bottom: 7px;
        }
        .perf-bar__head strong { font-weight: 700; }
        .perf-bar__track {
          width: 100%;
          height: 7px;
          background: #E2E8F0;
          border-radius: 999px;
          overflow: hidden;
        }
        .perf-bar__fill {
          height: 100%;
          background: #F7983A;
          border-radius: 999px;
          transition: width 0.4s ease;
        }

        .timeline {
          display: flex;
          flex-direction: column;
          max-height: 380px;
          overflow-y: auto;
          padding-right: 8px;
        }
        .timeline::-webkit-scrollbar { width: 6px; }
        .timeline::-webkit-scrollbar-track { background: transparent; }
        .timeline::-webkit-scrollbar-thumb {
          background: #E2E8F0;
          border-radius: 999px;
        }
        .timeline::-webkit-scrollbar-thumb:hover { background: #CBD5E1; }
        .timeline-item {
          position: relative;
          padding-left: 24px;
          padding-bottom: 20px;
        }
        .timeline-item:last-child { padding-bottom: 0; }
        .timeline-dot {
          position: absolute;
          left: 0;
          top: 4px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .timeline-item:not(:last-child) .timeline-dot::after {
          content: "";
          position: absolute;
          left: 4px;
          top: 12px;
          width: 2px;
          height: calc(100% + 8px);
          background: #E2E8F0;
        }
        .timeline-event { font-size: 14px; font-weight: 600; }
        .timeline-time { color: #64748B; font-size: 12.5px; margin-top: 2px; }

        .compliance-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 0;
          border-bottom: 1px solid #E2E8F0;
          font-size: 13.5px;
        }
        .compliance-row:last-child { border-bottom: none; }
        .compliance-row__value {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 700;
        }

        .dept-compare {
          display: flex;
          justify-content: space-between;
          margin-bottom: 18px;
        }
        .dept-compare__label { color: #64748B; font-size: 12.5px; margin-bottom: 4px; }
        .dept-compare__value { font-size: 28px; font-weight: 800; }

        .dept-highlight {
          background: #ECFDF5;
          border: 1px solid #A7F3D0;
          border-radius: 12px;
          padding: 14px;
        }
        .dept-highlight strong { color: #059669; font-size: 14px; }
        .dept-highlight p { margin: 6px 0 0; color: #64748B; font-size: 12.5px; }
      `}</style>

      <Link to="/staff-directory" className="back-link">
        <ArrowLeft size={16} />
        Back to Staff Directory
      </Link>

      <section className="panel staff-hero">
        <div className="staff-hero__left">
          <div className="staff-hero__avatar">{initials(person.name)}</div>
          <div>
            <h1 className="staff-hero__name">{person.name}</h1>
            <p className="staff-hero__role">{person.role} • {person.department}</p>
            <div className="staff-hero__badges">
              <span
                className="staff-hero__pill"
                style={{ background: status.bg, color: status.fg, border: `1px solid ${status.ring}` }}
              >
                {status.label}
              </span>
              <span className="staff-hero__pill" style={{ background: "#ECFDF5", color: "#059669" }}>
                AI Score {performance}/100
              </span>
            </div>
          </div>
        </div>
        <div className="staff-hero__score">
          <div className="staff-hero__score-value">{performance}</div>
          <div className="staff-hero__score-label">Overall Performance</div>
        </div>
      </section>

      <section className="stat-grid">
        {statCards.map((card) => (
          <article className="stat-card" key={card.label}>
            <div className="stat-card__top">
              <span className="stat-card__label">{card.label}</span>
              <card.icon size={16} strokeWidth={2} />
            </div>
            <div className="stat-card__value">{card.value}</div>
            <p className="stat-card__helper">{card.helper}</p>
          </article>
        ))}
      </section>

      <div className="analytics-grid">
        <section className="panel">
          <div className="panel__title">
            <h2>Productivity Analytics</h2>
            <BarChart3 size={17} color="#F7983A" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productivityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[70, 100]} />
              <Tooltip cursor={{ fill: "rgba(247,152,58,.08)" }} />
              <Bar dataKey="score" radius={[8, 8, 0, 0]} fill="#F7983A" activeBar={{ fill: "#EA8A22" }} />
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className="panel">
          <div className="panel__title">
            <h2>Behaviour Analytics</h2>
            <Activity size={17} color="#F7983A" />
          </div>
          {behaviourMetrics.map((m) => (
            <div className="perf-bar" key={m.label}>
              <div className="perf-bar__head">
                <span>{m.label}</span>
                <strong>{m.display}</strong>
              </div>
              <div className="perf-bar__track">
                <div className="perf-bar__fill" style={{ width: `${m.value}%` }} />
              </div>
            </div>
          ))}
        </section>
      </div>

      <div className="lower-grid">
        <section className="panel">
          <div className="panel__title">
            <h2>Today's Activity Timeline</h2>
            <Clock size={17} color="#F7983A" />
          </div>
          <div className="timeline">
            {timelineEvents.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot" style={{ background: item.color }} />
                <div className="timeline-event">{item.event}</div>
                <div className="timeline-time">{item.time}</div>
              </div>
            ))}
          </div>
        </section>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <section className="panel">
            <div className="panel__title">
              <h2>Compliance Monitoring</h2>
            </div>
            {complianceRows.map((row) => (
              <div className="compliance-row" key={row.label}>
                <span>{row.label}</span>
                <span className="compliance-row__value" style={{ color: row.ok ? "#10B981" : "#F59E0B" }}>
                  {row.ok ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                  {row.value}
                </span>
              </div>
            ))}
          </section>

          <section className="panel">
            <div className="panel__title">
              <h2>Department Comparison</h2>
            </div>
            <div className="dept-compare">
              <div>
                <div className="dept-compare__label">Employee</div>
                <div className="dept-compare__value" style={{ color: "#10B981" }}>94%</div>
              </div>
              <div>
                <div className="dept-compare__label">Department Avg.</div>
                <div className="dept-compare__value">86%</div>
              </div>
            </div>
            <div className="dept-highlight">
              <strong>+8% Better than Department Average</strong>
              <p>
                This employee consistently performs above departmental benchmarks for
                productivity, compliance and passenger handling.
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}