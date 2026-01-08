import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

interface SelectOption<T> {
    value: T
    label: string
}

interface SelectDropdownProps<T extends string | number> {
    value: T
    options: SelectOption<T>[]
    onChange: (value: T) => void
    label: string
    description?: string
    disabled?: boolean
}

export function SelectDropdown<T extends string | number>({
    value,
    options,
    onChange,
    label,
    description,
    disabled = false
}: SelectDropdownProps<T>) {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)
    const selectedOption = options.find(opt => opt.value === value)

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleSelect = (option: SelectOption<T>) => {
        onChange(option.value)
        setIsOpen(false)
    }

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

            {/* Custom dropdown */}
            <div className="relative" ref={dropdownRef}>
                <button
                    type="button"
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    disabled={disabled}
                    className={`
            flex items-center justify-between gap-2 min-w-[160px] px-3 py-2 
            bg-white dark:bg-zinc-900 
            border border-zinc-200 dark:border-zinc-700 
            rounded-lg text-sm text-zinc-700 dark:text-zinc-300
            transition-colors
            ${disabled
                            ? 'opacity-50 cursor-not-allowed'
                            : 'hover:border-zinc-300 dark:hover:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500'
                        }
            ${isOpen ? 'border-teal-500 ring-2 ring-teal-500/20' : ''}
          `}
                >
                    <span className="truncate">{selectedOption?.label}</span>
                    <ChevronDown
                        size={14}
                        className={`text-zinc-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                </button>

                {/* Dropdown menu - positioned with portal-like z-index */}
                {isOpen && (
                    <div className="absolute right-0 mt-1 w-full min-w-[180px] bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg py-1 z-[100]">
                        {options.map((option) => {
                            const isSelected = option.value === value
                            return (
                                <button
                                    key={String(option.value)}
                                    onClick={() => handleSelect(option)}
                                    className={`
                    w-full px-3 py-2 text-sm text-left
                    ${isSelected
                                            ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 font-medium'
                                            : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                                        }
                  `}
                                >
                                    {option.label}
                                </button>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}
