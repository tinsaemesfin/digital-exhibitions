import { redirect } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getCurrentUser, getUserProfile } from '@/lib/auth-server'
import AnalyticsDashboard from '@/components/AnalyticsDashboard'
import {
  getEventsByCoordinator,
  getEventsByExhibitor,
  getEventsByVisitor,
  getPublicEvents,
} from '@/lib/dummy-data'

type DashboardEvent = ReturnType<typeof getEventsByCoordinator>[number]

export default async function DashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  const profile = await getUserProfile(user.id)

  // Get events based on role
  let events: DashboardEvent[] = []
  if (profile?.role === 'COORDINATOR') {
    events = getEventsByCoordinator(user.id)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 10)
  } else if (profile?.role === 'EXHIBITOR') {
    events = getEventsByExhibitor(user.id)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 10)
  } else {
    events = getEventsByVisitor(user.id)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 10)
  }

  // Get recent live/upcoming events for visitors
  const publicEvents: DashboardEvent[] | null =
    profile?.role === 'VISITOR'
      ? getPublicEvents()
          .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
          .slice(0, 5)
      : null

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome back, {profile?.full_name || user.email}
          </p>
          <p className="mt-1 text-sm text-gray-500">Role: {profile?.role || 'VISITOR'}</p>
        </div>

        {profile?.role === 'COORDINATOR' && (
          <div className="mb-8 space-x-4">
            <Link
              href="/events/create"
              className="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Create New Event
            </Link>
            <Link
              href="/dashboard/analytics"
              className="inline-block rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              View Analytics
            </Link>
          </div>
        )}

        {profile?.role === 'EXHIBITOR' && (
          <div className="mb-8 space-x-4">
            <Link
              href="/dashboard/profile"
              className="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Manage Company Profile
            </Link>
            <Link
              href="/dashboard/applications"
              className="inline-block rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              My Applications
            </Link>
            <Link
              href="/dashboard/analytics"
              className="inline-block rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              View Analytics
            </Link>
          </div>
        )}

        {profile?.role === 'VISITOR' && (
          <div className="mb-8">
            <Link
              href="/dashboard/favorites"
              className="inline-block rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              My Favorites
            </Link>
          </div>
        )}

        {/* Analytics Section - Phase 3 */}
        {(profile?.role === 'COORDINATOR' || profile?.role === 'EXHIBITOR') && events.length > 0 && (
          <div className="mb-8">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <AnalyticsDashboard
                eventId={events[0].id}
                boothId={profile?.role === 'EXHIBITOR' ? 'booth-1' : undefined}
                role={profile.role as 'COORDINATOR' | 'EXHIBITOR'}
              />
            </div>
          </div>
        )}

        <div className="space-y-8">
          {events.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                {profile?.role === 'COORDINATOR'
                  ? 'My Events'
                  : profile?.role === 'EXHIBITOR'
                  ? 'Events I Applied To'
                  : 'Events I Visited'}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className="group rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    {event.banner_url && (
                      <img
                        src={event.banner_url}
                        alt={event.title}
                        className="mb-4 h-48 w-full rounded-lg object-cover"
                      />
                    )}
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                      {event.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {new Date(event.start_date).toLocaleDateString()}
                      </span>
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-medium ${
                          event.status === 'LIVE'
                            ? 'bg-green-100 text-green-800'
                            : event.status === 'ENDED'
                            ? 'bg-gray-100 text-gray-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {event.status.replace('_', ' ')}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {publicEvents && publicEvents.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Recommended Events
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {publicEvents.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className="group rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    {event.banner_url && (
                      <img
                        src={event.banner_url}
                        alt={event.title}
                        className="mb-4 h-48 w-full rounded-lg object-cover"
                      />
                    )}
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                      {event.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {new Date(event.start_date).toLocaleDateString()}
                      </span>
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-medium ${
                          event.status === 'LIVE'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {event.status.replace('_', ' ')}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

