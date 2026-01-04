import type { SettingsProps } from '@/../product/sections/settings/types'
import { ProfileSection } from './ProfileSection'
import { TimeCaptureSettingsSection } from './TimeCaptureSettingsSection'
import { DisplaySettingsSection } from './DisplaySettingsSection'

export function Settings({
    userProfile,
    timeCaptureSettings,
    displaySettings,
    availableOptions,
    onUpdateDisplayName,
    onUpdateAvatar,
    onChangePassword,
    onUpdateNotifications,
    onUpdateRoundingRule,
    onUpdateMinimumDuration,
    onUpdateAutoAssign,
    onUpdateShowPushed,
    onUpdateDefaultView,
    onUpdateDateFormat,
    onUpdateTimeFormat,
}: SettingsProps) {
    return (
        <div className="min-h-full bg-zinc-50 dark:bg-zinc-950">
            {/* Header */}
            <div className="sticky top-0 z-20 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
                <div className="px-6 py-5">
                    <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                        Settings
                    </h1>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        Manage your account and application preferences
                    </p>
                </div>
            </div>

            {/* Settings Content - All sections stacked */}
            <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">
                {/* Profile & Account */}
                <ProfileSection
                    profile={userProfile}
                    onUpdateDisplayName={onUpdateDisplayName}
                    onUpdateAvatar={onUpdateAvatar}
                    onChangePassword={onChangePassword}
                    onUpdateNotifications={onUpdateNotifications}
                />

                {/* Time Capture */}
                <TimeCaptureSettingsSection
                    settings={timeCaptureSettings}
                    roundingOptions={availableOptions.roundingRules}
                    durationOptions={availableOptions.minimumDurations}
                    onUpdateRoundingRule={onUpdateRoundingRule}
                    onUpdateMinimumDuration={onUpdateMinimumDuration}
                    onUpdateAutoAssign={onUpdateAutoAssign}
                />

                {/* Display Preferences */}
                <DisplaySettingsSection
                    settings={displaySettings}
                    viewOptions={availableOptions.defaultViews}
                    dateFormatOptions={availableOptions.dateFormats}
                    timeFormatOptions={availableOptions.timeFormats}
                    onUpdateShowPushed={onUpdateShowPushed}
                    onUpdateDefaultView={onUpdateDefaultView}
                    onUpdateDateFormat={onUpdateDateFormat}
                    onUpdateTimeFormat={onUpdateTimeFormat}
                />
            </div>
        </div>
    )
}
