import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getCurrentUser, getUserProfile } from '@/lib/auth-server'
import { redirect } from 'next/navigation'
import {
  getApplicationsByExhibitor,
  getApplicationsByEvent,
  getEventsByCoordinator,
  DUMMY_EVENTS,
  DUMMY_EXHIBITOR_APPLICATIONS,
  DUMMY_PROFILES,
  DUMMY_USERS,
} from '@/lib/dummy-data'

type ExhibitorApplicationRecord = (typeof DUMMY_EXHIBITOR_APPLICATIONS)[number]
type EventRecord = (typeof DUMMY_EVENTS)[number]
type UserRecord = (typeof DUMMY_USERS)[number]
type ExhibitorProfileSummary = {
  logo_url?: string | null
  company_name?: string | null
}

type ApplicationListItem = ExhibitorApplicationRecord & {
  events?: EventRecord | { id: string; title: string } | null
  exhibitor_profiles?: ExhibitorProfileSummary | null
  profiles?: { full_name: string; email: string } | null
}

export default async function ApplicationsPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  const profile = await getUserProfile(user.id)

  let applications: ApplicationListItem[] = []

  if (profile?.role === 'EXHIBITOR') {
    const apps = getApplicationsByExhibitor(user.id)
    applications = apps
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .map((app) => {
        const event = DUMMY_EVENTS.find((e) => e.id === app.event_id)
        return {
          ...app,
          events: event || null,
        }
      })
  } else if (profile?.role === 'COORDINATOR') {
    const coordinatorEvents = getEventsByCoordinator(user.id)
    if (coordinatorEvents.length > 0) {
      const apps = coordinatorEvents.flatMap((event) => getApplicationsByEvent(event.id))
      applications = apps
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .map((app) => {
          const event = DUMMY_EVENTS.find((e) => e.id === app.event_id)
          const exhibitorProfile = DUMMY_PROFILES.find((p) => p.id === app.exhibitor_id)
          const exhibitor = DUMMY_USERS.find((u) => u.id === app.exhibitor_id)
          return {
            ...app,
            events: event ? { id: event.id, title: event.title } : null,
            exhibitor_profiles: null,
            profiles: exhibitorProfile
              ? {
                  full_name: exhibitorProfile.full_name,
                  email: (exhibitor as UserRecord | undefined)?.email || '',
                }
              : null,
          }
        })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          {profile?.role === 'EXHIBITOR' ? 'My Applications' : 'Exhibitor Applications'}
        </h1>

        {applications.length > 0 ? (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app.id} className="rounded-lg bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      {app.exhibitor_profiles?.logo_url && (
                        <img
                          src={app.exhibitor_profiles.logo_url}
                          alt={app.exhibitor_profiles?.company_name ?? 'Exhibitor logo'}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                      )}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {app.events?.title || 'Event'}
                        </h3>
                        {profile?.role === 'COORDINATOR' && (
                          <p className="text-sm text-gray-600">
                            {app.exhibitor_profiles?.company_name || app.profiles?.full_name}
                          </p>
                        )}
                        {app.pitch && (
                          <p className="mt-2 text-sm text-gray-600">{app.pitch}</p>
                        )}
                        <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                          <span>Booth Type: {app.requested_booth_type}</span>
                          <span>
                            Applied: {new Date(app.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        app.status === 'APPROVED'
                          ? 'bg-green-100 text-green-800'
                          : app.status === 'REJECTED'
                          ? 'bg-red-100 text-red-800'
                          : app.status === 'WITHDRAWN'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>
                </div>
                {app.rejection_reason && (
                  <div className="mt-4 rounded-md bg-red-50 p-3">
                    <p className="text-sm text-red-800">
                      <strong>Rejection Reason:</strong> {app.rejection_reason}
                    </p>
                  </div>
                )}
                {profile?.role === 'COORDINATOR' && app.status === 'PENDING' && (
                  <div className="mt-4 flex gap-2">
                    <Link
                      href={`/dashboard/applications/${app.id}/review`}
                      className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
                    >
                      Review Application
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-white p-12 text-center">
            <p className="text-gray-500">No applications found.</p>
          </div>
        )}
      </main>
    </div>
  )
}

