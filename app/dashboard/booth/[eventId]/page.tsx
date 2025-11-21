'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { getCurrentUser } from '@/lib/auth'
import { getProductsByBooth, DUMMY_BOOTH_CONTENT, getApplicationsByExhibitor, type BoothResource } from '@/lib/dummy-data'
import Link from 'next/link'
import type { Database } from '@/lib/supabase/database.types'

type BoothContent = Database['public']['Tables']['booth_content']['Row']
type Product = Database['public']['Tables']['products']['Row']
type BoothStatus = Database['public']['Enums']['booth_status']
type VideoType = Database['public']['Enums']['video_type']

type BoothDraft = Pick<BoothContent, 'id' | 'event_id' | 'exhibitor_id'> & {
  space_id: string | null
} & Partial<Omit<BoothContent, 'id' | 'event_id' | 'exhibitor_id' | 'space_id'>>

type EditableBooth = BoothContent | BoothDraft

type BoothFormData = {
  title: string
  tagline: string
  description: string
  banner_url: string
  video_type: VideoType
  video_url: string
  live_schedule_start: string
  live_schedule_end: string
  video_status: string
  booth_status: BoothStatus
}

export default function BoothConfigurationPage({ params }: { params: { eventId: string } }) {
  const router = useRouter()
  const { eventId } = params
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [booth, setBooth] = useState<EditableBooth | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [resources, setResources] = useState<BoothResource[]>([])
  const [formData, setFormData] = useState<BoothFormData>({
    title: '',
    tagline: '',
    description: '',
    banner_url: '',
    video_type: 'RECORDED',
    video_url: '',
    live_schedule_start: '',
    live_schedule_end: '',
    video_status: '',
    booth_status: 'PREPARING',
  })

  useEffect(() => {
    if (!eventId) return

    const user = getCurrentUser()
    if (!user || user.role !== 'EXHIBITOR') {
      router.push('/login')
      return
    }

    // Check if user has approved application
    const applications = getApplicationsByExhibitor(user.id)
    const application = applications.find(
      (app) => app.event_id === eventId && app.status === 'APPROVED'
    )

    if (!application) {
      setError('You do not have an approved application for this event')
      return
    }

    // Load booth content
    const existingBooth = DUMMY_BOOTH_CONTENT.find(
      (b) => b.event_id === eventId && b.exhibitor_id === user.id
    )

    if (existingBooth) {
      setBooth(existingBooth)
      setFormData({
        title: existingBooth.title || '',
        tagline: existingBooth.tagline || '',
        description: existingBooth.description || '',
        banner_url: existingBooth.banner_url || '',
        video_type: existingBooth.video_type || 'RECORDED',
        video_url: existingBooth.video_url || '',
        live_schedule_start: existingBooth.live_schedule_start
          ? new Date(existingBooth.live_schedule_start).toISOString().slice(0, 16)
          : '',
        live_schedule_end: existingBooth.live_schedule_end
          ? new Date(existingBooth.live_schedule_end).toISOString().slice(0, 16)
          : '',
        video_status: existingBooth.video_status || '',
        booth_status: existingBooth.booth_status || 'PREPARING',
      })

      // Load products
      const productsData = getProductsByBooth(existingBooth.id)
      setProducts(productsData || [])

      // Resources not implemented in dummy data yet
      setResources([])
    } else {
      // For MVP, create a placeholder booth
      const newBooth: BoothDraft = {
        id: `booth-${Date.now()}`,
        event_id: eventId,
        exhibitor_id: user.id,
        space_id: application.space_id || null,
        title: '',
        booth_status: 'PREPARING',
      }
      setBooth(newBooth)
    }
  }, [eventId, router])

  const handleSaveBooth = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      // In production, this would save to database
      // For MVP with dummy data, we'll just show success
      alert('Booth configuration saved successfully! (Note: This is demo mode - changes will not persist)')
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to save booth configuration'
      setError(message)
    } finally {
      setSaving(false)
    }
  }

  const handleAddProduct = () => {
    if (!eventId) return
    router.push(`/dashboard/booth/${eventId}/products/new`)
  }

  if (error && !booth) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-white p-8 text-center">
            <p className="text-red-600">{error}</p>
            <Link
              href="/dashboard"
              className="mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Back to Dashboard
            </Link>
          </div>
        </main>
      </div>
    )
  }

  if (!booth) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-white p-8 text-center">
            <p className="text-gray-500">Loading...</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="rounded-lg bg-white p-8 shadow-sm">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Configure Booth</h1>

          {error && (
            <div className="mb-4 rounded-md bg-red-50 p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSaveBooth} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Booth Title *
              </label>
              <input
                type="text"
                id="title"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="tagline" className="block text-sm font-medium text-gray-700">
                Tagline
              </label>
              <input
                type="text"
                id="tagline"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                rows={6}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="banner_url" className="block text-sm font-medium text-gray-700">
                Banner Image URL
              </label>
              <input
                type="url"
                id="banner_url"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.banner_url}
                onChange={(e) => setFormData({ ...formData, banner_url: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="video_type" className="block text-sm font-medium text-gray-700">
                Video Type
              </label>
              <select
                id="video_type"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.video_type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    video_type: e.target.value as BoothFormData['video_type'],
                  })
                }
              >
                <option value="RECORDED">Recorded</option>
                <option value="LIVE">Live Stream</option>
              </select>
            </div>

            <div>
              <label htmlFor="video_url" className="block text-sm font-medium text-gray-700">
                Video URL (YouTube, Vimeo, etc.)
              </label>
              <input
                type="url"
                id="video_url"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.video_url}
                onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
              />
            </div>

            {formData.video_type === 'LIVE' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="live_schedule_start"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Live Start Time
                  </label>
                  <input
                    type="datetime-local"
                    id="live_schedule_start"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                    value={formData.live_schedule_start}
                    onChange={(e) =>
                      setFormData({ ...formData, live_schedule_start: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    htmlFor="live_schedule_end"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Live End Time
                  </label>
                  <input
                    type="datetime-local"
                    id="live_schedule_end"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                    value={formData.live_schedule_end}
                    onChange={(e) =>
                      setFormData({ ...formData, live_schedule_end: e.target.value })
                    }
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="booth_status" className="block text-sm font-medium text-gray-700">
                Booth Status
              </label>
              <select
                id="booth_status"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.booth_status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    booth_status: e.target.value as BoothFormData['booth_status'],
                  })
                }
              >
                <option value="PREPARING">Preparing</option>
                <option value="OPEN">Open for Visitors</option>
                <option value="AWAY">Away</option>
              </select>
            </div>

            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Configuration'}
              </button>
            </div>
          </form>

          {/* Products Section */}
          <div className="mt-8 border-t pt-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Products & Services</h2>
              <button
                onClick={handleAddProduct}
                className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
              >
                Add Product
              </button>
            </div>
            {products.length > 0 ? (
              <div className="space-y-2">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between rounded-lg border border-gray-200 p-3"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.short_description}</p>
                    </div>
                    <Link
                      href={`/dashboard/booth/${eventId}/products/${product.id}`}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No products added yet.</p>
            )}
          </div>

          {/* Resources Section */}
          <div className="mt-8 border-t pt-8">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Resources</h2>
            {resources.length > 0 ? (
              <div className="space-y-2">
                {resources.map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between rounded-lg border border-gray-200 p-3"
                  >
                    <p className="text-sm text-gray-900">{resource.title}</p>
                    <a
                      href={resource.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      View
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No resources added yet.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

