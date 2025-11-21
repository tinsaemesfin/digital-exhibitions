'use client'

import { useEffect, useState } from 'react'
import { getAnalyticsByEvent, getBoothAnalytics, type Analytics } from '@/lib/dummy-data'

type BoothAnalyticsStats = ReturnType<typeof getBoothAnalytics>

interface AnalyticsDashboardProps {
  eventId: string
  boothId?: string
  role: 'COORDINATOR' | 'EXHIBITOR'
}

export default function AnalyticsDashboard({ eventId, boothId, role }: AnalyticsDashboardProps) {
  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [boothAnalytics, setBoothAnalytics] = useState<BoothAnalyticsStats | null>(null)

  useEffect(() => {
    if (role === 'COORDINATOR') {
      const eventAnalytics = getAnalyticsByEvent(eventId)
      setAnalytics(eventAnalytics || null)
    } else if (role === 'EXHIBITOR' && boothId) {
      const boothStats = getBoothAnalytics(boothId)
      setBoothAnalytics(boothStats)
    }
  }, [eventId, boothId, role])

  if (role === 'COORDINATOR' && analytics) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Event Analytics</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Total Visitors</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">{analytics.total_visitors}</div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Peak Concurrent</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">{analytics.peak_concurrent}</div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Total Messages</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">{analytics.total_messages}</div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Active Booths</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">
              {Object.keys(analytics.booth_visits).length}
            </div>
          </div>
        </div>

        {Object.keys(analytics.booth_visits).length > 0 && (
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Booth Visits</h3>
            <div className="space-y-2">
              {Object.entries(analytics.booth_visits).map(([boothId, visits]) => (
                <div key={boothId} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Booth {boothId}</span>
                  <span className="font-medium text-gray-900">{visits} visits</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (role === 'EXHIBITOR' && boothAnalytics) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Booth Analytics</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Unique Visitors</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">
              {boothAnalytics.unique_visitors}
            </div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Total Visits</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">
              {boothAnalytics.total_visits}
            </div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Chat Messages</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">
              {boothAnalytics.messages_count}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg bg-white p-8 text-center text-gray-500">
      Loading analytics...
    </div>
  )
}

