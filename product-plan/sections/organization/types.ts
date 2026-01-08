// =============================================================================
// Data Types
// =============================================================================

export interface Matter {
  id: string
  name: string
  clientId: string
  /** Rate from PMS (Clio) */
  standardRate: number
  /** User-defined override rate (null if not overridden) */
  overrideRate: number | null
  /** Calculated rate: override > client default > standard */
  effectiveRate: number
  /** Whether the current user is assigned to this matter */
  isAssigned: boolean
}

export interface Client {
  id: string
  name: string
  /** Default rate from PMS (Clio) */
  standardRate: number
  /** User-defined client-level rate override (null if not overridden) */
  overrideRate: number | null
  /** Calculated rate: override or standard */
  effectiveRate: number
  /** Matters belonging to this client */
  matters: Matter[]
}

// =============================================================================
// Component Props
// =============================================================================

export type AssignmentFilter = 'all' | 'assigned'

export interface OrganizationProps {
  /** List of clients with their associated matters */
  clients: Client[]
  
  /** Called when user sets or clears a client-level rate override */
  onSetClientRate?: (clientId: string, rate: number | null) => void
  
  /** Called when user sets or clears a matter-specific rate override */
  onSetMatterRate?: (matterId: string, rate: number | null) => void
  
  /** Called when user expands/collapses a client row */
  onToggleExpand?: (clientId: string) => void
  
  /** Called when user changes the assignment filter */
  onFilterChange?: (filter: AssignmentFilter) => void
  
  /** Called when user searches for a client or matter */
  onSearch?: (query: string) => void
}
