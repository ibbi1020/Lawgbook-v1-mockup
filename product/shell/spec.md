# Application Shell Specification

## Overview
The Lawgbook application shell uses a collapsible sidebar navigation pattern, providing persistent access to all sections while maximizing content space. The sidebar collapses to an icon-only view on both desktop and mobile, with a hamburger menu trigger on mobile.

## Navigation Structure
- **Dashboard** → Main time entry management interface (default view)
- **Integrations** → Manage and authorize tool connections
- **Organization** → Rate management for matters and clients
- **Settings** → Privacy and system configuration
- **Feedback** → Button (not a section) that opens bug-reporting/feedback modal

## User Menu
- **Location:** Bottom of sidebar
- **Contents:** Avatar, user name, logout option
- **Behavior:** Visible in both expanded and collapsed sidebar states

## Layout Pattern
**Sidebar Navigation** with collapsible functionality:
- **Desktop:** Sidebar on left (expanded by default), content area on right
- **Collapsed State:** Sidebar shows icons only, hover reveals labels
- **Mobile:** Sidebar hidden by default, hamburger menu in header toggles sidebar overlay

## Responsive Behavior
- **Desktop:**
  - Sidebar expanded by default (shows labels)
  - Toggle button to collapse to icon-only view
  - Collapsed sidebar shows icons with tooltips on hover
  - User menu always visible at bottom
  
- **Tablet:**
  - Same as desktop, sidebar can be collapsed
  
- **Mobile:**
  - Sidebar hidden by default
  - Hamburger menu icon in top header opens sidebar as overlay
  - Sidebar can be collapsed to icon-only even on mobile
  - User menu at bottom of sidebar

## Design Notes
- Sidebar collapse/expand state should persist across sessions
- Feedback button appears in sidebar navigation (not a section, just a button)
- Active section should be highlighted in navigation
- Smooth transitions for collapse/expand animations
- Mobile sidebar overlay should have backdrop/overlay when open
