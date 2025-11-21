'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { createClient } from '@/lib/supabase/client'

export default function ReviewApplicationPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [application, setApplication] = useState<any>(null)
  const [spaces, setSpaces] = useState<any[]>([])
  const [formData, setFormData] = useState({
    status: 'APPROVED',
    space_id: '',
    rejection_reason: '',
  })

  useEffect(() => {
    const loadData = async () => {
      const supabase = createClient()
      const { data: app } = await supabase
        .from('exhibitor_applications')
        .select(
          `
          *,
          events (
            id,
            title
          ),
          exhibitor_profiles (
            company_name,
            logo_url
          )
        `
        )
        .eq('id', params.id)
        .single()

      setApplication(app)

      if (app) {
        const { data: availableSpaces } = await supabase
          .from('event_spaces')
          .select('*')
          .eq('event_id', app.event_id)
          .in('status', ['AVAILABLE', 'RESERVED'])
          .order('position_index', { ascending: true })

        setSpaces(availableSpaces || [])
      }
    }

    loadData()
  }, [params.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()

      const updateData: any = {
        status: formData.status,
        updated_at: new Date().toISOString(),
      }

      if (formData.status === 'APPROVED') {
        if (!formData.space_id) {
          alert('Please select a space for approval')
          setLoading(false)
          return
        }
        updateData.space_id = formData.space_id
        // Update space status
        await supabase
          .from('event_spaces')
          .update({ status: 'OCCUPIED' })
          .eq('id', formData.space_id)
      } else if (formData.status === 'REJECTED') {
        updateData.rejection_reason = formData.rejection_reason
      }

      const { error } = await supabase
        .from('exhibitor_applications')
        .update(updateData)
        .eq('id', params.id)

      if (error) throw error

      router.push('/dashboard/applications')
    } catch (err: any) {
      alert(err.message || 'Failed to update application')
    } finally {
      setLoading(false)
    }
  }

  if (!application) {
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
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-8 shadow-sm">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Review Application</h1>

          <div className="mb-6 space-y-4">
            <div>
              <h2 className="font-semibold text-gray-900">Event</h2>
              <p className="text-gray-600">{application.events?.title}</p>
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Exhibitor</h2>
              <div className="mt-2 flex items-center gap-3">
                {application.exhibitor_profiles?.logo_url && (
                  <img
                    src={application.exhibitor_profiles.logo_url}
                    alt={application.exhibitor_profiles.company_name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                )}
                <p className="text-gray-600">
                  {application.exhibitor_profiles?.company_name}
                </p>
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Pitch</h2>
              <p className="text-gray-600">{application.pitch}</p>
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Requested Booth Type</h2>
              <p className="text-gray-600">{application.requested_booth_type}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                Decision *
              </label>
              <select
                id="status"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="APPROVED">Approve</option>
                <option value="REJECTED">Reject</option>
              </select>
            </div>

            {formData.status === 'APPROVED' && (
              <div>
                <label htmlFor="space_id" className="block text-sm font-medium text-gray-700">
                  Assign Space *
                </label>
                <select
                  id="space_id"
                  required={formData.status === 'APPROVED'}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  value={formData.space_id}
                  onChange={(e) => setFormData({ ...formData, space_id: e.target.value })}
                >
                  <option value="">Select a space</option>
                  {spaces.map((space) => (
                    <option key={space.id} value={space.id}>
                      {space.name} ({space.type}) - {space.status}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {formData.status === 'REJECTED' && (
              <div>
                <label htmlFor="rejection_reason" className="block text-sm font-medium text-gray-700">
                  Rejection Reason *
                </label>
                <textarea
                  id="rejection_reason"
                  rows={4}
                  required={formData.status === 'REJECTED'}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  value={formData.rejection_reason}
                  onChange={(e) =>
                    setFormData({ ...formData, rejection_reason: e.target.value })
                  }
                />
              </div>
            )}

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
                {loading ? 'Processing...' : 'Submit Decision'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

