'use server'

// @ts-nocheck
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createTask(data: {
  title: string
  description?: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  due_date?: string
  estimated_duration?: number
  project_id?: string
  goal_id?: string
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  // Convert date from DD-MM-YYYY to ISO format (YYYY-MM-DD)
  let formattedDueDate = data.due_date || null
  if (data.due_date && data.due_date.includes('-')) {
    const parts = data.due_date.split('-')
    if (parts.length === 3) {
      // Check if it's DD-MM-YYYY format
      const [day, month, year] = parts
      if (day.length === 2 && month.length === 2 && year.length === 4) {
        formattedDueDate = `${year}-${month}-${day}`
      }
    }
  }

  const { error } = await supabase.from('tasks').insert({
    user_id: user.id,
    title: data.title,
    description: data.description || null,
    priority: data.priority,
    due_date: formattedDueDate,
    estimated_duration: data.estimated_duration || null,
    project_id: data.project_id || null,
    goal_id: data.goal_id || null,
  })

  if (error) {
    console.error('Supabase insert error:', error)
    throw new Error(error.message)
  }

  revalidatePath('/tasks')
  revalidatePath('/dashboard')
}

export async function getTasks() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

export async function updateTask(id: string, data: {
  title?: string
  description?: string
  status?: 'TODO' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  due_date?: string
  estimated_duration?: number
  actual_duration?: number
  project_id?: string
  goal_id?: string
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const updateData: any = { ...data }
  if (data.status === 'COMPLETED' && !data.completed_at) {
    updateData.completed_at = new Date().toISOString()
  }

  // Convert date from DD-MM-YYYY to ISO format (YYYY-MM-DD)
  if (data.due_date && data.due_date.includes('-')) {
    const parts = data.due_date.split('-')
    if (parts.length === 3) {
      // Check if it's DD-MM-YYYY format
      const [day, month, year] = parts
      if (day.length === 2 && month.length === 2 && year.length === 4) {
        updateData.due_date = `${year}-${month}-${day}`
      }
    }
  }

  const { error } = await supabase
    .from('tasks')
    .update(updateData)
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/tasks')
  revalidatePath('/dashboard')
}

export async function deleteTask(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/tasks')
  revalidatePath('/dashboard')
}
