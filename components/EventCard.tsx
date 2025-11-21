'use client'

import Link from 'next/link'
import FavoriteButton from './FavoriteButton'

interface EventCardProps {
  event: {
    id: string
    title: string
    description: string | null
    banner_url: string | null
    start_date: string
    end_date: string
    status: string
  }
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <Link
      href={`/events/${event.id}`}
      className="group relative rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      {event.banner_url && (
        <img
          src={event.banner_url}
          alt={event.title}
          className="mb-4 h-48 w-full rounded-lg object-cover"
        />
      )}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
          {event.title}
        </h3>
        <FavoriteButton type="EVENT" targetId={event.id} />
      </div>
      <p className="mt-2 text-sm text-gray-600 line-clamp-2">{event.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {new Date(event.start_date).toLocaleDateString()} -{' '}
          {new Date(event.end_date).toLocaleDateString()}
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
  )
}

