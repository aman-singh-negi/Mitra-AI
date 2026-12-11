'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Target,
  Flame,
  Calendar,
  FileText,
  Settings,
  LogOut,
  Sparkles,
  Activity,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'AI Companion', href: '/ai', icon: Sparkles },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Projects', href: '/projects', icon: FolderKanban },
  { name: 'Goals', href: '/goals', icon: Target },
  { name: 'Habits', href: '/habits', icon: Flame },
  { name: 'Calendar', href: '/calendar', icon: Calendar },
  { name: 'Fitness', href: '/fitness', icon: Activity },
  { name: 'Notes', href: '/notes', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col border-r border-black/[0.06] bg-card/80 backdrop-blur-xl dark:border-white/[0.08]">
      <div className="flex h-16 items-center px-5">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#0a84ff] to-[#5e5ce6] shadow-sm">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-gray-900 dark:text-gray-100">
            MITRA
          </span>
        </Link>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium transition-all duration-150',
                isActive
                  ? 'bg-black/[0.06] text-gray-900 dark:bg-white/[0.1] dark:text-white'
                  : 'text-gray-500 hover:bg-black/[0.04] hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/[0.06] dark:hover:text-gray-100'
              )}
            >
              <item.icon
                className={cn(
                  'h-[18px] w-[18px] transition-colors',
                  isActive
                    ? 'text-accent'
                    : 'text-gray-400 dark:text-gray-500'
                )}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-black/[0.06] p-3 dark:border-white/[0.08]">
        <Link
          href="/auth/logout"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium text-gray-500 transition-all duration-150 hover:bg-black/[0.04] hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/[0.06] dark:hover:text-gray-100"
        >
          <LogOut className="h-[18px] w-[18px] text-gray-400 dark:text-gray-500" />
          Sign out
        </Link>
      </div>
    </div>
  )
}
