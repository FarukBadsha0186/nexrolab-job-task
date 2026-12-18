export type Role = "owner" | "officer";
export type AppStatus = "Inquiry" | "Documents Pending" | "Document Verification" | "Officer Review" | "Submitted" | "Processing" | "Approved" | "Rejected" | "Cancelled";
export type NavItem = "Overview" | "Clients" | "Applications" | "Documents" | "Tasks" | "Team";
export type Client = { id: string; name: string; email: string; phone: string; country: string; flag: string; initials: string; tone: string; joined: string; applications: number; status: "Active" | "Lead" | "Archived" };
export type Application = { id: string; clientId: string; client: string; initials: string; tone: string; destination: string; flag: string; type: string; status: AppStatus; progress: number; updated: string; deadline: string; officer: string; documents: number; required: number };
export type Task = { id: string; title: string; client: string; initials: string; tone: string; priority: "High" | "Medium" | "Low"; due: string; assignee: string; completed: boolean; column: "To do" | "In progress" | "Done" };
