# Lawgbook Data Model

Lawgbook revolves around a small set of core entities that appear consistently across sections (Dashboard, Integrations, Organization, Settings).

## Entities

- **TimeEntry** — Billable work session created from captured activities, with status, duration, rate, billing code, and narrative.
- **Activity** — Raw captured events from integrated tools (emails, calls, documents, research) that are grouped into sessions.
- **Matter** — Client matters that time entries roll up to; each matter belongs to exactly one client.
- **Client** — Clients with one-to-many matters and rate defaults.
- **Integration** — Connected tools (Gmail, Outlook, Zoom, MS Word, Chrome, Acrobat, etc.) that emit activities.
- **User** — Individual lawyers using Lawgbook.

## Relationships

- Each **TimeEntry** belongs to one **Matter**.
- Each **Matter** belongs to one **Client**.
- Each **TimeEntry** is created from one or more **Activities**.
- Each **TimeEntry** can reference one or more **Integrations** that contributed to it.
- Each **Activity** is captured from one **Integration**.
- Each **Integration** is configured per **User**.
- Each **User** has many **TimeEntries**, **Activities**, and assigned **Matters**.

See `types.ts` for concrete TypeScript definitions.

