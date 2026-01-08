import { useState, useRef, useEffect } from 'react'
import { AlertTriangle, X, RefreshCw } from 'lucide-react'

interface RateChangeModalProps {
    isOpen: boolean
    entityName: string
    entityType: 'client' | 'matter'
    currentRate: number
    pmsRate: number
    onConfirm: (newRate: number) => void
    onCancel: () => void
    onResetToSync?: () => void
}

export function RateChangeModal({
    isOpen,
    entityName,
    entityType,
    currentRate,
    pmsRate,
    onConfirm,
    onCancel,
    onResetToSync,
}: RateChangeModalProps) {
    const [inputValue, setInputValue] = useState('')
    const inputRef = useRef<HTMLInputElement>(null)
    const isOutOfSync = currentRate !== pmsRate

    useEffect(() => {
        if (isOpen) {
            setInputValue(currentRate.toString())
            setTimeout(() => {
                inputRef.current?.focus()
                inputRef.current?.select()
            }, 100)
        }
    }, [isOpen, currentRate])

    const handleConfirm = () => {
        const numValue = parseFloat(inputValue)
        if (!isNaN(numValue) && numValue > 0) {
            onConfirm(numValue)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleConfirm()
        } else if (e.key === 'Escape') {
            onCancel()
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onCancel}
            />

            {/* Modal */}
            <div className="relative bg-white dark:bg-zinc-900 rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-700 w-full max-w-md mx-4 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100 dark:border-zinc-800">
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        Change {entityType === 'client' ? 'Client' : 'Matter'} Rate
                    </h3>
                    <button
                        onClick={onCancel}
                        className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Content */}
                <div className="px-5 py-5">
                    {/* Entity info */}
                    <div className="mb-4">
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Setting rate for:
                        </p>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
                            {entityName}
                        </p>
                    </div>

                    {/* Warning */}
                    <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-lg mb-5">
                        <AlertTriangle size={18} className="text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                                This will sync with your PMS
                            </p>
                            <p className="text-xs text-amber-700 dark:text-amber-300/80 mt-0.5">
                                Changing this rate will update the billing rate in Clio and affect all future time entries.
                            </p>
                        </div>
                    </div>

                    {/* Current PMS rate info (if out of sync) */}
                    {isOutOfSync && (
                        <div className="flex items-center justify-between mb-4 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
                            <div>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">PMS Rate (Clio)</p>
                                <p className="text-sm font-mono font-medium text-zinc-700 dark:text-zinc-300">
                                    ${pmsRate}/hr
                                </p>
                            </div>
                            {onResetToSync && (
                                <button
                                    onClick={onResetToSync}
                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/30 hover:bg-teal-100 dark:hover:bg-teal-900/50 rounded-md transition-colors"
                                >
                                    <RefreshCw size={12} />
                                    Reset to PMS
                                </button>
                            )}
                        </div>
                    )}

                    {/* Rate Input */}
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                            New Rate (per hour)
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500">
                                $
                            </span>
                            <input
                                ref={inputRef}
                                type="number"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="w-full pl-8 pr-16 py-2.5 text-base font-mono bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 dark:focus:border-teal-400 text-zinc-900 dark:text-zinc-100"
                                min="0"
                                step="0.01"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 text-sm">
                                /hr
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/30">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirm}
                        className="px-4 py-2 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 rounded-lg transition-colors shadow-sm"
                    >
                        Confirm Change
                    </button>
                </div>
            </div>
        </div>
    )
}
