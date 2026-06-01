import { Link, useRouterState } from '@tanstack/react-router'
import { Compass, Menu, Music, ScanLine, Settings, Star, Users } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/volunteers', label: 'Volunteers', icon: Users },
  { to: '/adventure', label: 'Adventure', icon: Compass },
  { to: '/cultural', label: 'Cultural', icon: Music },
  { to: '/workshop', label: 'Workshop', icon: Star },
  { to: '/scanner', label: 'Scanner', icon: ScanLine },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <header className="sticky top-0 z-40 border-b bg-card md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-sm font-bold">Jatra 2026</p>
          <p className="text-xs text-muted-foreground">Admin Panel</p>
        </div>
        <Button
          variant="outline"
          size="icon"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      {open && (
        <nav className="flex gap-1 border-t px-2 py-2">
          {navItems.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-xs font-medium',
                pathname.startsWith(to)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground',
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
