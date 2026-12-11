'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckSquare, FolderKanban, Target, Flame, FileText, Sparkles, Loader2 } from 'lucide-react'
import { getTasks } from '@/server/actions/tasks'
import { getProjects } from '@/server/actions/projects'
import { getGoals } from '@/server/actions/goals'
import { getHabits } from '@/server/actions/habits'
import { getNotes } from '@/server/actions/notes'
import { generateDayPlan } from '@/server/actions/day-plan'

export default function DashboardPage() {
  const [greeting, setGreeting] = useState('Welcome')
  const [loading, setLoading] = useState(true)
  const [planning, setPlanning] = useState(false)
  const [dayPlan, setDayPlan] = useState<string | null>(null)
  const [stats, setStats] = useState({
    tasks: 0,
    completedToday: 0,
    projects: 0,
    goals: 0,
    averageProgress: 0,
    habits: 0,
    streak: 0,
    notes: 0,
    completionRate: 0,
  })

  useEffect(() => {
    const today = new Date()
    const hour = today.getHours()
    if (hour < 12) setGreeting('Good morning')
    else if (hour < 18) setGreeting('Good afternoon')
    else setGreeting('Good evening')

    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      setLoading(true)
      const [tasks, projects, goals, habits, notes] = await Promise.all([
        getTasks(),
        getProjects(),
        getGoals(),
        getHabits(),
        getNotes(),
      ])

      const today = new Date().toISOString().split('T')[0]
      const completedToday = tasks?.filter((t: any) => t.status === 'COMPLETED' && t.completed_at?.startsWith(today)).length || 0
      const totalTasks = tasks?.length || 0
      const totalCompleted = tasks?.filter((t: any) => t.status === 'COMPLETED').length || 0
      const completionRate = totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0
      const averageProgress = goals?.length > 0
        ? Math.round(goals.reduce((sum: number, g: any) => sum + g.progress, 0) / goals.length)
        : 0

      setStats({
        tasks: totalTasks,
        completedToday,
        projects: projects?.length || 0,
        goals: goals?.length || 0,
        averageProgress,
        habits: habits?.length || 0,
        streak: 0,
        notes: notes?.length || 0,
        completionRate,
      })
    } catch (error) {
      console.error('Failed to load stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateDayPlan = async () => {
    setPlanning(true)
    setDayPlan(null)
    try {
      const result = await generateDayPlan()
      if (result.error) {
        alert(result.error)
      } else {
        setDayPlan(result.plan)
      }
    } catch (error) {
      alert('Failed to generate day plan. Please try again.')
    } finally {
      setPlanning(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">{greeting}</h1>
        <p className="text-muted mt-1.5 text-[15px]">Welcome to MITRA</p>
      </div>

      {loading ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Loader2 className="h-8 w-8 mx-auto text-gray-400 animate-spin" />
            <p className="text-gray-500 mt-2">Loading dashboard...</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today's Tasks</CardTitle>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-500/15">
                  <CheckSquare className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{stats.tasks}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.completedToday} completed today</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10">
                  <FolderKanban className="h-4 w-4 text-purple-500" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{stats.projects}</div>
                <p className="text-xs text-gray-500 mt-1">Total projects</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Goals Progress</CardTitle>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 dark:bg-green-500/15">
                  <Target className="h-4 w-4 text-green-600 dark:text-green-400" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{stats.averageProgress}%</div>
                <p className="text-xs text-gray-500 mt-1">Average completion</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Habits</CardTitle>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100">
                  <Flame className="h-4 w-4 text-orange-500" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{stats.habits}</div>
                <p className="text-xs text-gray-500 mt-1">Active habits</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Notes</CardTitle>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-100">
                  <FileText className="h-4 w-4 text-yellow-800" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{stats.notes}</div>
                <p className="text-xs text-gray-500 mt-1">Total notes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                  <Sparkles className="h-4 w-4 text-accent" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{stats.completionRate}%</div>
                <p className="text-xs text-gray-500 mt-1">Overall</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>AI Day Planning</CardTitle>
              <CardDescription>Let MITRA plan your day based on your tasks and projects</CardDescription>
            </CardHeader>
            <CardContent>
              {!dayPlan ? (
                <Button
                  onClick={handleGenerateDayPlan}
                  disabled={planning}
                  className="w-full"
                >
                  {planning ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Planning your day...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Plan My Day
                    </>
                  )}
                </Button>
              ) : (
                <div className="space-y-3">
                  <div className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {dayPlan}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDayPlan(null)}
                  >
                    Regenerate
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
                <CardDescription>Overview of your productivity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Total Goals</p>
                    <span className="text-sm font-medium">{stats.goals}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Active Habits</p>
                    <span className="text-sm font-medium">{stats.habits}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Total Notes</p>
                    <span className="text-sm font-medium">{stats.notes}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Getting Started</CardTitle>
                <CardDescription>Tips to make the most of MITRA</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <p className="text-sm">Create your first task</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <p className="text-sm">Set up a project</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <p className="text-sm">Define your goals</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full" />
                    <p className="text-sm">Track your habits</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
