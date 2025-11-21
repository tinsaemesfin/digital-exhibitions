import { redirect } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getCurrentUser, getUserProfile } from '@/lib/auth-server'
import { DUMMY_PROFILES, DUMMY_EVENTS } from '@/lib/dummy-data'

export default async function AdminPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  const profile = await getUserProfile(user.id)

  if (profile?.role !== 'SUPER_ADMIN') {
    redirect('/dashboard')
  }

  const users = DUMMY_PROFILES.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 50)

  const events = DUMMY_EVENTS.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 20)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">Super Admin Dashboard</h1>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Users Section */}
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Users</h2>
            <div className="space-y-2">
              {users.map((userProfile) => (
                <div
                  key={userProfile.id}
                  className="flex items-center justify-between rounded-lg border border-gray-200 p-3"
                >
                  <div>
                    <p className="font-medium text-gray-900">{userProfile.full_name}</p>
                    <p className="text-sm text-gray-500">{userProfile.role}</p>
                  </div>
                  <Link
                    href={`/admin/users/${userProfile.id}`}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Manage
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Events Section */}
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Recent Events</h2>
            <div className="space-y-2">
              {events.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="block rounded-lg border border-gray-200 p-3 hover:bg-gray-50"
                >
                  <p className="font-medium text-gray-900">{event.title}</p>
                  <p className="text-sm text-gray-500">{event.status}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

