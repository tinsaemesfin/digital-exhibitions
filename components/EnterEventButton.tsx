'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function EnterEventButton({ eventId }: { eventId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleEnterEvent = async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push(`/login?redirect=/events/${eventId}/lobby`)
        return
      }

      // Record attendance
      await supabase.from('event_attendance').upsert({
        event_id: eventId,
        visitor_id: user.id,
        last_visited_at: new Date().toISOString(),
      })

      router.push(`/events/${eventId}/lobby`)
    } catch (error) {
      console.error('Error entering event:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleEnterEvent}
      disabled={loading}
      className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
    >
      {loading ? 'Entering...' : 'Enter Event'}
    </button>
  )
}

