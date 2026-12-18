import type { ReactNode } from "react";
import { ArrowUpRight, ChevronRight, Search } from "lucide-react";
import type { AppStatus, Client, Task } from "@/types";

const statusStyles: Record<string, string> = {
  "Officer Review": "badge-violet", "Document Verification": "badge-blue", "Documents Pending": "badge-amber", Submitted: "badge-teal", Processing: "badge-blue", Approved: "badge-green", Rejected: "badge-red", Cancelled: "badge-gray", Inquiry: "badge-gray", Active: "badge-green", Lead: "badge-blue", Archived: "badge-gray", High: "badge-red", Medium: "badge-amber", Low: "badge-gray",
};
export function Badge({ value }: { value: AppStatus | Client["status"] | Task["priority"] }) { return <span className={`badge ${statusStyles[value] ?? "badge-gray"}`}><i />{value}</span>; }
export function Avatar({ initials, tone, size = "md" }: { initials: string; tone: string; size?: "sm" | "md" | "lg" }) { return <span className={`avatar tone-${tone} avatar-${size}`}>{initials}</span>; }
export function PageTitle({ eyebrow, title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode }) { return <div className="page-title"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</div>; }
export function Panel({ children, className = "", title, link }: { children: ReactNode; className?: string; title?: string; link?: string }) { return <section className={`panel ${className}`}>{(title || link) && <div className="panel-heading">{title && <h3>{title}</h3>}{link && <button className="text-link">{link}<ArrowUpRight size={14} /></button>}</div>}{children}</section>; }
export function SearchBox({ value, onChange, placeholder = "Search", compact = false }: { value: string; onChange: (v: string) => void; placeholder?: string; compact?: boolean }) { return <label className={`search-box ${compact ? "search-compact" : ""}`}><Search size={16} /><input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} /></label>; }
export function Breadcrumb({ page }: { page: string }) { return <div className="breadcrumb">Workspace<ChevronRight size={14} /><span>{page}</span></div>; }
export function EmptyState({ title, hint }: { title: string; hint: string }) { return <div className="empty-state"><div className="empty-icon">✳</div><b>{title}</b><span>{hint}</span></div>; }
