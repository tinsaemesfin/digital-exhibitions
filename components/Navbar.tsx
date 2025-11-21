'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getCurrentUser, logout } from '@/lib/auth'
import { useEffect, useState } from 'react'
import type { User } from '@/lib/auth'
import NotificationsPanel from './NotificationsPanel'

type UserProfileSummary = Pick<User, 'id' | 'full_name' | 'role' | 'avatar_url'>

export default function Navbar() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfileSummary | null>(null)

  useEffect(() => {
    const loadUser = () => {
      const currentUser = getCurrentUser()
      setUser(currentUser)
      if (currentUser) {
        setProfile({
          id: currentUser.id,
          full_name: currentUser.full_name,
          role: currentUser.role,
          avatar_url: currentUser.avatar_url,
        })
      } else {
        setProfile(null)
      }
    }

    loadUser()

    // Listen for storage changes (logout/login from other tabs)
    const handleStorageChange = () => {
      loadUser()
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleLogout = async () => {
    logout()
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
    setProfile(null)
    router.push('/')
    router.refresh()
  }

  return (
    <nav className="border-b border-gray-800 bg-[#18181B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-purple-600">
                <span className="text-lg font-bold text-white">VE</span>
              </div>
              <span className="text-xl font-bold text-white">Virtual Exhibitions</span>
            </Link>
            <div className="hidden sm:flex sm:space-x-6">
              <Link
                href="/events"
                className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
              >
                Browse
              </Link>
              {user && (
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
                >
                  Dashboard
                </Link>
              )}
              {profile?.role === 'COORDINATOR' && (
                <Link
                  href="/events/create"
                  className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
                >
                  Create Event
                </Link>
              )}
              {profile?.role === 'SUPER_ADMIN' && (
                <Link
                  href="/admin"
                  className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
                >
                  Admin
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <NotificationsPanel />
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">{profile?.full_name || user.email}</p>
                    <p className="text-xs text-gray-400">{profile?.role}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="rounded-md bg-gray-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-600"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="rounded-md bg-gray-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-600"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
