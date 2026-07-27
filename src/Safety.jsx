import { ShieldCheck, AlertTriangle, HardHat, ClipboardCheck } from "lucide-react";
import { SAFETY_DATA } from "./Safetydata";

const STATUS_COLOR = {
  compliant: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Compliant" },
  "under-review": { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Under review" },
  violation: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "Violation" },
};

export default function Safety() {
  const data = SAFETY_DATA;

  const statCards = [
    { label: "Compliance score", icon: ShieldCheck, value: data.complianceScore.value, unit: "terminal-wide average", delta: data.complianceScore.deltaLabel },
    { label: "Open violations", icon: AlertTriangle, value: data.openViolations.value, unit: "across all zones", delta: data.openViolations.deltaLabel },
    { label: "PPE compliance", icon: HardHat, value: data.ppeCompliance.value, unit: "of airside staff", delta: data.ppeCompliance.deltaLabel },
    { label: "Audits completed", icon: ClipboardCheck, value: data.auditsCompleted.value, unit: "this week", delta: data.auditsCompleted.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Safety & compliance</h1>
        <p>Zone compliance, PPE checks and safety violations, terminal-wide.</p>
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

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Zone compliance</h2>
            <p>Latest inspection status, by zone</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Zone</th>
              <th>Status</th>
              <th style={{ textAlign: "right" }}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.zones.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <tr key={row.gate}>
                  <td style={{ fontWeight: 600 }}>{row.gate}</td>
                  <td>
                    <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                      {color.label}
                    </span>
                  </td>
                  <td className="data-table__dim" style={{ textAlign: "right" }}>{row.updated}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </>
  );
}