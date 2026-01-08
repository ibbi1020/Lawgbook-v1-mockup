import type { Integration } from '@/../product/sections/integrations/types'
import { cn } from '@/lib/utils'
import { CheckCircle2, AlertCircle, RefreshCw, Power, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface IntegrationCardProps {
  integration: Integration
  onConnect?: (id: string) => void
  onDisconnect?: (id: string) => void
  onRetry?: (id: string) => void
}

export function IntegrationCard({ 
  integration, 
  onConnect, 
  onDisconnect, 
  onRetry 
}: IntegrationCardProps) {
  const isConnected = integration.status === 'connected'
  const isError = integration.status === 'error'
  const isSyncing = integration.status === 'syncing'

  return (
    <div className={cn(
      "group relative flex flex-col p-6 rounded-xl border transition-all duration-200",
      isConnected 
        ? "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md" 
        : "bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800/50 hover:bg-white dark:hover:bg-zinc-900"
    )}>
      {/* Status Badge */}
      <div className="absolute top-4 right-4">
        {isConnected && (
          <Badge variant="outline" className="bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-900/20 dark:text-teal-400 dark:border-teal-800 gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Connected
          </Badge>
        )}
        {isError && (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800 gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            Error
          </Badge>
        )}
        {isSyncing && (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800 gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Syncing
          </Badge>
        )}
      </div>

      {/* Icon */}
      <div className={cn(
        "w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors",
        isConnected 
          ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" 
          : "bg-zinc-200/50 dark:bg-zinc-800/50 text-zinc-400 dark:text-zinc-500 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-800 group-hover:text-zinc-600 dark:group-hover:text-zinc-300"
      )}>
        {/* Mock Icons based on name/provider */}
        <span className="text-xl font-bold">
          {integration.icon === 'google' ? 'G' : 
           integration.icon === 'microsoft' ? 'M' :
           integration.icon === 'zoom' ? 'Z' :
           integration.icon === 'adobe' ? 'A' :
           integration.icon === 'clio' ? 'C' : 
           integration.name.charAt(0)}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 mb-6">
        <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 mb-1">
          {integration.name}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
          {integration.description}
        </p>
        
        {isError && integration.errorMessage && (
          <p className="mt-3 text-xs font-medium text-red-600 dark:text-red-400 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            {integration.errorMessage}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="mt-auto">
        {isConnected ? (
          <Button 
            variant="outline" 
            className="w-full border-zinc-200 dark:border-zinc-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-900/10 dark:hover:text-red-400 text-zinc-600 dark:text-zinc-300 transition-colors"
            onClick={() => onDisconnect?.(integration.id)}
          >
            Disconnect
          </Button>
        ) : isError ? (
          <Button 
            className="w-full bg-red-600 hover:bg-red-700 text-white shadow-sm"
            onClick={() => onRetry?.(integration.id)}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry Connection
          </Button>
        ) : (
          <Button 
            className="w-full bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-zinc-50 dark:text-zinc-900 shadow-sm"
            onClick={() => onConnect?.(integration.id)}
          >
            <Power className="w-4 h-4 mr-2" />
            Connect
          </Button>
        )}
      </div>
    </div>
  )
}
