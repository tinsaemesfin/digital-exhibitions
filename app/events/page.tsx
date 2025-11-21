import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { DUMMY_EVENTS } from '@/lib/dummy-data'

export default async function EventsPage() {
  const liveEvents = DUMMY_EVENTS.filter((e) => e.status === 'LIVE')
  const upcomingEvents = DUMMY_EVENTS.filter((e) => e.status === 'OPEN_FOR_APPLICATIONS')
  const endedEvents = DUMMY_EVENTS.filter((e) => e.status === 'ENDED')

  return (
    <div className="min-h-screen bg-[#0E0E10]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">All Events</h1>
          <p className="mt-2 text-gray-400">Discover virtual exhibitions and live streams</p>
        </div>

        {/* Live Events */}
        {liveEvents.length > 0 && (
          <div className="mb-12">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-red-500"></div>
              <h2 className="text-2xl font-bold text-white">Live Now</h2>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white"></span>
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {liveEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}/lobby`}
                  className="group relative overflow-hidden rounded-lg bg-gray-900 transition-all hover:scale-[1.02]"
                >
                  <div className="relative aspect-video w-full">
                    {event.banner_url ? (
                      <img
                        src={event.banner_url}
                        alt={event.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-red-900 to-purple-900"></div>
                    )}
                    <div className="absolute left-2 top-2 flex items-center gap-2 rounded bg-red-600 px-2 py-1">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-white"></span>
                      <span className="text-xs font-semibold text-white">LIVE</span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 transition-all group-hover:bg-black/40"></div>
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-1 font-semibold text-white group-hover:text-purple-400">
                      {event.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-400">{event.description}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <span>{event.category}</span>
                      <span>•</span>
                      <span>{new Date(event.start_date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <div className="mb-12">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-blue-500"></div>
              <h2 className="text-2xl font-bold text-white">Upcoming</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {upcomingEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="group relative overflow-hidden rounded-lg bg-gray-900 transition-all hover:scale-[1.02]"
                >
                  <div className="relative aspect-video w-full">
                    {event.banner_url ? (
                      <img
                        src={event.banner_url}
                        alt={event.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-blue-900 to-purple-900"></div>
                    )}
                    <div className="absolute inset-0 bg-black/0 transition-all group-hover:bg-black/40"></div>
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-1 font-semibold text-white group-hover:text-blue-400">
                      {event.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-400">{event.description}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <span>{event.category}</span>
                      <span>•</span>
                      <span>Starts {new Date(event.start_date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Ended Events */}
        {endedEvents.length > 0 && (
          <div className="mb-12">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-gray-600"></div>
              <h2 className="text-2xl font-bold text-white">Past Events</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {endedEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="group relative overflow-hidden rounded-lg bg-gray-900 transition-all hover:scale-[1.02] opacity-75"
                >
                  <div className="relative aspect-video w-full">
                    {event.banner_url ? (
                      <img
                        src={event.banner_url}
                        alt={event.title}
                        className="h-full w-full object-cover grayscale"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-gray-800 to-gray-900"></div>
                    )}
                    <div className="absolute inset-0 bg-black/0 transition-all group-hover:bg-black/40"></div>
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-1 font-semibold text-gray-300 group-hover:text-white">
                      {event.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-500">{event.description}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-600">
                      <span>{event.category}</span>
                      <span>•</span>
                      <span>Ended {new Date(event.end_date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {liveEvents.length === 0 && upcomingEvents.length === 0 && endedEvents.length === 0 && (
          <div className="rounded-lg bg-gray-900 p-12 text-center">
            <p className="text-gray-400">No events available at the moment.</p>
          </div>
        )}
      </main>
    </div>
  )
}
