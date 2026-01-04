// =============================================================================
// Data Types
// =============================================================================

export interface Integration {
  id: string
  name: string
  icon: string
}

export interface Matter {
  id: string
  name: string
  client: string
  rate: number
}

export interface ConflictDetails {
  type: 'duplicate'
  involvedUsers: string[]
  description: string
}

export interface TimeEntry {
  id: string
  date: string
  startTime: string
  endTime: string
  duration: number // in minutes
  description: string
  status: 'needs_review' | 'pending_push' | 'pushed'
  matterId: string | null
  integrationIds: string[]
  billableAmount: number
  hasConflict: boolean
  conflictDetails?: ConflictDetails
  pushedAt?: string
}

export interface Activity {
  id: string
  timeEntryId: string | null
  type: 'document' | 'email' | 'meeting' | 'research' | 'other'
  source: string
  description: string
  timestamp: string
  duration: number // in minutes
}

// =============================================================================
// Component Props
// =============================================================================

export interface DashboardProps {
  /** List of time entries to display in the table */
  timeEntries: TimeEntry[]
  /** List of raw activities for the timeline */
  activities: Activity[]
  /** Available matters for assignment */
  matters: Matter[]
  /** Available integrations for icon display */
  integrations: Integration[]
  
  /** Called when user selects entries and clicks Push */
  onPushEntries?: (entryIds: string[]) => void
  /** Called when user saves changes to an entry (side panel) */
  onUpdateEntry?: (id: string, updates: Partial<TimeEntry>) => void
  /** Called when user resolves a conflict */
  onResolveConflict?: (id: string, resolution: 'one_bill' | 'multiple_bills') => void
  /** Called when user deletes an entry */
  onDeleteEntry?: (id: string) => void
  /** Called when user creates a manual entry */
  onCreateEntry?: (entry: Omit<TimeEntry, 'id'>) => void
}
