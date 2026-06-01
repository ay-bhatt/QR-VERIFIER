import { Link, useRouterState } from '@tanstack/react-router'
import { Calendar, Compass, LogOut, Music, ScanLine, Settings, Star, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/volunteers', label: 'Volunteers', icon: Users },
  { to: '/adventure', label: 'Adventure', icon: Compass },
  { to: '/cultural', label: 'Cultural', icon: Music },
  { to: '/workshop', label: 'Workshop', icon: Star },
  { to: '/scanner', label: 'QR Scanner', icon: ScanLine },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const { logout } = useAuth()

  return (
    <aside className="hidden sticky top-0 h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">
      <div className="flex items-center gap-3 border-b border-sidebar-border px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-accent">
          <Calendar className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight">Jatra 2026</p>
          <p className="text-xs text-sidebar-foreground/70">Admin Panel</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {navItems.map(({ to, label, icon: Icon }) => {
          const active = pathname.startsWith(to)
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-white text-sidebar shadow-sm'
                  : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground',
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-sidebar-foreground/90 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  )
}
