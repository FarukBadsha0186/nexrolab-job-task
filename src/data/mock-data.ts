import type { Application, Client, Task } from "@/types";

export const clients: Client[] = [
  { id: "CL-2401", name: "Olivia Rhye", email: "olivia.rhye@mail.com", phone: "+1 (555) 013-5523", country: "United States", flag: "🇺🇸", initials: "OR", tone: "rose", joined: "Dec 12, 2024", applications: 2, status: "Active" },
  { id: "CL-2402", name: "Phoenix Baker", email: "phoenix.baker@mail.com", phone: "+1 (555) 017-8201", country: "Canada", flag: "🇨🇦", initials: "PB", tone: "amber", joined: "Dec 10, 2024", applications: 1, status: "Active" },
  { id: "CL-2403", name: "Lana Steiner", email: "lana.steiner@mail.com", phone: "+44 20 7946 0251", country: "United Kingdom", flag: "🇬🇧", initials: "LS", tone: "violet", joined: "Dec 08, 2024", applications: 3, status: "Active" },
  { id: "CL-2404", name: "Demi Wilkinson", email: "demi.wilkinson@mail.com", phone: "+61 2 5550 6430", country: "Australia", flag: "🇦🇺", initials: "DW", tone: "blue", joined: "Dec 05, 2024", applications: 1, status: "Lead" },
  { id: "CL-2405", name: "Candice Wu", email: "candice.wu@mail.com", phone: "+65 6222 4045", country: "Singapore", flag: "🇸🇬", initials: "CW", tone: "teal", joined: "Dec 03, 2024", applications: 2, status: "Active" },
  { id: "CL-2406", name: "Natali Craig", email: "natali.craig@mail.com", phone: "+1 (555) 012-7742", country: "United States", flag: "🇺🇸", initials: "NC", tone: "orange", joined: "Nov 28, 2024", applications: 1, status: "Active" },
  { id: "CL-2407", name: "Drew Cano", email: "drew.cano@mail.com", phone: "+49 30 5550 8432", country: "Germany", flag: "🇩🇪", initials: "DC", tone: "green", joined: "Nov 25, 2024", applications: 0, status: "Lead" },
];

export const applications: Application[] = [
  { id: "APP-1024", clientId: "CL-2401", client: "Olivia Rhye", initials: "OR", tone: "rose", destination: "United Kingdom", flag: "🇬🇧", type: "Visitor visa", status: "Officer Review", progress: 76, updated: "2 hours ago", deadline: "Dec 20, 2024", officer: "Sofia Chen", documents: 5, required: 6 },
  { id: "APP-1023", clientId: "CL-2403", client: "Lana Steiner", initials: "LS", tone: "violet", destination: "Schengen Area", flag: "🇪🇺", type: "Tourist visa", status: "Document Verification", progress: 58, updated: "4 hours ago", deadline: "Dec 22, 2024", officer: "Marcus Lee", documents: 4, required: 5 },
  { id: "APP-1022", clientId: "CL-2402", client: "Phoenix Baker", initials: "PB", tone: "amber", destination: "Australia", flag: "🇦🇺", type: "Work visa", status: "Submitted", progress: 88, updated: "Yesterday", deadline: "Dec 24, 2024", officer: "Aisha Rahman", documents: 7, required: 7 },
  { id: "APP-1021", clientId: "CL-2405", client: "Candice Wu", initials: "CW", tone: "teal", destination: "Japan", flag: "🇯🇵", type: "Visitor visa", status: "Documents Pending", progress: 34, updated: "Yesterday", deadline: "Dec 26, 2024", officer: "Sofia Chen", documents: 2, required: 5 },
  { id: "APP-1020", clientId: "CL-2406", client: "Natali Craig", initials: "NC", tone: "orange", destination: "Canada", flag: "🇨🇦", type: "Study permit", status: "Processing", progress: 94, updated: "Dec 14, 2024", deadline: "Dec 18, 2024", officer: "Marcus Lee", documents: 6, required: 6 },
  { id: "APP-1019", clientId: "CL-2404", client: "Demi Wilkinson", initials: "DW", tone: "blue", destination: "United States", flag: "🇺🇸", type: "Visitor visa", status: "Inquiry", progress: 12, updated: "Dec 13, 2024", deadline: "Dec 28, 2024", officer: "Aisha Rahman", documents: 0, required: 4 },
];

export const tasks: Task[] = [
  { id: "TSK-201", title: "Review passport scan", client: "Olivia Rhye", initials: "OR", tone: "rose", priority: "High", due: "Today", assignee: "Sofia Chen", completed: false, column: "In progress" },
  { id: "TSK-202", title: "Request updated bank statement", client: "Candice Wu", initials: "CW", tone: "teal", priority: "High", due: "Today", assignee: "Sofia Chen", completed: false, column: "To do" },
  { id: "TSK-203", title: "Verify employment letter", client: "Lana Steiner", initials: "LS", tone: "violet", priority: "Medium", due: "Tomorrow", assignee: "Marcus Lee", completed: false, column: "To do" },
  { id: "TSK-204", title: "Submit application to embassy", client: "Phoenix Baker", initials: "PB", tone: "amber", priority: "Medium", due: "Dec 20", assignee: "Aisha Rahman", completed: false, column: "In progress" },
  { id: "TSK-205", title: "Confirm travel itinerary", client: "Natali Craig", initials: "NC", tone: "orange", priority: "Low", due: "Dec 21", assignee: "Marcus Lee", completed: true, column: "Done" },
  { id: "TSK-206", title: "Schedule consultation call", client: "Demi Wilkinson", initials: "DW", tone: "blue", priority: "Low", due: "Dec 22", assignee: "Aisha Rahman", completed: false, column: "To do" },
];

export const activity = [
  { initials: "OR", tone: "rose", text: "Olivia Rhye uploaded", detail: "Passport_scan.pdf", time: "12 min ago" },
  { initials: "ML", tone: "violet", text: "Marcus Lee approved documents for", detail: "Lana Steiner", time: "48 min ago" },
  { initials: "CW", tone: "teal", text: "New application created for", detail: "Candice Wu", time: "2 hours ago" },
  { initials: "AR", tone: "blue", text: "Aisha Rahman completed a task for", detail: "Phoenix Baker", time: "3 hours ago" },
];
