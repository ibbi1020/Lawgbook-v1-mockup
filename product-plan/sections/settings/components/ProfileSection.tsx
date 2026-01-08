import { useState, useRef } from 'react'
import type { UserProfile, NotificationPreferences } from '@/../product/sections/settings/types'
import { SettingsSection } from './SettingsSection'
import { ToggleSwitch } from './ToggleSwitch'
import { User, Mail, Lock, Camera } from 'lucide-react'

interface ProfileSectionProps {
    profile: UserProfile
    onUpdateDisplayName?: (name: string) => void
    onUpdateAvatar?: (file: File) => void
    onChangePassword?: () => void
    onUpdateNotifications?: (prefs: Partial<NotificationPreferences>) => void
}

export function ProfileSection({
    profile,
    onUpdateDisplayName,
    onUpdateAvatar,
    onChangePassword,
    onUpdateNotifications,
}: ProfileSectionProps) {
    const [isEditingName, setIsEditingName] = useState(false)
    const [nameValue, setNameValue] = useState(profile.displayName)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleSaveName = () => {
        if (nameValue.trim() && nameValue !== profile.displayName) {
            onUpdateDisplayName?.(nameValue.trim())
        }
        setIsEditingName(false)
    }

    const handleAvatarClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            onUpdateAvatar?.(file)
        }
    }

    return (
        <div className="space-y-6">
            {/* Profile Info Card */}
            <SettingsSection title="Profile" description="Your personal information">
                {/* Avatar & Name */}
                <div className="py-4 flex items-center gap-4">
                    <div className="relative group">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-xl font-semibold overflow-hidden">
                            {profile.avatarUrl ? (
                                <img src={profile.avatarUrl} alt={profile.displayName} className="w-full h-full object-cover" />
                            ) : (
                                profile.displayName.charAt(0).toUpperCase()
                            )}
                        </div>
                        <button
                            onClick={handleAvatarClick}
                            className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <Camera size={18} className="text-white" />
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </div>
                    <div className="flex-1">
                        {isEditingName ? (
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={nameValue}
                                    onChange={(e) => setNameValue(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                                    onBlur={handleSaveName}
                                    autoFocus
                                    className="flex-1 px-3 py-1.5 text-sm bg-white dark:bg-zinc-800 border border-teal-500 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-zinc-900 dark:text-zinc-100"
                                />
                            </div>
                        ) : (
                            <button
                                onClick={() => setIsEditingName(true)}
                                className="group text-left"
                            >
                                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                                    {profile.displayName}
                                </p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    Click to edit
                                </p>
                            </button>
                        )}
                    </div>
                </div>

                {/* Email (read-only) */}
                <div className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800">
                            <Mail size={14} className="text-zinc-500 dark:text-zinc-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Email</p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">{profile.email}</p>
                        </div>
                    </div>
                    <span className="text-xs text-zinc-400 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
                        {profile.role}
                    </span>
                </div>

                {/* Change Password */}
                <div className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800">
                            <Lock size={14} className="text-zinc-500 dark:text-zinc-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Password</p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">••••••••</p>
                        </div>
                    </div>
                    <button
                        onClick={onChangePassword}
                        className="text-xs font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
                    >
                        Change
                    </button>
                </div>
            </SettingsSection>

            {/* Notifications */}
            <SettingsSection title="Notifications" description="How you receive updates">
                <ToggleSwitch
                    enabled={profile.notificationPreferences.emailNotifications}
                    onChange={(enabled) => onUpdateNotifications?.({ emailNotifications: enabled })}
                    label="Email notifications"
                    description="Receive important updates via email"
                />
                <ToggleSwitch
                    enabled={profile.notificationPreferences.inAppNotifications}
                    onChange={(enabled) => onUpdateNotifications?.({ inAppNotifications: enabled })}
                    label="In-app notifications"
                    description="Show notifications within Lawgbook"
                />
                <ToggleSwitch
                    enabled={profile.notificationPreferences.weeklyDigest}
                    onChange={(enabled) => onUpdateNotifications?.({ weeklyDigest: enabled })}
                    label="Weekly digest"
                    description="Receive a weekly summary of your activity"
                />
            </SettingsSection>
        </div>
    )
}
