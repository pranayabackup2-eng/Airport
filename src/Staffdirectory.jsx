import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Users } from "lucide-react";
import { STAFF_DIRECTORY } from "./Staffdirectorydata";

const STATUS_STYLE = {
  "on-duty": { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "On duty" },
  "on-break": { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "On break" },
  "off-duty": { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Off duty" },
  "on-call": { bg: "#EFF6FF", fg: "#2563EB", ring: "#BFDBFE", label: "On call" },
};

const STATUS_FILTERS = [
  { key: "all", label: "All" },
  { key: "on-duty", label: "On duty" },
  { key: "on-break", label: "On break" },
  { key: "off-duty", label: "Off duty" },
  { key: "on-call", label: "On call" },
];

function initials(name = "") {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function StaffDirectory() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deptFilter, setDeptFilter] = useState("all");

  const departments = useMemo(
    () => ["all", ...Array.from(new Set(STAFF_DIRECTORY.map((p) => p.department)))],
    []
  );

  const counts = useMemo(() => {
    const c = { total: STAFF_DIRECTORY.length, "on-duty": 0, "on-break": 0, "off-duty": 0, "on-call": 0 };
    STAFF_DIRECTORY.forEach((p) => {
      c[p.status] = (c[p.status] || 0) + 1;
    });
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STAFF_DIRECTORY.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (deptFilter !== "all" && p.department !== deptFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        (p.area || "").toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter, deptFilter]);

  const statCards = [
    { label: "Total staff", value: counts.total, unit: "across all departments" },
    { label: "On duty", value: counts["on-duty"] || 0, unit: "currently working" },
    { label: "On break", value: counts["on-break"] || 0, unit: "temporarily away" },
    { label: "Off duty / on call", value: (counts["off-duty"] || 0) + (counts["on-call"] || 0), unit: "not on active shift" },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Staff directory</h1>
        <p>Search and filter every employee on duty, terminal-wide.</p>
      </div>

      <section className="stat-grid">
        {statCards.map((card) => (
          <article className="stat-card" key={card.label}>
            <div className="stat-card__top">
              <span className="stat-card__label">{card.label}</span>
              <Users size={16} strokeWidth={2} />
            </div>
            <div className="stat-card__value">{card.value}</div>
            <p className="stat-card__helper">{card.unit}</p>
          </article>
        ))}
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>All employees</h2>
            <p>{filtered.length} of {STAFF_DIRECTORY.length} shown</p>
          </div>
        </div>

        <div className="staff-directory__controls">
          <div className="staff-directory__search">
            <Search size={16} strokeWidth={2} />
            <input
              type="text"
              placeholder="Search by name, role, department, or area…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="staff-directory__select"
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d === "all" ? "All departments" : d}
              </option>
            ))}
          </select>
        </div>

        <div className="staff-directory__filters">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.key}
              className={`staff-directory__pill${statusFilter === f.key ? " staff-directory__pill--active" : ""}`}
              onClick={() => setStatusFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="staff-list">
          {filtered.map((person) => {
            const status = STATUS_STYLE[person.status] || STATUS_STYLE["on-duty"];
            return (
              <Link
                to={`/staff/${encodeURIComponent(person.id)}`}
                className="staff-list__row staff-list__row--link"
                key={person.id || `${person.name}-${person.department}`}
              >
                <div className="staff-list__avatar">{initials(person.name)}</div>
                <div className="staff-list__info">
                  <span className="staff-list__name">{person.name}</span>
                  <span className="staff-list__role">{person.role} · {person.department}</span>
                </div>
                <div className="staff-list__meta">
                  {person.shift && <span>{person.shift}</span>}
                  {person.area && <span>{person.area}</span>}
                </div>
                <span
                  className="status-pill-inline"
                  style={{ background: status.bg, color: status.fg, border: `1px solid ${status.ring}` }}
                >
                  {status.label}
                </span>
              </Link>
            );
          })}
          {filtered.length === 0 && <p className="staff-list__empty">No staff match your search.</p>}
        </div>
      </section>
    </>
  );
}