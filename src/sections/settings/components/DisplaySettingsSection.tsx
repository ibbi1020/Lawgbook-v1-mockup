import type {
    DisplaySettings,
    DefaultView,
    DateFormat,
    TimeFormat,
    SelectOption
} from '@/../product/sections/settings/types'
import { SettingsSection } from './SettingsSection'
import { ToggleSwitch } from './ToggleSwitch'
import { SelectDropdown } from './SelectDropdown'

interface DisplaySettingsSectionProps {
    settings: DisplaySettings
    viewOptions: SelectOption<DefaultView>[]
    dateFormatOptions: SelectOption<DateFormat>[]
    timeFormatOptions: SelectOption<TimeFormat>[]
    onUpdateShowPushed?: (show: boolean) => void
    onUpdateDefaultView?: (view: DefaultView) => void
    onUpdateDateFormat?: (format: DateFormat) => void
    onUpdateTimeFormat?: (format: TimeFormat) => void
}

export function DisplaySettingsSection({
    settings,
    viewOptions,
    dateFormatOptions,
    timeFormatOptions,
    onUpdateShowPushed,
    onUpdateDefaultView,
    onUpdateDateFormat,
    onUpdateTimeFormat,
}: DisplaySettingsSectionProps) {
    return (
        <SettingsSection
            title="Display Preferences"
            description="Customize how information is shown"
        >
            <ToggleSwitch
                enabled={settings.showPushedEntries}
                onChange={(enabled) => onUpdateShowPushed?.(enabled)}
                label="Show pushed entries"
                description="Display already-pushed entries on the Dashboard by default"
            />

            <SelectDropdown
                value={settings.defaultView}
                options={viewOptions}
                onChange={(value) => onUpdateDefaultView?.(value)}
                label="Default view"
                description="Landing view when opening the Dashboard"
            />

            <SelectDropdown
                value={settings.dateFormat}
                options={dateFormatOptions}
                onChange={(value) => onUpdateDateFormat?.(value)}
                label="Date format"
                description="How dates are displayed throughout the app"
            />

            <SelectDropdown
                value={settings.timeFormat}
                options={timeFormatOptions}
                onChange={(value) => onUpdateTimeFormat?.(value)}
                label="Time format"
                description="12-hour or 24-hour clock"
            />
        </SettingsSection>
    )
}
