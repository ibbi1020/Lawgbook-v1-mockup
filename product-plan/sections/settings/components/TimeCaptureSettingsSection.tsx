import type { TimeCaptureSettings, RoundingRule, SelectOption } from '@/../product/sections/settings/types'
import { SettingsSection } from './SettingsSection'
import { ToggleSwitch } from './ToggleSwitch'
import { SelectDropdown } from './SelectDropdown'

interface TimeCaptureSettingsSectionProps {
    settings: TimeCaptureSettings
    roundingOptions: SelectOption<RoundingRule>[]
    durationOptions: SelectOption<number>[]
    onUpdateRoundingRule?: (rule: RoundingRule) => void
    onUpdateMinimumDuration?: (minutes: number) => void
    onUpdateAutoAssign?: (enabled: boolean) => void
}

export function TimeCaptureSettingsSection({
    settings,
    roundingOptions,
    durationOptions,
    onUpdateRoundingRule,
    onUpdateMinimumDuration,
    onUpdateAutoAssign,
}: TimeCaptureSettingsSectionProps) {
    return (
        <SettingsSection
            title="Time Capture"
            description="Configure how time entries are captured and processed"
        >
            <SelectDropdown
                value={settings.roundingRule}
                options={roundingOptions}
                onChange={(value) => onUpdateRoundingRule?.(value)}
                label="Rounding increment"
                description="Round time entries to the nearest increment"
            />

            <SelectDropdown
                value={settings.minimumDuration}
                options={durationOptions}
                onChange={(value) => onUpdateMinimumDuration?.(value)}
                label="Minimum duration"
                description="Ignore activities shorter than this"
            />

            <ToggleSwitch
                enabled={settings.autoAssignMatters}
                onChange={(enabled) => onUpdateAutoAssign?.(enabled)}
                label="Auto-assign matters"
                description="Use AI to suggest matter assignments for new entries"
            />
        </SettingsSection>
    )
}
