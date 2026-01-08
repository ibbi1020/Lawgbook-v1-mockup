# Test Instructions: Settings

These instructions are framework-agnostic. Adapt them to your testing tools.

## Overview

The Settings section lets users configure profile details, time capture behavior, display preferences, and Clio sync safeguards.

---

## User Flow Tests

### Flow 1: Update Profile Name and Notifications

**Setup:**

- Settings page loaded with a `userProfile`.

**Steps:**

1. User edits display name field and confirms change.
2. User toggles one of the notification switches.

**Expected Results:**

- [ ] `onUpdateDisplayName` is called with the new name.
- [ ] `onUpdateNotifications` is called with updated notification preferences.

### Flow 2: Adjust Time Capture Settings

**Setup:**

- Time Capture section visible with dropdowns/toggles.

**Steps:**

1. User changes rounding rule via dropdown.
2. User adjusts minimum duration via dropdown.
3. User toggles auto-assign matters switch.

**Expected Results:**

- [ ] `onUpdateRoundingRule` is called with new rule.
- [ ] `onUpdateMinimumDuration` is called with new minutes.
- [ ] `onUpdateAutoAssign` is called with new boolean value.

### Flow 3: Update Display Preferences

**Steps:**

1. User toggles "Show pushed entries" default.
2. User changes default view.
3. User updates date/time format selections.

**Expected Results:**

- [ ] Corresponding callbacks (`onUpdateShowPushed`, `onUpdateDefaultView`, `onUpdateDateFormat`, `onUpdateTimeFormat`) are invoked with correct values.

### Flow 4: Configure Clio Sync Safeguards

**Steps:**

1. User toggles "Confirm before sync" switch.

**Expected Results:**

- [ ] `onUpdateConfirmBeforeSync` is called with updated boolean.

---

## Empty & Edge States

- [ ] Settings sections still render when certain nested objects are missing or partially loaded (e.g., `availableOptions` empty arrays).
- [ ] Select dropdowns handle long label values without layout breakage.

---

## Accessibility Checks

- [ ] All toggles and selects are keyboard accessible.
- [ ] Form controls have associated labels.

