'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Send, Sparkles, Loader2, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Message {
  role: 'user' | 'model'
  content: string
}

const SUGGESTIONS = [
  'Help me plan my day',
  'How do I build better habits?',
  'Suggest a focus technique',
  'How can I stay consistent with my goals?',
]

export default function AIPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    const nextMessages: Message[] = [...messages, { role: 'user', content: trimmed }]
    setMessages(nextMessages)
    setInput('')
    setError(null)
    setLoading(true)

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data?.error || 'Something went wrong')
      }

      setMessages([...nextMessages, { role: 'model', content: data.reply }])
    } catch (err) {
      setError(
        err instanceof Error && err.message !== 'fetch failed'
          ? err.message
          : 'Could not reach the AI service. Check your connection and try again.'
      )
      setMessages(messages)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">AI Companion</h1>
        <p className="text-muted mt-1.5 text-[15px]">Your personal AI assistant</p>
      </div>

      <Card className="flex h-[calc(100vh-14rem)] flex-col overflow-hidden">
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.length === 0 && !loading ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0a84ff] to-[#5e5ce6] shadow-md">
                <Sparkles className="h-7 w-7 text-white" />
              </span>
              <h2 className="text-xl font-semibold text-gray-900">How can I help?</h2>
              <p className="mt-1 max-w-sm text-sm text-muted">
                Ask me anything about productivity, planning, habits, or goals.
              </p>
              <div className="mt-6 grid w-full max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="rounded-xl border border-black/[0.06] bg-black/[0.02] px-4 py-3 text-left text-sm text-gray-700 transition-all hover:bg-black/[0.05] hover:text-gray-900 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-gray-300 dark:hover:bg-white/[0.08]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    'flex gap-3',
                    m.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {m.role === 'model' && (
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0a84ff] to-[#5e5ce6]">
                      <Sparkles className="h-4 w-4 text-white" />
                    </span>
                  )}
                  <div
                    className={cn(
                      'max-w-[75%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed',
                      m.role === 'user'
                        ? 'bg-accent text-white rounded-br-md'
                        : 'bg-black/[0.04] text-gray-900 rounded-bl-md dark:bg-white/[0.08] dark:text-gray-100'
                    )}
                  >
                    {m.content}
                  </div>
                  {m.role === 'user' && (
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 dark:bg-white/10 dark:text-gray-300">
                      <User className="h-4 w-4" />
                    </span>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0a84ff] to-[#5e5ce6]">
                    <Sparkles className="h-4 w-4 text-white" />
                  </span>
                  <div className="rounded-2xl rounded-bl-md bg-black/[0.04] px-4 py-3 dark:bg-white/[0.08]">
                    <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </>
          )}
        </div>

        {error && (
          <div className="mx-6 mb-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </div>
        )}

        <div className="border-t border-black/[0.06] p-4 dark:border-white/[0.08]">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message MITRA..."
              disabled={loading}
              className="h-11 flex-1 rounded-xl border border-black/[0.08] bg-white px-4 text-[15px] transition-all placeholder:text-gray-400 focus-visible:outline-none focus-visible:border-accent/50 focus-visible:ring-4 focus-visible:ring-accent/15 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.06]"
            />
            <Button
              type="submit"
              size="icon"
              disabled={loading || !input.trim()}
              className="h-11 w-11 shrink-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}
