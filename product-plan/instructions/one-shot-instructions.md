# Lawgbook — Complete Implementation Instructions

---

## About These Instructions

**What you're receiving:**

- Finished UI designs (React components with full styling).
- Data model definitions (TypeScript types and sample data).
- UI/UX specifications (user flows, requirements, screenshots).
- Design system tokens (colors, typography, spacing).
- Test-writing instructions for each section (for TDD approach).

**What you need to build:**

- Backend API endpoints and database schema.
- Authentication and authorization.
- Data fetching and state management.
- Business logic and validation.
- Integration of the provided UI components with real data.

**Important guidelines:**

- **DO NOT** redesign or restyle the provided components — use them as-is.
- **DO** wire up the callback props to your routing and API calls.
- **DO** replace sample data with real data from your backend.
- **DO** implement proper error handling and loading states.
- **DO** implement empty states when no records exist (first-time users, after deletions).
- **DO** use test-driven development — write tests first using `tests.md` instructions.
- The components are props-based and ready to integrate — focus on the backend and data layer.

---

## Test-Driven Development

Each section includes a `tests.md` file with detailed test-writing instructions. These are framework-agnostic — adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, RSpec, Minitest, PHPUnit, etc.).

For each section:

1. Read `product-plan/sections/[section-id]/tests.md`.
2. Write failing tests for key user flows (success and failure paths).
3. Implement the feature to make tests pass.
4. Refactor while keeping tests green.

---

## Milestone 1: Foundation

[See `instructions/incremental/01-foundation.md` for details — reuse that content here.]

---

## Milestone 2: Dashboard

Implement the main Dashboard for reviewing, editing, and pushing time entries, combining a raw activity timeline with a prioritized time entry table and side panel.

Key capabilities:

- Show a compact horizontal timeline of captured activities.
- Display a time entries table ordered by importance (needs review → pending push; pushed hidden by default).
- Support bulk push to Clio with mixed-status handling.
- Open a side panel from either view to edit descriptions, assign matters, adjust duration, and resolve conflicts.

---

## Milestone 3: Integrations

Implement the Connected Apps hub where users can view, connect, and disconnect tools like Gmail, Outlook, Zoom, Acrobat, Clio, and Chrome.

Key capabilities:

- Show cards for each app with connection status and last sync time.
- Allow connecting disconnected apps and disconnecting connected ones.
- Surface error states (e.g., token expired) with clear retry affordances.

---

## Milestone 4: Organization

Implement the rate management view for clients and matters.

Key capabilities:

- Hierarchical list of clients with expandable rows showing their matters.
- Clear columns for standard, override, and effective rates.
- Inline editing for client-level and matter-level overrides.
- Visual differentiation between assigned vs unassigned matters.

---

## Milestone 5: Settings

Implement user/firm settings for time capture, display, and Clio sync behavior.

Key capabilities:

- Profile card with notification preferences.
- Time capture configuration (rounding, minimum duration, auto-assign).
- Display preferences (pushed visibility, default view, date/time formats).
- Clio sync confirmation preferences and last sync display.

