'use client'

import { useEffect, useMemo, useState } from 'react'

interface VideoPlayerProps {
  url: string
  type: 'RECORDED' | 'LIVE'
  isLive?: boolean
  autoPlay?: boolean
}

export default function VideoPlayer({ url, type, isLive, autoPlay = false }: VideoPlayerProps) {
  const [embedUrl, setEmbedUrl] = useState('')

  useEffect(() => {
    // Convert YouTube URLs to embed format
    if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
      // Extract video ID from various YouTube URL formats
      let videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1]
      
      // Also handle YouTube embed URLs
      if (!videoId && url.includes('youtube.com/embed/')) {
        videoId = url.match(/youtube\.com\/embed\/([^&\n?#]+)/)?.[1]
      }
      
      if (videoId) {
        setEmbedUrl(`https://www.youtube.com/embed/${videoId}`)
      } else {
        setEmbedUrl(url)
      }
    } else if (url.includes('vimeo.com')) {
      const videoId = url.match(/vimeo\.com\/(\d+)/)?.[1]
      if (videoId) {
        setEmbedUrl(`https://player.vimeo.com/video/${videoId}`)
      } else {
        setEmbedUrl(url)
      }
    } else if (url.includes('youtube.com/embed/')) {
      // Already an embed URL
      setEmbedUrl(url)
    } else {
      setEmbedUrl(url)
    }
  }, [url])

  const resolvedUrl = useMemo(() => {
    if (!embedUrl) return ''
    if (!autoPlay) return embedUrl
    const params = 'autoplay=1&mute=1&playsinline=1&controls=1&rel=0'
    const separator = embedUrl.includes('?') ? '&' : '?'
    if (embedUrl.includes('autoplay=1')) return embedUrl
    return `${embedUrl}${separator}${params}`
  }, [autoPlay, embedUrl])

  if (!resolvedUrl) {
    return (
      <div className="flex h-96 items-center justify-center rounded-lg bg-gray-100">
        <p className="text-gray-500">Loading video...</p>
      </div>
    )
  }

  return (
    <div className="relative">
      {isLive && (
        <div className="absolute right-4 top-4 z-10 rounded-full bg-red-600 px-3 py-1 text-sm font-medium text-white">
          LIVE
        </div>
      )}
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-900">
        <iframe
          src={resolvedUrl}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}

