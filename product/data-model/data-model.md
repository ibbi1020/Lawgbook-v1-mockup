# Data Model

## Entities

### TimeEntry
Billable time entries created from captured activities, with status (needs review, ready to push, pushed), duration, rates, billing codes, and narrative descriptions. Each time entry tracks which integrations (e.g., MS Word, Gmail, Chrome, Acrobat) were used during the work session.

### Activity
Raw captured activities from integrated tools (emails, calls, documents) that get processed into time entries.

### Matter
Client matters that time entries are assigned to, with rate information. Each matter belongs to a single client.

### Client
Clients that matters belong to, with rate hierarchies.

### Integration
Connected external tools (Gmail, Outlook, Zoom, MS Word, Chrome, Acrobat, etc.) and their authorization status.

### User
Individual lawyers using the system.

## Relationships

- TimeEntry belongs to one Matter
- Matter belongs to one Client
- TimeEntry is created from one or more Activities
- TimeEntry uses one or more Integrations (tracks which tools contributed to the entry)
- Activity is captured from one Integration
- Integration is configured by one User
- User has many TimeEntries, Activities, and Matters (assigned to them)
