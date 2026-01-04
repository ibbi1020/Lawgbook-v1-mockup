import { useState } from 'react'
import data from '@/../product/sections/settings/data.json'
import type {
    UserProfile,
    TimeCaptureSettings,
    DisplaySettings,
    AvailableOptions,
    NotificationPreferences,
    RoundingRule,
    DefaultView,
    DateFormat,
    TimeFormat
} from '@/../product/sections/settings/types'
import { Settings } from './components/Settings'

export default function SettingsView() {
    // Local state for interactive preview
    const [userProfile, setUserProfile] = useState<UserProfile>(data.userProfile as UserProfile)
    const [timeCaptureSettings, setTimeCaptureSettings] = useState<TimeCaptureSettings>(
        data.timeCaptureSettings as TimeCaptureSettings
    )
    const [displaySettings, setDisplaySettings] = useState<DisplaySettings>(
        data.displaySettings as DisplaySettings
    )

    return (
        <Settings
            userProfile={userProfile}
            timeCaptureSettings={timeCaptureSettings}
            displaySettings={displaySettings}
            clioSyncSettings={data.clioSyncSettings as any}
            availableOptions={data.availableOptions as AvailableOptions}

            // Profile handlers
            onUpdateDisplayName={(name) => {
                setUserProfile(prev => ({ ...prev, displayName: name }))
                console.log('Update display name:', name)
            }}
            onUpdateAvatar={(file) => {
                console.log('Update avatar:', file.name)
            }}
            onChangePassword={() => {
                console.log('Change password clicked')
            }}
            onUpdateNotifications={(prefs) => {
                setUserProfile(prev => ({
                    ...prev,
                    notificationPreferences: { ...prev.notificationPreferences, ...prefs }
                }))
                console.log('Update notifications:', prefs)
            }}

            // Time capture handlers
            onUpdateRoundingRule={(rule) => {
                setTimeCaptureSettings(prev => ({ ...prev, roundingRule: rule }))
                console.log('Update rounding rule:', rule)
            }}
            onUpdateMinimumDuration={(minutes) => {
                setTimeCaptureSettings(prev => ({ ...prev, minimumDuration: minutes }))
                console.log('Update minimum duration:', minutes)
            }}
            onUpdateAutoAssign={(enabled) => {
                setTimeCaptureSettings(prev => ({ ...prev, autoAssignMatters: enabled }))
                console.log('Update auto-assign:', enabled)
            }}

            // Display handlers
            onUpdateShowPushed={(show) => {
                setDisplaySettings(prev => ({ ...prev, showPushedEntries: show }))
                console.log('Update show pushed:', show)
            }}
            onUpdateDefaultView={(view) => {
                setDisplaySettings(prev => ({ ...prev, defaultView: view }))
                console.log('Update default view:', view)
            }}
            onUpdateDateFormat={(format) => {
                setDisplaySettings(prev => ({ ...prev, dateFormat: format }))
                console.log('Update date format:', format)
            }}
            onUpdateTimeFormat={(format) => {
                setDisplaySettings(prev => ({ ...prev, timeFormat: format }))
                console.log('Update time format:', format)
            }}
        />
    )
}
