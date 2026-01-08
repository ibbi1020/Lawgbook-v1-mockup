// =============================================================================
// Data Types
// =============================================================================

export type IntegrationStatus = 'connected' | 'disconnected' | 'error' | 'syncing'
export type IntegrationCategory = 'communication' | 'productivity' | 'legal' | 'browser'

export interface Integration {
  id: string
  name: string
  provider: string
  category: IntegrationCategory
  description: string
  status: IntegrationStatus
  lastSync: string | null
  errorMessage?: string
  icon: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface IntegrationsProps {
  /** List of available integrations */
  integrations: Integration[]
  
  /** Called when user wants to connect a disconnected integration */
  onConnect?: (id: string) => void
  
  /** Called when user wants to disconnect a connected integration */
  onDisconnect?: (id: string) => void
  
  /** Called when user wants to retry a connection in error state */
  onRetry?: (id: string) => void
}
