# Lawgbook — Product Overview

## Summary
Lawgbook silently captures all digital activity for an individual lawyer, processes it into billable time entries, and prepares those entries to be pushed into Clio. It eliminates time leakage from forgotten tasks, provides audit-ready timelines, and streamlines billing workflows for small and mid-sized law firms.

## Planned Sections

1. **Dashboard** — Main interface for reviewing captured work, editing entries, resolving conflicts, and pushing billable time to Clio.
2. **Integrations** — Connected apps hub where lawyers authorize tools like Gmail, Outlook, Zoom, and Chrome so Lawgbook can capture activity in the background.
3. **Organization** — Rate management area for clients and matters, where firm admins adjust client defaults and matter-specific overrides that determine effective billing rates.
4. **Settings** — Configuration area for privacy sandboxing, capture preferences, and synchronization with Clio and other PMS platforms.

## Data Model

Defined core entities:

- **TimeEntry** — Billable work session created from captured activities, with status, duration, narrative, and billing metadata.
- **Activity** — Raw captured events from tools (emails, calls, documents, research sessions) that roll up into time entries.
- **Matter** — Client matters that time entries roll up to, with rate information and assignments.
- **Client** — Clients with matter hierarchies and rate defaults.
- **Integration** — Connected tools (Gmail, Outlook, Zoom, MS Word, Chrome, Acrobat, etc.) used as capture sources.
- **User** — Individual lawyers using Lawgbook.

Relationships:

- Each TimeEntry belongs to one Matter.
- Each Matter belongs to one Client.
- Each TimeEntry is created from one or more Activities.
- Each Activity is captured from a single Integration.
- Each Integration is configured per User.
- Users have many TimeEntries, Activities, and assigned Matters.

## Design System

**Colors (Tailwind families):**

- Primary: `teal` — used for primary actions and key highlights.
- Secondary: `slate` — used for navigation, labels, and secondary accents.
- Neutral: `zinc` — used for backgrounds, borders, and body text.

**Typography (Google Fonts):**

- Heading: `Inter`
- Body: `Inter`
- Mono: `Fragment Mono`

## Implementation Sequence

Build this product in milestones:

1. **Foundation** — Set up design tokens, data model types, routing, and the application shell.
2. **Dashboard** — Implement the activity timeline, time entry table, side panel workflows, conflict resolution, and Clio push.
3. **Integrations** — Implement the connected apps hub for managing OAuth connections and connection states.
4. **Organization** — Implement client/matter hierarchy with rate overrides and effective rate calculations.
5. **Settings** — Implement privacy, capture, and PMS sync configuration for each user/firm.

Each milestone has a dedicated instruction document in `product-plan/instructions/`.

