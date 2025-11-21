'use client'

import { useState, useEffect, useRef } from 'react'
import { getChatMessagesByChannel, getChatChannelByBooth, type ChatMessage } from '@/lib/dummy-data'
import { getCurrentUser } from '@/lib/auth'

interface ChatWindowProps {
  channelId: string
  boothId?: string
  eventId: string
}

export default function ChatWindow({ channelId, boothId, eventId }: ChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const user = getCurrentUser()

  useEffect(() => {
    // Load initial messages
    const initialMessages = getChatMessagesByChannel(channelId)
    setMessages(initialMessages)

    // Simulate real-time updates (in production, this would use Supabase Realtime)
    const interval = setInterval(() => {
      const updatedMessages = getChatMessagesByChannel(channelId)
      if (updatedMessages.length !== messages.length) {
        setMessages(updatedMessages)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [channelId])

  useEffect(() => {
    const container = messagesContainerRef.current
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [messages])

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !user) return

    setLoading(true)
    
    // In production, this would send to Supabase Realtime
    // For demo, we'll simulate adding a message
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      channel_id: channelId,
      sender_id: user.id,
      sender_name: user.full_name,
      sender_role: user.role,
      content: newMessage.trim(),
      created_at: new Date().toISOString(),
    }

    // Add to messages (in production, this would come from Realtime)
    setMessages([...messages, newMsg])
    setNewMessage('')
    setLoading(false)
  }

  if (!user) {
    return (
      <div className="rounded-lg bg-white p-4 text-center text-gray-500">
        Please log in to participate in chat
      </div>
    )
  }

  return (
    <div className="flex h-[600px] flex-col rounded-lg border border-gray-800 bg-gray-900">
      {/* Messages */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((msg) => {
            const isOwn = msg.sender_id === user.id
            return (
              <div
                key={msg.id}
                className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    isOwn
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-800 text-gray-100'
                  }`}
                >
                  {!isOwn && (
                    <div className="text-xs font-semibold mb-1 text-purple-400">
                      {msg.sender_name} <span className="text-gray-500">({msg.sender_role})</span>
                    </div>
                  )}
                  <div className="text-sm">{msg.content}</div>
                  <div className={`text-xs mt-1 ${isOwn ? 'text-purple-200' : 'text-gray-500'}`}>
                    {new Date(msg.created_at).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="border-t border-gray-800 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !newMessage.trim()}
            className="rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  )
}

