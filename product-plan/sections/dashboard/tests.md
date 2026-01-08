# Test Instructions: Dashboard

These test-writing instructions are framework-agnostic. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

The Dashboard lets lawyers review captured work, edit time entries, resolve conflicts, and push billable time to Clio using a combination of a compact timeline, a prioritized table, and a side panel.

---

## User Flow Tests

### Flow 1: Review and Edit a Time Entry

**Scenario:** User reviews a captured entry that needs attention and updates matter and description.

#### Success Path

**Setup:**

- Dashboard renders with at least one `TimeEntry` in status `needs_review`.
- That entry has `matterId = null`.

**Steps:**

1. User clicks the row in the time entries table for the `needs_review` entry.
2. Side panel opens with details for that entry.
3. User selects a matter from the "Assigned Matter" dropdown.
4. User edits the description field.

**Expected Results:**

- [ ] Side panel is visible and overlays the main content.
- [ ] Description field reflects user edits.
- [ ] `onUpdateEntry` is called with the entry id and updated `matterId`/`description`.
- [ ] Entry status can automatically move from `needs_review` to `pending_push` if all required fields are present (implementation choice).

#### Failure Path: Validation / Save Error

**Setup:**

- Mock backend/API to return an error when saving an update.

**Steps:**

1. User performs steps above to update entry.

**Expected Results:**

- [ ] Error handling surface appears (toast or inline message) with a clear error.
- [ ] Entry row data is not permanently updated on failure, or is rolled back.
- [ ] User can retry saving after transient errors.

---

### Flow 2: Bulk Push to Clio

**Scenario:** User selects multiple entries and pushes to Clio, with a mix of eligible and ineligible entries.

#### Success Path: Mixed Selection

**Setup:**

- At least one `pending_push` entry with a valid `matterId`.
- At least one `needs_review` entry (missing matter).

**Steps:**

1. User selects both entries via table checkboxes.
2. User clicks primary bulk action button (e.g., "Push to Clio").

**Expected Results:**

- [ ] `onPushEntries` is called only with ids for `pending_push` entries that have valid `matterId`.
- [ ] A notice/modal informs user that some entries still need review (count of `needs_review`).
- [ ] Pushed entries move to `pushed` state and disappear from table when "Hide pushed" is enabled.

#### Failure Path: API Error

**Setup:**

- Mock push API to fail for one or more entries.

**Expected Results:**

- [ ] Error toast or message indicates which entries failed to push.
- [ ] Failed entries remain visible and not marked as pushed.

---

### Flow 3: Resolve Duplicate Multi-Lawyer Conflict

**Scenario:** User resolves a conflict where multiple lawyers have identical entries for the same meeting.

#### Success Path

**Setup:**

- At least one entry with `hasConflict = true` and `conflictDetails.type = "duplicate"`.

**Steps:**

1. User clicks conflict indicator (icon/badge) on the conflicted entry row.
2. Conflict portion of side panel explains duplication (lists other lawyer names).
3. User chooses between options: "One bill" or "Multiple bills".

**Expected Results:**

- [ ] `onResolveConflict` is called with entry id and resolution `'one_bill'` or `'multiple_bills'`.
- [ ] Conflict indicator clears (no longer flagged) after successful resolution.

---

## Empty State Tests

### Primary Empty State

**Scenario:** User has no time entries yet (first-time user or after clearing data).

**Setup:**

- `timeEntries` prop is an empty array.

**Expected Results:**

- [ ] Table area shows a helpful empty state (heading + description).
- [ ] Optional CTA encourages user to connect apps or wait for captured activity.
- [ ] Timeline still renders a neutral empty state instead of a broken layout.

### Filtered Empty State

**Scenario:** Filters (date, status, matter) produce no matching entries.

**Setup:**

- Underlying `timeEntries` list is non-empty, but current filters return no rows.

**Expected Results:**

- [ ] Clear "No results" message appears.
- [ ] UI suggests clearing filters.

---

## Component Interaction Tests

### TimelineView

- [ ] Correct number of activity blocks render for provided `activities`.
- [ ] Activities are ordered and packed without overlapping visually in the same row.
- [ ] Current time marker is displayed when within the visible range.
- [ ] Hover shows tooltips or expanded details (if implemented).

### TimeEntriesTable

- [ ] Entries are sorted so `needs_review` appear before `pending_push`; `pushed` appear only when filter is enabled.
- [ ] Row selection via checkbox works and aggregates selection state (header checkbox).
- [ ] Each row renders date, duration, matter label, description, and integration icons.
- [ ] Row click opens side panel for that entry.

### EntryDetailPanel

- [ ] Panel slides in on entry selection and closes on backdrop click or close button.
- [ ] Editable duration field recalculates billable amount when changed.
- [ ] Matter dropdown lists available matters and updates selection.
- [ ] Source activity section lists contributing integrations/activities.

---

## Edge Cases

- [ ] Very long descriptions are truncated gracefully with the ability to view full text.
- [ ] Large numbers of entries (50–100+) still render responsively with virtualization or efficient rendering where appropriate.
- [ ] Timeline spanning long workdays (e.g., 6am–11pm) remains readable.
- [ ] Entries that start before midnight and end after midnight are rendered correctly (if supported).

---

## Accessibility Checks

- [ ] All actionable elements (rows, buttons, filters) are reachable via keyboard.
- [ ] Side panel traps focus while open and returns focus to the originating row when closed.
- [ ] Conflict icons and status badges have accessible labels.

---

## Sample Test Data

Use `product-plan/sections/dashboard/sample-data.json` as a starting point. Create variations for:

- Only `needs_review` entries.
- Mixed `needs_review`, `pending_push`, and `pushed`.
- Multiple conflicts and none.

