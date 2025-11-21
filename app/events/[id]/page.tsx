import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getCurrentUser } from '@/lib/auth-server'
import EnterEventButton from '@/components/EnterEventButton'
import { getEventById, getApplicationsByEvent } from '@/lib/dummy-data'
import type { Database } from '@/lib/supabase/database.types'

type EventSpace = Database['public']['Tables']['event_spaces']['Row']

export default async function EventDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const event = getEventById(params.id)

  if (!event) {
    notFound()
  }

  const user = await getCurrentUser()
  const spaces: EventSpace[] = [] // Dummy data doesn't include spaces yet

  const applications = user
    ? getApplicationsByEvent(params.id).filter((app) => app.exhibitor_id === user.id)
    : null

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {event.banner_url && (
          <img
            src={event.banner_url}
            alt={event.title}
            className="mb-8 h-64 w-full rounded-lg object-cover"
          />
        )}
        <div className="rounded-lg bg-white p-8 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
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

          <div className="mb-6 space-y-2 text-gray-600">
            <p>
              <strong>Start:</strong>{' '}
              {new Date(event.start_date).toLocaleString()}
            </p>
            <p>
              <strong>End:</strong> {new Date(event.end_date).toLocaleString()}
            </p>
            {event.location_text && (
              <p>
                <strong>Location:</strong> {event.location_text}
              </p>
            )}
            {event.category && (
              <p>
                <strong>Category:</strong> {event.category}
              </p>
            )}
          </div>

          {event.description && (
            <div className="mb-6">
              <h2 className="mb-2 text-xl font-semibold text-gray-900">Description</h2>
              <p className="text-gray-600 whitespace-pre-wrap">{event.description}</p>
            </div>
          )}

          {spaces && spaces.length > 0 && (
            <div className="mb-6">
              <h2 className="mb-2 text-xl font-semibold text-gray-900">
                Exhibitors ({spaces.filter(s => s.status === 'OCCUPIED').length})
              </h2>
            </div>
          )}

          <div className="mt-8 flex gap-4">
            {event.status === 'LIVE' && <EnterEventButton eventId={event.id} />}
            {event.status === 'OPEN_FOR_APPLICATIONS' && user && (
              <Link
                href={`/events/${event.id}/apply`}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Apply as Exhibitor
              </Link>
            )}
            {applications && applications.length > 0 && (
              <Link
                href={`/dashboard/applications`}
                className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
              >
                View Application Status
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

