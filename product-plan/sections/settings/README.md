# Settings

## Overview

The Settings section lets each lawyer configure their personal experience in Lawgbook, including profile, time capture behavior, display preferences, and Clio synchronization safeguards.

## User Flows

- Update profile information and notification preferences.
- Configure how aggressively Lawgbook captures and rounds time.
- Control default dashboard view and date/time formats.
- Require confirmation before pushing rate changes and time entries to Clio.

## Design Decisions

- Organized into clear stacked sections (Profile, Time Capture, Display, Clio Sync) to reduce cognitive load.
- Uses toggles and select dropdowns instead of free-form inputs wherever reasonable.
- Surfaces last Clio sync timestamp for transparency.

## Data Used

**Entities:** `UserProfile`, `TimeCaptureSettings`, `DisplaySettings`, `ClioSyncSettings`.

**From global model:** `User`.

## Visual Reference

See `screenshot.png` for the target UI design (if provided).

## Components Provided

- `Settings` — Main layout and orchestration component.
- `ProfileSection` — User profile and notifications.
- `TimeCaptureSettingsSection` — Capture, rounding, and auto-assign configuration.
- `DisplaySettingsSection` — Dashboard and formatting preferences.
- `ClioSyncSettingsSection` — Clio sync safety settings.
- `SettingsSection`, `SelectDropdown`, `ToggleSwitch` — Shared building blocks.

## Callback Props

| Callback                     | Description                                                |
|------------------------------|------------------------------------------------------------|
| `onUpdateDisplayName`        | Called when user updates their display name.              |
| `onUpdateAvatar`             | Called when user uploads a new avatar.                    |
| `onChangePassword`           | Initiates password change flow.                           |
| `onUpdateNotifications`      | Updates notification preferences.                         |
| `onUpdateRoundingRule`       | Updates time rounding behavior.                           |
| `onUpdateMinimumDuration`    | Updates minimum captured duration.                        |
| `onUpdateAutoAssign`         | Toggles AI-assisted matter suggestions.                   |
| `onUpdateShowPushed`         | Toggles default visibility of pushed entries.             |
| `onUpdateDefaultView`        | Changes default Dashboard view (timeline vs table).       |
| `onUpdateDateFormat`         | Changes date formatting preference.                       |
| `onUpdateTimeFormat`         | Changes time formatting preference.                       |
| `onUpdateConfirmBeforeSync`  | Toggles Clio sync confirmation behavior.                  |

