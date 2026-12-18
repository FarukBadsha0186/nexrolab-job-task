"use client";
import { useState } from "react";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronsUpDown,
  CircleHelp,
  Command,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Search,
  Settings2,
  ShieldCheck,
  Users,
  BriefcaseBusiness,
  CheckSquare,
  X,
} from "lucide-react";
import type { NavItem, Role } from "@/types";
import { Avatar, Breadcrumb, SearchBox } from "./ui";

const navigation: {
  name: NavItem;
  icon: typeof LayoutDashboard;
  count?: string;
}[] = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Clients", icon: Users },
  { name: "Applications", icon: BriefcaseBusiness, count: "12" },
  { name: "Documents", icon: FileText },
  { name: "Tasks", icon: CheckSquare, count: "4" },
];
export function AppShell({
  active,
  onNavigate,
  role,
  onRoleChange,
  children,
}: {
  active: NavItem;
  onNavigate: (n: NavItem) => void;
  role: Role;
  onRoleChange: (r: Role) => void;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const choose = (name: NavItem) => {
    onNavigate(name);
    setMobileOpen(false);
  };
  return (
    <div className="app-frame">
      {mobileOpen && (
        <button
          className="mobile-scrim"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            travel<span>ops</span>
          </span>
          <button className="collapse-button" aria-label="Collapse sidebar">
            <ChevronLeft size={17} />
          </button>
        </div>
        <button className="agency-switcher">
          <span className="agency-mark">W</span>
          <span className="agency-copy">
            <strong>Wanderlust Co.</strong>
            <small>Premium plan</small>
          </span>
          <ChevronsUpDown size={15} />
        </button>
        <div className="side-label">WORKSPACE</div>
        <nav className="primary-nav">
          {navigation
            .filter(
              (item) =>
                role === "owner" ||
                ["Overview", "Applications", "Documents"].includes(item.name),
            )
            .map(({ name, icon: Icon, count }) => (
              <button
                key={name}
                onClick={() => choose(name)}
                className={`nav-item ${active === name ? "nav-active" : ""}`}
              >
                <Icon size={17} strokeWidth={1.8} />
                <span>{name}</span>
                {count && <i>{count}</i>}
              </button>
            ))}
        </nav>
        {role === "owner" && (
          <>
            <div className="side-label side-label-separate">TEAM</div>
            <button
              className={`nav-item ${active === "Team" ? "nav-active" : ""}`}
              onClick={() => choose("Team")}
            >
              <Users size={17} strokeWidth={1.8} />
              <span>Team members</span>
            </button>
          </>
        )}
        <div className="sidebar-spacer" />
        <div className="sidebar-bottom">
          <button className="nav-item">
            <CircleHelp size={17} strokeWidth={1.8} />
            <span>Help & support</span>
            <span className="help-dot" />
          </button>
          <button className="nav-item">
            <Settings2 size={17} strokeWidth={1.8} />
            <span>Settings</span>
          </button>
          <div className="profile-wrap">
            <button
              className="profile-button"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <Avatar initials="SK" tone="violet" />
              <span>
                <strong>Nobab Sarkar</strong>
                <small>Agency owner</small>
              </span>
              <MoreHorizontal size={17} />
            </button>
            {profileOpen && (
              <div className="profile-menu">
                <div className="profile-menu-head">
                  <b>Preview role</b>
                  <small>Switch to explore each workspace</small>
                </div>
                <button
                  className={role === "owner" ? "role-selected" : ""}
                  onClick={() => {
                    onRoleChange("owner");
                    setProfileOpen(false);
                  }}
                >
                  <Users size={15} />
                  Agency owner{role === "owner" && <span>✓</span>}
                </button>
                <button
                  className={role === "officer" ? "role-selected" : ""}
                  onClick={() => {
                    onRoleChange("officer");
                    setProfileOpen(false);
                  }}
                >
                  <ShieldCheck size={15} />
                  Processing officer{role === "officer" && <span>✓</span>}
                </button>
                <button>
                  <LogOut size={15} />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>
          <Breadcrumb page={active} />
          <div className="topbar-actions">
            <SearchBox
              compact
              value={search}
              onChange={setSearch}
              placeholder="Search anything..."
            />
            <kbd>
              <Command size={10} /> K
            </kbd>
            <span className="topbar-divider" />
            <button
              className="icon-button notification-button"
              aria-label="Notifications"
              onClick={() => setNoticeOpen(!noticeOpen)}
            >
              <Bell size={18} />
              <i />
            </button>
            <Avatar initials="SK" tone="violet" size="sm" />
            {noticeOpen && (
              <div className="notice-popover">
                <strong>Notifications</strong>
                <p>Olivia Rhye uploaded a new document.</p>
                <p>Application APP-1020 is due tomorrow.</p>
              </div>
            )}
          </div>
        </header>
        <main className="content-area">{children}</main>
        <footer className="app-footer">
          <span>© 2024 TravelOps Inc.</span>
          <span>
            All systems operational <i /> <span className="footer-sep">·</span>{" "}
            v2.4.0
          </span>
        </footer>
      </div>
    </div>
  );
}
