# Test Instructions: Integrations (Connected Apps)

These instructions are framework-agnostic. Adapt them to your testing tools of choice.

## Overview

The Integrations section (Connected Apps) allows users to view available apps, connect or disconnect them, and recover from error states.

---

## User Flow Tests

### Flow 1: Connect a Disconnected App

**Setup:**

- At least one app with `status = "disconnected"`.

**Steps:**

1. User locates the card for a disconnected app.
2. User clicks the primary action button (e.g., "Connect").

**Expected Results:**

- [ ] `onConnect` is called with the integration id.
- [ ] Card shows a loading/syncing state if implemented.
- [ ] Status updates to "connected" after success.

### Flow 2: Disconnect a Connected App

**Setup:**

- At least one app with `status = "connected"`.

**Steps:**

1. User finds a connected app card.
2. User clicks the **Disconnect** button.

**Expected Results:**

- [ ] `onDisconnect` is called with the integration id.
- [ ] Card updates to show disconnected state.

### Flow 3: Retry a Failed Connection

**Setup:**

- At least one app with `status = "error"` and an `errorMessage`.

**Steps:**

1. User locates the errored app card (visually highlighted).
2. User clicks "Retry" (or equivalent) action.

**Expected Results:**

- [ ] `onRetry` is called with the integration id.
- [ ] Error styling can clear and status update to "connected" on success.

---

## Empty State & Filtering Tests

### Empty State: No Apps Available

**Setup:**

- `integrations` prop is an empty array.

**Expected Results:**

- [ ] A helpful empty state renders instead of a blank grid.
- [ ] CTA or message explains that no apps are currently available.

### Filter/Search Results Empty

**Setup:**

- Underlying `integrations` list is non-empty.
- Current filters/search term matches no apps.

**Expected Results:**

- [ ] "No results" message appears.
- [ ] Clear filter/reset search affordance is visible.

---

## Component Interaction Tests

### IntegrationList

- [ ] Renders one `IntegrationCard` per entry in `integrations`.
- [ ] Category filters and/or search input update the visible list.
- [ ] Cards respond correctly to viewport changes (responsive grid).

### IntegrationCard

- [ ] Displays name, description, status, and last sync time (if present).
- [ ] Uses friendly terminology ("App", "Connected", etc.).
- [ ] Button label changes based on status (Connect / Disconnect / Retry).

---

## Accessibility Checks

- [ ] Cards and buttons are keyboard accessible.
- [ ] Status changes are announced via accessible labels where possible.

