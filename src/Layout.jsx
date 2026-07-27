import { useState, useRef, useEffect, useMemo } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  Car,
  DoorOpen,
  ClipboardCheck,
  Luggage,
  Stamp,
  IdCard,
  ScanEye,
  ShoppingBag,
  PlaneTakeoff,
  Wrench,
  PackageCheck,
  Cog,
  ArrowLeftRight,
  LifeBuoy,
  Users,
  TrendingUp,
  Users2,
  ListOrdered,
  ShieldCheck,
  ShieldAlert,
  Siren,
  ClipboardList,
  Bell,
  Menu,
  ChevronLeft,
  CircleDot,
} from "lucide-react";
import { getAllAlerts } from "./Alerts";
import "./Dashboard.css";

const OPERATIONAL_NAV = [
  { label: "Main dashboard", icon: LayoutGrid, path: "/" },
  { label: "Arrival & access", icon: Car, path: "/arrival-access" },
  { label: "Airport entry", icon: DoorOpen, path: "/entry" },
  { label: "Check-in", icon: ClipboardCheck, path: "/checkin" },
  { label: "Baggage drop", icon: Luggage, path: "/baggage-drop" },
  { label: "Immigration", icon: Stamp, path: "/immigration" },
  { label: "Security screening", icon: ScanEye, path: "/security-screening" },
  { label: "Retail, duty free & lounge", icon: ShoppingBag, path: "/retail" },
  { label: "Boarding gates", icon: PlaneTakeoff, path: "/boarding" },
  { label: "Airside & ground ops", icon: Wrench, path: "/airside" },
  { label: "Baggage loading & servicing", icon: PackageCheck, path: "/baggage-loading" },
  { label: "Maintenance", icon: Cog, path: "/maintenance" },
  { label: "Arrivals & exit", icon: ArrowLeftRight, path: "/arrivals-exit" },
  { label: "Support operations", icon: LifeBuoy, path: "/support" },
];

const ANALYTICS_NAV = [
  { label: "Workforce productivity", icon: Users, path: "/productivity" },
  { label: "Workforce movement", icon: TrendingUp, path: "/movement" },
  { label: "Crowd analytics", icon: Users2, path: "/crowd" },
  { label: "Queue analytics", icon: ListOrdered, path: "/queue" },
  { label: "Safety & compliance", icon: ShieldCheck, path: "/safety" },
  { label: "Security analytics", icon: ShieldAlert, path: "/security-analytics" },
  { label: "Emergency response", icon: Siren, path: "/emergency" },
  { label: "Alerts", icon: Bell, path: "/alerts" },
  { label: "Reports & analytics", icon: ClipboardList, path: "/reports" },
];

const DROPDOWN_LIMIT = 3;
const LEVEL_DOT = { high: "#DC2626", medium: "#F7983A", low: "#64748B" };

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  const allAlerts = useMemo(() => getAllAlerts(), []);
  const previewAlerts = allAlerts.slice(0, DROPDOWN_LIMIT);

  useEffect(() => {
    function handleClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function goToAlerts() {
    navigate("/alerts");
    setNotifOpen(false);
  }

  return (
    <div className={`shell ${collapsed ? "shell--collapsed" : ""}`}>
      <aside className={`sidebar ${mobileNavOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar__brand">
          <div className="brand__mark">A</div>
          {!collapsed && (
            <div className="brand__text">
              <span className="brand__name">AirPulse</span>
              <span className="brand__sub">Workplace Analytics</span>
            </div>
          )}
        </div>

        <nav className="sidebar__nav">
          {OPERATIONAL_NAV.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMobileNavOpen(false)}
              className={({ isActive }) => `nav__item ${isActive ? "nav__item--active" : ""}`}
              title={item.label}
            >
              <item.icon size={18} strokeWidth={2} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}

          {!collapsed && <div className="sidebar__section-label">Cross-functional analytics</div>}

          {ANALYTICS_NAV.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={() => setMobileNavOpen(false)}
              className={({ isActive }) => `nav__item ${isActive ? "nav__item--active" : ""}`}
              title={item.label}
            >
              <item.icon size={18} strokeWidth={2} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <button className="sidebar__collapse" onClick={() => setCollapsed((c) => !c)} aria-label="Toggle sidebar">
          <ChevronLeft size={16} className={collapsed ? "flip" : ""} />
          {!collapsed && <span>Collapse</span>}
        </button>
      </aside>

      {mobileNavOpen && <div className="scrim" onClick={() => setMobileNavOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button className="topbar__menu" onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>

          <div className="topbar__right" style={{ marginLeft: "auto" }}>
            <div className="live-clock">
              <CircleDot size={12} className="live-clock__pulse" />
              <span>Live monitoring</span>
            </div>

            <div className="notif-wrap" ref={notifRef}>
              <button className="icon-btn" aria-label="Notifications" onClick={() => setNotifOpen((o) => !o)}>
                <Bell size={17} />
                {allAlerts.length > 0 && <span className="icon-btn__dot" />}
              </button>

              {notifOpen && (
                <div className="notif-dropdown">
                  <div className="notif-dropdown__head">
                    <span>Notifications</span>
                    <span className="notif-dropdown__count">{allAlerts.length} new</span>
                  </div>
                  {previewAlerts.length === 0 ? (
                    <p style={{ padding: "16px", fontSize: 13, color: "var(--text-dim)", textAlign: "center" }}>
                      No alerts right now.
                    </p>
                  ) : (
                    previewAlerts.map((n, i) => (
                      <div className="notif-dropdown__row" key={i}>
                        <span className="notif-dropdown__dot" style={{ background: LEVEL_DOT[n.level] }} />
                        <div className="notif-dropdown__text">
                          <div className="notif-dropdown__title">{n.type}</div>
                          <div className="notif-dropdown__detail">{n.detail}</div>
                        </div>
                        <span className="notif-dropdown__time">{n.time}</span>
                      </div>
                    ))
                  )}
                  <button className="notif-dropdown__viewall" onClick={goToAlerts}>
                    View all
                  </button>
                </div>
              )}
            </div>

            <div className="profile">
              <div className="profile__avatar">OC</div>
              <div className="profile__info">
                <span className="profile__name">Terminal Ops</span>
                <span className="profile__role">Duty Manager</span>
              </div>
            </div>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}