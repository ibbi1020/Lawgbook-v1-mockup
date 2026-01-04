# Dashboard Specification

## Overview
The Dashboard is the central hub for lawyers to review and manage captured time. It features a split view: a **Timeline** for visualizing raw daily activity and a **Time Entries Table** for managing processed billable entries. The workflow prioritizes "Needs Review" items, allowing users to edit details in a side panel and push finalized entries to Clio individually or in bulk.

## User Flows
- **Review & Edit:** Click an entry (Timeline or Table) → Side panel opens → Edit description, search/assign matter, or resolve conflicts → Save.
- **Push to Clio:** Select "Pending Push" entries (single or bulk) → Click "Push" → System pushes to Clio and hides entries (unless filter is active).
- **Bulk Handling:** Select mixed entries → Click "Push" → Valid entries push; system notifies "X entries need review" for those missing matters.
- **Conflict Resolution:** Identify entry with "Duplicate" flag → Click to view → Select "One Bill" (lead bills) or "Multiple Bills" (all bill).

## UI Requirements
- **Timeline View:** Vertical visualization of raw activities (email, calls, docs) chronologically.
- **Time Entries Table:**
  - Ordered by priority: "Needs Review" (top) → "Pending Push".
  - "Pushed" entries hidden by default (toggleable via filter).
  - Columns: Date, Duration, Matter, Description, Integration Icons, Status.
  - Bulk selection checkboxes and action bar.
- **Side Panel (Right):**
  - Details: Capture time, Integrations list, Push time (if applicable).
  - Actions: Searchable Matter dropdown, Editable Description, "Push to Clio" button.
- **Conflict Indicator:** Visual flag/warning for multi-user duplicate entries.

## Configuration
- shell: true
