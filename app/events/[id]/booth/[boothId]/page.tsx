import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getCurrentUser } from '@/lib/auth-server'
import VideoPlayer from '@/components/VideoPlayer'
import BoothChatSection from '@/components/BoothChatSection'
import FavoriteButton from '@/components/FavoriteButton'
import {
  getBoothById,
  getProductsByBooth,
  getEventById,
  getResourcesByBooth,
  DUMMY_EXHIBITOR_PROFILES,
} from '@/lib/dummy-data'

export default async function BoothPage({
  params,
}: {
  params: Promise<{ id: string; boothId: string }> | { id: string; boothId: string }
}) {
  const resolvedParams = params instanceof Promise ? await params : params
  const eventId = resolvedParams.id
  const boothId = resolvedParams.boothId

  const user = await getCurrentUser()

  if (!user) {
    redirect(`/login?redirect=/events/${eventId}/booth/${boothId}`)
  }

  const booth = getBoothById(boothId)

  if (!booth) {
    notFound()
  }

  const event = getEventById(eventId)
  const products = getProductsByBooth(boothId)
  const resources = getResourcesByBooth(boothId)
  const exhibitorProfile = DUMMY_EXHIBITOR_PROFILES.find((p) => p.user_id === booth.exhibitor_id)

  const boothWithData = {
    ...booth,
    exhibitor_profiles: exhibitorProfile || {
      company_name: 'CloudTech Solutions',
      logo_url: null,
      website: 'https://example.com',
      industry: 'Technology',
      description: 'Leading cloud solutions provider',
      city: null,
      country: 'Global',
    },
    events: event
      ? {
          id: event.id,
          title: event.title,
          status: event.status,
        }
      : null,
  }

  const isLive = booth.video_type === 'LIVE' && booth.video_status?.toUpperCase() === 'LIVE'

  const boothVitals = [
    {
      label: 'Live Attendees',
      value: '28.4K',
      detail: '+2.4k vs last hour',
    },
    {
      label: 'Avg. Dwell Time',
      value: '14m 32s',
      detail: 'Across booth pods',
    },
    {
      label: 'Chat Pulse',
      value: '312 msgs',
      detail: 'In the last hour',
    },
  ]

  const quickFacts = [
    {
      label: 'Industry',
      value: boothWithData.exhibitor_profiles?.industry || 'Marketing Tech',
    },
    {
      label: 'HQ',
      value:
        boothWithData.exhibitor_profiles?.city && boothWithData.exhibitor_profiles?.country
          ? `${boothWithData.exhibitor_profiles.city}, ${boothWithData.exhibitor_profiles.country}`
          : boothWithData.exhibitor_profiles?.country || 'Global',
    },
    {
      label: 'Event',
      value: event?.title || 'Digital Marketing Summit',
    },
  ]

  return (
    <div className="relative min-h-screen bg-[#03040c] text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 top-0 h-64 w-64 rounded-full bg-[#8c52ff]/20 blur-[140px]" />
        <div className="absolute right-0 top-48 h-96 w-96 rounded-full bg-[#36f6ff]/15 blur-[180px]" />
      </div>
      <Navbar />
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex items-center gap-3 text-sm text-white/70">
          <Link href={`/events/${eventId}/lobby`} className="hover:text-white">
            ← Back to {event?.title || 'Event Lobby'}
          </Link>
          <span className="text-white/40">/</span>
          <span className="text-white/60">{boothWithData.title}</span>
        </div>

        <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_25px_80px_rgba(3,4,15,0.45)] backdrop-blur">
          <div className="flex flex-wrap items-start gap-6">
            {boothWithData.exhibitor_profiles?.logo_url && (
              <img
                src={boothWithData.exhibitor_profiles.logo_url}
                alt={boothWithData.exhibitor_profiles.company_name}
                className="h-16 w-16 rounded-2xl object-cover"
              />
            )}
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/70">
                {booth.booth_status === 'OPEN' && (
                  <span className="flex items-center gap-2 rounded-full bg-green-500/20 px-4 py-1 text-green-200">
                    <span className="h-2 w-2 rounded-full bg-green-300" />
                    Open Booth
                  </span>
                )}
                {isLive && (
                  <span className="flex items-center gap-2 rounded-full bg-red-600/80 px-4 py-1 text-red-50">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    Live Stream
                  </span>
                )}
                <span className="rounded-full border border-white/20 px-3 py-1">{booth.space_id}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-semibold md:text-4xl">{boothWithData.title}</h1>
                <FavoriteButton type="EXHIBITOR" targetId={boothWithData.id} />
              </div>
              {boothWithData.tagline && (
                <p className="text-lg text-white/80">{boothWithData.tagline}</p>
              )}
              <p className="text-sm uppercase tracking-[0.35em] text-white/60">
                {boothWithData.exhibitor_profiles?.company_name}
                {boothWithData.exhibitor_profiles?.industry && ` • ${boothWithData.exhibitor_profiles.industry}`}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {boothWithData.exhibitor_profiles?.website && (
                  <a
                    href={boothWithData.exhibitor_profiles.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold uppercase tracking-widest text-black"
                  >
                    Visit Website
                  </a>
                )}
                <Link
                  href={`/dashboard/profile`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-white/80"
                >
                  Meet the Crew
                </Link>
              </div>
            </div>
            <div className="grid w-full gap-4 border-t border-white/10 pt-4 sm:grid-cols-3 sm:border-0 sm:pt-0">
              {boothVitals.map((vital) => (
                <div key={vital.label} className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm">
                  <p className="uppercase tracking-[0.35em] text-white/50">{vital.label}</p>
                  <p className="mt-2 text-2xl font-semibold">{vital.value}</p>
                  <p className="text-xs text-white/60">{vital.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
          <div className="space-y-8">
            <div className="rounded-[32px] border border-white/10 bg-black/40 p-2 shadow-[0_25px_60px_rgba(0,0,0,0.55)]">
              {booth.video_url ? (
                <VideoPlayer
                  url={booth.video_url}
                  type={booth.video_type ?? 'RECORDED'}
                  isLive={isLive}
                  autoPlay
                />
              ) : (
                <div className="aspect-video flex items-center justify-center rounded-[28px] border border-dashed border-white/20 bg-black/30 text-white/50">
                  Live demo coming soon
                </div>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-white/10 bg-black/30 p-4 text-sm uppercase tracking-[0.3em] text-white/60"
                >
                  <p>{fact.label}</p>
                  <p className="mt-2 text-base font-semibold normal-case tracking-normal text-white">{fact.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold text-white">Experience Overview</h2>
              {boothWithData.description ? (
                <p className="mt-3 text-white/75 whitespace-pre-wrap">{boothWithData.description}</p>
              ) : (
                <p className="mt-3 text-sm text-white/60">The exhibitor is preparing a detailed overview.</p>
              )}
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-white/50">Live Window</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {booth.live_schedule_start && booth.live_schedule_end
                      ? `${new Date(booth.live_schedule_start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} – ${new Date(booth.live_schedule_end).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}`
                      : 'On-demand all day'}
                  </p>
                  <p className="text-xs text-white/60">
                    {isLive ? 'Streaming now from the control room' : 'Crew will go live when schedule kicks in.'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-white/50">Contact</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {boothWithData.exhibitor_profiles?.company_name}
                  </p>
                  <p className="text-xs text-white/60">Tap “Message Exhibitor” for private comms.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/40 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Products & Services</h2>
                <span className="text-xs uppercase tracking-[0.35em] text-white/50">
                  {products.length > 0 ? `${products.length} listed` : 'Coming soon'}
                </span>
              </div>
              {products.length > 0 ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="group flex flex-col rounded-2xl border border-white/10 bg-black/50 p-4 shadow-inner shadow-black/40 transition-all hover:border-purple-500/60"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                          {product.short_description && (
                            <p className="mt-1 text-sm text-white/70">{product.short_description}</p>
                          )}
                        </div>
                        <FavoriteButton type="PRODUCT" targetId={product.id} />
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/60">
                        {product.category && <span>{product.category}</span>}
                        {product.price && (
                          <span className="rounded-full border border-white/20 px-3 py-1 text-white">
                            {product.currency} {product.price}
                          </span>
                        )}
                      </div>
                      {product.external_link && (
                        <a
                          href={product.external_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 text-sm text-purple-300 transition-colors hover:text-purple-100"
                        >
                          Learn more →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-2xl border border-dashed border-white/15 p-6 text-center text-white/60">
                  The team is curating product cards for this booth. Check back soon!
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <BoothChatSection boothId={boothId} eventId={eventId} exhibitorId={booth.exhibitor_id} />

            <div className="rounded-[28px] border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-white/60">Signal Monitor</p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                  <span>Booth Status</span>
                  <span className="text-white">{booth.booth_status}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                  <span>Video Mode</span>
                  <span className="text-white">{booth.video_type || 'Recorded'}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                  <span>Event Status</span>
                  <span className="text-white">{event?.status || 'LIVE'}</span>
                </div>
              </div>
            </div>

            {resources.length > 0 && (
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">Downloads & Briefs</h3>
                  <span className="text-xs uppercase tracking-[0.35em] text-white/50">{resources.length} files</span>
                </div>
                <div className="mt-4 space-y-3">
                  {resources.map((resource) => (
                    <a
                      key={resource.id}
                      href={resource.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 transition-colors hover:border-purple-400/60"
                    >
                      <div>
                        <p className="font-semibold text-white">{resource.title}</p>
                        <p className="text-xs text-white/60">{resource.description}</p>
                      </div>
                      <div className="text-right text-xs text-white/50">
                        <p>{resource.file_type}</p>
                        <p>{resource.size}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
