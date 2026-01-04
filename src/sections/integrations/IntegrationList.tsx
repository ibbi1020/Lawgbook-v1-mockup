import { useState } from 'react'
import data from '@/../product/sections/integrations/data.json'
import type { Integration } from '@/../product/sections/integrations/types'
import { IntegrationList } from './components/IntegrationList'
import { Toaster } from '@/components/ui/toaster'
import { useToast } from '@/hooks/use-toast'

export default function IntegrationListPreview() {
  // Local state to simulate updates
  const [integrations, setIntegrations] = useState<Integration[]>(data.integrations as Integration[])
  const { toast } = useToast()

  const handleConnect = (id: string) => {
    // Simulate connection process
    setIntegrations(prev => prev.map(int => 
      int.id === id ? { ...int, status: 'syncing' } : int
    ))
    
    // Simulate success after delay
    setTimeout(() => {
      setIntegrations(prev => prev.map(int => 
        int.id === id ? { ...int, status: 'connected', lastSync: new Date().toISOString() } : int
      ))
      toast({
        title: "Integration Connected",
        description: "Successfully connected and syncing data.",
      })
    }, 1500)
  }

  const handleDisconnect = (id: string) => {
    if (confirm('Are you sure you want to disconnect this integration?')) {
      setIntegrations(prev => prev.map(int => 
        int.id === id ? { ...int, status: 'disconnected', lastSync: null } : int
      ))
      toast({
        title: "Disconnected",
        description: "Integration has been disconnected.",
      })
    }
  }

  const handleRetry = (id: string) => {
    handleConnect(id)
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <IntegrationList
        integrations={integrations}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
        onRetry={handleRetry}
      />
      <Toaster />
    </div>
  )
}
