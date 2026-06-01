import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { AppSidebar } from '@/components/AppSidebar'
import { MobileNav } from '@/components/MobileNav'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: () => {
    const ok =
      sessionStorage.getItem('jatra_admin_session') === '1' ||
      sessionStorage.getItem('yatra_admin_session') === '1'
    if (!ok) {
      throw redirect({ to: '/login' })
    }
  },
  component: AuthenticatedLayout,
})

function AuthenticatedLayout() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <MobileNav />
        <main className="flex-1 overflow-auto bg-muted/30 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
