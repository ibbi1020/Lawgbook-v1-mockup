interface ToggleSwitchProps {
    enabled: boolean
    onChange: (enabled: boolean) => void
    label: string
    description?: string
    disabled?: boolean
}

export function ToggleSwitch({
    enabled,
    onChange,
    label,
    description,
    disabled = false
}: ToggleSwitchProps) {
    return (
        <div className="flex items-center justify-between py-4">
            <div className="flex-1 pr-4">
                <p className={`text-sm font-medium ${disabled ? 'text-zinc-400 dark:text-zinc-600' : 'text-zinc-900 dark:text-zinc-100'}`}>
                    {label}
                </p>
                {description && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {description}
                    </p>
                )}
            </div>
            {/* Standard toggle switch with explicit dimensions */}
            <button
                type="button"
                role="switch"
                aria-checked={enabled}
                disabled={disabled}
                onClick={() => onChange(!enabled)}
                style={{ width: '44px', height: '24px', minWidth: '44px' }}
                className={`
          relative flex-shrink-0 cursor-pointer rounded-full 
          transition-colors duration-200 ease-in-out 
          focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${enabled
                        ? 'bg-teal-600 dark:bg-teal-500'
                        : 'bg-zinc-200 dark:bg-zinc-600'
                    }
        `}
            >
                <span
                    aria-hidden="true"
                    style={{ width: '20px', height: '20px' }}
                    className={`
            pointer-events-none block rounded-full bg-white shadow ring-0 
            transition-transform duration-200 ease-in-out
            absolute top-[2px]
            ${enabled ? 'translate-x-[22px]' : 'translate-x-[2px]'}
          `}
                />
            </button>
        </div>
    )
}
