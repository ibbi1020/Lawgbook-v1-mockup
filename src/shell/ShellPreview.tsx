import { AppShell } from './components/AppShell'

export default function ShellPreview() {
  const navigationItems = [
    { label: 'Dashboard', href: '/dashboard', isActive: true },
    { label: 'Integrations', href: '/integrations' },
    { label: 'Organization', href: '/organization' },
    { label: 'Settings', href: '/settings' },
  ]

  const user = {
    name: 'Alex Morgan',
    avatarUrl: undefined,
  }

  return (
    <AppShell
      navigationItems={navigationItems}
      user={user}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
      onFeedback={() => console.log('Open feedback modal')}
    >
      <div className="p-8">
        <h1 className="text-2xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
          Dashboard
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Section content will render here. This is a preview of the application shell with
          collapsible sidebar navigation, user menu at the bottom, and feedback button.
        </p>
      </div>
    </AppShell>
  )
}
