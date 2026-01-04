import type { Client } from '@/../product/sections/organization/types'
import { RateCell } from './RateCell'
import { MatterRow } from './MatterRow'
import { ChevronRight, Building2, Briefcase } from 'lucide-react'

interface ClientRowProps {
    client: Client
    isExpanded?: boolean
    onToggleExpand?: () => void
    onEditClientRate?: () => void
    onEditMatterRate?: (matterId: string) => void
    filterAssignedOnly?: boolean
}

export function ClientRow({
    client,
    isExpanded = false,
    onToggleExpand,
    onEditClientRate,
    onEditMatterRate,
    filterAssignedOnly = false,
}: ClientRowProps) {
    // Filter matters if needed
    const visibleMatters = filterAssignedOnly
        ? client.matters.filter(m => m.isAssigned)
        : client.matters

    const assignedCount = client.matters.filter(m => m.isAssigned).length
    const totalCount = client.matters.length

    // Don't render if no matters match the filter
    if (filterAssignedOnly && visibleMatters.length === 0) {
        return null
    }

    return (
        <>
            {/* Client Header Row */}
            <tr
                className="group border-b border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer"
                onClick={onToggleExpand}
            >
                {/* Client Name */}
                <td className="py-4 pl-4 pr-4">
                    <div className="flex items-center gap-3">
                        <button
                            className="flex items-center justify-center w-6 h-6 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
                            onClick={(e) => {
                                e.stopPropagation()
                                onToggleExpand?.()
                            }}
                        >
                            <ChevronRight
                                size={16}
                                className={`text-zinc-400 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                            />
                        </button>
                        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-teal-50 to-slate-50 dark:from-teal-900/30 dark:to-slate-800/50 border border-teal-100 dark:border-teal-800/50">
                            <Building2 size={18} className="text-teal-600 dark:text-teal-400" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                                {client.name}
                            </span>
                            <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                                <span className="font-mono">{client.id}</span>
                                <span className="text-zinc-300 dark:text-zinc-600">•</span>
                                <div className="flex items-center gap-1">
                                    <Briefcase size={10} />
                                    <span>{assignedCount}/{totalCount} matters</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </td>

                {/* Rate (single column) */}
                <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                    <RateCell
                        rate={client.effectiveRate}
                        pmsRate={client.standardRate}
                        onEditClick={onEditClientRate}
                    />
                </td>
            </tr>

            {/* Matter Rows (Expandable) */}
            {isExpanded && visibleMatters.map((matter) => (
                <MatterRow
                    key={matter.id}
                    matter={matter}
                    onEditRate={() => onEditMatterRate?.(matter.id)}
                />
            ))}
        </>
    )
}
