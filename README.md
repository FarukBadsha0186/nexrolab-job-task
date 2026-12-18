# TravelOps CRM

A frontend-only agency operations workspace built from the NexroLab TravelOps intern assessment. The interface uses realistic local mock data and is designed for desktop, tablet, and mobile screens.

## Start locally

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To create a production build, run `npm run build`, then `npm start`.

## Included

- Responsive application shell with agency switcher, global search field, breadcrumbs, notifications, and profile menu.
- Role preview for Agency owner and Processing officer. Officer navigation exposes only overview, assigned applications, and assigned documents; client and team management remain owner-only.
- Owner overview with KPI cards, application activity chart, upcoming deadlines, recent activity, and case list.
- Client directory with search, status filter, pagination, profile drawer, and add-client form.
- Visa application list with status filtering, assigned officer, progress, deadline, and a detail drawer with stage timeline, document checklist, and officer assignment.
- Document center with category folders, search, owner/officer scope, details modal, and approve/download actions.
- Task management in Kanban or list view, with priority and due date and task movement between columns.
- Team directory and a concise owner/officer access summary.

## Project structure

```text
src/
  app/                 App Router entry point, metadata, and global styles
  components/          Shared UI primitives, application shell, and page views
  data/                Typed local demonstration records
  types/               Shared domain types
```

## Notes and assumptions

- This is a visual frontend assessment, so authentication, persistent storage, file uploads, email delivery, and server-side authorization are not connected. Changes made in forms are held in browser memory and reset on refresh.
- The reference Figma prototype is linked by the assessment, but it could not be opened through the available review channel. The UI therefore follows the written requirements with a polished, neutral purple SaaS style.
- Sample names, case records, dates, and KPI totals are fictional demonstration data. The dashboard's aggregate figures are illustrative.
- Bonus calendar, dependency automation builder, audit log, and drag-and-drop persistence are outside this implementation. Kanban tasks can be moved from their detail panel.

## Code conventions

- Keep domain records and shared types in `src/data` and `src/types`.
- Put reusable visual primitives in `src/components/ui.tsx` and application-level pieces in `src/components/`.
- Keep page state and navigation composition in `src/app/page.tsx`.
- Use strict TypeScript types for shared records and status values; avoid duplicating business data in view components except for the document-specific seed list.
