# Settings Section Specification

## Overview
The Settings section is the central configuration hub for managing account preferences, time capture rules, and display options. It is organized into modular categories for easy navigation and future expansion. Each category is a self-contained component, allowing new settings groups to be added without restructuring.

## User Flows

### Profile & Account
- **View Profile:** User sees their display name, email, and profile photo.
- **Edit Profile:** User can update display name and upload a new profile photo.
- **Change Password:** User clicks "Change Password" → modal prompts for current and new password → system validates and updates.
- **Notification Preferences:** User toggles email and in-app notification settings.

### Time Capture Settings
- **Set Rounding Rule:** User selects default rounding increment (6, 10, or 15 minutes) from a dropdown.
- **Set Minimum Duration:** User configures the minimum billable duration (activities shorter than this are auto-ignored).
- **Toggle Auto-Assign:** User enables/disables AI-assisted matter suggestions for new time entries.

### Display Preferences
- **Pushed Entries Default:** User sets whether "Pushed" entries are shown or hidden by default on the Dashboard.
- **Default View:** User chooses their preferred landing view (Timeline or Table).
- **Date Format:** User selects between MM/DD/YYYY and DD/MM/YYYY.
- **Time Format:** User chooses 12-hour or 24-hour clock.

### Clio Sync
- **Sync Behavior:** User sets whether rate changes require confirmation before syncing to Clio, or sync automatically.

## UI Requirements
- **Layout:** Left sidebar navigation with category sections, right content area with grouped settings.
- **Modular Categories:** Each settings category (Profile, Time Capture, Display, Clio Sync) is a separate component.
- **Toggle Switches:** Used for boolean settings (e.g., notifications, auto-assign).
- **Dropdowns:** Used for enum selections (e.g., rounding rule, date format).
- **Modals:** Used for destructive or sensitive actions (e.g., change password).
- **Save Behavior:** Auto-save on change with subtle confirmation, or explicit "Save" button per section.
- **Clean Hierarchy:** Group related settings with clear headings and descriptions.

## Configuration
- shell: true
