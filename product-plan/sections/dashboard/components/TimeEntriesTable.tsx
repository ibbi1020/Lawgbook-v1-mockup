import { useState, useMemo } from 'react'
import { 
  AlertCircle, CheckCircle2, Clock, UploadCloud, 
  MoreHorizontal, Filter, AlertTriangle, ArrowUpRight,
  AlertOctagon, CheckSquare
} from 'lucide-react'
import { format } from 'date-fns'
import type { TimeEntry, Matter, Integration } from '@/../product/sections/dashboard/types'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface TimeEntriesTableProps {
  entries: TimeEntry[]
  matters: Matter[]
  integrations: Integration[]
  onSelectEntry: (entry: TimeEntry) => void
  selectedEntryId?: string
  onPushEntries: (entryIds: string[]) => void
}

export function TimeEntriesTable({ 
  entries, 
  matters, 
  integrations, 
  onSelectEntry, 
  selectedEntryId,
  onPushEntries 
}: TimeEntriesTableProps) {
  const [showPushed, setShowPushed] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  // Filter and sort entries
  const filteredEntries = useMemo(() => {
    let result = entries.filter(e => showPushed || e.status !== 'pushed')
    
    // Sort: Needs Review -> Pending Push -> Pushed
    return result.sort((a, b) => {
      const statusOrder = { needs_review: 0, pending_push: 1, pushed: 2 }
      if (statusOrder[a.status] !== statusOrder[b.status]) {
        return statusOrder[a.status] - statusOrder[b.status]
      }
      return new Date(b.date + ' ' + b.startTime).getTime() - new Date(a.date + ' ' + a.startTime).getTime()
    })
  }, [entries, showPushed])

  const toggleSelection = (id: string) => {
    const newSelected = new Set(selectedIds)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedIds(newSelected)
  }

  const toggleAll = () => {
    if (selectedIds.size === filteredEntries.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(filteredEntries.map(e => e.id)))
    }
  }

  const handleBulkPush = () => {
    onPushEntries(Array.from(selectedIds))
    setSelectedIds(new Set())
  }

  const getIntegrationIcon = (id: string) => {
    const integration = integrations.find(i => i.id === id)
    return integration?.name.slice(0, 1) || '?'
  }

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/30 dark:bg-zinc-900/30">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Billable Entries
          </h2>
          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-700 hidden sm:block" />
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPushed(!showPushed)}
              className={cn(
                "flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors border",
                showPushed 
                  ? "bg-teal-50 border-teal-200 text-teal-700 dark:bg-teal-900/20 dark:border-teal-800 dark:text-teal-400" 
                  : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
              )}
            >
              <Filter className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{showPushed ? "Showing Pushed" : "Hide Pushed"}</span>
              <span className="sm:hidden">{showPushed ? "All" : "Active"}</span>
            </button>
          </div>
        </div>

        {selectedIds.size > 0 && (
          <div className="flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <span className="text-xs font-medium text-zinc-500 hidden sm:inline">
              {selectedIds.size} selected
            </span>
            <button
              onClick={handleBulkPush}
              className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-zinc-50 dark:text-zinc-900 rounded-md text-xs font-medium transition-colors shadow-sm"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Push to Clio</span>
              <span className="sm:hidden">Push</span>
            </button>
          </div>
        )}
      </div>

      {/* Table Header (Hidden on Mobile) */}
      <div className="hidden md:grid grid-cols-[auto_120px_1fr_100px_100px_140px] gap-4 px-6 py-2.5 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
        <div className="w-8 flex items-center justify-center">
          <Checkbox 
            checked={selectedIds.size === filteredEntries.length && filteredEntries.length > 0}
            onCheckedChange={toggleAll}
            className="data-[state=checked]:bg-zinc-900 dark:data-[state=checked]:bg-zinc-50"
          />
        </div>
        <div>Date & Time</div>
        <div>Description & Matter</div>
        <div className="text-right">Value</div>
        <div className="pl-4">Tools</div>
        <div className="text-right pr-2">Status</div>
      </div>

      {/* Table Body */}
      <div className="flex-1 overflow-y-auto">
        {filteredEntries.map((entry) => {
          const matter = matters.find(m => m.id === entry.matterId)
          const isSelected = selectedEntryId === entry.id
          
          return (
            <div
              key={entry.id}
              className={cn(
                "group border-b border-zinc-100 dark:border-zinc-800/50 transition-all cursor-pointer",
                // Mobile layout: Flex column
                "flex flex-col gap-3 p-4",
                // Desktop layout: Grid row
                "md:grid md:grid-cols-[auto_120px_1fr_100px_100px_140px] md:gap-4 md:px-6 md:py-3 md:items-center",
                isSelected 
                  ? "bg-teal-50/40 dark:bg-teal-900/10 border-teal-100 dark:border-teal-900/30" 
                  : "hover:bg-zinc-50 dark:hover:bg-zinc-900/30"
              )}
              onClick={() => onSelectEntry(entry)}
            >
              {/* Checkbox Column */}
              <div className="hidden md:flex w-8 items-center justify-center" onClick={(e) => e.stopPropagation()}>
                <Checkbox 
                  checked={selectedIds.has(entry.id)}
                  onCheckedChange={() => toggleSelection(entry.id)}
                  className="data-[state=checked]:bg-zinc-900 dark:data-[state=checked]:bg-zinc-50"
                />
              </div>

              {/* Mobile Header Row: Checkbox + Date + Status */}
              <div className="flex md:hidden items-center justify-between">
                <div className="flex items-center gap-3">
                  <div onClick={(e) => e.stopPropagation()}>
                    <Checkbox 
                      checked={selectedIds.has(entry.id)}
                      onCheckedChange={() => toggleSelection(entry.id)}
                    />
                  </div>
                  <span className="text-xs font-medium text-zinc-500">
                    {format(new Date(entry.date), 'MMM d')} • {entry.startTime}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    ${entry.billableAmount.toFixed(0)}
                  </span>
                  {/* Status Dot for Mobile */}
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    entry.status === 'needs_review' ? "bg-amber-500" :
                    entry.status === 'pending_push' ? "bg-zinc-400" :
                    "bg-teal-500"
                  )} />
                </div>
              </div>

              {/* Date Column (Desktop) */}
              <div className="hidden md:flex flex-col">
                <span className="font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
                  {format(new Date(entry.date), 'MMM d, yyyy')}
                </span>
                <span className="text-xs text-zinc-500 tabular-nums">
                  {entry.startTime} - {entry.endTime}
                </span>
              </div>

              {/* Description & Matter Column */}
              <div className="min-w-0 md:pr-4">
                <div className="flex items-start gap-2 mb-1">
                  {/* Improved Conflict Flag */}
                  {entry.hasConflict && (
                    <div className="flex-shrink-0 mt-0.5 flex items-center justify-center w-4 h-4 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400" title="Duplicate Entry Conflict">
                      <AlertOctagon className="w-3 h-3" />
                    </div>
                  )}
                  <p className={cn(
                    "font-medium text-sm line-clamp-2 md:line-clamp-1",
                    entry.hasConflict ? "text-red-700 dark:text-red-400" : "text-zinc-900 dark:text-zinc-100"
                  )}>
                    {entry.description}
                  </p>
                </div>
                
                <div className="mt-1 flex items-center gap-2">
                  {matter ? (
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="font-mono font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
                        {matter.id.split(':')[0]}
                      </span>
                      <span className="text-zinc-500 truncate max-w-[200px] hidden sm:inline">{matter.client}</span>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-amber-700 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400 px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                      Unassigned
                    </span>
                  )}
                </div>
              </div>

              {/* Value/Duration Column (Desktop) */}
              <div className="hidden md:flex flex-col items-end justify-center">
                <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
                  ${entry.billableAmount.toFixed(2)}
                </span>
                <span className="text-xs text-zinc-500 tabular-nums">
                  {Math.floor(entry.duration / 60)}h {entry.duration % 60}m
                </span>
              </div>

              {/* Tools Column (Responsive) */}
              <div className="flex items-center gap-1 md:pl-4 mt-2 md:mt-0">
                {entry.integrationIds.slice(0, 3).map((intId, i) => (
                  <div
                    key={i}
                    className="w-5 h-5 md:w-6 md:h-6 rounded bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-[9px] md:text-[10px] font-bold text-zinc-600 dark:text-zinc-400 shadow-sm"
                    title={integrations.find(i => i.id === intId)?.name}
                  >
                    {getIntegrationIcon(intId)}
                  </div>
                ))}
                {entry.integrationIds.length > 3 && (
                  <span className="text-[10px] text-zinc-400">+{entry.integrationIds.length - 3}</span>
                )}
              </div>

              {/* Status Column (Desktop) */}
              <div className="hidden md:flex items-center justify-end pr-2">
                {entry.status === 'needs_review' && (
                  <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-400 gap-1.5 py-1 pr-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Review
                  </Badge>
                )}
                {entry.status === 'pending_push' && (
                  <Badge variant="outline" className="border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 gap-1.5 py-1 pr-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    Pending
                  </Badge>
                )}
                {entry.status === 'pushed' && (
                  <Badge variant="outline" className="border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-900/20 dark:text-teal-400 gap-1.5 py-1 pr-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                    Pushed
                  </Badge>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
