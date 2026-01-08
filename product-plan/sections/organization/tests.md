# Test Instructions: Organization (Rate Management)

These instructions are framework-agnostic. Adapt them to your preferred testing stack.

## Overview

The Organization section lets users browse clients and matters, see rate hierarchies, and set overrides at client or matter level.

---

## User Flow Tests

### Flow 1: Adjust Client Default Rate

**Setup:**

- At least one client with `overrideRate = null`.

**Steps:**

1. User finds the client row in the table.
2. User edits the client-level rate (inline cell or modal).
3. User confirms the change (press Enter or clicks Save).

**Expected Results:**

- [ ] `onSetClientRate` is called with the client id and new rate.
- [ ] Client `effectiveRate` updates to new value.
- [ ] All child matters that rely on client default reflect new effective rate.

### Flow 2: Override Matter-Specific Rate

**Setup:**

- Client with at least one matter where `overrideRate = null`.

**Steps:**

1. User expands client row to show matters.
2. User edits a matter's override rate.
3. User confirms the change.

**Expected Results:**

- [ ] `onSetMatterRate` is called with matter id and new rate.
- [ ] Matter `effectiveRate` updates and is visually indicated as overridden.

### Flow 3: Filter to My Matters

**Setup:**

- Dataset includes both `isAssigned = true` and `false` matters.

**Steps:**

1. User switches filter from “All Matters” to “My Matters”.

**Expected Results:**

- [ ] `onFilterChange` is called with `'assigned'`.
- [ ] Only matters with `isAssigned = true` remain visible (clients with no visible matters may collapse or show empty state).

---

## Empty State & Search Tests

### Empty State: No Matters for Filter

**Setup:**

- Applying filter results in no visible matters (e.g., user has no assigned matters).

**Expected Results:**

- [ ] Helpful empty state message tells user there are no matters matching filter.

### Search Behavior

**Setup:**

- Dataset includes multiple clients and matters.

**Steps:**

1. User types a search term matching a specific matter or client.

**Expected Results:**

- [ ] `onSearch` is called with the query string.
- [ ] Visible list narrows to rows matching client or matter names.

---

## Accessibility & Interaction

- [ ] Inline inputs are keyboard accessible and can be submitted via Enter and cancelled via Escape.
- [ ] Expand/collapse controls are focusable and have ARIA labels.

