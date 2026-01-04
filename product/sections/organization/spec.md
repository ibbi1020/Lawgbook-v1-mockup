# Organization Section Specification

## Overview
The Organization section is the central hub for managing client and matter billing rates. It allows users to view their assigned matters, explore all organization matters, and configure specific rate overrides that take precedence over default PMS rates.

## User Flows
- **View Clients & Matters:** Users browse a hierarchical list of Clients. Expanding a Client reveals its associated Matters.
- **Filter by Assignment:** Users can toggle between "My Matters" (assigned to them) and "All Matters" (entire firm). Unassigned matters are visually distinct (grayed out/muted).
- **Set Client Default Rate:** Users can set a default rate for a Client, which applies to all its matters unless overridden.
- **Set Matter Specific Rate:** Users can set a specific rate for a Matter, which overrides the Client default.
- **Search:** Users can search for specific clients or matters by name or ID.

## UI Requirements
- **Hierarchical Table:** Main view showing Clients as parent rows and Matters as child rows (expandable).
- **Rate Columns:** Columns for "Standard Rate" (from PMS), "Override Rate" (User input), and "Effective Rate" (Calculated).
- **Visual Distinction:**
  - Assigned matters are standard visibility.
  - Unassigned matters are muted/grayed out with a visual badge (e.g., "Unassigned").
- **Editing Interaction:** Click-to-edit or popover on the "Override Rate" field for quick updates.
- **Override Indicator:** Visual cue (icon or text color) when a rate is actively overridden.

## Configuration
- shell: true
