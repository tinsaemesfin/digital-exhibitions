'use client'

import { useState } from 'react'
import { toggleFavorite, isFavorite, type Favorite } from '@/lib/dummy-data'
import { getCurrentUser } from '@/lib/auth'

interface FavoriteButtonProps {
  type: Favorite['type']
  targetId: string
  className?: string
}

export default function FavoriteButton({ type, targetId, className = '' }: FavoriteButtonProps) {
  const user = getCurrentUser()
  const [favorited, setFavorited] = useState(
    user ? isFavorite(user.id, type, targetId) : false
  )

  if (!user) return null

  const handleToggle = () => {
    const newState = toggleFavorite(user.id, type, targetId)
    setFavorited(newState)
  }

  return (
    <button
      onClick={handleToggle}
      className={`rounded-md p-2 transition-colors ${
        favorited
          ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
          : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300'
      } ${className}`}
      title={favorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg
        className={`h-5 w-5 ${favorited ? 'fill-current' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    </button>
  )
}

