-- Enable necessary extensions (if needed)
-- gen_random_uuid() is available by default in PostgreSQL 13+

-- User roles enum
CREATE TYPE user_role AS ENUM ('VISITOR', 'EXHIBITOR', 'COORDINATOR', 'SUPER_ADMIN');

-- Event status enum
CREATE TYPE event_status AS ENUM (
  'DRAFT',
  'OPEN_FOR_APPLICATIONS',
  'APPLICATIONS_CLOSED',
  'LIVE',
  'ENDED',
  'ARCHIVED'
);

-- Application status enum
CREATE TYPE application_status AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'WITHDRAWN');

-- Booth status enum
CREATE TYPE booth_status AS ENUM ('PREPARING', 'OPEN', 'AWAY');

-- Video type enum
CREATE TYPE video_type AS ENUM ('RECORDED', 'LIVE');

-- Profiles table (linked to auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  country TEXT,
  user_type TEXT, -- Visitor, Exhibitor, Coordinator (for registration)
  role user_role NOT NULL DEFAULT 'VISITOR',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exhibitor profiles (company information)
CREATE TABLE exhibitor_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  logo_url TEXT,
  banner_url TEXT,
  website TEXT,
  industry TEXT,
  country TEXT,
  city TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Events table
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coordinator_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  location_text TEXT,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  application_start_date TIMESTAMPTZ,
  application_end_date TIMESTAMPTZ,
  banner_url TEXT,
  status event_status NOT NULL DEFAULT 'DRAFT',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event spaces/booths table
CREATE TABLE event_spaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- Standard, Premium, Sponsor, etc.
  position_index INTEGER DEFAULT 0,
  capacity INTEGER DEFAULT 1,
  status TEXT DEFAULT 'AVAILABLE', -- Available, Reserved, Occupied
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exhibitor applications
CREATE TABLE exhibitor_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  exhibitor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  exhibitor_profile_id UUID REFERENCES exhibitor_profiles(id) ON DELETE SET NULL,
  space_id UUID REFERENCES event_spaces(id) ON DELETE SET NULL,
  pitch TEXT,
  requested_booth_type TEXT,
  status application_status NOT NULL DEFAULT 'PENDING',
  rejection_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(event_id, exhibitor_id)
);

-- Booth content (per event and exhibitor)
CREATE TABLE booth_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  exhibitor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  space_id UUID NOT NULL REFERENCES event_spaces(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  banner_url TEXT,
  video_type video_type,
  video_url TEXT,
  live_schedule_start TIMESTAMPTZ,
  live_schedule_end TIMESTAMPTZ,
  video_status TEXT, -- Scheduled, Live, Ended
  booth_status booth_status DEFAULT 'PREPARING',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(event_id, exhibitor_id)
);

-- Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booth_content_id UUID NOT NULL REFERENCES booth_content(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  short_description TEXT,
  long_description TEXT,
  category TEXT,
  price DECIMAL(10, 2),
  currency TEXT DEFAULT 'USD',
  external_link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Product images
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Downloadable resources
CREATE TABLE booth_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booth_content_id UUID NOT NULL REFERENCES booth_content(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_type TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event attendance (visitor entries)
CREATE TABLE event_attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  visitor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  first_entered_at TIMESTAMPTZ DEFAULT NOW(),
  last_visited_at TIMESTAMPTZ DEFAULT NOW(),
  visit_count INTEGER DEFAULT 1,
  UNIQUE(event_id, visitor_id)
);

-- Booth visits tracking
CREATE TABLE booth_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booth_content_id UUID NOT NULL REFERENCES booth_content(id) ON DELETE CASCADE,
  visitor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  visited_at TIMESTAMPTZ DEFAULT NOW()
);

-- Favorites
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  exhibitor_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, exhibitor_id),
  UNIQUE(user_id, product_id),
  CHECK (
    (exhibitor_id IS NOT NULL AND product_id IS NULL) OR
    (exhibitor_id IS NULL AND product_id IS NOT NULL)
  )
);

-- Chat channels (for group chat per booth)
CREATE TABLE chat_channels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booth_content_id UUID NOT NULL REFERENCES booth_content(id) ON DELETE CASCADE,
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(booth_content_id)
);

-- Chat messages
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  channel_id UUID REFERENCES chat_channels(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  is_private BOOLEAN DEFAULT FALSE,
  recipient_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  is_hidden BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  link_url TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Global categories (for Super Admin)
CREATE TABLE global_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL, -- event_category, industry, product_category
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(type, name)
);

-- Indexes for performance
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_events_coordinator ON events(coordinator_id);
CREATE INDEX idx_applications_event ON exhibitor_applications(event_id);
CREATE INDEX idx_applications_exhibitor ON exhibitor_applications(exhibitor_id);
CREATE INDEX idx_applications_status ON exhibitor_applications(status);
CREATE INDEX idx_booth_content_event ON booth_content(event_id);
CREATE INDEX idx_booth_content_exhibitor ON booth_content(exhibitor_id);
CREATE INDEX idx_products_booth ON products(booth_content_id);
CREATE INDEX idx_chat_messages_channel ON chat_messages(channel_id);
CREATE INDEX idx_chat_messages_created ON chat_messages(created_at);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX idx_event_attendance_event ON event_attendance(event_id);
CREATE INDEX idx_event_attendance_visitor ON event_attendance(visitor_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_exhibitor_profiles_updated_at BEFORE UPDATE ON exhibitor_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_event_spaces_updated_at BEFORE UPDATE ON event_spaces
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON exhibitor_applications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_booth_content_updated_at BEFORE UPDATE ON booth_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''), 'VISITOR');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

