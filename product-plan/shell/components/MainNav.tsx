import React from 'react';
import { LayoutDashboard, Plug, Building2, Settings, MessageSquare } from 'lucide-react';
import { cn } from '../../src/lib/utils';

interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

interface MainNavProps {
  items: NavItem[];
  isCollapsed: boolean;
  onNavigate?: (href: string) => void;
  onFeedback?: () => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Dashboard: LayoutDashboard,
  Integrations: Plug,
  Organization: Building2,
  Settings: Settings,
};

export function MainNav({ items, isCollapsed, onNavigate, onFeedback }: MainNavProps) {
  const handleClick = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate?.(href);
  };

  return (
    <nav className="p-2">
      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = iconMap[item.label] || LayoutDashboard;
          return (
            <li key={item.href}>
              <button
                onClick={(e) => handleClick(item.href, e)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  'hover:bg-zinc-100 dark:hover:bg-zinc-800',
                  item.isActive
                    ? 'bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-400'
                    : 'text-zinc-700 dark:text-zinc-300',
                  isCollapsed && 'justify-center'
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            </li>
          );
        })}

        {/* Feedback Button */}
        <li className="pt-2 border-t border-zinc-200 dark:border-zinc-800 mt-2">
          <button
            onClick={onFeedback}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800',
              isCollapsed && 'justify-center'
            )}
            title={isCollapsed ? 'Feedback' : undefined}
          >
            <MessageSquare className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span>Feedback</span>}
          </button>
        </li>
      </ul>
    </nav>
  );
}

