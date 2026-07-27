import { X } from "lucide-react";

const STATUS_STYLE = {
  "on-duty": { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "On duty" },
  "on-break": { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "On break" },
  "off-duty": { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Off duty" },
  "on-call": { bg: "#EFF6FF", fg: "#2563EB", ring: "#BFDBFE", label: "On call" },
};

function initials(name = "") {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function StaffModal({ open, onClose, title, subtitle, staff = [] }) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="modal__close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal__body">
          <div className="staff-list">
            {staff.map((person) => {
              const status = STATUS_STYLE[person.status] || STATUS_STYLE["on-duty"];
              return (
                <div className="staff-list__row" key={person.id || person.name}>
                  <div className="staff-list__avatar">{initials(person.name)}</div>
                  <div className="staff-list__info">
                    <span className="staff-list__name">{person.name}</span>
                    <span className="staff-list__role">{person.role}</span>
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
                </div>
              );
            })}
            {staff.length === 0 && <p className="staff-list__empty">No staff records available.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}