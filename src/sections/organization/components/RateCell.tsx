import { RefreshCw } from 'lucide-react'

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
        <div className="flex items-center gap-3">
            {/* Rate Display */}
            <button
                onClick={onEditClick}
                disabled={disabled}
                className={`
          group flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all
          ${disabled
                        ? 'cursor-not-allowed opacity-50'
                        : 'cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }
        `}
                title={disabled ? '' : 'Click to change rate'}
            >
                <span className={`
          font-mono text-sm font-semibold
          ${disabled
                        ? 'text-zinc-400 dark:text-zinc-600'
                        : 'text-zinc-900 dark:text-zinc-100'
                    }
        `}>
                    ${rate}
                </span>
                <span className={`
          text-xs
          ${disabled
                        ? 'text-zinc-400 dark:text-zinc-600'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }
        `}>
                    /hr
                </span>
            </button>

            {/* Sync Status Badge */}
            {isInSync ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                    <RefreshCw size={10} />
                    Synced
                </span>
            ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">
                    Custom
                </span>
            )}
        </div>
    )
}
