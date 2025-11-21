'use client'

import { useMemo } from 'react'

type BoothVideoPreviewProps = {
  url: string
  badge?: string
  title: string
  subtitle?: string | null
  description?: string | null
  accent?: string
  variant?: 'standard' | 'compact'
}

export default function BoothVideoPreview({
  url,
  badge,
  title,
  subtitle,
  description,
  accent = '#8c52ff',
  variant = 'standard',
}: BoothVideoPreviewProps) {
  const { embedUrl, videoId } = useMemo(() => convertToEmbed(url), [url])
  const isCompact = variant === 'compact'

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-black/60 shadow-[0_20px_45px_rgba(3,4,17,0.6)] backdrop-blur ${
        isCompact ? 'h-[220px]' : 'h-[320px]'
      }`}
    >
      <div className="absolute inset-0">
        {embedUrl ? (
          <iframe
            src={`${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1&mute=1&controls=0&rel=0&loop=1&playlist=${videoId ?? ''}&modestbranding=1&playsinline=1`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ pointerEvents: 'none' }}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-purple-700 to-indigo-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {isCompact ? (
        <div className="relative z-10 flex flex-1 flex-col justify-end p-4">
          <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white/70">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
            {badge ?? 'Spotlight'}
          </span>
          <h3 className="text-xl font-semibold text-white drop-shadow-2xl">{title}</h3>
          <p className="text-xs uppercase tracking-[0.35em] text-white/70">{subtitle ?? 'Immersive Booth'}</p>
        </div>
      ) : (
        <>
          <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: accent }}>
              <span className="rounded-full bg-white/15 px-3 py-1 text-white/80">{badge ?? 'Spotlight'}</span>
              <span className="text-white/70">{subtitle ?? 'Immersive Booth'}</span>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white drop-shadow-xl">{title}</h3>
              {description && <p className="mt-2 max-w-md text-sm text-white/75">{description}</p>}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 bg-black/60 px-5 py-4 text-xs uppercase tracking-wide text-white/60">
            <span>Enter Experience</span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[10px]" style={{ color: accent }}>
              3D View
            </span>
          </div>
        </>
      )}
    </div>
  )
}

function convertToEmbed(url: string) {
  let embedUrl = ''
  let videoId: string | undefined

  if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
    videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1]
    if (videoId) {
      embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}`
    }
  } else if (url.includes('youtube.com/embed/')) {
    videoId = url.match(/youtube\.com\/embed\/([^&\n?#]+)/)?.[1]
    embedUrl = url
  } else if (url.includes('vimeo.com')) {
    videoId = url.match(/vimeo\.com\/(\d+)/)?.[1]
    embedUrl = videoId ? `https://player.vimeo.com/video/${videoId}` : url
  } else {
    embedUrl = url
  }

  return { embedUrl, videoId }
}

