# Integration Section Specification

## Overview
The Integrations section allows users to manage connections to external tools and services. Users can view available integrations, check their connection status (connected/disconnected), authorize new connections, and configure settings for active integrations. This ensures Lawgbook can capture activity from all relevant sources.

## User Flows

### 1. View Available Integrations
- User navigates to the "Integrations" section.
- System displays a list of all supported integration providers (e.g., Gmail, Outlook, Zoom, Microsoft Word, Adobe Acrobat, Clio).
- Each item shows its current connection status (Connected, Disconnected, or Error).

### 2. Connect an Integration
- User clicks "Connect" on a disconnected integration.
- System initiates the OAuth flow or authorization process for that provider.
- Upon success, the integration status updates to "Connected" and a success toast appears.
- If it fails, an error message explains the issue.

### 3. Disconnect an Integration
- User clicks "Disconnect" or a "Manage" menu on a connected integration.
- System prompts for confirmation ("Are you sure you want to stop capturing activity from...?").
- Upon confirmation, the integration is disconnected, and status updates to "Disconnected".

### 4. Configure Integration (Future Scope)
- Users might eventually configure specific folders or calendars to watch, but for V1, simple connection status is the primary goal.

## UI Requirements

### Integrations Grid/List
- **Layout:** Grid of cards or a clean list view.
- **Card Content:**
  - Integration Logo/Icon
  - Name (e.g., "Google Workspace", "Microsoft 365", "Zoom")
  - Description (e.g., "Capture emails and calendar events")
  - Status Indicator (Green dot for connected, gray for disconnected)
  - Action Button (Connect/Disconnect)

### Status States
- **Connected:** Visual indicator (e.g., green badge), "Connected" label.
- **Disconnected:** Grayed out or "Connect" button prominent.
- **Syncing:** Spinner or "Syncing..." state during initial fetch.

## Shell Configuration
- **Sidebar:** Standard shell sidebar.
- **Header:** Title "Integrations".
