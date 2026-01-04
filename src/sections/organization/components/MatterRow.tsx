import type { Matter } from '@/../product/sections/organization/types'
import { RateCell } from './RateCell'
import { Briefcase } from 'lucide-react'

interface MatterRowProps {
    matter: Matter
    onEditRate?: () => void
}

export function MatterRow({ matter, onEditRate }: MatterRowProps) {
    const isUnassigned = !matter.isAssigned

    return (
        <tr
            className={`
        group border-b border-zinc-100 dark:border-zinc-800/50 last:border-b-0
        ${isUnassigned
                    ? 'bg-zinc-50/50 dark:bg-zinc-900/30'
                    : 'hover:bg-zinc-50/80 dark:hover:bg-zinc-800/30'
                }
        transition-colors
      `}
        >
            {/* Matter Name with indent */}
            <td className="py-3 pl-12 pr-4">
                <div className="flex items-center gap-3">
                    <div className={`
            flex items-center justify-center w-7 h-7 rounded-md
            ${isUnassigned
                            ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600'
                            : 'bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400'
                        }
          `}>
                        <Briefcase size={14} />
                    </div>
                    <div className="flex flex-col">
                        <span className={`
              text-sm font-medium
              ${isUnassigned
                                ? 'text-zinc-400 dark:text-zinc-500'
                                : 'text-zinc-700 dark:text-zinc-200'
                            }
            `}>
                            {matter.name}
                        </span>
                        <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">
                            {matter.id}
                        </span>
                    </div>
                    {isUnassigned && (
                        <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider rounded-full bg-zinc-200 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400">
                            Unassigned
                        </span>
                    )}
                </div>
            </td>

            {/* Rate (single column) */}
            <td className="py-3 px-4">
                <RateCell
                    rate={matter.effectiveRate}
                    pmsRate={matter.standardRate}
                    onEditClick={onEditRate}
                    disabled={isUnassigned}
                />
            </td>
        </tr>
    )
}
