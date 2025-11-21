'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { getCurrentUser } from '@/lib/auth'
import { DUMMY_EXHIBITOR_PROFILES } from '@/lib/dummy-data'
import type { Database } from '@/lib/supabase/database.types'

type ExhibitorProfile = (typeof DUMMY_EXHIBITOR_PROFILES)[number]
type BoothType = NonNullable<
  Database['public']['Tables']['exhibitor_applications']['Row']['requested_booth_type']
>

type ApplicationFormData = {
  pitch: string
  requested_booth_type: BoothType
}

export default function ApplyToEventPage({ params }: { params: { id: string } }) {
  const eventId = params.id
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [exhibitorProfile, setExhibitorProfile] = useState<ExhibitorProfile | null>(null)
  const [formData, setFormData] = useState<ApplicationFormData>({
    pitch: '',
    requested_booth_type: 'STANDARD',
  })

  useEffect(() => {
    const user = getCurrentUser()
    if (!user || user.role !== 'EXHIBITOR') {
      router.push('/login')
      return
    }

    const profile = DUMMY_EXHIBITOR_PROFILES.find((p) => p.user_id === user.id)
    setExhibitorProfile(profile || null)
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!eventId) {
      setError('Event ID not loaded')
      setLoading(false)
      return
    }

    try {
      const user = getCurrentUser()
      if (!user || user.role !== 'EXHIBITOR') {
        router.push('/login')
        return
      }

      if (!exhibitorProfile) {
        setError('Please create an exhibitor profile first')
        router.push('/dashboard/profile')
        return
      }

      // In production, this would save to database
      // For MVP with dummy data, we'll just show success
      alert('Application submitted successfully! (Note: This is demo mode with dummy data)')
      router.push('/dashboard/applications')
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to submit application'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  if (!exhibitorProfile) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-white p-8 text-center">
            <p className="text-gray-600">Please create an exhibitor profile first.</p>
            <button
              onClick={() => router.push('/dashboard/profile')}
              className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Create Profile
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-8 shadow-sm">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Apply as Exhibitor</h1>

          {error && (
            <div className="mb-4 rounded-md bg-red-50 p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="requested_booth_type" className="block text-sm font-medium text-gray-700">
                Requested Booth Type
              </label>
              <select
                id="requested_booth_type"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.requested_booth_type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    requested_booth_type: e.target.value as BoothType,
                  })
                }
              >
                <option value="STANDARD">Standard</option>
                <option value="PREMIUM">Premium</option>
                <option value="SPONSOR">Sponsor</option>
              </select>
            </div>

            <div>
              <label htmlFor="pitch" className="block text-sm font-medium text-gray-700">
                Pitch / What you will showcase *
              </label>
              <textarea
                id="pitch"
                rows={6}
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                placeholder="Tell us about what you plan to showcase at this event..."
                value={formData.pitch}
                onChange={(e) => setFormData({ ...formData, pitch: e.target.value })}
              />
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
                disabled={loading}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

