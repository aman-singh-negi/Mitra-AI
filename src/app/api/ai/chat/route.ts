import { NextResponse } from 'next/server'
import { generateChatResponse, ChatMessage } from '@/lib/ai/gemini'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const messages = body?.messages

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      )
    }

    const sanitized: ChatMessage[] = messages
      .filter(
        (m: any) =>
          (m?.role === 'user' || m?.role === 'model') &&
          typeof m?.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-20)
      .map((m: any) => ({
        role: m.role,
        content: m.content.slice(0, 4000),
      }))

    if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
      return NextResponse.json(
        { error: 'Last message must be from the user' },
        { status: 400 }
      )
    }

    const result = await generateChatResponse(sanitized)

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 502 })
    }

    return NextResponse.json({ reply: result.text })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
