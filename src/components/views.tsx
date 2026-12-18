"use client";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  FileText,
  Filter,
  Folder,
  FolderOpen,
  LayoutGrid,
  List,
  LockKeyhole,
  Mail,
  Plus,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Upload,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import type { Application, Client, NavItem, Role, Task } from "@/types";
import {
  activity,
  applications as seedApplications,
  clients as seedClients,
} from "@/data/mock-data";
import { Avatar, Badge, EmptyState, PageTitle, Panel, SearchBox } from "./ui";

type ViewProps = {
  role: Role;
  onNavigate: (page: NavItem) => void;
  clients: Client[];
  setClients: (v: Client[]) => void;
  applications: Application[];
  setApplications: (v: Application[]) => void;
  tasks: Task[];
  setTasks: (v: Task[]) => void;
};
const clientStatuses: Record<string, Client["status"]> = {
  Leads: "Lead",
  Active: "Active",
  Archived: "Archived",
};
function ActionButton({
  children,
  primary = false,
  onClick,
}: {
  children: React.ReactNode;
  primary?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`button ${primary ? "button-primary" : ""}`}
    >
      {children}
    </button>
  );
}
function MetricCard({
  label,
  value,
  delta,
  icon,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  icon: React.ReactNode;
  tone: string;
}) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <i className={`metric-icon ${tone}`}>{icon}</i>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-foot">
        <span className="trend-up">↗ {delta}</span>
        <span>vs. last month</span>
      </div>
    </div>
  );
}
function MiniChart() {
  const values = [
    35, 48, 41, 60, 52, 70, 54, 44, 67, 56, 78, 62, 48, 71, 58, 85, 67, 76, 55,
    69, 92, 73, 62, 80, 66, 73, 99, 81, 70, 88,
  ];
  return (
    <div className="chart-wrap">
      <div className="chart-tooltip">
        <b>42 applications</b>
        <span>Dec 16</span>
      </div>
      <div className="chart-y-labels">
        <span>150</span>
        <span>100</span>
        <span>50</span>
        <span>0</span>
      </div>
      <div className="chart-body">
        <div className="chart-grid">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="bars">
          {values.map((n, i) => (
            <span
              key={i}
              className={i === 26 ? "bar bar-highlight" : "bar"}
              style={{ height: `${n}%` }}
            />
          ))}
        </div>
      </div>
      <div className="chart-x-labels">
        <span>Nov 18</span>
        <span>Nov 25</span>
        <span>Dec 02</span>
        <span>Dec 09</span>
        <span>Dec 16</span>
      </div>
    </div>
  );
}
function DeadlineList({ apps }: { apps: Application[] }) {
  return (
    <div className="deadline-list">
      {apps.slice(0, 4).map((a) => (
        <div className="deadline-row" key={a.id}>
          <div className="deadline-date">
            <strong>{a.deadline.split(" ")[1]}</strong>
            <small>{a.deadline.split(" ")[0].slice(0, 3)}</small>
          </div>
          <div className="deadline-copy">
            <b>{a.client}</b>
            <span>
              {a.flag} {a.destination} · {a.type}
            </span>
          </div>
          <ChevronRight size={16} />
        </div>
      ))}
    </div>
  );
}
function RecentTable({
  apps,
  onSelect,
}: {
  apps: Application[];
  onSelect: (a: Application) => void;
}) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>CLIENT</th>
            <th>DESTINATION</th>
            <th>STATUS</th>
            <th>PROGRESS</th>
            <th>UPDATED</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {apps.slice(0, 5).map((a) => (
            <tr
              key={a.id}
              onClick={() => onSelect(a)}
              className="clickable-row"
            >
              <td>
                <div className="person-cell">
                  <Avatar initials={a.initials} tone={a.tone} />
                  <span>
                    <b>{a.client}</b>
                    <small>{a.id}</small>
                  </span>
                </div>
              </td>
              <td>
                <span className="flag-dest">
                  {a.flag} &nbsp;{a.destination}
                </span>
              </td>
              <td>
                <Badge value={a.status} />
              </td>
              <td>
                <div className="table-progress">
                  <div>
                    <span style={{ width: `${a.progress}%` }} />
                  </div>
                  <small>{a.progress}%</small>
                </div>
              </td>
              <td className="muted-cell">{a.updated}</td>
              <td>
                <button className="dots-button">
                  <Ellipsis size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function OverviewView({
  role,
  onNavigate,
  applications,
  setApplications,
}: ViewProps) {
  const [detail, setDetail] = useState<Application | null>(null);
  const visible =
    role === "officer"
      ? applications.filter(
          (a) =>
            ["Officer Review", "Document Verification", "Submitted"].includes(
              a.status,
            ) && a.officer === "Sofia Chen",
        )
      : applications;
  return (
    <>
      <PageTitle
        eyebrow={
          role === "owner"
            ? "MONDAY, DECEMBER 16, 2024"
            : "SOFIA CHEN · PROCESSING OFFICER"
        }
        title={role === "owner" ? "Good morning, Nobab" : "Good morning, Sofia"}
        subtitle={
          role === "owner"
            ? "Here's what's happening at Wanderlust Co. today."
            : "Here are the cases and documents assigned to you."
        }
        action={
          <ActionButton primary onClick={() => onNavigate("Applications")}>
            <Plus size={16} /> New application
          </ActionButton>
        }
      />
      {role === "officer" && (
        <div className="access-banner">
          <ShieldCheck size={17} />
          <span>
            <b>Officer view</b> You can access only applications and documents
            assigned to you.
          </span>
        </div>
      )}
      <div className="metric-grid">
        <MetricCard
          label={role === "owner" ? "Total clients" : "Assigned cases"}
          value={role === "owner" ? "2,420" : "18"}
          delta="12.8%"
          icon={<Users size={17} />}
          tone="metric-purple"
        />
        <MetricCard
          label="Active applications"
          value={role === "owner" ? "1,246" : "12"}
          delta="8.2%"
          icon={<BriefcaseBusiness size={17} />}
          tone="metric-blue"
        />
        <MetricCard
          label="Pending documents"
          value={role === "owner" ? "84" : "9"}
          delta="4.1%"
          icon={<FileText size={17} />}
          tone="metric-amber"
        />
        <MetricCard
          label="Approval rate"
          value="92.8%"
          delta="2.4%"
          icon={<CheckCircle2 size={17} />}
          tone="metric-green"
        />
      </div>
      <div className="dashboard-grid">
        <Panel
          title="Application overview"
          link="Last 30 days"
          className="chart-panel"
        >
          <div className="chart-summary">
            <div>
              <span>Applications</span>
              <strong>1,246</strong>
              <small>
                <em>↑ 12.8%</em> vs. last month
              </small>
            </div>
            <div className="chart-legend">
              <i /> This month <i className="legend-muted" /> Last month
            </div>
          </div>
          <MiniChart />
        </Panel>
        <Panel
          title="Upcoming deadlines"
          link="View calendar"
          className="deadline-panel"
        >
          <DeadlineList apps={visible} />
          <button
            className="panel-bottom-link"
            onClick={() => onNavigate("Applications")}
          >
            View all deadlines
            <ArrowRight size={14} />
          </button>
        </Panel>
      </div>
      <div className="dashboard-grid lower-grid">
        <Panel
          title="Recent applications"
          link="View all"
          className="recent-panel"
        >
          <RecentTable apps={visible} onSelect={setDetail} />
        </Panel>
        <Panel title="Recent activity" className="activity-panel">
          <div className="activity-list">
            {activity.map((a, i) => (
              <div className="activity-row" key={i}>
                <Avatar initials={a.initials} tone={a.tone} size="sm" />
                <span>
                  <b>{a.text}</b> <strong>{a.detail}</strong>
                  <small>{a.time}</small>
                </span>
              </div>
            ))}
          </div>
          <button className="panel-bottom-link">
            View activity log
            <ArrowRight size={14} />
          </button>
        </Panel>
      </div>
      {detail && (
        <ApplicationDrawer
          app={detail}
          onClose={() => setDetail(null)}
          onUpdate={(updated) => {
            setApplications(
              applications.map((a) => (a.id === updated.id ? updated : a)),
            );
            setDetail(updated);
          }}
        />
      )}
    </>
  );
}

function ClientDrawer({
  client,
  onClose,
}: {
  client: Client;
  onClose: () => void;
}) {
  const clientApps = seedApplications.filter((a) => a.clientId === client.id);
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="detail-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <span className="eyebrow">CLIENT PROFILE</span>
            <h2>{client.name}</h2>
            <small>{client.id}</small>
          </div>
          <button className="icon-button" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <div className="drawer-person">
          <Avatar initials={client.initials} tone={client.tone} size="lg" />
          <div>
            <h3>{client.name}</h3>
            <span>
              <Badge value={client.status} />
            </span>
          </div>
        </div>
        <div className="drawer-section">
          <h4>Contact information</h4>
          <p>
            <Mail size={15} />
            {client.email}
          </p>
          <p>
            <span>☎</span>
            {client.phone}
          </p>
          <p>🌐 {client.country}</p>
        </div>
        <div className="drawer-section">
          <div className="drawer-section-title">
            <h4>Visa applications</h4>
            <span>{clientApps.length}</span>
          </div>
          {clientApps.length ? (
            clientApps.map((app) => (
              <div className="drawer-app-row" key={app.id}>
                <span>{app.flag}</span>
                <div>
                  <b>{app.type}</b>
                  <small>
                    {app.id} · {app.destination}
                  </small>
                </div>
                <Badge value={app.status} />
              </div>
            ))
          ) : (
            <p>No applications yet</p>
          )}
        </div>
        <div className="drawer-section">
          <h4>Client since</h4>
          <p>
            <CalendarDays size={15} />
            {client.joined}
          </p>
        </div>
        <div className="drawer-actions">
          <ActionButton>
            <Mail size={15} />
            Send message
          </ActionButton>
          <ActionButton primary>
            <Plus size={15} />
            New application
          </ActionButton>
        </div>
      </aside>
    </div>
  );
}
export function ClientsView({ clients, setClients }: ViewProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All clients");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Client | null>(null);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const filtered = useMemo(
    () =>
      clients.filter(
        (c) =>
          (filter === "All clients" || c.status === clientStatuses[filter]) &&
          `${c.name} ${c.email} ${c.country} ${c.id}`
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [clients, filter, search],
  );
  const pageRows = filtered.slice((page - 1) * 6, page * 6);
  return (
    <>
      <PageTitle
        eyebrow="RELATIONSHIP MANAGEMENT"
        title="Clients"
        subtitle="Manage your agency's client relationships."
        action={
          <ActionButton primary onClick={() => setAdding(true)}>
            <Plus size={16} />
            Add client
          </ActionButton>
        }
      />
      <div className="toolbar">
        <div className="toolbar-left">
          <SearchBox
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="Search clients..."
          />
          <select
            className="select-control"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All clients</option>
            <option>Active</option>
            <option>Leads</option>
            <option>Archived</option>
          </select>
          <button className="button">
            <Filter size={15} /> More filters
          </button>
        </div>
        <button className="button">
          <Download size={15} /> Export
        </button>
      </div>
      <Panel className="full-table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>
                  <input type="checkbox" aria-label="Select all clients" />
                </th>
                <th>
                  CLIENT <ArrowDown size={12} />
                </th>
                <th>LOCATION</th>
                <th>APPLICATIONS</th>
                <th>STATUS</th>
                <th>CLIENT SINCE</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {pageRows.map((c) => (
                <tr
                  key={c.id}
                  className="clickable-row"
                  onClick={() => setSelected(c)}
                >
                  <td>
                    <input
                      type="checkbox"
                      aria-label={`Select ${c.name}`}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td>
                    <div className="person-cell">
                      <Avatar initials={c.initials} tone={c.tone} />
                      <span>
                        <b>{c.name}</b>
                        <small>{c.email}</small>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className="flag-dest">
                      {c.flag} &nbsp;{c.country}
                    </span>
                  </td>
                  <td>
                    {c.applications}{" "}
                    {c.applications === 1 ? "application" : "applications"}
                  </td>
                  <td>
                    <Badge value={c.status} />
                  </td>
                  <td className="muted-cell">{c.joined}</td>
                  <td>
                    <button className="dots-button">
                      <Ellipsis size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!pageRows.length && (
            <EmptyState
              title="No clients found"
              hint="Try a different search or add your first client."
            />
          )}
        </div>
        <div className="pagination">
          <span>
            Showing{" "}
            <b>
              {filtered.length ? (page - 1) * 6 + 1 : 0}–
              {Math.min(page * 6, filtered.length)}
            </b>{" "}
            of <b>{filtered.length}</b> clients
          </span>
          <div>
            <button
              className="button"
              disabled={page === 1}
              onClick={() => setPage(Math.max(1, page - 1))}
            >
              <ChevronLeft size={15} />
              Previous
            </button>
            <button
              className="button"
              disabled={page * 6 >= filtered.length}
              onClick={() => setPage(page + 1)}
            >
              Next
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </Panel>
      {selected && (
        <ClientDrawer client={selected} onClose={() => setSelected(null)} />
      )}{" "}
      {adding && (
        <Modal title="Add a new client" onClose={() => setAdding(false)}>
          <p className="modal-help">Add a client to your agency workspace.</p>
          <label className="field-label">
            Full name
            <input
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Morgan"
            />
          </label>
          <label className="field-label">
            Email address
            <input
              className="form-input"
              placeholder="alex@example.com"
              type="email"
            />
          </label>
          <label className="field-label">
            Country
            <select className="form-input">
              <option>Select a country</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
            </select>
          </label>
          <div className="modal-actions">
            <ActionButton onClick={() => setAdding(false)}>Cancel</ActionButton>
            <ActionButton
              primary
              onClick={() => {
                if (name.trim()) {
                  setClients([
                    {
                      id: `CL-${2408 + clients.length - seedClients.length}`,
                      name: name.trim(),
                      email: "new.client@mail.com",
                      phone: "—",
                      country: "United States",
                      flag: "🇺🇸",
                      initials: name
                        .trim()
                        .split(/\s+/)
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase(),
                      tone: "blue",
                      joined: "Dec 16, 2024",
                      applications: 0,
                      status: "Lead",
                    },
                    ...clients,
                  ]);
                  setAdding(false);
                  setName("");
                }
              }}
            >
              <Plus size={15} />
              Create client
            </ActionButton>
          </div>
        </Modal>
      )}
    </>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-title">
          <div>
            <h3>{title}</h3>
          </div>
          <button className="icon-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
function ApplicationDrawer({
  app,
  onClose,
  onUpdate,
}: {
  app: Application;
  onClose: () => void;
  onUpdate: (a: Application) => void;
}) {
  const steps = [
    "Inquiry",
    "Documents Pending",
    "Document Verification",
    "Officer Review",
    "Submitted",
    "Processing",
    "Approved",
  ];
  const [message, setMessage] = useState("");
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="detail-drawer app-detail-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <div>
            <span className="eyebrow">APPLICATION · {app.id}</span>
            <h2>{app.type}</h2>
            <small>
              {app.flag} {app.destination}
            </small>
          </div>
          <button className="icon-button" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <div className="drawer-person">
          <Avatar initials={app.initials} tone={app.tone} size="lg" />
          <div>
            <h3>{app.client}</h3>
            <span>Client since Dec 2024</span>
          </div>
          <Badge value={app.status} />
        </div>
        <div className="drawer-section">
          <h4>Application progress</h4>
          <div className="detail-progress">
            <div>
              <span style={{ width: `${app.progress}%` }} />
            </div>
            <b>{app.progress}%</b>
          </div>
          <div className="timeline">
            {steps.map((s, i) => (
              <div
                className={`timeline-step ${i < Math.ceil(app.progress / 15) ? "step-done" : ""}`}
                key={s}
              >
                <i>
                  {i < Math.ceil(app.progress / 15) ? <Check size={10} /> : ""}
                </i>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="drawer-section">
          <div className="drawer-section-title">
            <h4>Required documents</h4>
            <span>
              {app.documents}/{app.required}
            </span>
          </div>
          {[
            "Passport scan.pdf",
            "Proof of funds.pdf",
            "Travel itinerary.pdf",
            "Application form.pdf",
          ]
            .slice(0, app.required)
            .map((n, i) => (
              <div className="document-row" key={n}>
                <span className="file-icon">
                  <FileText size={15} />
                </span>
                <div>
                  <b>{n}</b>
                  <small>
                    {i < app.documents
                      ? "Verified · Dec 14, 2024"
                      : "Awaiting upload"}
                  </small>
                </div>
                {i < app.documents ? (
                  <Badge value="Active" />
                ) : (
                  <button className="text-link">Request</button>
                )}
              </div>
            ))}
        </div>
        <div className="drawer-section">
          <h4>Assigned officer</h4>
          <div className="person-cell">
            <Avatar
              initials={app.officer
                .split(" ")
                .map((x) => x[0])
                .join("")}
              tone="blue"
            />
            <span>
              <b>{app.officer}</b>
              <small>Processing officer</small>
            </span>
          </div>
        </div>
        <div className="drawer-actions">
          <ActionButton>
            <Send size={15} />
            Message client
          </ActionButton>
          <ActionButton
            primary
            onClick={() =>
              onUpdate({ ...app, status: "Submitted", progress: 88 })
            }
          >
            <ArrowRight size={15} />
            Advance stage
          </ActionButton>
        </div>
        <label className="field-label inline-note">
          Add an internal note
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a note..."
          />
        </label>
      </aside>
    </div>
  );
}
export function ApplicationsView({
  applications,
  setApplications,
  role,
}: ViewProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All statuses");
  const [selected, setSelected] = useState<Application | null>(null);
  const rows = applications.filter(
    (a) =>
      (role === "owner" || a.officer === "Sofia Chen") &&
      (filter === "All statuses" || a.status === filter) &&
      `${a.client} ${a.id} ${a.destination} ${a.type}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <PageTitle
        eyebrow="CASE MANAGEMENT"
        title={role === "owner" ? "Visa applications" : "My assigned cases"}
        subtitle={
          role === "owner"
            ? "Track and manage every application across your agency."
            : "Applications and reviews assigned to you."
        }
        action={
          role === "owner" ? (
            <ActionButton primary>
              <Plus size={16} />
              New application
            </ActionButton>
          ) : undefined
        }
      />
      {role === "officer" && (
        <div className="access-banner">
          <LockKeyhole size={16} />
          <span>
            You can view and update only applications assigned directly to you.
          </span>
        </div>
      )}
      <div className="toolbar">
        <div className="toolbar-left">
          <SearchBox
            value={search}
            onChange={setSearch}
            placeholder="Search applications..."
          />
          <select
            className="select-control"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All statuses</option>
            {[
              "Inquiry",
              "Documents Pending",
              "Document Verification",
              "Officer Review",
              "Submitted",
              "Processing",
              "Approved",
              "Rejected",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <button className="button">
            <SlidersHorizontal size={15} />
            Filters
          </button>
        </div>
        <div className="view-toggle">
          <button className="view-selected">
            <List size={16} />
          </button>
          <button>
            <LayoutGrid size={16} />
          </button>
        </div>
      </div>
      <Panel className="full-table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>
                  APPLICATION <ArrowDown size={12} />
                </th>
                <th>CLIENT</th>
                <th>DESTINATION</th>
                <th>STATUS</th>
                <th>PROGRESS</th>
                <th>DEADLINE</th>
                <th>OFFICER</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => (
                <tr
                  key={a.id}
                  className="clickable-row"
                  onClick={() => setSelected(a)}
                >
                  <td>
                    <b className="id-text">{a.id}</b>
                    <small className="sub-cell">{a.type}</small>
                  </td>
                  <td>
                    <div className="person-cell">
                      <Avatar initials={a.initials} tone={a.tone} />
                      <span>
                        <b>{a.client}</b>
                        <small>{a.clientId}</small>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className="flag-dest">
                      {a.flag} {a.destination}
                    </span>
                  </td>
                  <td>
                    <Badge value={a.status} />
                  </td>
                  <td>
                    <div className="table-progress">
                      <div>
                        <span style={{ width: `${a.progress}%` }} />
                      </div>
                      <small>{a.progress}%</small>
                    </div>
                  </td>
                  <td className="muted-cell">
                    <CalendarDays size={14} />
                    {a.deadline}
                  </td>
                  <td>{a.officer}</td>
                  <td>
                    <button className="dots-button">
                      <Ellipsis size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && (
            <EmptyState
              title="No applications found"
              hint="Try a different search or status filter."
            />
          )}
        </div>
        <div className="pagination">
          <span>
            Showing <b>{rows.length}</b> applications
          </span>
          <div>
            <button className="button" disabled>
              <ChevronLeft size={15} />
              Previous
            </button>
            <button className="button">
              Next
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </Panel>
      {selected && (
        <ApplicationDrawer
          app={selected}
          onClose={() => setSelected(null)}
          onUpdate={(updated) => {
            setApplications(
              applications.map((a) => (a.id === updated.id ? updated : a)),
            );
            setSelected(updated);
          }}
        />
      )}
    </>
  );
}

type DocItem = {
  id: string;
  name: string;
  client: string;
  clientId: string;
  category: string;
  date: string;
  size: string;
  status: "Verified" | "Pending review" | "Needs correction";
  officer: string;
  tone: string;
  initials: string;
};
const seedDocs: DocItem[] = [
  {
    id: "DOC-241",
    name: "Passport_scan.pdf",
    client: "Olivia Rhye",
    clientId: "APP-1024",
    category: "Identity",
    date: "Dec 16, 2024",
    size: "2.4 MB",
    status: "Verified",
    officer: "Sofia Chen",
    tone: "rose",
    initials: "OR",
  },
  {
    id: "DOC-240",
    name: "Proof_of_funds.pdf",
    client: "Olivia Rhye",
    clientId: "APP-1024",
    category: "Financial",
    date: "Dec 15, 2024",
    size: "1.8 MB",
    status: "Pending review",
    officer: "Sofia Chen",
    tone: "rose",
    initials: "OR",
  },
  {
    id: "DOC-239",
    name: "Employment_letter.pdf",
    client: "Lana Steiner",
    clientId: "APP-1023",
    category: "Employment",
    date: "Dec 15, 2024",
    size: "940 KB",
    status: "Pending review",
    officer: "Marcus Lee",
    tone: "violet",
    initials: "LS",
  },
  {
    id: "DOC-238",
    name: "Travel_itinerary.pdf",
    client: "Phoenix Baker",
    clientId: "APP-1022",
    category: "Travel",
    date: "Dec 14, 2024",
    size: "1.1 MB",
    status: "Verified",
    officer: "Aisha Rahman",
    tone: "amber",
    initials: "PB",
  },
  {
    id: "DOC-237",
    name: "Bank_statement.pdf",
    client: "Candice Wu",
    clientId: "APP-1021",
    category: "Financial",
    date: "Dec 13, 2024",
    size: "3.2 MB",
    status: "Needs correction",
    officer: "Sofia Chen",
    tone: "teal",
    initials: "CW",
  },
  {
    id: "DOC-236",
    name: "Visa_application.pdf",
    client: "Natali Craig",
    clientId: "APP-1020",
    category: "Application form",
    date: "Dec 12, 2024",
    size: "812 KB",
    status: "Verified",
    officer: "Marcus Lee",
    tone: "orange",
    initials: "NC",
  },
];
export function DocumentsView({ role }: ViewProps) {
  const [docs, setDocs] = useState(seedDocs);
  const [search, setSearch] = useState("");
  const [folder, setFolder] = useState("All documents");
  const [selected, setSelected] = useState<DocItem | null>(null);
  const [toast, setToast] = useState("");
  const visible = docs.filter(
    (d) =>
      (role === "owner" || d.officer === "Sofia Chen") &&
      (folder === "All documents" || d.category === folder) &&
      `${d.name} ${d.client} ${d.clientId}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const action = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(""), 2400);
  };
  return (
    <>
      <PageTitle
        eyebrow="SECURE FILE MANAGEMENT"
        title="Document center"
        subtitle="Every file, organized and ready for review."
        action={
          <ActionButton
            primary
            onClick={() => action("Upload area ready — select files to add.")}
          >
            <Upload size={15} />
            Upload documents
          </ActionButton>
        }
      />
      <div className="documents-layout">
        <aside className="folder-panel">
          <div className="folder-heading">
            <span>FOLDERS</span>
            <button className="dots-button">
              <Plus size={15} />
            </button>
          </div>
          {[
            "All documents",
            "Identity",
            "Financial",
            "Employment",
            "Travel",
            "Application form",
          ].map((f, i) => (
            <button
              key={f}
              onClick={() => setFolder(f)}
              className={`folder-link ${folder === f ? "folder-selected" : ""}`}
            >
              {i === 0 ? <FolderOpen size={16} /> : <Folder size={16} />}
              <span>{f}</span>
              {i === 0 && <small>{docs.length}</small>}
            </button>
          ))}
          <div className="storage-box">
            <div>
              <span>Storage</span>
              <b>
                6.8 GB <small>of 10 GB</small>
              </b>
            </div>
            <div className="storage-progress">
              <i />
            </div>
            <small>68% used</small>
          </div>
        </aside>
        <div className="documents-main">
          <div className="toolbar doc-toolbar">
            <div className="toolbar-left">
              <SearchBox
                value={search}
                onChange={setSearch}
                placeholder="Search files..."
              />
              <button className="button">
                <Filter size={15} />
                Filters
              </button>
            </div>
            <button className="button">
              <List size={16} /> List view <ChevronDown size={13} />
            </button>
          </div>
          <Panel className="full-table-panel">
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>
                      FILE NAME <ArrowDown size={12} />
                    </th>
                    <th>CLIENT</th>
                    <th>TYPE</th>
                    <th>UPLOADED</th>
                    <th>STATUS</th>
                    <th>SIZE</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {visible.map((d) => (
                    <tr
                      key={d.id}
                      className="clickable-row"
                      onClick={() => setSelected(d)}
                    >
                      <td>
                        <div className="file-cell">
                          <span className="file-icon">
                            <FileText size={16} />
                          </span>
                          <span>
                            <b>{d.name}</b>
                            <small>{d.id}</small>
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="person-cell">
                          <Avatar
                            initials={d.initials}
                            tone={d.tone}
                            size="sm"
                          />
                          <span>
                            <b>{d.client}</b>
                            <small>{d.clientId}</small>
                          </span>
                        </div>
                      </td>
                      <td>{d.category}</td>
                      <td className="muted-cell">{d.date}</td>
                      <td>
                        <span
                          className={`badge ${d.status === "Verified" ? "badge-green" : d.status === "Pending review" ? "badge-amber" : "badge-red"}`}
                        >
                          <i />
                          {d.status}
                        </span>
                      </td>
                      <td className="muted-cell">{d.size}</td>
                      <td>
                        <button
                          className="dots-button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelected(d);
                          }}
                        >
                          <Ellipsis size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!visible.length && (
                <EmptyState
                  title="No files in this folder"
                  hint="Try another folder or search term."
                />
              )}
            </div>
            <div className="pagination">
              <span>
                Showing <b>{visible.length}</b> of <b>{docs.length}</b> files
              </span>
              <div>
                <button className="button" disabled>
                  <ChevronLeft size={15} />
                  Previous
                </button>
                <button className="button">
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </Panel>
        </div>
      </div>
      {selected && (
        <Modal title={selected.name} onClose={() => setSelected(null)}>
          <div className="doc-modal-preview">
            <FileText size={38} />
            <strong>{selected.name}</strong>
            <span>
              {selected.size} · Uploaded {selected.date}
            </span>
            <Badge
              value={
                selected.status === "Verified"
                  ? "Active"
                  : selected.status === "Pending review"
                    ? "Documents Pending"
                    : "Rejected"
              }
            />
          </div>
          <div className="drawer-section">
            <h4>File details</h4>
            <p>
              <UserCheck size={15} /> {selected.client} · {selected.clientId}
            </p>
            <p>
              <Folder size={15} /> {selected.category}
            </p>
            <p>
              <ShieldCheck size={15} /> Assigned to {selected.officer}
            </p>
          </div>
          <div className="modal-actions modal-actions-between">
            <ActionButton onClick={() => action("Download started.")}>
              <Download size={15} />
              Download
            </ActionButton>
            <div>
              <ActionButton onClick={() => action("File deleted.")}>
                <X size={15} />
                Delete
              </ActionButton>
              <ActionButton
                primary
                onClick={() => {
                  setDocs(
                    docs.map((d) =>
                      d.id === selected.id ? { ...d, status: "Verified" } : d,
                    ),
                  );
                  setSelected(null);
                  action("Document approved.");
                }}
              >
                <Check size={15} />
                Approve
              </ActionButton>
            </div>
          </div>
        </Modal>
      )}
      {toast && (
        <div className="toast">
          <CheckCircle2 size={16} />
          {toast}
        </div>
      )}
    </>
  );
}

export function TasksView({ tasks, setTasks }: ViewProps) {
  const [mode, setMode] = useState<"board" | "list">("board");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Task | null>(null);
  const columns: [Task["column"], string][] = [
    ["To do", "bg-purple"],
    ["In progress", "bg-blue"],
    ["Done", "bg-green"],
  ];
  const filtered = tasks.filter((t) =>
    `${t.title} ${t.client} ${t.assignee}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const move = (task: Task, column: Task["column"]) => {
    setTasks(
      tasks.map((t) =>
        t.id === task.id ? { ...t, column, completed: column === "Done" } : t,
      ),
    );
  };
  return (
    <>
      <PageTitle
        eyebrow="TEAM PRODUCTIVITY"
        title="Tasks"
        subtitle="Keep every detail moving in the right direction."
        action={
          <ActionButton primary>
            <Plus size={16} />
            Create task
          </ActionButton>
        }
      />
      <div className="task-summary">
        <div>
          <strong>{tasks.filter((t) => t.column !== "Done").length}</strong>
          <span>Open tasks</span>
        </div>
        <i />
        <div>
          <strong>
            {
              tasks.filter((t) => t.due === "Today" && t.column !== "Done")
                .length
            }
          </strong>
          <span>Due today</span>
        </div>
        <i />
        <div>
          <strong>{tasks.filter((t) => t.column === "Done").length}</strong>
          <span>Completed</span>
        </div>
      </div>
      <div className="toolbar task-toolbar">
        <div className="toolbar-left">
          <SearchBox
            value={query}
            onChange={setQuery}
            placeholder="Search tasks..."
          />
          <select className="select-control">
            <option>All assignees</option>
            <option>Sofia Chen</option>
            <option>Marcus Lee</option>
            <option>Aisha Rahman</option>
          </select>
          <button className="button">
            <Filter size={15} />
            Filter
          </button>
        </div>
        <div className="view-toggle">
          <button
            className={mode === "board" ? "view-selected" : ""}
            onClick={() => setMode("board")}
          >
            <LayoutGrid size={16} />
          </button>
          <button
            className={mode === "list" ? "view-selected" : ""}
            onClick={() => setMode("list")}
          >
            <List size={16} />
          </button>
        </div>
      </div>
      {mode === "board" ? (
        <div className="kanban-board">
          {columns.map(([column, color]) => (
            <section className="kanban-column" key={column}>
              <div className="kanban-heading">
                <span>
                  <i className={color} />
                  <b>{column}</b>
                  <small>
                    {filtered.filter((t) => t.column === column).length}
                  </small>
                </span>
                <button className="dots-button">
                  <Plus size={16} />
                </button>
              </div>
              <div className="kanban-cards">
                {filtered
                  .filter((t) => t.column === column)
                  .map((t) => (
                    <article
                      className="task-card"
                      key={t.id}
                      onClick={() => setSelected(t)}
                    >
                      <div className="task-card-top">
                        <span
                          className={`priority-dot priority-${t.priority.toLowerCase()}`}
                        />
                        <Badge value={t.priority} />
                        <button className="dots-button">
                          <Ellipsis size={15} />
                        </button>
                      </div>
                      <h3>{t.title}</h3>
                      <p>
                        <BriefcaseBusiness size={14} />
                        {t.client}
                      </p>
                      <div className="task-card-bottom">
                        <span className={t.due === "Today" ? "due-urgent" : ""}>
                          <CalendarDays size={13} />
                          {t.due}
                        </span>
                        <Avatar
                          initials={t.assignee
                            .split(" ")
                            .map((x) => x[0])
                            .join("")}
                          tone="blue"
                          size="sm"
                        />
                      </div>
                      <div className="task-card-id">{t.id}</div>
                    </article>
                  ))}
                <button className="add-task-button">
                  <Plus size={14} />
                  Add task
                </button>
              </div>
            </section>
          ))}
        </div>
      ) : (
        <Panel className="full-table-panel">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>TASK</th>
                  <th>CLIENT</th>
                  <th>PRIORITY</th>
                  <th>ASSIGNEE</th>
                  <th>DUE DATE</th>
                  <th>STATUS</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr
                    key={t.id}
                    className="clickable-row"
                    onClick={() => setSelected(t)}
                  >
                    <td>
                      <b>{t.title}</b>
                      <small className="sub-cell">{t.id}</small>
                    </td>
                    <td>{t.client}</td>
                    <td>
                      <Badge value={t.priority} />
                    </td>
                    <td>{t.assignee}</td>
                    <td className="muted-cell">
                      <CalendarDays size={14} />
                      {t.due}
                    </td>
                    <td>{t.column}</td>
                    <td>
                      <button className="dots-button">
                        <Ellipsis size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}
      {selected && (
        <Modal title="Task details" onClose={() => setSelected(null)}>
          <div className="task-modal-title">
            <h3>{selected.title}</h3>
            <Badge value={selected.priority} />
          </div>
          <div className="drawer-section">
            <p>
              <BriefcaseBusiness size={15} />
              {selected.client}
            </p>
            <p>
              <UserCheck size={15} />
              {selected.assignee}
            </p>
            <p>
              <CalendarDays size={15} />
              {selected.due}
            </p>
          </div>
          <label className="field-label">
            Move to
            <select
              className="form-input"
              value={selected.column}
              onChange={(e) => {
                const col = e.target.value as Task["column"];
                move(selected, col);
                setSelected({ ...selected, column: col });
              }}
            >
              {columns.map(([c]) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <div className="modal-actions">
            <ActionButton onClick={() => setSelected(null)}>Close</ActionButton>
            <ActionButton
              primary
              onClick={() => {
                move(selected, "Done");
                setSelected(null);
              }}
            >
              <Check size={15} />
              Mark complete
            </ActionButton>
          </div>
        </Modal>
      )}
    </>
  );
}

export function TeamView() {
  return (
    <>
      <PageTitle
        eyebrow="PEOPLE & ACCESS"
        title="Team members"
        subtitle="Your agency's people and workspace access."
        action={
          <ActionButton primary>
            <Plus size={16} />
            Invite member
          </ActionButton>
        }
      />
      <div className="metric-grid team-metrics">
        <MetricCard
          label="Team members"
          value="8"
          delta="2"
          icon={<Users size={17} />}
          tone="metric-purple"
        />
        <MetricCard
          label="Processing officers"
          value="5"
          delta="1"
          icon={<ShieldCheck size={17} />}
          tone="metric-blue"
        />
        <MetricCard
          label="Pending invites"
          value="2"
          delta="1"
          icon={<Mail size={17} />}
          tone="metric-amber"
        />
        <MetricCard
          label="Available capacity"
          value="84%"
          delta="6.2%"
          icon={<CheckCircle2 size={17} />}
          tone="metric-green"
        />
      </div>
      <Panel title="People" className="full-table-panel team-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>MEMBER</th>
                <th>ROLE</th>
                <th>ASSIGNED CASES</th>
                <th>STATUS</th>
                <th>JOINED</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {[
                {
                  name: "Nobab Sarkar",
                  initials: "SK",
                  role: "Agency owner",
                  cases: "—",
                  status: "Active",
                  date: "Jan 12, 2023",
                  tone: "violet",
                },
                {
                  name: "Sofia Chen",
                  initials: "SC",
                  role: "Processing officer",
                  cases: "18",
                  status: "Active",
                  date: "Mar 08, 2023",
                  tone: "blue",
                },
                {
                  name: "Marcus Lee",
                  initials: "ML",
                  role: "Processing officer",
                  cases: "14",
                  status: "Active",
                  date: "May 21, 2023",
                  tone: "amber",
                },
                {
                  name: "Aisha Rahman",
                  initials: "AR",
                  role: "Processing officer",
                  cases: "11",
                  status: "Active",
                  date: "Aug 02, 2023",
                  tone: "teal",
                },
                {
                  name: "Daniel Park",
                  initials: "DP",
                  role: "Document reviewer",
                  cases: "8",
                  status: "Active",
                  date: "Nov 12, 2024",
                  tone: "rose",
                },
                {
                  name: "Emma Wilson",
                  initials: "EW",
                  role: "Processing officer",
                  cases: "—",
                  status: "Lead",
                  date: "Invitation pending",
                  tone: "violet",
                },
              ].map((m) => (
                <tr key={m.initials}>
                  <td>
                    <div className="person-cell">
                      <Avatar initials={m.initials} tone={m.tone} />
                      <span>
                        <b>{m.name}</b>
                        <small>
                          {m.name.toLowerCase().replace(" ", ".")}@wanderlust.co
                        </small>
                      </span>
                    </div>
                  </td>
                  <td>{m.role}</td>
                  <td>{m.cases}</td>
                  <td>
                    <Badge value={m.status as Client["status"]} />
                  </td>
                  <td className="muted-cell">{m.date}</td>
                  <td>
                    <button className="dots-button">
                      <Ellipsis size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel title="Roles & permissions" className="permission-panel">
        <div className="permission-row">
          <div>
            <b>Agency owner</b>
            <small>
              Full access to agency dashboard, clients, applications, documents
              and tasks.
            </small>
          </div>
          <span>Full access</span>
        </div>
        <div className="permission-row">
          <div>
            <b>Processing officer</b>
            <small>
              Only assigned applications and documents can be accessed or
              reviewed.
            </small>
          </div>
          <span>Assigned cases only</span>
        </div>
      </Panel>
    </>
  );
}
