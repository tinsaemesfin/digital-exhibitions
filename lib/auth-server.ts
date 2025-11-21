import { cookies } from 'next/headers'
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

// Server-side auth functions
export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies()
  const userId = cookieStore.get(AUTH_COOKIE_NAME)?.value
  
  if (!userId) return null
  
  const user = DUMMY_USERS.find((u) => u.id === userId)
  return user || null
}

export async function getUserProfile(userId: string) {
  return getProfileById(userId)
}

