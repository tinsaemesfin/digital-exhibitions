import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import BoothGalaxy from '@/components/BoothGalaxy'
import BoothVideoPreview from '@/components/BoothVideoPreview'
import VideoPlayer from '@/components/VideoPlayer'
import { getCurrentUser } from '@/lib/auth-server'
import { getEventById, DUMMY_BOOTH_CONTENT, DUMMY_EXHIBITOR_PROFILES } from '@/lib/dummy-data'

export default async function EventLobbyPage({
  params,
}: {
  params: Promise<{ id: string }> | { id: string }
}) {
  // Handle both Promise and direct params (Next.js 15 compatibility)
  const resolvedParams = params instanceof Promise ? await params : params
  const eventId = resolvedParams.id

  const user = await getCurrentUser()

  if (!user) {
    redirect(`/login?redirect=/events/${eventId}/lobby`)
  }

  const event = getEventById(eventId)

  if (!event) {
    notFound()
  }

  // Get all booths for this event
  const booths = DUMMY_BOOTH_CONTENT.filter((b) => b.event_id === eventId).map((booth) => {
    const profile = DUMMY_EXHIBITOR_PROFILES.find((p) => p.user_id === booth.exhibitor_id)
    return {
      ...booth,
      exhibitor_profiles: profile || {
        company_name: 'Unknown Company',
        logo_url: null,
        industry: 'Technology',
      },
    }
  })

  const immersiveFeeds = [
    {
      id: 'command',
      label: 'Command Center Live',
      url: 'https://youtu.be/Wz7m3Zi_Tnk',
      type: 'LIVE' as const,
      status: 'Now Streaming',
      description: 'Behind-the-scenes interviews and real-time audience polls.',
    },
    {
      id: 'strategy',
      label: 'Strategy Lab Replay',
      url: 'https://youtu.be/ahqthQW-2wU',
      type: 'RECORDED' as const,
      status: 'On-Demand',
      description: 'Deep dives with marketing architects shaping 2025 funnel design.',
    },
    {
      id: 'creator',
      label: 'Creator Runway',
      url: 'https://youtu.be/AwtY8dk9NS0',
      type: 'RECORDED' as const,
      status: 'Featured Replay',
      description: 'Immersive booth tours hosted by our creator collective.',
    },
  ]

  const boothVideoPool = immersiveFeeds.map((feed) => feed.url)
  const boothShowcase = booths.map((booth, index) => ({
    ...booth,
    previewUrl: booth.video_url || boothVideoPool[index % boothVideoPool.length],
  }))

  const statTiles = [
    { label: 'Live Attendees', value: '28.4K', detail: '+2.4k vs last hour' },
    { label: 'Active Booths', value: booths.length.toString().padStart(2, '0'), detail: 'Curated pods online' },
    {
      label: 'Avg. Dwell Time',
      value: '14m 32s',
      detail: 'Across immersive pods',
    },
    { label: 'Engagement Heat', value: '92%', detail: 'Interactions vs visits' },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#03040c] text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-10 h-72 w-72 rounded-full bg-[#8c52ff]/30 blur-[160px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#36f6ff]/20 blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-[#ff4fd8]/20 blur-[160px]" />
      </div>

      <Navbar />

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        {boothShowcase.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">Exhibitor Signal Deck</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">Immersive Video Wall</h2>
                <p className="text-sm text-white/70">
                  Every pod streams the moment you arrive. Hover for titles, click to deep dive.
                </p>
              </div>
              <div className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70">
                {boothShowcase.length} Booth Streams
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {boothShowcase.map((booth, index) => (
                <Link
                  key={`video-wall-${booth.id}`}
                  href={`/events/${eventId}/booth/${booth.id}`}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  <BoothVideoPreview
                    variant="compact"
                    url={booth.previewUrl}
                    badge={booth.booth_status === 'OPEN' ? 'Open Stream' : 'Preview'}
                    title={booth.title}
                    subtitle={booth.exhibitor_profiles?.company_name}
                    description={booth.tagline}
                    accent={paletteColor(index)}
                  />
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 grid gap-8 lg:grid-cols-[1.6fr,1fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
              {event.status === 'LIVE' && (
                <span className="flex items-center gap-2 rounded-full bg-red-600/80 px-4 py-1 text-[11px] font-semibold tracking-[0.3em]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  Live Signal
                </span>
              )}
              <span className="rounded-full border border-white/15 px-3 py-1">{event.category || 'General'}</span>
              <span className="rounded-full border border-white/15 px-3 py-1">{event.location_text || 'Virtual'}</span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-5xl">{event.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/80">
              {event.description || 'Your gateway to the most electric minds in digital experiences.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-6 text-sm text-white/70">
              <div>
                <p className="text-white/40">Ends</p>
                <p>{new Date(event.end_date).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-white/40">Exhibitors</p>
                <p>{booths.length}</p>
              </div>
              <div>
                <p className="text-white/40">Applications</p>
                <p>Curated Only</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/events/${eventId}/page`}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-widest text-black"
              >
                Conference Briefing
              </Link>
              <Link
                href="#booth-orbit"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white/80"
              >
                Explore Arena
              </Link>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
            <p className="text-xs uppercase tracking-[0.25em] text-white/60">Signal Snapshot</p>
            <div className="mt-6 space-y-5">
              {statTiles.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[24px] border border-white/10 bg-black/40 p-4 shadow-inner shadow-black/40"
                >
                  <div className="text-xs uppercase tracking-[0.35em] text-white/40">{stat.label}</div>
                  <div className="mt-2 text-2xl font-semibold">{stat.value}</div>
                  <div className="text-xs text-white/70">{stat.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-[1.3fr,0.9fr]">
          <div className="rounded-[32px] border border-white/10 bg-black/40 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Immersive Broadcast</p>
                <h2 className="mt-2 text-2xl font-semibold">Main Stage Hologrid</h2>
              </div>
              <span className="rounded-full border border-red-500/60 px-4 py-1 text-xs font-semibold text-red-400">
                {immersiveFeeds[0].status}
              </span>
            </div>
            <div className="mt-4">
              <VideoPlayer url={immersiveFeeds[0].url} type={immersiveFeeds[0].type} isLive />
            </div>
            <p className="mt-3 text-sm text-white/70">{immersiveFeeds[0].description}</p>
          </div>
          <div className="space-y-6">
            {immersiveFeeds.slice(1).map((feed) => (
              <div key={feed.id} className="rounded-[28px] border border-white/10 bg-black/50 p-4 backdrop-blur">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/50">
                  <span>{feed.label}</span>
                  <span className="rounded-full border border-white/20 px-3 py-1 text-[10px]">{feed.status}</span>
                </div>
                <div className="mt-3">
                  <VideoPlayer url={feed.url} type={feed.type} />
                </div>
                <p className="mt-2 text-xs text-white/70">{feed.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="booth-orbit" className="mt-14 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/60">Orbital View</p>
              <h2 className="mt-2 text-3xl font-semibold">Holographic Booth Navigator</h2>
              <p className="text-white/70">
                Drift through the arena, tap a glowing pod, and drop directly inside an exhibitor space.
              </p>
            </div>
            <span className="rounded-full border border-white/15 px-5 py-2 text-xs uppercase tracking-[0.25em] text-white/70">
              Drag to rotate
            </span>
          </div>
          <BoothGalaxy eventId={eventId} booths={booths} />
        </section>

        <section className="mt-14 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/60">Immersive Pods</p>
              <h2 className="mt-2 text-3xl font-semibold">Experiential Booth Explorer</h2>
            </div>
            <div className="flex gap-3 text-xs uppercase tracking-[0.25em] text-white/40">
              <span>Swipe</span>
              <span>•</span>
              <span>Tap to Enter</span>
            </div>
          </div>

          {boothShowcase.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {boothShowcase.map((booth, index) => (
                <Link key={booth.id} href={`/events/${eventId}/booth/${booth.id}`} className="group">
                  <BoothVideoPreview
                    url={booth.previewUrl}
                    badge={booth.booth_status === 'OPEN' ? 'Open Pod' : 'Preview'}
                    title={booth.title}
                    subtitle={booth.exhibitor_profiles?.company_name}
                    description={booth.tagline}
                    accent={paletteColor(index)}
                  />
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-white/15 bg-black/30 p-16 text-center text-white/60">
              Booth galleries are still manifesting. Check back shortly!
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

function paletteColor(index: number) {
  const palette = ['#8c52ff', '#36f6ff', '#ff4fd8', '#ffb347', '#4dffb8']
  return palette[index % palette.length]
}
