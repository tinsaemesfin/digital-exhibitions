'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getCurrentUser } from '@/lib/auth'
import { getFavoritesByUser, DUMMY_EVENTS, DUMMY_BOOTH_CONTENT, DUMMY_PRODUCTS } from '@/lib/dummy-data'
import FavoriteButton from '@/components/FavoriteButton'
import type { Favorite } from '@/lib/dummy-data'

export default function FavoritesPage() {
  const user = getCurrentUser()
  const [favorites, setFavorites] = useState<Favorite[]>([])

  useEffect(() => {
    if (user) {
      setFavorites(getFavoritesByUser(user.id))
    }
  }, [user])

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-white p-8 text-center">
            <p className="text-gray-600">Please log in to view favorites</p>
          </div>
        </main>
      </div>
    )
  }

  const eventFavorites = favorites.filter((f) => f.type === 'EVENT')
  const exhibitorFavorites = favorites.filter((f) => f.type === 'EXHIBITOR')
  const productFavorites = favorites.filter((f) => f.type === 'PRODUCT')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">My Favorites</h1>

        {favorites.length === 0 ? (
          <div className="rounded-lg bg-white p-12 text-center">
            <p className="text-gray-500">You haven&rsquo;t favorited anything yet.</p>
            <Link
              href="/events"
              className="mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Favorite Events */}
            {eventFavorites.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-semibold text-gray-900">Favorite Events</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {eventFavorites.map((fav) => {
                    const event = DUMMY_EVENTS.find((e) => e.id === fav.target_id)
                    if (!event) return null
                    return (
                      <Link
                        key={fav.id}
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
                        <div className="flex items-start justify-between">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                            {event.title}
                          </h3>
                          <FavoriteButton type="EVENT" targetId={event.id} />
                        </div>
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                          {event.description}
                        </p>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Favorite Exhibitors */}
            {exhibitorFavorites.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-semibold text-gray-900">Favorite Exhibitors</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {exhibitorFavorites.map((fav) => {
                    const booth = DUMMY_BOOTH_CONTENT.find((b) => b.id === fav.target_id)
                    if (!booth) return null
                    const event = DUMMY_EVENTS.find((e) => e.id === booth.event_id)
                    return (
                      <div
                        key={fav.id}
                        className="rounded-lg bg-white p-6 shadow-sm"
                      >
                        {booth.banner_url && (
                          <img
                            src={booth.banner_url}
                            alt={booth.title}
                            className="mb-4 h-48 w-full rounded-lg object-cover"
                          />
                        )}
                        <div className="flex items-start justify-between">
                          <h3 className="text-lg font-semibold text-gray-900">{booth.title}</h3>
                          <FavoriteButton type="EXHIBITOR" targetId={booth.id} />
                        </div>
                        {booth.tagline && (
                          <p className="mt-2 text-sm text-gray-600">{booth.tagline}</p>
                        )}
                        {event && (
                          <Link
                            href={`/events/${event.id}/booth/${booth.id}`}
                            className="mt-4 inline-block text-sm text-blue-600 hover:text-blue-800"
                          >
                            Visit Booth →
                          </Link>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Favorite Products */}
            {productFavorites.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-semibold text-gray-900">Favorite Products</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {productFavorites.map((fav) => {
                    const product = DUMMY_PRODUCTS.find((p) => p.id === fav.target_id)
                    if (!product) return null
                    const booth = DUMMY_BOOTH_CONTENT.find((b) => b.id === product.booth_content_id)
                    const event = booth ? DUMMY_EVENTS.find((e) => e.id === booth.event_id) : null
                    return (
                      <div key={fav.id} className="rounded-lg bg-white p-6 shadow-sm">
                        <div className="flex items-start justify-between">
                          <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                          <FavoriteButton type="PRODUCT" targetId={product.id} />
                        </div>
                        {product.short_description && (
                          <p className="mt-2 text-sm text-gray-600">{product.short_description}</p>
                        )}
                        {product.price && (
                          <p className="mt-2 text-sm font-medium text-gray-900">
                            {product.currency} {product.price}
                          </p>
                        )}
                        {event && booth && (
                          <Link
                            href={`/events/${event.id}/booth/${booth.id}`}
                            className="mt-4 inline-block text-sm text-blue-600 hover:text-blue-800"
                          >
                            View in Booth →
                          </Link>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

