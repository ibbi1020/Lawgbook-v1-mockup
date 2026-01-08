import { useMemo } from 'react'
import { format, differenceInMinutes, startOfDay, addHours } from 'date-fns'
import type { Activity } from '@/../product/sections/dashboard/types'
import { cn } from '@/lib/utils'
import { FileText, Mail, Video, Globe, MoreHorizontal } from 'lucide-react'

interface TimelineViewProps {
  activities: Activity[]
  onSelectActivity?: (activity: Activity) => void
  selectedActivityId?: string
}

const iconMap: Record<string, React.ElementType> = {
  document: FileText,
  email: Mail,
  meeting: Video,
  research: Globe,
  other: MoreHorizontal,
}

// Visual mapping for activity types
const typeStyles: Record<string, { bg: string, border: string, text: string, icon: string }> = {
  document: { 
    bg: "bg-blue-50 dark:bg-blue-900/20", 
    border: "border-blue-200 dark:border-blue-800", 
    text: "text-blue-700 dark:text-blue-300",
    icon: "text-blue-500 dark:text-blue-400"
  },
  email: { 
    bg: "bg-indigo-50 dark:bg-indigo-900/20", 
    border: "border-indigo-200 dark:border-indigo-800", 
    text: "text-indigo-700 dark:text-indigo-300",
    icon: "text-indigo-500 dark:text-indigo-400"
  },
  meeting: { 
    bg: "bg-purple-50 dark:bg-purple-900/20", 
    border: "border-purple-200 dark:border-purple-800", 
    text: "text-purple-700 dark:text-purple-300",
    icon: "text-purple-500 dark:text-purple-400"
  },
  research: { 
    bg: "bg-emerald-50 dark:bg-emerald-900/20", 
    border: "border-emerald-200 dark:border-emerald-800", 
    text: "text-emerald-700 dark:text-emerald-300",
    icon: "text-emerald-500 dark:text-emerald-400"
  },
  other: { 
    bg: "bg-zinc-50 dark:bg-zinc-800", 
    border: "border-zinc-200 dark:border-zinc-700", 
    text: "text-zinc-700 dark:text-zinc-300",
    icon: "text-zinc-500 dark:text-zinc-400"
  }
}

export function TimelineView({ activities, onSelectActivity, selectedActivityId }: TimelineViewProps) {
  // Constants for sizing
  const HOUR_WIDTH = 120 // Wider for better readability
  const START_HOUR = 8 // 8 AM
  const END_HOUR = 20 // 8 PM
  const TOTAL_HOURS = END_HOUR - START_HOUR
  
  // Pack activities into rows to minimize vertical space
  const packedRows = useMemo(() => {
    // Sort by start time
    const sorted = [...activities].sort((a, b) => 
      new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )

    const rows: Activity[][] = []

    sorted.forEach(activity => {
      const activityStart = new Date(activity.timestamp).getTime()
      
      // Find the first row where this activity fits
      let placed = false
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i]
        const lastActivity = row[row.length - 1]
        const lastEnd = new Date(lastActivity.timestamp).getTime() + (lastActivity.duration * 60 * 1000)
        
        // Add 2 minute visual buffer
        if (lastEnd + (2 * 60 * 1000) < activityStart) {
          row.push(activity)
          placed = true
          break
        }
      }

      if (!placed) {
        rows.push([activity])
      }
    })

    return rows
  }, [activities])

  // Generate time markers
  const timeMarkers = Array.from({ length: TOTAL_HOURS + 1 }, (_, i) => START_HOUR + i)

  const getPositionStyle = (activity: Activity) => {
    const date = new Date(activity.timestamp)
    const startOfView = addHours(startOfDay(date), START_HOUR)
    const minutesFromStart = differenceInMinutes(date, startOfView)
    
    // Calculate left position (pixels)
    const left = (minutesFromStart / 60) * HOUR_WIDTH
    // Calculate width (pixels) based on duration
    const width = Math.max((activity.duration / 60) * HOUR_WIDTH, 32) // min width

    return { left: `${left}px`, width: `${width}px` }
  }

  // Calculate current time line position
  const now = new Date()
  const startOfView = addHours(startOfDay(now), START_HOUR)
  const currentMinutes = differenceInMinutes(now, startOfView)
  const currentLeft = (currentMinutes / 60) * HOUR_WIDTH
  const showCurrentTime = currentMinutes > 0 && currentMinutes < (TOTAL_HOURS * 60)

  return (
    <div className="w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
      {/* Header */}
      <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/30 dark:bg-zinc-900/30">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
          Activity Timeline
        </h2>
        <div className="flex items-center gap-4 text-xs text-zinc-500">
           <div className="flex items-center gap-1.5">
             <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
             <span>Email</span>
           </div>
           <div className="flex items-center gap-1.5">
             <div className="w-2 h-2 rounded-full bg-blue-500"></div>
             <span>Docs</span>
           </div>
           <div className="flex items-center gap-1.5">
             <div className="w-2 h-2 rounded-full bg-purple-500"></div>
             <span>Calls</span>
           </div>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <div className="min-w-[1400px] px-6 py-6">
          {/* Time Header */}
          <div className="flex mb-3 relative h-6">
            {timeMarkers.map((hour) => (
              <div 
                key={hour} 
                className="absolute text-xs font-medium text-zinc-400 -ml-3 flex flex-col items-center"
                style={{ left: `${(hour - START_HOUR) * HOUR_WIDTH}px` }}
              >
                {format(new Date().setHours(hour, 0), 'h aa')}
              </div>
            ))}
          </div>

          {/* Timeline Container */}
          <div className="relative pt-2 pb-6 min-h-[180px]">
            {/* Vertical Grid Lines */}
            <div className="absolute inset-0 pointer-events-none h-full">
              {timeMarkers.map((hour) => (
                <div 
                  key={hour} 
                  className="absolute top-0 bottom-0 w-px bg-zinc-100 dark:bg-zinc-800"
                  style={{ left: `${(hour - START_HOUR) * HOUR_WIDTH}px` }}
                />
              ))}
              
              {/* Current Time Indicator */}
              {showCurrentTime && (
                <div 
                  className="absolute top-0 bottom-0 w-px bg-red-500 z-20 shadow-[0_0_8px_rgba(239,68,68,0.4)]" 
                  style={{ left: `${currentLeft}px` }}
                >
                  <div className="w-2.5 h-2.5 bg-red-500 rounded-full -ml-[4px] -mt-1.5 ring-2 ring-white dark:ring-zinc-950"></div>
                </div>
              )}
            </div>

            {/* Packed Rows */}
            <div className="space-y-3 relative z-10">
              {packedRows.map((row, rowIndex) => (
                <div key={rowIndex} className="relative h-9 w-full">
                  {row.map(activity => {
                    const isSelected = selectedActivityId === activity.id
                    const style = getPositionStyle(activity)
                    const Icon = iconMap[activity.type] || MoreHorizontal
                    
                    // Get styles based on activity type, fallback to 'other'
                    const visual = typeStyles[activity.type] || typeStyles.other
                    
                    return (
                      <div
                        key={activity.id}
                        className={cn(
                          "absolute top-0 bottom-0 rounded-md cursor-pointer border transition-all hover:brightness-95 hover:shadow-md hover:-translate-y-0.5 group overflow-hidden flex items-center gap-2 px-2.5",
                          isSelected 
                            ? "ring-2 ring-zinc-900 dark:ring-zinc-100 z-30 shadow-lg" 
                            : "",
                          visual.bg,
                          visual.border,
                          visual.text
                        )}
                        style={style}
                        onClick={() => onSelectActivity?.(activity)}
                      >
                        <Icon className={cn(
                          "w-3.5 h-3.5 flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity",
                          visual.icon
                        )} />
                        
                        {parseInt(style.width) > 60 && (
                          <span className="text-[11px] font-medium truncate select-none">
                            {activity.description}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}
              
              {/* Empty State */}
              {packedRows.length === 0 && (
                <div className="h-32 flex items-center justify-center text-sm text-zinc-400 bg-zinc-50/50 dark:bg-zinc-900/50 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
                  No activity recorded for this period
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
