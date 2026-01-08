# Dashboard

## Overview

The Dashboard is the central hub for lawyers to review and manage captured time. It combines a compact activity timeline with a prioritized time entries table and a detail side panel for editing and conflict resolution.

## User Flows

- Review captured work for a day in the timeline.
- Open a time entry from either the timeline or table to inspect details in the side panel.
- Assign or change matters, edit descriptions, and adjust durations.
- Resolve duplicate multi-lawyer conflicts.
- Push eligible entries to Clio individually or in bulk.

## Design Decisions

- Emphasis on **Needs Review** items by ordering them above **Pending Push** and hiding **Pushed** entries by default.
- Timeline uses a packed horizontal layout to minimize negative space and emphasize chronological context.
- Side panel is an overlay so the main layout does not shift when inspecting a single entry.

## Data Used

**Entities:** `TimeEntry`, `Activity`, `Matter`, `Integration`, `ConflictDetails`.

**From global model:** `TimeEntry`, `Activity`, `Matter`, `Integration`.

## Visual Reference

See `screenshot.png` for the target UI design (if provided).

## Components Provided

- `Dashboard` — Top-level orchestration of timeline, table, and side panel.
- `TimelineView` — Horizontal packed timeline of raw activities.
- `TimeEntriesTable` — Prioritized table of billable entries with bulk selection.
- `EntryDetailPanel` — Side panel for editing entries and resolving conflicts.

## Callback Props

| Callback            | Description                                                       |
|---------------------|-------------------------------------------------------------------|
| `onPushEntries`     | Called when user pushes one or more entries to Clio.             |
| `onUpdateEntry`     | Called when user edits description, matter, or duration.         |
| `onResolveConflict` | Called when user chooses one-bill vs multi-bill resolution.      |
| `onDeleteEntry`     | Called when user deletes an entry.                               |
| `onCreateEntry`     | Called when user creates a manual/analog entry.                  |

