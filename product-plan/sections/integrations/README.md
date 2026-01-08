# Integrations (Connected Apps)

## Overview

The Integrations section (surfaced to users as **Connected Apps**) lets lawyers view, connect, and disconnect external tools that Lawgbook uses for activity capture and synchronization.

## User Flows

- Scan the list of available apps and see connection status at a glance.
- Connect a disconnected app (e.g., Google Workspace, Microsoft 365, Zoom).
- Disconnect an app that is currently connected.
- Retry a connection that is in an error state (e.g., token expired).

## Design Decisions

- Uses cards grouped in a responsive grid for quick scanning.
- Action button labels are explicit (e.g., **Disconnect**) rather than generic management labels.
- Uses friendly terminology (“Apps” / “Connections”) instead of technical “Integrations”.

## Data Used

**Entities:** `Integration`.

**From global model:** `Integration`.

## Visual Reference

See `screenshot.png` for the target UI design (if provided).

## Components Provided

- `IntegrationList` — Main grid of apps with filters and search.
- `IntegrationCard` — Single app card showing status, description, and actions.

## Callback Props

| Callback       | Description                                        |
|----------------|----------------------------------------------------|
| `onConnect`    | Called when user connects a disconnected app.      |
| `onDisconnect` | Called when user disconnects a connected app.      |
| `onRetry`      | Called when user retries a failed connection.      |

