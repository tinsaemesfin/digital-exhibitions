'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { DUMMY_USERS } from '@/lib/dummy-data'
import { setCurrentUser } from '@/lib/auth'

function LoginPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || '/dashboard'
  const [loading, setLoading] = useState(false)

  const handleUserSelect = async (userId: string) => {
    setLoading(true)
    try {
      // Set user in localStorage
      setCurrentUser(userId)
      
      // Set cookie for server-side access
      await fetch('/api/auth/set-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      })
      
      router.push(redirect)
      router.refresh()
    } catch (err) {
      console.error('Failed to login', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Select a User to Login
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Choose one of the demo users to continue
          </p>
        </div>
        <div className="mt-8 space-y-4">
          {DUMMY_USERS.map((user) => (
            <button
              key={user.id}
              onClick={() => handleUserSelect(user.id)}
              disabled={loading}
              className="group relative flex w-full flex-col items-start rounded-lg border border-gray-300 bg-white p-4 text-left shadow-sm transition-all hover:border-blue-500 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            >
              <div className="flex w-full items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{user.full_name}</h3>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    user.role === 'SUPER_ADMIN'
                      ? 'bg-purple-100 text-purple-800'
                      : user.role === 'COORDINATOR'
                      ? 'bg-blue-100 text-blue-800'
                      : user.role === 'EXHIBITOR'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {user.role.replace('_', ' ')}
                </span>
              </div>
              <p className="mt-2 text-xs text-gray-500">{user.country}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          <p className="text-gray-500">Loading login...</p>
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  )
}

