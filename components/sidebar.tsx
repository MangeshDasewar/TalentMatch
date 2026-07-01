'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

import {
  FileText,
  History,
  Plus,
  Briefcase,
  BarChart3,
  LayoutDashboard,
  LogOut,
  CalendarDays,
  Mail
} from 'lucide-react'

export function Sidebar() {

const handleLogout = () => {

  document.cookie =
    'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'

  localStorage.removeItem(
    'name'
  )

  window.location.href =
    '/login'
}

  const pathname =
    usePathname()

  const navItems = [

    {
      label: 'New Screening',
      href: '/screening/1',
      icon: Plus,
    },

    {
      label: 'Dashboard',
      href: '/admin',
      icon: LayoutDashboard,
    },

    {
      label: 'Jobs',
      href: '/admin/jobs',
      icon: Briefcase,
    },

    
    {
      label: 'History',
      href: '/history',
      icon: History,
    },

    
{
  label: 'Interviews',
  href: '/admin/interviews',
  icon: CalendarDays,
},

{
  label: 'Email History',
  href: '/admin/email-history',
  icon: Mail,
},

    {
      label: 'Analytics',
      href: '/admin/analytics',
      icon: BarChart3,
    },

    
  ]


  return (

    <aside className="w-64 border-r border-border bg-sidebar">

      <div className="flex flex-col h-full">

        {/* Logo */}

        <div className="p-6 border-b border-sidebar-border">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">

              <FileText className="w-6 h-6 text-primary-foreground" />

            </div>

            <div>

              <h1 className="text-lg font-bold text-sidebar-foreground">

                TalentMatch

              </h1>

              <p className="text-xs text-muted-foreground">

                AI Resume Screening

              </p>

            </div>

          </div>

        </div>

        {/* Navigation */}

        <nav className="flex-1 overflow-y-auto px-3 py-6">

          <div className="space-y-2">

            {navItems.map((item) => {

              const Icon =
                item.icon

              let isActive = false

              // Dashboard exact match only
              if (
                item.href === '/admin'
              ) {

                isActive =
                  pathname === '/admin'

              }

              // Jobs + child pages
              else if (
                item.href === '/admin/jobs'
              ) {

                isActive =
                  pathname.startsWith(
                    '/admin/jobs'
                  )

              }

              // Analytics
              else if (
                item.href === '/admin/analytics'
              ) {

                isActive =
                  pathname.startsWith(
                    '/admin/analytics'
                  )

              }

              // History
              else if (
                item.href === '/history'
              ) {

                isActive =
                  pathname.startsWith(
                    '/history'
                  )

              }

//interviews
              else if (
  item.href === '/admin/interviews'
) {

  isActive =
    pathname.startsWith(
      '/admin/interviews'
    )

}
// Email History
else if (
  item.href === '/admin/email-history'
) {

  isActive =
    pathname.startsWith(
      '/admin/email-history'
    )

}


              // Screening
              else if (
                item.href === '/screening/1'
              ) {

                isActive =
                  pathname.startsWith(
                    '/screening'
                  )

              }

              return (

                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium',

                    isActive
                      ? 'bg-sidebar-accent text-sidebar-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  )}
                >

                  <Icon className="w-5 h-5" />

                  {item.label}

                </Link>

              )

            })}

          </div>

        </nav>

       {/* Footer */}

<div className="p-6 border-t border-sidebar-border">

  <button
    onClick={handleLogout}
    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border hover:bg-sidebar-accent transition"
  >

    <LogOut className="w-5 h-5" />

    Logout

  </button>

</div>

      </div>

    </aside>
  )
}