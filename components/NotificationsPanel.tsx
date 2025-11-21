'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getNotificationsByUser, markNotificationAsRead, markAllNotificationsAsRead, getUnreadNotificationCount } from '@/lib/dummy-data'
import { getCurrentUser } from '@/lib/auth'

export default function NotificationsPanel() {
  const [notifications, setNotifications] = useState(getNotificationsByUser(getCurrentUser()?.id || ''))
  const [unreadCount, setUnreadCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const user = getCurrentUser()

  useEffect(() => {
    if (!user) return
    
    const updateNotifications = () => {
      const notifs = getNotificationsByUser(user.id)
      setNotifications(notifs)
      setUnreadCount(getUnreadNotificationCount(user.id))
    }

    updateNotifications()
    const interval = setInterval(updateNotifications, 5000)
    return () => clearInterval(interval)
  }, [user])

  const handleMarkAsRead = (id: string) => {
    markNotificationAsRead(id)
    setNotifications(getNotificationsByUser(user?.id || ''))
    setUnreadCount(getUnreadNotificationCount(user?.id || ''))
  }

  const handleMarkAllAsRead = () => {
    if (!user) return
    markAllNotificationsAsRead(user.id)
    setNotifications(getNotificationsByUser(user.id))
    setUnreadCount(0)
  }

  if (!user) return null

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative rounded-md p-2 text-gray-300 transition-colors hover:bg-gray-700 hover:text-white"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-12 z-20 w-80 rounded-lg border border-gray-800 bg-gray-900 shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-800 p-4">
              <h3 className="font-semibold text-white">Notifications</h3>
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  Mark all as read
                </button>
              )}
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-400">
                  No notifications
                </div>
              ) : (
                <div className="divide-y divide-gray-800">
                  {notifications.map((notif) => (
                    <Link
                      key={notif.id}
                      href={notif.link || '#'}
                      onClick={() => {
                        handleMarkAsRead(notif.id)
                        setIsOpen(false)
                      }}
                      className={`block p-4 transition-colors hover:bg-gray-800 ${
                        !notif.read ? 'bg-purple-900/20' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`h-2 w-2 rounded-full mt-2 ${
                            !notif.read ? 'bg-purple-500' : 'bg-transparent'
                          }`}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-white">
                            {notif.title}
                          </p>
                          <p className="mt-1 text-sm text-gray-400">
                            {notif.message}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {new Date(notif.created_at).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

