import { Link2, Pencil } from 'lucide-react'

interface RateCellProps {
    /** The effective rate that will be used for billing */
    rate: number
    /** The rate from the PMS (Clio) - used to determine sync status */
    pmsRate: number
    /** Called when user clicks to change the rate */
    onEditClick?: () => void
    /** Whether this is disabled (e.g., for unassigned matters) */
    disabled?: boolean
}

export function RateCell({
    rate,
    pmsRate,
    onEditClick,
    disabled = false,
}: RateCellProps) {
    const isInSync = rate === pmsRate

    return (
        <button
            onClick={onEditClick}
            disabled={disabled}
            className={`
        group relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all
        ${disabled
                    ? 'cursor-not-allowed opacity-50'
                    : 'cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }
        ${!isInSync && !disabled
                    ? 'pl-4 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-6 before:rounded-full before:bg-gradient-to-b before:from-teal-400 before:to-teal-600 dark:before:from-teal-500 dark:before:to-teal-400'
                    : ''
                }
      `}
            title={disabled ? '' : isInSync ? 'Click to change rate' : 'Custom rate — click to edit'}
        >
            {/* Rate Display */}
            <div className="flex items-baseline gap-1">
                <span className={`
          font-mono text-sm
          ${disabled
                        ? 'text-zinc-400 dark:text-zinc-600'
                        : isInSync
                            ? 'text-zinc-700 dark:text-zinc-300 font-medium'
                            : 'text-zinc-900 dark:text-zinc-100 font-semibold'
                    }
        `}>
                    ${rate}
                </span>
                <span className={`
          text-xs
          ${disabled
                        ? 'text-zinc-400 dark:text-zinc-600'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }
        `}>
                    /hr
                </span>
            </div>

            {/* Sync Status Indicator */}
            {!disabled && (
                <div className="flex items-center">
                    {isInSync ? (
                        // Synced: subtle link icon that appears on hover
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[10px] text-zinc-400 dark:text-zinc-500">
                            <Link2 size={12} />
                            <span className="hidden sm:inline">Clio</span>
                        </span>
                    ) : (
                        // Custom: subtle indicator with edit hint on hover
                        <span className="flex items-center gap-1.5">
                            <span className="text-[10px] font-medium text-teal-600 dark:text-teal-400 tracking-wide">
                                Edited
                            </span>
                            <Pencil
                                size={10}
                                className="opacity-0 group-hover:opacity-100 transition-opacity text-zinc-400"
                            />
                        </span>
                    )}
                </div>
            )}
        </button>
    )
}
