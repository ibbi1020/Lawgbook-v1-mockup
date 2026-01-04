import type { ClioSyncSettings } from '@/../product/sections/settings/types'
import { SettingsSection } from './SettingsSection'
import { ToggleSwitch } from './ToggleSwitch'
import { RefreshCw } from 'lucide-react'

interface ClioSyncSettingsSectionProps {
    settings: ClioSyncSettings
    onUpdateConfirmBeforeSync?: (confirm: boolean) => void
}

export function ClioSyncSettingsSection({
    settings,
    onUpdateConfirmBeforeSync,
}: ClioSyncSettingsSectionProps) {
    // Format last synced time
    const formatLastSynced = (isoString: string) => {
        const date = new Date(isoString)
        return date.toLocaleString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        })
    }

    return (
        <SettingsSection
            title="Clio Integration"
            description="Configure how Lawgbook syncs with Clio"
        >
            <ToggleSwitch
                enabled={settings.confirmBeforeSync}
                onChange={(enabled) => onUpdateConfirmBeforeSync?.(enabled)}
                label="Confirm before syncing"
                description="Show confirmation dialog before pushing rate changes to Clio"
            />

            {/* Sync Status (display only) */}
            <div className="py-3 flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        Sync status
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        Clio data is kept in sync automatically
                    </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <RefreshCw size={12} className="text-emerald-500" />
                    <span>Last synced {formatLastSynced(settings.lastSyncedAt)}</span>
                </div>
            </div>
        </SettingsSection>
    )
}
