import Link from 'next/link'
import { Sparkles, ArrowRight, LayoutDashboard, CheckSquare, Target, Flame } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-gray-50 font-sans">
      <main className="flex flex-1 w-full flex-col items-center justify-center px-6 py-24">
        <div className="w-full max-w-3xl text-center space-y-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-[#0a84ff] via-[#5e5ce6] to-[#bf5af2] shadow-lg shadow-blue-500/25">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-6xl font-semibold tracking-tight text-gray-900">
            MITRA
          </h1>
          <p className="text-2xl text-gray-600 tracking-tight">
            Your personal AI companion
          </p>
          <p className="text-lg text-muted max-w-xl mx-auto leading-relaxed">
            An AI-powered productivity platform that understands how you work —
            tasks, projects, goals, habits, notes, and calendar, all in one place.
          </p>
          <div className="flex gap-3 justify-center pt-2">
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[15px] font-medium transition-all duration-200 bg-accent text-accent-foreground hover:bg-accent-hover px-7 h-12 shadow-sm active:scale-[0.97]"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/api/health"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[15px] font-medium transition-all duration-200 border border-black/10 bg-white/60 hover:bg-black/[0.04] px-7 h-12 dark:border-white/15 dark:bg-white/[0.06] dark:hover:bg-white/[0.1]"
            >
              Health Check
            </Link>
          </div>
        </div>

        <div className="mt-24 grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: CheckSquare, label: 'Tasks' },
            { icon: LayoutDashboard, label: 'Dashboard' },
            { icon: Target, label: 'Goals' },
            { icon: Flame, label: 'Habits' },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2.5 rounded-2xl border border-black/[0.05] bg-card px-4 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:border-white/[0.08]"
            >
              <Icon className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
