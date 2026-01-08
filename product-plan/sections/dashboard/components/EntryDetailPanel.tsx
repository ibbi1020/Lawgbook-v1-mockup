import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, AlertTriangle, ArrowRight, Clock, Calendar, DollarSign, ExternalLink } from 'lucide-react'
import type { TimeEntry, Matter, Integration } from '@/../product/sections/dashboard/types'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface EntryDetailPanelProps {
  entry: TimeEntry | null
  matters: Matter[]
  integrations: Integration[]
  onClose: () => void
  onUpdate: (id: string, updates: Partial<TimeEntry>) => void
  onPush: (id: string) => void
  onResolveConflict: (id: string, resolution: 'one_bill' | 'multiple_bills') => void
}

export function EntryDetailPanel({ 
  entry, 
  matters, 
  integrations, 
  onClose, 
  onUpdate, 
  onPush,
  onResolveConflict
}: EntryDetailPanelProps) {
  const [description, setDescription] = useState('')
  const [matterId, setMatterId] = useState<string>('')
  const [duration, setDuration] = useState<string>('')
  
  // Debounce ref
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Sync state with entry prop
  useEffect(() => {
    if (entry) {
      setDescription(entry.description)
      setMatterId(entry.matterId || '')
      setDuration(entry.duration.toString())
    }
  }, [entry])

  // Auto-save description
  useEffect(() => {
    if (!entry) return

    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    // Only save if changed
    if (description !== entry.description) {
      timeoutRef.current = setTimeout(() => {
        onUpdate(entry.id, { description })
      }, 800) // 800ms debounce
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [description, entry, onUpdate])

  const handleMatterChange = (newMatterId: string) => {
    setMatterId(newMatterId)
    if (entry) {
      // Recalculate billable amount if matter changes
      const matter = matters.find(m => m.id === newMatterId)
      const rate = matter ? matter.rate : 0
      const currentDuration = parseInt(duration) || 0
      
      onUpdate(entry.id, { 
        matterId: newMatterId,
        status: newMatterId ? 'pending_push' : 'needs_review',
        billableAmount: (currentDuration / 60) * rate
      })
    }
  }

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    // Allow empty string or numbers only
    if (val === '' || /^\d+$/.test(val)) {
      setDuration(val)
      
      const newDuration = parseInt(val) || 0
      if (entry && newDuration > 0) {
        // Calculate new billable amount
        const matter = matters.find(m => m.id === matterId)
        const rate = matter ? matter.rate : 0
        
        onUpdate(entry.id, { 
          duration: newDuration,
          billableAmount: (newDuration / 60) * rate
        })
      }
    }
  }

  if (!entry) return null

  const selectedMatter = matters.find(m => m.id === matterId)

  return (
    <div className="h-full bg-white dark:bg-zinc-950 flex flex-col">
      {/* Header */}
      <div className="px-6 py-5 border-b border-zinc-100 dark:border-zinc-800 flex items-start justify-between bg-zinc-50/50 dark:bg-zinc-900/50">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
            Entry Details
          </h3>
          <p className="text-xs text-zinc-500 mt-1 font-mono">
            ID: {entry.id}
          </p>
        </div>
        <button 
          onClick={onClose}
          className="p-2 -mr-2 hover:bg-zinc-200/50 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-zinc-600"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
        
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
            <div className="flex items-center gap-2 text-zinc-500 mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-xs font-medium uppercase tracking-wider">Date</span>
            </div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {entry.date}
            </p>
          </div>
          
          <div className="p-3 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
            <div className="flex items-center gap-2 text-zinc-500 mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs font-medium uppercase tracking-wider">Duration (min)</span>
            </div>
            <div className="flex items-center gap-2">
              <Input
                value={duration}
                onChange={handleDurationChange}
                className="h-7 w-20 text-sm font-semibold bg-white dark:bg-zinc-900 border-zinc-200"
              />
              <span className="text-xs text-zinc-400 font-mono">
                ({entry.startTime} - {entry.endTime})
              </span>
            </div>
          </div>
        </div>

        {/* Conflict Warning */}
        {entry.hasConflict && entry.conflictDetails && (
          <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-lg p-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-full text-red-600 dark:text-red-400">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-red-900 dark:text-red-200">
                  Duplicate Entry Detected
                </h4>
                <p className="text-xs text-red-700 dark:text-red-300 mt-1 leading-relaxed">
                  {entry.conflictDetails.description}
                </p>
                <div className="flex gap-2 mt-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-8 text-xs border-red-200 hover:bg-red-100 hover:text-red-800 dark:border-red-800 dark:hover:bg-red-900/50"
                    onClick={() => onResolveConflict(entry.id, 'one_bill')}
                  >
                    Bill Lead Only
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8 text-xs border-red-200 hover:bg-red-100 hover:text-red-800 dark:border-red-800 dark:hover:bg-red-900/50"
                    onClick={() => onResolveConflict(entry.id, 'multiple_bills')}
                  >
                    Split Bill
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Source Activity (Reordered: Now above Matter) */}
        <div className="space-y-3">
          <Label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
            Source Activity
          </Label>
          <div className="flex flex-wrap gap-2">
            {entry.integrationIds.map(intId => {
              const integration = integrations.find(i => i.id === intId)
              return (
                <div 
                  key={intId} 
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 bg-white border border-zinc-200 rounded-full shadow-sm text-xs font-medium text-zinc-700 transition-hover hover:border-zinc-300 cursor-default"
                >
                  <div className="w-4 h-4 rounded-full bg-zinc-100 flex items-center justify-center text-[9px] font-bold text-zinc-500">
                    {integration?.name.charAt(0)}
                  </div>
                  {integration?.name}
                </div>
              )
            })}
          </div>
        </div>

        {/* Matter Assignment */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Assigned Matter
            </Label>
            {selectedMatter && (
              <span className="text-xs font-medium text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/20 px-2 py-0.5 rounded-full">
                Active
              </span>
            )}
          </div>
          
          <Select value={matterId} onValueChange={handleMatterChange}>
            <SelectTrigger className={cn(
              "w-full h-11 transition-all",
              !matterId 
                ? "border-amber-300 bg-amber-50/30 text-zinc-600 hover:bg-amber-50/50" 
                : "border-zinc-200 bg-white hover:border-zinc-300 focus:ring-zinc-200"
            )}>
              <SelectValue placeholder="Select a matter..." />
            </SelectTrigger>
            <SelectContent>
              {matters.map((matter) => (
                <SelectItem key={matter.id} value={matter.id} className="py-2.5">
                  <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                    {matter.name}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {selectedMatter && (
            <div className="flex items-center gap-4 text-xs text-zinc-500 px-1">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
                Client: <span className="font-medium text-zinc-700 dark:text-zinc-300">{selectedMatter.client}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
                Rate: <span className="font-medium text-zinc-700 dark:text-zinc-300">${selectedMatter.rate}/hr</span>
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Narrative
            </Label>
            <span className="text-[10px] text-zinc-400">
              Auto-saving...
            </span>
          </div>
          <Textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[140px] resize-none text-sm leading-relaxed p-4 border-zinc-200 focus:border-zinc-300 focus:ring-0 bg-white dark:bg-zinc-900"
            placeholder="Describe the work performed..."
          />
        </div>

        {/* Value Display */}
        <div className="rounded-xl bg-zinc-900 dark:bg-white p-5 text-white dark:text-zinc-900 shadow-lg">
          <div className="flex items-center justify-between mb-2 opacity-80">
            <span className="text-xs font-medium uppercase tracking-wider">Billable Value</span>
            <DollarSign className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold tracking-tight">
            ${entry.billableAmount.toFixed(2)}
          </div>
          <p className="text-xs mt-2 opacity-60">
            Based on {Math.floor(parseInt(duration) / 60)}h {parseInt(duration) % 60}m at ${selectedMatter?.rate || 0}/hr
          </p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        {entry.status === 'pushed' ? (
           <div className="w-full flex items-center justify-center gap-2 py-3 text-teal-700 bg-teal-50 rounded-lg border border-teal-100 font-medium">
             <UploadCloud className="w-4 h-4" />
             Synced with Clio
           </div>
        ) : (
          <Button 
            className="w-full h-12 text-sm font-semibold bg-zinc-900 hover:bg-zinc-800 text-white shadow-md hover:shadow-lg transition-all"
            onClick={() => onPush(entry.id)}
            disabled={!matterId || entry.hasConflict}
          >
            <span className="flex items-center gap-2">
              Push to Clio <ArrowRight className="w-4 h-4 opacity-80" />
            </span>
          </Button>
        )}
      </div>
    </div>
  )
}
