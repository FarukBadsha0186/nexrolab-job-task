"use client";
import { useState } from "react";
import { AppShell } from "@/components/shell";
import { ApplicationsView, ClientsView, DocumentsView, OverviewView, TasksView, TeamView } from "@/components/views";
import { applications as initialApps, clients as initialClients, tasks as initialTasks } from "@/data/mock-data";
import type { Application, Client, NavItem, Role, Task } from "@/types";

export default function HomePage() {
  const [page, setPage] = useState<NavItem>("Overview");
  const [role, setRole] = useState<Role>("owner");
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [applications, setApplications] = useState<Application[]>(initialApps);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const shared = { role, onNavigate: setPage, clients, setClients, applications, setApplications, tasks, setTasks };
  // Keep the role-based fallback typed as NavItem: without the annotation,
  // TypeScript removes "Clients" and "Team" from the ternary's result type.
  const officerPage: NavItem = role === "officer" && (page === "Clients" || page === "Team" || page === "Tasks")
    ? "Overview"
    : page;
  return <AppShell active={officerPage} onNavigate={setPage} role={role} onRoleChange={setRole}>
    {officerPage === "Overview" && <OverviewView {...shared} />}
    {officerPage === "Clients" && <ClientsView {...shared} />}
    {officerPage === "Applications" && <ApplicationsView {...shared} />}
    {officerPage === "Documents" && <DocumentsView {...shared} />}
    {officerPage === "Tasks" && <TasksView {...shared} />}
    {officerPage === "Team" && <TeamView />}
  </AppShell>;
}
