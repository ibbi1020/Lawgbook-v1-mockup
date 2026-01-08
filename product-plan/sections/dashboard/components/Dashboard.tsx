import { useState } from 'react'
import type { DashboardProps } from '@/../product/sections/dashboard/types'
import { TimelineView } from './TimelineView'
import { TimeEntriesTable } from './TimeEntriesTable'
import { EntryDetailPanel } from './EntryDetailPanel'
import { Toaster } from '@/components/ui/toaster'
import { useToast } from '@/hooks/use-toast'

export function Dashboard({ 
  timeEntries, 
  activities, 
  matters, 
  integrations,
  onPushEntries,
  onUpdateEntry,
  onResolveConflict,
  onDeleteEntry
}: DashboardProps) {
  const [selectedEntryId, setSelectedEntryId] = useState<string | undefined>(undefined)
  const { toast } = useToast()

  const selectedEntry = timeEntries.find(e => e.id === selectedEntryId) || null

  const handleSelectEntry = (entry: { id: string }) => {
    setSelectedEntryId(entry.id)
  }

  const handlePush = (ids: string[]) => {
    const entriesToPush = timeEntries.filter(e => ids.includes(e.id))
    const needsReview = entriesToPush.filter(e => e.status === 'needs_review' || !e.matterId)
    
    if (needsReview.length > 0) {
      toast({
        title: "Cannot Push Entries",
        description: `${needsReview.length} entries need review (missing matter or conflict).`,
        variant: "destructive"
      })
      return
    }

    onPushEntries?.(ids)
    toast({
      title: "Success",
      description: `Pushed ${ids.length} entries to Clio.`,
    })
  }

  return (
    <div className="relative flex h-[calc(100vh-3.5rem)] lg:h-screen w-full bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
      {/* Main Content Area: Stacked Timeline and Table */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        
        {/* Top: Timeline View (Fixed Height) */}
        <div className="h-[320px] flex-shrink-0 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm z-10">
          <TimelineView 
            activities={activities} 
            onSelectActivity={(act) => {
              if (act.timeEntryId) setSelectedEntryId(act.timeEntryId)
            }}
            selectedActivityId={activities.find(a => a.timeEntryId === selectedEntryId)?.id}
          />
        </div>

        {/* Bottom: Time Entries Table (Scrollable) */}
        <div className="flex-1 min-h-0">
          <TimeEntriesTable 
            entries={timeEntries}
            matters={matters}
            integrations={integrations}
            onSelectEntry={handleSelectEntry}
            selectedEntryId={selectedEntryId}
            onPushEntries={handlePush}
          />
        </div>
      </div>

      {/* Right: Detail Panel (Overlay with Backdrop) */}
      {selectedEntryId && (
        <>
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/20 z-40" 
            onClick={() => setSelectedEntryId(undefined)}
          />
          
          {/* Slide-over Panel */}
          <div className="absolute inset-y-0 right-0 w-[400px] bg-white dark:bg-zinc-900 shadow-2xl z-50 border-l border-zinc-200 dark:border-zinc-800 animate-in slide-in-from-right duration-200">
            <EntryDetailPanel 
              entry={selectedEntry}
              matters={matters}
              integrations={integrations}
              onClose={() => setSelectedEntryId(undefined)}
              onUpdate={(id, updates) => {
                onUpdateEntry?.(id, updates)
                // Removed toast for updates to reduce noise
              }}
              onPush={(id) => handlePush([id])}
              onResolveConflict={(id, resolution) => {
                onResolveConflict?.(id, resolution)
                toast({ title: "Conflict Resolved", description: `Applied ${resolution} strategy.` })
              }}
            />
          </div>
        </>
      )}
      
      <Toaster />
    </div>
  )
}
