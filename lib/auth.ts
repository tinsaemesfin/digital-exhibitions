'use client'

import { DUMMY_USERS, getProfileById } from './dummy-data'

const AUTH_COOKIE_NAME = 'auth_user_id'

export type User = {
  id: string
  email: string
  role: 'VISITOR' | 'EXHIBITOR' | 'COORDINATOR' | 'SUPER_ADMIN'
  full_name: string
  country: string | null
  avatar_url: string | null
}

// Client-side auth functions
export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null
  
  const userId = localStorage.getItem(AUTH_COOKIE_NAME)
  if (!userId) return null
  
  const user = DUMMY_USERS.find((u) => u.id === userId)
  return user || null
}

export function setCurrentUser(userId: string) {
  if (typeof window === 'undefined') return
  
  const user = DUMMY_USERS.find((u) => u.id === userId)
  if (user) {
    localStorage.setItem(AUTH_COOKIE_NAME, userId)
    // Trigger storage event for other tabs
    window.dispatchEvent(new Event('storage'))
  }
}

export function logout() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(AUTH_COOKIE_NAME)
  window.dispatchEvent(new Event('storage'))
}

export function getUserProfile(userId: string) {
  return getProfileById(userId)
}

