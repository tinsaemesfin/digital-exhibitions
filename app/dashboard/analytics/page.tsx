'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import AnalyticsDashboard from '@/components/AnalyticsDashboard'
import { getCurrentUser } from '@/lib/auth'
import { getEventsByCoordinator, getEventsByExhibitor, DUMMY_BOOTH_CONTENT } from '@/lib/dummy-data'

type DashboardEvent = ReturnType<typeof getEventsByCoordinator>[number]

export default function AnalyticsPage() {
  const router = useRouter()
  const user = getCurrentUser()
  const [selectedEventId, setSelectedEventId] = useState('')
  const [selectedBoothId, setSelectedBoothId] = useState('')
  const [events, setEvents] = useState<DashboardEvent[]>([])

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    if (user.role === 'COORDINATOR') {
      const coordinatorEvents = getEventsByCoordinator(user.id)
      setEvents(coordinatorEvents)
      if (coordinatorEvents.length > 0) {
        setSelectedEventId(coordinatorEvents[0].id)
      }
    } else if (user.role === 'EXHIBITOR') {
      const exhibitorEvents = getEventsByExhibitor(user.id)
      setEvents(exhibitorEvents)
      if (exhibitorEvents.length > 0) {
        setSelectedEventId(exhibitorEvents[0].id)
        const booth = DUMMY_BOOTH_CONTENT.find(
          (b) => b.event_id === exhibitorEvents[0].id && b.exhibitor_id === user.id
        )
        if (booth) {
          setSelectedBoothId(booth.id)
        }
      }
    } else {
      router.push('/dashboard')
    }
  }, [user, router])

  if (!user || (user.role !== 'COORDINATOR' && user.role !== 'EXHIBITOR')) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">Analytics Dashboard</h1>

        {events.length > 0 && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Event
            </label>
            <select
              value={selectedEventId}
              onChange={(e) => {
                setSelectedEventId(e.target.value)
                if (user.role === 'EXHIBITOR') {
                  const booth = DUMMY_BOOTH_CONTENT.find(
                    (b) => b.event_id === e.target.value && b.exhibitor_id === user.id
                  )
                  setSelectedBoothId(booth?.id || '')
                }
              }}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {selectedEventId && (
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <AnalyticsDashboard
              eventId={selectedEventId}
              boothId={selectedBoothId || undefined}
              role={user.role as 'COORDINATOR' | 'EXHIBITOR'}
            />
          </div>
        )}
      </main>
    </div>
  )
}

