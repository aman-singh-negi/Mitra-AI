'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Footprints, Flame, Ruler, Heart, Moon, Activity, Loader2, Settings } from 'lucide-react'

interface FitnessData {
  steps?: number
  calories?: number
  distance?: number
  activeMinutes?: number
  heartRate?: {
    average?: number
    resting?: number
  }
  sleep?: {
    duration?: number
    quality?: string
  }
}

export default function FitnessPage() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<FitnessData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    if (urlParams.get('connected') === 'true') {
      setConnected(true)
    }
    loadFitnessData()
  }, [])

  const loadFitnessData = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/fitness')
      const result = await res.json()

      if (result.error) {
        setError(result.error)
      } else {
        setData(result.data)
      }
    } catch (err) {
      setError('Failed to load fitness data')
    } finally {
      setLoading(false)
    }
  }

  const handleConnectGoogleFit = () => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
    if (!clientId) {
      setError('Google OAuth not configured. Add NEXT_PUBLIC_GOOGLE_CLIENT_ID to your environment.')
      return
    }
    const redirectUri = encodeURIComponent(`${window.location.origin}/auth/google/callback`)
    const scope = encodeURIComponent('https://www.googleapis.com/auth/fitness.activity.read')
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&access_type=offline&prompt=consent`
    window.location.href = authUrl
  }

  const stats = [
    {
      label: 'Steps',
      value: data?.steps?.toLocaleString() || '0',
      icon: Footprints,
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-500/10',
    },
    {
      label: 'Calories',
      value: data?.calories?.toLocaleString() || '0',
      icon: Flame,
      color: 'text-orange-500',
      bg: 'bg-orange-50 dark:bg-orange-500/10',
    },
    {
      label: 'Distance',
      value: data?.distance ? `${data.distance.toFixed(1)} km` : '0 km',
      icon: Ruler,
      color: 'text-green-500',
      bg: 'bg-green-50 dark:bg-green-500/10',
    },
    {
      label: 'Active Minutes',
      value: data?.activeMinutes?.toLocaleString() || '0',
      icon: Activity,
      color: 'text-purple-500',
      bg: 'bg-purple-50 dark:bg-purple-500/10',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Fitness</h1>
          <p className="text-muted mt-1.5 text-[15px]">Track your health and activity</p>
        </div>
        <button
          onClick={handleConnectGoogleFit}
          className="flex items-center gap-2 rounded-xl border border-black/[0.06] bg-white px-4 py-2 text-sm font-medium transition-colors hover:bg-black/[0.04] dark:border-white/[0.08] dark:bg-white/[0.06]"
        >
          <Settings className="h-4 w-4" />
          {connected ? 'Connected' : 'Connect Google Fit'}
        </button>
      </div>

      {loading ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Loader2 className="h-8 w-8 mx-auto text-gray-400 animate-spin" />
            <p className="text-gray-500 mt-2">Loading fitness data...</p>
          </CardContent>
        </Card>
      ) : error ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500 max-w-md mx-auto">{error}</p>
            <p className="text-sm text-gray-400 mt-2">
              To enable Google Fit integration, set up OAuth credentials in your environment.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.bg}`}>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </span>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold">{stat.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Heart Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Average</p>
                    <span className="text-sm font-medium">
                      {data?.heartRate?.average || '--'} bpm
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Resting</p>
                    <span className="text-sm font-medium">
                      {data?.heartRate?.resting || '--'} bpm
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sleep</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Duration</p>
                    <span className="text-sm font-medium">
                      {data?.sleep?.duration ? `${(data.sleep.duration / 60).toFixed(1)} hrs` : '--'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Quality</p>
                    <span className="text-sm font-medium">{data?.sleep?.quality || '--'}</span>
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
