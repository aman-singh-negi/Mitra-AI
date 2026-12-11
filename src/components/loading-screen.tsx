'use client'

import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'

export function LoadingScreen() {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setVisible(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  if (!mounted || !visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="absolute inset-0 h-16 w-16 animate-ping rounded-2xl bg-gradient-to-br from-[#0a84ff] to-[#5e5ce6] opacity-20" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0a84ff] to-[#5e5ce6] shadow-lg">
            <Sparkles className="h-8 w-8 text-white" />
          </span>
        </div>
        <p className="text-sm text-muted animate-pulse">Loading MITRA...</p>
      </div>
    </div>
  )
}
