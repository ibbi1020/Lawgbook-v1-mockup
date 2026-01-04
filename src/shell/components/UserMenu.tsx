import { useState } from 'react'
import { LogOut, User, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UserMenuProps {
  user?: { name: string; avatarUrl?: string }
  isCollapsed: boolean
  onLogout?: () => void
}

export function UserMenu({ user, isCollapsed, onLogout }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="relative p-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors',
          'hover:bg-zinc-100 dark:hover:bg-zinc-800',
          isCollapsed && 'justify-center'
        )}
      >
        {user?.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 rounded-full"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white text-xs font-medium">
            {user?.name ? getInitials(user.name) : 'U'}
          </div>
        )}
        {!isCollapsed && (
          <>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {user?.name || 'User'}
              </p>
            </div>
            <ChevronUp
              className={cn(
                'w-4 h-4 text-zinc-500 dark:text-zinc-400 transition-transform',
                isOpen && 'rotate-180'
              )}
            />
          </>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div
            className={cn(
              'absolute bottom-full left-2 right-2 mb-2 bg-white dark:bg-zinc-800 rounded-md shadow-lg border border-zinc-200 dark:border-zinc-700 py-1 z-20',
              isCollapsed && 'left-12 right-auto w-48'
            )}
          >
            <button
              onClick={() => {
                setIsOpen(false)
                onLogout?.()
              }}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </button>
          </div>
        </>
      )}
    </div>
  )
}
