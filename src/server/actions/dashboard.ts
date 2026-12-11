'use server'

// @ts-nocheck
import { createClient } from '@/lib/supabase/server'

export async function getDashboardStats() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const userId = user.id

  // Ensure profile exists - create if missing
  const { data: profile } = await supabase
    .from('profiles')
    .select('id')
    .eq('id', userId)
    .single()

  if (!profile) {
    // Create profile if it doesn't exist
    await supabase
      .from('profiles')
      .insert({
        id: userId,
        email: user.email || '',
      })
  }

  // Get all stats in a single query using count() for efficiency
  const [tasksResult, projectsResult, goalsResult, habitsResult, notesResult] = await Promise.all([
    // Get tasks with status for stats
    supabase
      .from('tasks')
      .select('status, completed_at')
      .eq('user_id', userId),
    // Get project count
    supabase
      .from('projects')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId),
    // Get goals with progress
    supabase
      .from('goals')
      .select('progress')
      .eq('user_id', userId),
    // Get habit count
    supabase
      .from('habits')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId),
    // Get note count
    supabase
      .from('notes')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId),
  ])

  if (tasksResult.error) throw new Error(tasksResult.error.message)
  if (projectsResult.error) throw new Error(projectsResult.error.message)
  if (goalsResult.error) throw new Error(goalsResult.error.message)
  if (habitsResult.error) throw new Error(habitsResult.error.message)
  if (notesResult.error) throw new Error(notesResult.error.message)

  const tasks = tasksResult.data || []
  const today = new Date().toISOString().split('T')[0]
  const completedToday = tasks.filter((t: any) => t.status === 'COMPLETED' && t.completed_at?.startsWith(today)).length
  const totalTasks = tasks.length
  const totalCompleted = tasks.filter((t: any) => t.status === 'COMPLETED').length
  const completionRate = totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0

  const goals = goalsResult.data || []
  const averageProgress = goals.length > 0
    ? Math.round(goals.reduce((sum: number, g: any) => sum + (g.progress || 0), 0) / goals.length)
    : 0

  return {
    tasks: totalTasks,
    completedToday,
    projects: projectsResult.count || 0,
    goals: goals.length,
    averageProgress,
    habits: habitsResult.count || 0,
    streak: 0,
    notes: notesResult.count || 0,
    completionRate,
  }
}
