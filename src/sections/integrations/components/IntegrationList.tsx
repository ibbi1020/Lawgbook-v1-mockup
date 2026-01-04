import { useState } from 'react'
import type { IntegrationsProps, IntegrationCategory } from '@/../product/sections/integrations/types'
import { IntegrationCard } from './IntegrationCard'
import { Search, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function IntegrationList({ 
  integrations, 
  onConnect, 
  onDisconnect, 
  onRetry 
}: IntegrationsProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<IntegrationCategory | 'all'>('all')

  const categories: { label: string; value: IntegrationCategory | 'all' }[] = [
    { label: 'All Apps', value: 'all' },
    { label: 'Communication', value: 'communication' },
    { label: 'Productivity', value: 'productivity' },
    { label: 'Legal Tech', value: 'legal' },
    { label: 'Browsers', value: 'browser' },
  ]

  const filteredIntegrations = integrations.filter(integration => {
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          integration.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || integration.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8 md:py-12 space-y-8">
      {/* Header Section */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Connected Apps
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
          Connect your essential tools to automatically capture activity and billable time. 
          Lawgbook silently works in the background with these apps.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between sticky top-0 z-10 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-sm py-4 -my-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg overflow-x-auto max-w-full no-scrollbar">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-md whitespace-nowrap transition-all",
                selectedCategory === category.value
                  ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <Input
            placeholder="Search apps..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 focus:ring-zinc-200"
          />
        </div>
      </div>

      {/* Grid */}
      {filteredIntegrations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIntegrations.map((integration) => (
            <IntegrationCard
              key={integration.id}
              integration={integration}
              onConnect={onConnect}
              onDisconnect={onDisconnect}
              onRetry={onRetry}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-4">
            <Filter className="w-8 h-8 text-zinc-300 dark:text-zinc-600" />
          </div>
          <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
            No apps found
          </h3>
          <p className="text-zinc-500 mt-2 max-w-sm">
            We couldn't find any apps matching your search criteria. Try adjusting your filters.
          </p>
          <Button 
            variant="link" 
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('all')
            }}
            className="mt-4 text-teal-600"
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  )
}
