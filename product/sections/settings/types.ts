// =============================================================================
// Data Types
// =============================================================================

export interface NotificationPreferences {
    emailNotifications: boolean
    inAppNotifications: boolean
    weeklyDigest: boolean
}

export interface UserProfile {
    id: string
    displayName: string
    email: string
    avatarUrl: string | null
    role: string
    notificationPreferences: NotificationPreferences
}

export type RoundingRule = '6min' | '10min' | '15min'
export type DefaultView = 'timeline' | 'table'
export type DateFormat = 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY-MM-DD'
export type TimeFormat = '12h' | '24h'

export interface TimeCaptureSettings {
    /** Round time entries to the nearest increment */
    roundingRule: RoundingRule
    /** Minimum duration in minutes for an activity to be captured */
    minimumDuration: number
    /** Enable AI-assisted matter suggestions for new entries */
    autoAssignMatters: boolean
}

export interface DisplaySettings {
    /** Whether pushed entries are shown by default on Dashboard */
    showPushedEntries: boolean
    /** Default landing view on Dashboard */
    defaultView: DefaultView
    /** Preferred date format */
    dateFormat: DateFormat
    /** Preferred time format */
    timeFormat: TimeFormat
}

export interface ClioSyncSettings {
    /** Require confirmation before syncing rate changes to Clio */
    confirmBeforeSync: boolean
    /** Last sync timestamp (display only) */
    lastSyncedAt: string
}

export interface SelectOption<T> {
    value: T
    label: string
}

export interface AvailableOptions {
    roundingRules: SelectOption<RoundingRule>[]
    minimumDurations: SelectOption<number>[]
    defaultViews: SelectOption<DefaultView>[]
    dateFormats: SelectOption<DateFormat>[]
    timeFormats: SelectOption<TimeFormat>[]
}

// =============================================================================
// Component Props
// =============================================================================

export interface SettingsProps {
    /** Current user profile */
    userProfile: UserProfile
    /** Time capture configuration */
    timeCaptureSettings: TimeCaptureSettings
    /** Display preferences */
    displaySettings: DisplaySettings
    /** Clio sync configuration */
    clioSyncSettings: ClioSyncSettings
    /** Available options for dropdowns */
    availableOptions: AvailableOptions

    // Profile callbacks
    /** Called when user updates their display name */
    onUpdateDisplayName?: (name: string) => void
    /** Called when user uploads a new avatar */
    onUpdateAvatar?: (file: File) => void
    /** Called when user initiates password change */
    onChangePassword?: () => void
    /** Called when notification preferences change */
    onUpdateNotifications?: (prefs: Partial<NotificationPreferences>) => void

    // Time capture callbacks
    /** Called when rounding rule changes */
    onUpdateRoundingRule?: (rule: RoundingRule) => void
    /** Called when minimum duration changes */
    onUpdateMinimumDuration?: (minutes: number) => void
    /** Called when auto-assign toggle changes */
    onUpdateAutoAssign?: (enabled: boolean) => void

    // Display callbacks
    /** Called when show pushed entries toggle changes */
    onUpdateShowPushed?: (show: boolean) => void
    /** Called when default view changes */
    onUpdateDefaultView?: (view: DefaultView) => void
    /** Called when date format changes */
    onUpdateDateFormat?: (format: DateFormat) => void
    /** Called when time format changes */
    onUpdateTimeFormat?: (format: TimeFormat) => void

    // Clio sync callbacks
    /** Called when confirm before sync toggle changes */
    onUpdateConfirmBeforeSync?: (confirm: boolean) => void
}
