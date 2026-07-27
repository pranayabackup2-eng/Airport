import { useState, useMemo } from "react";
import { AlertTriangle, Car, DoorOpen, ScanEye } from "lucide-react";
import { ARRIVAL_ACCESS_DATA } from "./arrivalAccessData";
import { ENTRY_DATA } from "./entryData";
import { SECURITY_SCREENING_DATA } from "./securityScreeningData";

const LEVEL_COLOR = {
  high: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "High" },
  medium: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Medium" },
  low: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Low" },
};

const LEVEL_FILTERS = ["all", "high", "medium", "low"];

const SECTION_ICON = {
  "Arrival & Access": Car,
  "Airport Entry": DoorOpen,
  "Security Screening": ScanEye,
};

export function getAllAlerts() {
  const arrival = (ARRIVAL_ACCESS_DATA.incidents || []).map((a) => ({ ...a, section: "Arrival & Access" }));
  const entry = (ENTRY_DATA.incidents || []).map((a) => ({ ...a, section: "Airport Entry" }));
  const security = (SECURITY_SCREENING_DATA.incidents || []).map((a) => ({ ...a, section: "Security Screening" }));
  return [...arrival, ...entry, ...security];
}

export default function Alerts() {
const [filter, setFilter] = useState("all");
const [search, setSearch] = useState("");  const allAlerts = useMemo(() => getAllAlerts(), []);
const visible = allAlerts.filter((a) => {
  const matchesLevel = filter === "all" || a.level === filter;

  const q = search.toLowerCase();

  const matchesSearch =
    a.type.toLowerCase().includes(q) ||
    a.detail.toLowerCase().includes(q) ||
    a.section.toLowerCase().includes(q);

  return matchesLevel && matchesSearch;
});  const countFor = (lvl) => (lvl === "all" ? allAlerts.length : allAlerts.filter((a) => a.level === lvl).length);

  return (
    <>
      <div className="content__heading">
        <h1>Alerts</h1>
        <p>All flagged events across arrival & access, airport entry, and security screening.</p>
      </div>

  <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    gap: 16,
    flexWrap: "wrap",
  }}
>
  <input
    type="text"
    placeholder="Search alerts..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      flex: 1,
      minWidth: 280,
      maxWidth: 420,
      padding: "10px 14px",
      borderRadius: 8,
      border: "1px solid #E2E8F0",
      outline: "none",
      fontSize: 14,
      fontFamily: "Inter, sans-serif",
      background: "#fff",
    }}
  />

  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    style={{
      width: 170,
      padding: "10px 14px",
      borderRadius: 8,
      border: "1px solid #E2E8F0",
      background: "#fff",
      fontSize: 14,
      fontWeight: 600,
      cursor: "pointer",
      outline: "none",
    }}
  >
    <option value="all">All Severity</option>
    <option value="high">High</option>
    <option value="medium">Medium</option>
    <option value="low">Low</option>
  </select>
</div>
      <section className="panel" style={{ padding: 0, overflow: "hidden" }}>
        {visible.length === 0 ? (
          <p style={{ padding: 24, textAlign: "center", fontSize: 13, color: "var(--text-dim)" }}>
            No alerts match this filter.
          </p>
        ) : (
          <div>
            {visible.map((a, i) => {
              const color = LEVEL_COLOR[a.level];
              const SectionIcon = SECTION_ICON[a.section] || AlertTriangle;
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: 14, padding: "16px 20px",
                  borderBottom: i === visible.length - 1 ? "none" : "1px solid var(--border)",
                }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: 9, background: color.bg, color: color.fg,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <SectionIcon size={16} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 13.5, fontWeight: 700, color: "var(--text)" }}>{a.type}</span>
                      <span style={{
                        fontSize: 10.5, fontWeight: 700, padding: "2px 8px", borderRadius: 999,
                        background: color.bg, color: color.fg, border: `1px solid ${color.ring}`,
                      }}>
                        {color.label}
                      </span>
                      <span style={{ fontSize: 11, color: "var(--text-faint)", fontFamily: "var(--font-mono)" }}>
                        {a.section}
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text-dim)" }}>{a.detail}</div>
                  </div>
                  <span style={{ fontSize: 12, color: "var(--text-faint)", fontFamily: "var(--font-mono)", whiteSpace: "nowrap" }}>
                    {a.time}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}