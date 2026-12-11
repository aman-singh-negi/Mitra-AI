import { GoogleGenerativeAI } from '@google/generative-ai'
import { env } from '@/lib/validation/env'

export interface AIResponse {
  text: string
  error?: string
}

function getGeminiModel(systemInstruction?: string) {
  if (!env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not set')
  }

  if (!env.GEMINI_MODEL) {
    throw new Error('GEMINI_MODEL is not set')
  }

  const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY)
  return genAI.getGenerativeModel({
    model: env.GEMINI_MODEL,
    ...(systemInstruction ? { systemInstruction } : {}),
  })
}

export async function generateText(prompt: string): Promise<AIResponse> {
  try {
    const model = getGeminiModel()
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return { text }
  } catch (error) {
    console.error('Gemini API error:', error)
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    }
  }
}

export interface ChatMessage {
  role: 'user' | 'model'
  content: string
}

const MITRA_SYSTEM_PROMPT = `You are MITRA, a warm and concise personal AI companion inside a productivity app. You help the user with tasks, goals, habits, notes, calendar, and general life management. Keep answers practical and brief. If the user asks about their personal data, explain that you can offer general guidance and they can check the relevant section of the app.`

export async function generateChatResponse(
  messages: ChatMessage[]
): Promise<AIResponse> {
  try {
    const model = getGeminiModel(MITRA_SYSTEM_PROMPT)
    const contents = messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.content }],
    }))

    const result = await model.generateContent({ contents })
    const response = await result.response
    const text = response.text()

    return { text }
  } catch (error) {
    console.error('Gemini chat error:', error)
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    }
  }
}

export async function generateStructuredResponse<T>(
  prompt: string,
  schema: any
): Promise<{ data: T | null; error?: string }> {
  try {
    const model = getGeminiModel()
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    // Parse the structured response
    const data = JSON.parse(text) as T

    return { data }
  } catch (error) {
    console.error('Gemini structured API error:', error)
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    }
  }
}
