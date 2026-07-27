import { TrendingUp, Users2, ShieldCheck, AlertTriangle, ArrowRight } from "lucide-react";
import { CROSS_FUNCTIONAL_ANALYTICS_DATA } from "./crossFunctionalAnalyticsData";

const STATUS_COLOR = {
  live: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Live" },
  attention: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Needs attention" },
  standby: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Standby" },
};

export default function CrossFunctionalAnalytics() {
  const data = CROSS_FUNCTIONAL_ANALYTICS_DATA;

  const statCards = [
    { label: "Workforce productivity", icon: TrendingUp, value: data.workforceProductivity.value, unit: "terminal-wide index", delta: data.workforceProductivity.deltaLabel },
    { label: "Crowd density", icon: Users2, value: data.crowdDensity.value, unit: "overall terminal conditions", delta: data.crowdDensity.deltaLabel },
    { label: "Compliance score", icon: ShieldCheck, value: data.complianceScore.value, unit: "safety & security compliance", delta: data.complianceScore.deltaLabel },
    { label: "Open alerts", icon: AlertTriangle, value: data.openAlerts.value, unit: "across all modules", delta: data.openAlerts.deltaLabel },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Cross-functional analytics</h1>
        <p>Terminal-wide analytics modules spanning workforce, crowd, safety and reporting.</p>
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
            <h2>Analytics modules</h2>
            <p>Jump into any cross-functional module</p>
          </div>
        </div>
        <div className="module-grid">
          {data.modules.map((mod) => {
            const color = STATUS_COLOR[mod.status];
            return (
              <button type="button" className="module-card" key={mod.name}>
                <div className="module-card__top">
                  <span className="module-card__name">{mod.name}</span>
                  <span className="status-pill-inline" style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}>
                    {color.label}
                  </span>
                </div>
                <p className="module-card__desc">{mod.description}</p>
                <div className="module-card__bottom">
                  <span className="data-table__dim">{mod.updated}</span>
                  <ArrowRight size={14} strokeWidth={2} />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}