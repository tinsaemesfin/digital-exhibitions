import { Database } from './supabase/database.types'

type Profile = Database['public']['Tables']['profiles']['Row']
type Event = Database['public']['Tables']['events']['Row']
type ExhibitorApplication = Database['public']['Tables']['exhibitor_applications']['Row']
type BoothContent = Database['public']['Tables']['booth_content']['Row']
type Product = Database['public']['Tables']['products']['Row']

export type BoothResource = {
  id: string
  booth_content_id: string
  title: string
  description: string
  file_url: string
  file_type: 'PDF' | 'VIDEO' | 'DECK' | 'LINK'
  size: string
}

// 4 Users - one for each role
export const DUMMY_USERS = [
  {
    id: 'user-visitor-1',
    email: 'visitor@example.com',
    role: 'VISITOR' as const,
    full_name: 'John Visitor',
    country: 'USA',
    avatar_url: null,
  },
  {
    id: 'user-exhibitor-1',
    email: 'exhibitor@example.com',
    role: 'EXHIBITOR' as const,
    full_name: 'Sarah Exhibitor',
    country: 'UK',
    avatar_url: null,
  },
  {
    id: 'user-exhibitor-2',
    email: 'studio@example.com',
    role: 'EXHIBITOR' as const,
    full_name: 'Nova Studio',
    country: 'USA',
    avatar_url: null,
  },
  {
    id: 'user-exhibitor-3',
    email: 'immersive@example.com',
    role: 'EXHIBITOR' as const,
    full_name: 'Immersive Labs',
    country: 'Germany',
    avatar_url: null,
  },
  {
    id: 'user-exhibitor-4',
    email: 'creative@example.com',
    role: 'EXHIBITOR' as const,
    full_name: 'Creative Pulse',
    country: 'Brazil',
    avatar_url: null,
  },
  {
    id: 'user-exhibitor-5',
    email: 'aurora@example.com',
    role: 'EXHIBITOR' as const,
    full_name: 'Aurora Vision',
    country: 'Japan',
    avatar_url: null,
  },
  {
    id: 'user-exhibitor-6',
    email: 'synapse@example.com',
    role: 'EXHIBITOR' as const,
    full_name: 'Synapse Media',
    country: 'UAE',
    avatar_url: null,
  },
  {
    id: 'user-coordinator-1',
    email: 'coordinator@example.com',
    role: 'COORDINATOR' as const,
    full_name: 'Mike Coordinator',
    country: 'Canada',
    avatar_url: null,
  },
  {
    id: 'user-admin-1',
    email: 'admin@example.com',
    role: 'SUPER_ADMIN' as const,
    full_name: 'Admin User',
    country: 'USA',
    avatar_url: null,
  },
]

export const DUMMY_PROFILES: Profile[] = DUMMY_USERS.map((user) => ({
  id: user.id,
  full_name: user.full_name,
  country: user.country,
  user_type: null,
  role: user.role,
  avatar_url: user.avatar_url,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}))

export const DUMMY_EXHIBITOR_PROFILES = [
  {
    id: 'exhibitor-profile-1',
    user_id: 'user-exhibitor-1',
    company_name: 'CloudTech Solutions',
    website: 'https://cloudtech.example.com',
    industry: 'Cloud Computing',
    country: 'UK',
    city: 'London',
    description: 'Leading provider of cloud infrastructure solutions',
    logo_url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200',
    banner_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'exhibitor-profile-2',
    user_id: 'user-exhibitor-2',
    company_name: 'Nova Studio XR',
    website: 'https://nova.example.com',
    industry: 'Immersive Design',
    country: 'USA',
    city: 'Los Angeles',
    description: 'Cinematic XR brand activations for global launches.',
    logo_url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200',
    banner_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'exhibitor-profile-3',
    user_id: 'user-exhibitor-3',
    company_name: 'Immersive Labs',
    website: 'https://immersive.example.com',
    industry: 'AI Experiences',
    country: 'Germany',
    city: 'Berlin',
    description: 'Interactive product labs powered by generative AI.',
    logo_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=200',
    banner_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'exhibitor-profile-4',
    user_id: 'user-exhibitor-4',
    company_name: 'Creative Pulse Agency',
    website: 'https://pulse.example.com',
    industry: 'Content Strategy',
    country: 'Brazil',
    city: 'São Paulo',
    description: 'Shoppable livestreams and creator partnerships.',
    logo_url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=200',
    banner_url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'exhibitor-profile-5',
    user_id: 'user-exhibitor-5',
    company_name: 'Aurora Vision Studio',
    website: 'https://aurora.example.com',
    industry: 'Creative Tech',
    country: 'Japan',
    city: 'Tokyo',
    description: 'Realtime holographic commerce experiences.',
    logo_url: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200',
    banner_url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'exhibitor-profile-6',
    user_id: 'user-exhibitor-6',
    company_name: 'Synapse Media Grid',
    website: 'https://synapse.example.com',
    industry: 'Live Production',
    country: 'UAE',
    city: 'Dubai',
    description: 'Hybrid live broadcast studios for product drops.',
    logo_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200',
    banner_url: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const DUMMY_EVENTS: Event[] = [
  {
    id: 'event-1',
    coordinator_id: 'user-coordinator-1',
    title: 'Tech Innovation Expo 2024',
    description: 'A showcase of cutting-edge technology innovations from around the world.',
    category: 'Technology',
    location_text: 'Virtual Event',
    start_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    application_start_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    application_end_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    banner_url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800',
    status: 'OPEN_FOR_APPLICATIONS',
    created_at: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'event-2',
    coordinator_id: 'user-coordinator-1',
    title: 'Digital Marketing Summit',
    description: 'Learn about the latest trends in digital marketing and social media.',
    category: 'Marketing',
    location_text: 'Virtual Event',
    start_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    application_start_date: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    application_end_date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    banner_url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
    status: 'LIVE',
    created_at: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'event-3',
    coordinator_id: 'user-coordinator-1',
    title: 'AI & Machine Learning Conference',
    description: 'Explore the future of artificial intelligence and machine learning.',
    category: 'Technology',
    location_text: 'Virtual Event',
    start_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 33 * 24 * 60 * 60 * 1000).toISOString(),
    application_start_date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    application_end_date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    banner_url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
    status: 'OPEN_FOR_APPLICATIONS',
    created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const DUMMY_EXHIBITOR_APPLICATIONS: ExhibitorApplication[] = [
  {
    id: 'app-1',
    event_id: 'event-1',
    exhibitor_id: 'user-exhibitor-1',
    exhibitor_profile_id: null,
    space_id: null,
    pitch: 'We offer innovative cloud solutions for businesses.',
    requested_booth_type: 'STANDARD',
    status: 'APPROVED',
    rejection_reason: null,
    created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'app-2',
    event_id: 'event-2',
    exhibitor_id: 'user-exhibitor-1',
    exhibitor_profile_id: null,
    space_id: null,
    pitch: 'Leading digital marketing agency with 10+ years of experience.',
    requested_booth_type: 'PREMIUM',
    status: 'PENDING',
    rejection_reason: null,
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const DUMMY_BOOTH_CONTENT: BoothContent[] = [
  {
    id: 'booth-1',
    event_id: 'event-2',
    exhibitor_id: 'user-exhibitor-1',
    space_id: 'space-1',
    title: 'CloudTech Nexus',
    tagline: 'Your Cloud, Your Way',
    description: 'We provide cutting-edge cloud infrastructure solutions for businesses of all sizes.',
    banner_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    video_type: 'RECORDED',
    video_url: 'https://youtu.be/Wz7m3Zi_Tnk',
    live_schedule_start: null,
    live_schedule_end: null,
    video_status: null,
    booth_status: 'OPEN',
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'booth-2',
    event_id: 'event-2',
    exhibitor_id: 'user-exhibitor-2',
    space_id: 'space-2',
    title: 'Nova Studio Command Pod',
    tagline: 'Realtime XR story engines.',
    description: 'Transport audiences into cinematic worlds built for commerce.',
    banner_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
    video_type: 'LIVE',
    video_url: 'https://youtu.be/ahqthQW-2wU',
    live_schedule_start: null,
    live_schedule_end: null,
    video_status: 'LIVE',
    booth_status: 'OPEN',
    created_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'booth-3',
    event_id: 'event-2',
    exhibitor_id: 'user-exhibitor-3',
    space_id: 'space-3',
    title: 'Immersive Labs Observatory',
    tagline: 'AI-generated buyer journeys.',
    description: 'Watch adaptive funnels change with live customer sentiment.',
    banner_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800',
    video_type: 'RECORDED',
    video_url: 'https://youtu.be/AwtY8dk9NS0',
    live_schedule_start: null,
    live_schedule_end: null,
    video_status: null,
    booth_status: 'OPEN',
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'booth-4',
    event_id: 'event-2',
    exhibitor_id: 'user-exhibitor-4',
    space_id: 'space-4',
    title: 'Creative Pulse Creator Runway',
    tagline: 'Shoppable creator takeovers.',
    description: 'Meet the creator squad powering next-gen conversion shows.',
    banner_url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800',
    video_type: 'RECORDED',
    video_url: 'https://www.youtube.com/watch?v=6Dh-RL__uN4',
    live_schedule_start: null,
    live_schedule_end: null,
    video_status: null,
    booth_status: 'OPEN',
    created_at: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'booth-5',
    event_id: 'event-2',
    exhibitor_id: 'user-exhibitor-5',
    space_id: 'space-5',
    title: 'Aurora Vision Holo Market',
    tagline: 'Holographic commerce pods.',
    description: 'Blend volumetric capture with live checkout flows.',
    banner_url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
    video_type: 'RECORDED',
    video_url: 'https://www.youtube.com/watch?v=oHg5SJYRHA0',
    live_schedule_start: null,
    live_schedule_end: null,
    video_status: null,
    booth_status: 'OPEN',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'booth-6',
    event_id: 'event-2',
    exhibitor_id: 'user-exhibitor-6',
    space_id: 'space-6',
    title: 'Synapse Media Grid',
    tagline: 'Hybrid broadcast control room.',
    description: 'Orchestrate simultaneous live drops across channels.',
    banner_url: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?w=800',
    video_type: 'LIVE',
    video_url: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
    live_schedule_start: null,
    live_schedule_end: null,
    video_status: 'LIVE',
    booth_status: 'OPEN',
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'product-1',
    booth_content_id: 'booth-1',
    name: 'Cloud Storage Pro',
    short_description: 'Enterprise-grade cloud storage solution',
    long_description: 'Scalable cloud storage with 99.9% uptime guarantee. Perfect for businesses.',
    category: 'Cloud Services',
    price: 99.99,
    currency: 'USD',
    external_link: 'https://example.com/product1',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'product-2',
    booth_content_id: 'booth-1',
    name: 'Cloud Backup Enterprise',
    short_description: 'Automated backup solution',
    long_description: 'Automated backup and recovery solution for enterprise environments.',
    category: 'Backup Solutions',
    price: 199.99,
    currency: 'USD',
    external_link: 'https://example.com/product2',
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const DUMMY_BOOTH_RESOURCES: BoothResource[] = [
  {
    id: 'resource-1',
    booth_content_id: 'booth-1',
    title: 'Cloud Infrastructure Playbook',
    description: 'Deep dive into zero-downtime multi-cloud strategies.',
    file_url: 'https://example.com/resources/cloudtech-playbook.pdf',
    file_type: 'PDF',
    size: '4.2 MB',
  },
  {
    id: 'resource-2',
    booth_content_id: 'booth-2',
    title: 'XR Commerce Moodboard',
    description: 'Shot list + volumetric capture checklist for activations.',
    file_url: 'https://example.com/resources/nova-moodboard.pdf',
    file_type: 'DECK',
    size: '22 MB',
  },
  {
    id: 'resource-3',
    booth_content_id: 'booth-3',
    title: 'AI Journey Template',
    description: 'Editable canvas for adaptive funnel experiments.',
    file_url: 'https://example.com/resources/immersive-journey.pdf',
    file_type: 'PDF',
    size: '3.8 MB',
  },
  {
    id: 'resource-4',
    booth_content_id: 'booth-4',
    title: 'Creator Runway Brief',
    description: 'Talent roster, pricing tiers, and KPI benchmarks.',
    file_url: 'https://example.com/resources/creator-brief.pdf',
    file_type: 'PDF',
    size: '5.1 MB',
  },
  {
    id: 'resource-5',
    booth_content_id: 'booth-5',
    title: 'Holographic Commerce Spec',
    description: 'Hardware + software requirements for holo retail pods.',
    file_url: 'https://example.com/resources/aurora-spec.pdf',
    file_type: 'PDF',
    size: '8.6 MB',
  },
  {
    id: 'resource-6',
    booth_content_id: 'booth-6',
    title: 'Broadcast Control Checklist',
    description: 'Live run-of-show template for synchronized drops.',
    file_url: 'https://example.com/resources/synapse-ros.pdf',
    file_type: 'PDF',
    size: '2.9 MB',
  },
]

export const DUMMY_EVENT_ATTENDANCE = [
  {
    id: 'attendance-1',
    event_id: 'event-2',
    visitor_id: 'user-visitor-1',
    last_visited_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

// Phase 2: Chat data
export type ChatMessage = {
  id: string
  channel_id: string
  sender_id: string
  sender_name: string
  sender_role: string
  content: string
  created_at: string
}

export type ChatChannel = {
  id: string
  event_id: string
  booth_id: string | null
  type: 'GROUP' | 'PRIVATE'
  participant_ids: string[]
  created_at: string
}

export const DUMMY_CHAT_CHANNELS: ChatChannel[] = [
  {
    id: 'channel-booth-1',
    event_id: 'event-2',
    booth_id: 'booth-1',
    type: 'GROUP',
    participant_ids: ['user-visitor-1', 'user-exhibitor-1'],
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'channel-private-1',
    event_id: 'event-2',
    booth_id: null,
    type: 'PRIVATE',
    participant_ids: ['user-visitor-1', 'user-exhibitor-1'],
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const DUMMY_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    channel_id: 'channel-booth-1',
    sender_id: 'user-exhibitor-1',
    sender_name: 'Sarah Exhibitor',
    sender_role: 'EXHIBITOR',
    content: 'Welcome to our booth! Feel free to ask any questions about our cloud solutions.',
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'msg-2',
    channel_id: 'channel-booth-1',
    sender_id: 'user-visitor-1',
    sender_name: 'John Visitor',
    sender_role: 'VISITOR',
    content: 'Hi! What kind of cloud solutions do you offer?',
    created_at: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'msg-3',
    channel_id: 'channel-booth-1',
    sender_id: 'user-exhibitor-1',
    sender_name: 'Sarah Exhibitor',
    sender_role: 'EXHIBITOR',
    content: 'We offer cloud storage, backup solutions, and infrastructure management. Check out our products section for more details!',
    created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'msg-4',
    channel_id: 'channel-private-1',
    sender_id: 'user-visitor-1',
    sender_name: 'John Visitor',
    sender_role: 'VISITOR',
    content: 'Hello, I would like to discuss pricing for enterprise solutions.',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'msg-5',
    channel_id: 'channel-private-1',
    sender_id: 'user-exhibitor-1',
    sender_name: 'Sarah Exhibitor',
    sender_role: 'EXHIBITOR',
    content: 'Hi! I would be happy to discuss our enterprise pricing. Let me send you our pricing sheet.',
    created_at: new Date(Date.now() - 0.9 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

// Phase 3: Favorites
export type Favorite = {
  id: string
  user_id: string
  type: 'EXHIBITOR' | 'PRODUCT' | 'EVENT'
  target_id: string
  created_at: string
}

export const DUMMY_FAVORITES: Favorite[] = [
  {
    id: 'fav-1',
    user_id: 'user-visitor-1',
    type: 'EXHIBITOR',
    target_id: 'booth-1',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'fav-2',
    user_id: 'user-visitor-1',
    type: 'PRODUCT',
    target_id: 'product-1',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'fav-3',
    user_id: 'user-visitor-1',
    type: 'EVENT',
    target_id: 'event-2',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

// Phase 4: Notifications
export type Notification = {
  id: string
  user_id: string
  type: 'APPLICATION_APPROVED' | 'APPLICATION_REJECTED' | 'EVENT_LIVE' | 'NEW_MESSAGE'
  title: string
  message: string
  link: string | null
  read: boolean
  created_at: string
}

export const DUMMY_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    user_id: 'user-exhibitor-1',
    type: 'APPLICATION_APPROVED',
    title: 'Application Approved',
    message: 'Your application for Tech Innovation Expo 2024 has been approved!',
    link: '/dashboard/booth/event-1',
    read: false,
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'notif-2',
    user_id: 'user-exhibitor-1',
    type: 'EVENT_LIVE',
    title: 'Event is Now Live',
    message: 'Digital Marketing Summit is now live. Visitors can now enter your booth!',
    link: '/events/event-2/lobby',
    read: false,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'notif-3',
    user_id: 'user-visitor-1',
    type: 'NEW_MESSAGE',
    title: 'New Message',
    message: 'You have a new message from Sarah Exhibitor',
    link: '/events/event-2/booth/booth-1',
    read: true,
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

// Analytics data
export type BoothVisit = {
  id: string
  booth_id: string
  visitor_id: string
  visited_at: string
}

export type Analytics = {
  event_id: string
  total_visitors: number
  peak_concurrent: number
  booth_visits: Record<string, number>
  total_messages: number
}

export const DUMMY_BOOTH_VISITS: BoothVisit[] = [
  {
    id: 'visit-1',
    booth_id: 'booth-1',
    visitor_id: 'user-visitor-1',
    visited_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const DUMMY_ANALYTICS: Analytics = {
  event_id: 'event-2',
  total_visitors: 150,
  peak_concurrent: 45,
  booth_visits: {
    'booth-1': 120,
  },
  total_messages: 25,
}

// Helper functions to query dummy data
export function getUserById(userId: string) {
  return DUMMY_USERS.find((u) => u.id === userId)
}

export function getProfileById(profileId: string): Profile | undefined {
  return DUMMY_PROFILES.find((p) => p.id === profileId)
}

export function getEventsByCoordinator(coordinatorId: string): Event[] {
  return DUMMY_EVENTS.filter((e) => e.coordinator_id === coordinatorId)
}

export function getEventsByExhibitor(exhibitorId: string): Event[] {
  const applications = DUMMY_EXHIBITOR_APPLICATIONS.filter(
    (app) => app.exhibitor_id === exhibitorId
  )
  return applications
    .map((app) => DUMMY_EVENTS.find((e) => e.id === app.event_id))
    .filter((e): e is Event => e !== undefined)
}

export function getEventsByVisitor(visitorId: string): Event[] {
  const attendance = DUMMY_EVENT_ATTENDANCE.filter((att) => att.visitor_id === visitorId)
  return attendance
    .map((att) => DUMMY_EVENTS.find((e) => e.id === att.event_id))
    .filter((e): e is Event => e !== undefined)
}

export function getEventById(eventId: string): Event | undefined {
  return DUMMY_EVENTS.find((e) => e.id === eventId)
}

export function getApplicationsByExhibitor(exhibitorId: string): ExhibitorApplication[] {
  return DUMMY_EXHIBITOR_APPLICATIONS.filter((app) => app.exhibitor_id === exhibitorId)
}

export function getApplicationsByEvent(eventId: string): ExhibitorApplication[] {
  return DUMMY_EXHIBITOR_APPLICATIONS.filter((app) => app.event_id === eventId)
}

export function getBoothById(boothId: string): BoothContent | undefined {
  return DUMMY_BOOTH_CONTENT.find((b) => b.id === boothId)
}

export function getProductsByBooth(boothId: string): Product[] {
  return DUMMY_PRODUCTS.filter((p) => p.booth_content_id === boothId)
}

export function getResourcesByBooth(boothId: string): BoothResource[] {
  return DUMMY_BOOTH_RESOURCES.filter((r) => r.booth_content_id === boothId)
}

export function getPublicEvents(): Event[] {
  return DUMMY_EVENTS.filter((e) =>
    ['OPEN_FOR_APPLICATIONS', 'LIVE'].includes(e.status)
  )
}

// Phase 2: Chat helpers
export function getChatChannelByBooth(boothId: string): ChatChannel | undefined {
  return DUMMY_CHAT_CHANNELS.find((c) => c.booth_id === boothId && c.type === 'GROUP')
}

export function getChatMessagesByChannel(channelId: string): ChatMessage[] {
  return DUMMY_CHAT_MESSAGES.filter((m) => m.channel_id === channelId)
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
}

export function getPrivateChatChannel(
  eventId: string,
  userId1: string,
  userId2: string
): ChatChannel | undefined {
  return DUMMY_CHAT_CHANNELS.find(
    (c) =>
      c.event_id === eventId &&
      c.type === 'PRIVATE' &&
      c.participant_ids.includes(userId1) &&
      c.participant_ids.includes(userId2)
  )
}

export function getChatChannelsByUser(userId: string): ChatChannel[] {
  return DUMMY_CHAT_CHANNELS.filter((c) => c.participant_ids.includes(userId))
}

// Phase 3: Favorites helpers
export function getFavoritesByUser(userId: string): Favorite[] {
  return DUMMY_FAVORITES.filter((f) => f.user_id === userId)
}

export function isFavorite(userId: string, type: Favorite['type'], targetId: string): boolean {
  return DUMMY_FAVORITES.some(
    (f) => f.user_id === userId && f.type === type && f.target_id === targetId
  )
}

export function toggleFavorite(
  userId: string,
  type: Favorite['type'],
  targetId: string
): boolean {
  const existing = DUMMY_FAVORITES.findIndex(
    (f) => f.user_id === userId && f.type === type && f.target_id === targetId
  )
  if (existing >= 0) {
    DUMMY_FAVORITES.splice(existing, 1)
    return false // Removed
  } else {
    DUMMY_FAVORITES.push({
      id: `fav-${Date.now()}`,
      user_id: userId,
      type,
      target_id: targetId,
      created_at: new Date().toISOString(),
    })
    return true // Added
  }
}

// Phase 4: Notifications helpers
export function getNotificationsByUser(userId: string): Notification[] {
  return DUMMY_NOTIFICATIONS.filter((n) => n.user_id === userId)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
}

export function getUnreadNotificationCount(userId: string): number {
  return DUMMY_NOTIFICATIONS.filter((n) => n.user_id === userId && !n.read).length
}

export function markNotificationAsRead(notificationId: string): void {
  const notif = DUMMY_NOTIFICATIONS.find((n) => n.id === notificationId)
  if (notif) {
    notif.read = true
  }
}

export function markAllNotificationsAsRead(userId: string): void {
  DUMMY_NOTIFICATIONS.filter((n) => n.user_id === userId && !n.read).forEach((n) => {
    n.read = true
  })
}

// Analytics helpers
export function getAnalyticsByEvent(eventId: string): Analytics | undefined {
  if (eventId === 'event-2') {
    return DUMMY_ANALYTICS
  }
  return {
    event_id: eventId,
    total_visitors: Math.floor(Math.random() * 200),
    peak_concurrent: Math.floor(Math.random() * 50),
    booth_visits: {},
    total_messages: Math.floor(Math.random() * 100),
  }
}

export function getBoothAnalytics(boothId: string): {
  unique_visitors: number
  total_visits: number
  messages_count: number
} {
  const visits = DUMMY_BOOTH_VISITS.filter((v) => v.booth_id === boothId)
  const uniqueVisitors = new Set(visits.map((v) => v.visitor_id)).size
  const channel = getChatChannelByBooth(boothId)
  const messages = channel ? getChatMessagesByChannel(channel.id) : []

  return {
    unique_visitors: uniqueVisitors,
    total_visits: visits.length,
    messages_count: messages.length,
  }
}

