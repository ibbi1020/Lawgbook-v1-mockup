# Organization (Rate Management)

## Overview

The Organization section is a hierarchical rate management view for clients and their matters. It shows client-level and matter-level billing rates, highlights overrides, and lets lawyers and admins quickly understand the effective rate that will apply to a given matter.

## User Flows

- Switch between **All Matters** and **My Matters**.
- Search for a client or matter by name.
- Expand a client row to reveal its matters.
- Edit client-level default rates and matter-specific overrides inline.
- Visually distinguish assigned vs unassigned matters when reviewing rates.

## Design Decisions

- Hierarchical layout (clients as parents, matters as children) to mirror how lawyers think about their book of business.
- Three-column rate structure (Standard, Override, Effective) to make precedence rules obvious.
- Assigned matters appear stronger, while unassigned matters are visually muted instead of hidden.

## Data Used

**Entities:** `Client`, `Matter`.

**From global model:** `Client`, `Matter`.

## Visual Reference

See `screenshot.png` for the target UI design (if provided).

## Components Provided

- `Organization` — Main container that wires filtering, search, and expanded state.
- `ClientRow` — Renders a client and its aggregate rate information.
- `MatterRow` — Renders a single matter row with assignment and rate info.
- `RateCell` — Displays and edits a single rate value.
- `RateChangeModal` — (If used) confirms sensitive rate changes before saving.

## Callback Props

| Callback            | Description                                                      |
|---------------------|------------------------------------------------------------------|
| `onSetClientRate`   | Called when user sets or clears a client-level override rate.   |
| `onSetMatterRate`   | Called when user sets or clears a matter-level override rate.   |
| `onToggleExpand`    | Called when user expands/collapses a client row.                |
| `onFilterChange`    | Called when user switches between All Matters / Assigned only.  |
| `onSearch`          | Called when user changes the search query.                      |

