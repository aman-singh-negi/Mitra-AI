'use server'

import { getTasks } from './tasks'
import { getProjects } from './projects'
import { generateChatResponse, ChatMessage } from '@/lib/ai/gemini'

export async function generateDayPlan(): Promise<{ plan: string; error?: string }> {
  try {
    const [tasks, projects] = await Promise.all([getTasks(), getProjects()])

    const today = new Date().toISOString().split('T')[0]
    const todayTasks = tasks?.filter((t: any) => t.due_date?.startsWith(today)) || []
    const allTasks = tasks || []
    const activeProjects = projects || []

    const context = `
Here is the user's current context for today (${today}):

TASKS FOR TODAY (${todayTasks.length}):
${todayTasks.map((t: any) => `- ${t.title} (Priority: ${t.priority}, Status: ${t.status})`).join('\n') || 'None'}

ALL ACTIVE TASKS (${allTasks.length}):
${allTasks.slice(0, 10).map((t: any) => `- ${t.title} (Priority: ${t.priority}, Due: ${t.due_date || 'no date'})`).join('\n') || 'None'}

ACTIVE PROJECTS (${activeProjects.length}):
${activeProjects.map((p: any) => `- ${p.name || p.title}`).join('\n') || 'None'}

Create a practical, focused day plan. Be concise. Group into morning, afternoon, and evening blocks. Focus on high-priority tasks.
    `.trim()

    const messages: ChatMessage[] = [
      { role: 'user', content: context },
    ]

    const result = await generateChatResponse(messages)

    if (result.error) {
      return { plan: '', error: result.error }
    }

    return { plan: result.text }
  } catch (error) {
    return {
      plan: '',
      error: error instanceof Error ? error.message : 'Failed to generate day plan',
    }
  }
}
