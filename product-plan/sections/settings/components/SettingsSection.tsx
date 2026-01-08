import type { ReactNode } from 'react'

interface SettingsSectionProps {
    title: string
    description?: string
    children: ReactNode
}

export function SettingsSection({ title, description, children }: SettingsSectionProps) {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800">
                <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {title}
                </h2>
                {description && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {description}
                    </p>
                )}
            </div>
            <div className="px-6 py-2 divide-y divide-zinc-100 dark:divide-zinc-800">
                {children}
            </div>
        </div>
    )
}
