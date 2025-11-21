'use client'

import ChatWindow from './ChatWindow'
import { getChatChannelByBooth, getPrivateChatChannel } from '@/lib/dummy-data'
import { getCurrentUser } from '@/lib/auth'
import { useState } from 'react'

interface BoothChatSectionProps {
  boothId: string
  eventId: string
  exhibitorId: string
}

export default function BoothChatSection({ boothId, eventId, exhibitorId }: BoothChatSectionProps) {
  const user = getCurrentUser()
  const [showPrivateChat, setShowPrivateChat] = useState(false)
  
  const groupChannel = getChatChannelByBooth(boothId)
  const privateChannel = user
    ? getPrivateChatChannel(eventId, user.id, exhibitorId)
    : undefined

  if (!user) {
    return (
      <div className="rounded-lg bg-gray-900 p-6">
        <h3 className="mb-4 font-semibold text-white">Chat</h3>
        <p className="text-sm text-gray-400">
          Please log in to participate in chat
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Group Chat */}
      {groupChannel && (
        <div className="rounded-lg bg-gray-900 p-4">
          <h3 className="mb-4 text-lg font-semibold text-white">Chat</h3>
          <ChatWindow channelId={groupChannel.id} boothId={boothId} eventId={eventId} />
        </div>
      )}

      {/* Private Chat */}
      {user.role === 'VISITOR' && (
        <div className="rounded-lg bg-gray-900 p-4">
          <h3 className="mb-4 text-lg font-semibold text-white">Private Chat</h3>
          {showPrivateChat && privateChannel ? (
            <ChatWindow channelId={privateChannel.id} eventId={eventId} />
          ) : (
            <button
              onClick={() => setShowPrivateChat(true)}
              className="w-full rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
            >
              Message Exhibitor Privately
            </button>
          )}
        </div>
      )}
    </div>
  )
}

